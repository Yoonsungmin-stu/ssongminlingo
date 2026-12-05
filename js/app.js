// 화면 라우팅 (해시 기반): #/ (과목 선택), #/s/과목, #/lesson/ID, #/wrong/과목, #/review/ID, #/stats/과목, #/leaderboard, #/login
import { SUBJECTS, curriculum, findSubject, findUnit, chapterOf, subjectOf, readyUnits, chapterLabel, loadLesson } from './curriculum.js';
import * as S from './state.js';
import { esc, inline, renderBlocks, toast } from './ui.js';
import { runLesson } from './lessonRunner.js';
import { TYPE_LABEL } from './lessonEngine.js';
import * as Sync from './sync.js';

export const APP_NAME = 'A를 가져가야';
const XP_PER_CORRECT = 10;
const CHAPTER_COLORS = ['#58cc02', '#1cb0f6', '#ce82ff', '#ff9600', '#ff4b4b', '#2b70c9'];
const chColor = (ch) => CHAPTER_COLORS[Math.max(0, curriculum.indexOf(ch)) % CHAPTER_COLORS.length];
// 챕터가 "locked"면 안의 소단원도 모두 준비 중으로 취급
const unitStatus = (ch, u) => (ch.status === 'locked' ? 'locked' : u.status);

/** 커리큘럼에 없는 단원을 가리키는 오답·이어 풀기 기록을 정리한다. (XP·스트릭·최고 점수 기록은 그대로) */
function pruneOrphans() {
  const st = S.getState();
  let changed = false;
  for (const [key, w] of Object.entries(st.wrong)) {
    if (!findUnit(w.lessonId)) { delete st.wrong[key]; st.wrongDel[key] = Date.now(); changed = true; }
  }
  for (const id of Object.keys(st.progress)) {
    if (!findUnit(id)) { delete st.progress[id]; st.progressDel[id] = Date.now(); changed = true; }
  }
  if (changed) S.save();
}

const app = document.getElementById('app');
const tabbar = document.getElementById('tabbar');

const routes = [
  [/^#\/(?:home)?$/, subjectsHome, 'home'],
  [/^#\/s\/(\w+)$/, subjectTree, 'home'],
  [/^#\/lesson\/([\w.-]+)$/, lessonIntro, null],
  [/^#\/wrong(?:\/(\w+))?$/, wrongNotes, 'wrong'],
  [/^#\/review\/([\w.-]+)$/, review, null],
  [/^#\/stats(?:\/(\w+))?$/, stats, 'stats'],
  [/^#\/leaderboard$/, leaderboard, 'leaderboard'],
  [/^#\/login$/, loginScreen, null],
];

let cleanup = null;
let navId = 0;

async function route() {
  const hash = location.hash || '#/';
  for (const [re, fn, tab] of routes) {
    const m = hash.match(re);
    if (!m) continue;
    const id = ++navId;
    if (cleanup) cleanup();
    cleanup = null;
    tabbar.hidden = !tab;
    tabbar.querySelectorAll('a').forEach((a) => a.classList.toggle('active', a.dataset.tab === tab));
    window.scrollTo(0, 0);
    try {
      const r = await fn(...m.slice(1), () => id === navId);
      if (typeof r === 'function') {
        if (id === navId) cleanup = r;
        else r();
      }
    } catch (e) {
      console.error(e);
      if (id === navId) app.innerHTML = `<div class="screen"><div class="empty"><span class="big">😵</span>문제가 생겼어요<br><small>${esc(e.message)}</small><br><br><a class="btn small" href="#/">홈으로</a></div></div>`;
    }
    return;
  }
  location.replace('#/');
}

// ---------- 공통 조각 ----------
/** 상단 바. subject를 주면 앱 이름 자리에 지금 과목과 "과목 바꾸기" 버튼 */
function topBar(subject = null) {
  const st = S.getState();
  const streak = S.currentStreak();
  const pct = Math.min(100, Math.round((S.todayXp() / st.dailyGoal) * 100));
  let user = '';
  if (Sync.firebaseEnabled) {
    user = st.profile
      ? `<span class="pill user" title="로그인됨">👤 ${esc(st.profile.name)}</span>`
      : `<a class="pill user" href="#/login">로그인</a>`;
  }
  return `<header class="topbar">
    ${subject
      ? `<a class="subj-switch" href="#/" title="과목 바꾸기"><span class="subj-name">${esc(subject.icon)} ${esc(subject.title)}</span><span class="subj-change">⇄ 바꾸기</span></a>`
      : `<span class="app-name">${APP_NAME}</span>`}
    <div class="stat-pills">
      ${user}
      <span class="pill streak ${S.studiedToday() ? '' : 'off'}" title="연속 학습일">🔥 ${streak}</span>
      <span class="pill xp" title="총 XP">⚡ ${st.xp}</span>
      <span class="pill goal" title="오늘 목표 달성률">🎯 ${pct}%</span>
    </div>
  </header>`;
}

function goalStrip() {
  const st = S.getState();
  const t = S.todayXp();
  const pct = Math.min(100, (t / st.dailyGoal) * 100);
  return `<div class="goal-strip"><span class="lbl">오늘의 목표</span>
    <div class="meter"><div style="width:${pct}%"></div></div>
    <span class="lbl">${t}/${st.dailyGoal} XP</span></div>`;
}

// ---------- 홈 (스킬트리) ----------
function emptyChapter() {
  return `<div class="empty chapter-empty"><span class="big">📭</span><b>아직 문제가 없어요</b><br>새 문제가 추가되면 여기에 나타나요.</div>`;
}

/** 과목별 요약: 완료한 소단원 / 문제 있는 소단원, 오답 수 */
function subjectSummary(subj) {
  const st = S.getState();
  const ready = readyUnits(subj);
  const done = ready.filter((u) => st.lessons[u.id]).length;
  const wrong = Object.values(st.wrong).filter((w) => subjectOf(w.lessonId) === subj).length;
  const doing = ready.filter((u) => st.progress[u.id]).length;
  return { ready: ready.length, done, wrong, doing };
}

/** 첫 화면: 과목 카드 목록 */
function subjectsHome() {
  const st = S.getState();
  const last = findSubject(st.lastSubject);
  let html = `<div class="screen home">${topBar()}${goalStrip()}`;
  if (last) {
    html += `<a class="btn primary continue-btn" href="#/s/${last.id}">▶ 이어서 풀기: ${esc(last.title)}</a>`;
  }
  html += `<h1 class="screen-title">과목 선택</h1><div class="subj-list">`;
  SUBJECTS.forEach((subj, i) => {
    const s = subjectSummary(subj);
    const color = CHAPTER_COLORS[i % CHAPTER_COLORS.length];
    const pct = s.ready ? Math.round((s.done / s.ready) * 100) : 0;
    html += `<a class="subj-card" href="#/s/${subj.id}" style="--c:${color}">
      <span class="subj-icon">${esc(subj.icon)}</span>
      <div class="subj-body">
        <div class="subj-title">${esc(subj.title)}${last === subj ? ' <span class="tag blue">최근</span>' : ''}</div>
        ${s.ready
          ? `<div class="subj-meta"><span>📘 ${s.done}/${s.ready} 완료</span><span class="${s.wrong ? 'warn' : ''}">📒 오답 ${s.wrong}</span>${s.doing ? `<span>▶ 진행 중 ${s.doing}</span>` : ''}</div>
             <div class="meter"><div style="width:${pct}%"></div></div>`
          : `<div class="subj-meta"><span>🚧 준비 중</span></div>`}
      </div>
      <span class="subj-go">›</span>
    </a>`;
  });
  html += `</div></div>`;
  app.innerHTML = html;
}

/** 과목 하나의 스킬트리 */
function subjectTree(sid) {
  const subj = findSubject(sid);
  if (!subj) return location.replace('#/');
  S.setLastSubject(subj.id);
  const st = S.getState();
  let currentMarked = false;
  let html = `<div class="screen home">${topBar(subj)}${goalStrip()}`;
  if (!subj.chapters.length) html += emptyChapter();
  for (const ch of subj.chapters) {
    const ready = ch.units.filter((u) => unitStatus(ch, u) === 'ready');
    const done = ready.filter((u) => st.lessons[u.id]).length;
    const head = ch.hideId ? (ch.icon ? `<span style="font-size:1.4rem">${esc(ch.icon)}</span>` : '') : `CHAPTER ${esc(ch.id)}`;
    html += `<section class="chapter" style="--c:${chColor(ch)}">
      <div class="chapter-head">${head ? `<div class="ch-num">${head}</div>` : ''}<div class="ch-title">${esc(ch.title)}</div>
      <div class="ch-sub">${ready.length ? `${done}/${ready.length} 완료` : '준비 중'}${ready.length < ch.units.length && ready.length ? ` · 준비 중 ${ch.units.length - ready.length}` : ''}</div></div>
      <div class="path">`;
    if (!ch.units.length) html += emptyChapter();
    ch.units.forEach((u, i) => {
      const x = Math.round(Math.sin(i * 1.3) * 64);
      const result = st.lessons[u.id];
      const prog = st.progress[u.id];
      if (unitStatus(ch, u) !== 'ready') {
        html += `<button class="node locked" data-locked="${esc(u.title)}" style="--x:${x}px"><span class="node-btn">🔒</span><span class="node-label">${esc(u.title)}</span><span class="node-sub">준비 중</span></button>`;
        return;
      }
      let cls = 'ready', icon = '✎', sub = '시작하기';
      if (prog) { cls = 'doing'; icon = '▶'; sub = `이어 풀기 ${prog.pos}/${prog.queue.length}`; }
      else if (result) { cls = 'done'; icon = '★'; sub = `최고 ${result.best}/${result.total}`; }
      let bubble = '';
      if (!currentMarked && (cls === 'ready' || cls === 'doing')) {
        currentMarked = true;
        cls += ' current';
        bubble = `<span class="node-bubble">${cls.startsWith('doing') ? '이어서!' : '시작!'}</span>`;
      }
      html += `<a class="node ${cls}" href="#/lesson/${u.id}" style="--x:${x}px">${bubble}<span class="node-btn">${icon}</span><span class="node-label">${esc(u.title)}</span><span class="node-sub">${sub}</span></a>`;
    });
    html += `</div></section>`;
  }
  html += `</div>`;
  app.innerHTML = html;
  app.querySelectorAll('[data-locked]').forEach((b) => (b.onclick = () => toast(`"${b.dataset.locked}"은(는) 준비 중이에요`)));
}

// ---------- 레슨 소개 → 요약 노트 → 문제 → 결과 ----------
async function lessonIntro(id, alive) {
  const unit = findUnit(id);
  if (!unit) return location.replace('#/');
  const back = `#/s/${unit.subject.id}`;
  S.setLastSubject(unit.subject.id);
  if (unit.status !== 'ready') {
    app.innerHTML = `<div class="screen no-tab"><div class="empty"><span class="big">🚧</span><b>${esc(unit.title)}</b><br>준비 중인 소단원이에요.<br><br><a class="btn small" href="${back}">돌아가기</a></div></div>`;
    return;
  }
  app.innerHTML = `<div class="screen no-tab"><div class="empty">불러오는 중…</div></div>`;
  const lesson = await loadLesson(id);
  if (!alive()) return;

  const showIntro = () => {
    const st = S.getState();
    const prog = S.getProgress(id);
    const result = st.lessons[id];
    const nNotes = (lesson.notes || []).length;
    app.innerHTML = `<div class="intro">
      <button class="icon-btn" data-act="back" aria-label="뒤로">✕</button>
      <div class="intro-hero">
        <div class="emoji">${lesson.emoji || '📘'}</div>
        <div class="chap">${esc(unit.subject.icon)} ${esc(unit.subject.title)} · ${esc(chapterLabel(unit.chapter))}</div>
        <h1>${esc(lesson.title || unit.title)}</h1>
        <div class="intro-meta">
          <span class="tag blue">문제 ${lesson.questions.length}개</span>
          ${nNotes ? `<span class="tag">요약 노트 ${nNotes}쪽</span>` : ''}
          ${result ? `<span class="tag gold">★ 최고 ${result.best}/${result.total}</span>` : ''}
        </div>
      </div>
      <div class="intro-actions">
        ${prog
          ? `<button class="btn primary" data-act="resume">이어 풀기 (${prog.pos}/${prog.queue.length})</button>
             <button class="btn" data-act="restart">처음부터 다시</button>`
          : `<button class="btn primary" data-act="start">${nNotes ? '요약 노트 보고 시작' : '시작하기'}</button>
             ${nNotes ? `<button class="btn" data-act="skip">바로 문제 풀기</button>` : ''}`}
        ${nNotes ? `<button class="link-btn" data-act="notes">📖 요약 노트만 보기</button>` : ''}
      </div>
    </div>`;
    app.querySelector('[data-act="back"]').onclick = () => (location.hash = back);
    const on = (act, fn) => { const b = app.querySelector(`[data-act="${act}"]`); if (b) b.onclick = fn; };
    on('resume', () => startQuestions(prog));
    on('restart', () => { S.clearProgress(id); startQuestions(null); });
    on('start', () => showNotes(lesson, () => startQuestions(null), showIntro, '문제 풀러 가기'));
    on('skip', () => startQuestions(null));
    on('notes', () => showNotes(lesson, showIntro, showIntro, '다 읽었어요'));
  };

  let stopRunner = null;
  const startQuestions = (progress) => {
    const items = lesson.questions.map((q) => ({ key: `${id}::${q.id}`, lessonId: id, q }));
    stopRunner = runLesson(app, {
      mode: 'lesson',
      lessonId: id,
      items,
      progress,
      xpPerCorrect: XP_PER_CORRECT,
      onExit: () => (location.hash = back),
      onFinish: (sum) => showResult(sum, { home: back, again: () => { S.clearProgress(id); startQuestions(null); } }),
    });
  };

  showIntro();
  return () => stopRunner && stopRunner();
}

function showNotes(lesson, onDone, onClose, doneLabel) {
  const pages = lesson.notes || [];
  let i = 0;
  const render = () => {
    const pg = pages[i];
    app.innerHTML = `<div class="notes">
      <div class="notes-top"><button class="icon-btn" data-act="close" aria-label="닫기">✕</button>
        <div class="dots">${pages.map((_, k) => `<span class="${k === i ? 'on' : ''}"></span>`).join('')}</div><span style="width:40px"></span></div>
      <article class="notes-body"><div class="page-label">요약 노트 ${i + 1} / ${pages.length}</div>
        <h2>${inline(pg.title || '')}</h2>${renderBlocks(pg.blocks)}</article>
      <div class="notes-foot">
        ${i > 0 ? `<button class="btn prev" data-act="prev">이전</button>` : ''}
        <button class="btn ${i === pages.length - 1 ? 'primary' : 'blue'}" data-act="next">${i === pages.length - 1 ? doneLabel : '다음'}</button>
      </div></div>`;
    window.scrollTo(0, 0);
    app.querySelector('[data-act="close"]').onclick = onClose;
    const prev = app.querySelector('[data-act="prev"]');
    if (prev) prev.onclick = () => { i--; render(); };
    app.querySelector('[data-act="next"]').onclick = () => {
      if (i < pages.length - 1) { i++; render(); } else onDone();
    };
  };
  if (!pages.length) return onDone();
  render();
}

function showResult(sum, { again, home = '#/', review = false }) {
  const st = S.getState();
  const t = S.todayXp();
  const pct = Math.min(100, Math.round((t / st.dailyGoal) * 100));
  const streakUp = sum.streak > sum.streakBefore || (sum.streakBefore === 0 && sum.streak > 0);
  const perfect = sum.correct === sum.total;
  app.innerHTML = `<div class="result">
    <div class="trophy">${perfect ? '🏆' : sum.correct / sum.total >= 0.6 ? '🎉' : '💪'}</div>
    <h1>${review ? '오답 복습 완료!' : perfect ? '완벽해요!' : '레슨 완료!'}</h1>
    <div class="result-tiles">
      <div class="tile" style="--c:var(--green)"><div class="t-lbl">${review ? '해결한 오답' : '정답'}</div><div class="t-val">${sum.correct}/${sum.total}</div></div>
      <div class="tile" style="--c:var(--blue)"><div class="t-lbl">획득 XP</div><div class="t-val">+${sum.xp}</div></div>
      <div class="tile" style="--c:var(--orange)"><div class="t-lbl">스트릭</div><div class="t-val">🔥 ${sum.streak}</div></div>
    </div>
    <div class="streak-msg">${streakUp ? `🔥 ${sum.streak}일 연속 학습 달성!` : sum.streak ? `오늘도 스트릭 유지 중 (${sum.streak}일)` : ''}</div>
    <div class="goal-strip"><span class="lbl">오늘의 목표</span><div class="meter"><div style="width:${pct}%"></div></div><span class="lbl">${pct}%</span></div>
    ${sum.wrongCount && !review ? `<p class="muted">틀린 ${sum.wrongCount}문제는 오답노트에 저장했어요.</p>` : ''}
    <div class="spacer"></div>
    <button class="btn primary" data-act="home">계속</button>
    <button class="btn" data-act="again">${review ? '오답노트 보기' : '다시 풀기'}</button>
  </div>`;
  window.scrollTo(0, 0);
  app.querySelector('[data-act="home"]').onclick = () => (location.hash = home);
  app.querySelector('[data-act="again"]').onclick = again;
}

// ---------- 과목 탭 (오답노트·통계) ----------
/** 주소에 과목이 없으면: 마지막으로 연 과목 → 첫 과목 */
function pickSubject(sid) {
  return findSubject(sid) || findSubject(S.getState().lastSubject) || SUBJECTS[0];
}
function subjectTabs(base, cur, badge) {
  return `<div class="subj-tabs" role="tablist">${SUBJECTS.map((s) => {
    const n = badge ? badge(s) : 0;
    return `<a role="tab" class="${s === cur ? 'on' : ''}" href="${base}/${s.id}">${esc(s.icon)} ${esc(s.title)}${n ? ` <b>${n}</b>` : ''}</a>`;
  }).join('')}</div>`;
}
const wrongCount = (subj) => Object.values(S.getState().wrong).filter((w) => subjectOf(w.lessonId) === subj).length;

// ---------- 오답노트 ----------
function wrongGroups(subj) {
  const st = S.getState();
  const groups = new Map();
  for (const [key, w] of Object.entries(st.wrong)) {
    const ch = chapterOf(w.lessonId);
    if (!ch || !subj.chapters.includes(ch)) continue;
    const gid = curriculum.indexOf(ch);
    if (!groups.has(gid)) groups.set(gid, { ch, items: [] });
    groups.get(gid).items.push({ key, ...w });
  }
  return [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([, g]) => g);
}

function wrongNotes(sid) {
  const subj = pickSubject(sid);
  if (sid !== subj.id) return location.replace(`#/wrong/${subj.id}`);
  const groups = wrongGroups(subj);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  let html = `<div class="screen">${topBar(subj)}<h1 class="screen-title">📒 오답노트</h1>${subjectTabs('#/wrong', subj, wrongCount)}`;
  if (!total) {
    html += `<div class="empty"><span class="big">✨</span>${esc(subj.title)}에서 틀린 문제가 없어요!<br>레슨에서 틀린 문제가 여기에 모여요.</div>`;
  } else {
    html += `<button class="btn primary" data-review="s.${esc(subj.id)}">오답 ${total}개 모두 다시 풀기</button><div style="height:18px"></div>`;
    for (const g of groups) {
      html += `<section class="wrong-group"><div class="wg-head"><h2>${esc(chapterLabel(g.ch))} <span class="muted">${g.items.length}</span></h2>
        ${groups.length > 1 ? `<button class="btn small" data-review="${esc(g.ch.id)}">다시 풀기</button>` : ''}</div>`;
      g.items.sort((a, b) => b.addedAt - a.addedAt);
      for (const w of g.items) {
        const unit = findUnit(w.lessonId);
        html += `<div class="wrong-item"><div class="wi-meta"><span>${esc(TYPE_LABEL[w.type] || w.type)}</span><span>${esc(unit ? unit.title : w.lessonId)}</span>
          ${w.concept ? `<span>#${esc(w.concept)}</span>` : ''}<span class="cnt">✕${w.count}</span></div>
          <div class="wi-prompt">${inline(w.prompt)}</div></div>`;
      }
      html += `</section>`;
    }
  }
  html += `</div>`;
  app.innerHTML = html;
  app.querySelectorAll('[data-review]').forEach((b) => (b.onclick = () => (location.hash = `#/review/${b.dataset.review}`)));
}

/** which: "s.과목"(과목 전체) | 챕터 id | "all" */
async function review(which, alive) {
  const st = S.getState();
  let entries = Object.entries(st.wrong);
  let subj = null;
  if (which.startsWith('s.')) {
    subj = findSubject(which.slice(2));
    entries = entries.filter(([, w]) => subjectOf(w.lessonId) === subj);
  } else if (which !== 'all') {
    entries = entries.filter(([, w]) => String(chapterOf(w.lessonId)?.id) === which);
    subj = entries.length ? subjectOf(entries[0][1].lessonId) : null;
  }
  const back = subj ? `#/wrong/${subj.id}` : '#/wrong';
  if (!entries.length) return location.replace(back);
  app.innerHTML = `<div class="screen no-tab"><div class="empty">불러오는 중…</div></div>`;
  const lessonIds = [...new Set(entries.map(([, w]) => w.lessonId))];
  const lessons = new Map();
  await Promise.all(lessonIds.map(async (lid) => { try { lessons.set(lid, await loadLesson(lid)); } catch { /* 삭제된 소단원 */ } }));
  if (!alive()) return;
  const items = [];
  for (const [key, w] of entries) {
    const q = lessons.get(w.lessonId)?.questions.find((x) => x.id === w.qid);
    if (q) items.push({ key, lessonId: w.lessonId, q });
    else S.removeWrong(key); // 문제 데이터가 바뀌어 사라진 오답은 정리
  }
  if (!items.length) return location.replace(back);
  return runLesson(app, {
    mode: 'review',
    items,
    xpPerCorrect: XP_PER_CORRECT,
    onExit: () => (location.hash = back),
    onFinish: (sum) => showResult(sum, { review: true, home: back, again: () => (location.hash = back) }),
  });
}

// ---------- 통계 ----------
function subjectStats(subj) {
  const st = S.getState();
  const s = subjectSummary(subj);
  const results = readyUnits(subj).map((u) => st.lessons[u.id]).filter(Boolean);
  const right = results.reduce((n, r) => n + r.best, 0);
  const all = results.reduce((n, r) => n + r.total, 0);
  const acc = all ? Math.round((right / all) * 100) : null;
  const tries = results.reduce((n, r) => n + (r.completed || 0), 0);
  if (!s.ready) return `<div class="empty"><span class="big">🚧</span>${esc(subj.title)}은(는) 아직 준비 중이에요.</div>`;
  return `<div class="stat-grid">
      <div class="stat-card"><span class="ic">📘</span><div><div class="v">${s.done}/${s.ready}</div><div class="l">완료한 소단원</div></div></div>
      <div class="stat-card"><span class="ic">✅</span><div><div class="v">${acc === null ? '-' : acc + '%'}</div><div class="l">최고 기록 정답률</div></div></div>
      <div class="stat-card"><span class="ic">🔁</span><div><div class="v">${tries}회</div><div class="l">레슨 완료 횟수</div></div></div>
      <a class="stat-card" href="#/wrong/${subj.id}"><span class="ic">📒</span><div><div class="v">${s.wrong}개</div><div class="l">남은 오답 →</div></div></a>
    </div>`;
}

function stats(sid) {
  const subj = pickSubject(sid);
  if (sid !== subj.id) return location.replace(`#/stats/${subj.id}`);
  const st = S.getState();
  const t = S.todayXp();
  const pct = Math.min(100, Math.round((t / st.dailyGoal) * 100));
  const goalDays = Object.values(st.xpByDay).filter((v) => v >= st.dailyGoal).length;
  const lessonsDone = Object.keys(st.lessons).filter((id) => findUnit(id)).length; // 지금 커리큘럼에 있는 단원만
  app.innerHTML = `<div class="screen">${topBar(subj)}<h1 class="screen-title">📊 통계</h1>
    ${subjectTabs('#/stats', subj)}
    ${subjectStats(subj)}
    <div class="section-title">전체 (모든 과목 합산)</div>
    <div class="stat-grid">
      <div class="stat-card"><span class="ic">⚡</span><div><div class="v">${st.xp}</div><div class="l">총 XP</div></div></div>
      <div class="stat-card"><span class="ic">🔥</span><div><div class="v">${S.currentStreak()}일</div><div class="l">연속 학습 (최고 ${st.streak.best || 0}일)</div></div></div>
      <div class="stat-card"><span class="ic">📘</span><div><div class="v">${lessonsDone}</div><div class="l">완료한 소단원</div></div></div>
      <div class="stat-card"><span class="ic">🎯</span><div><div class="v">${goalDays}일</div><div class="l">목표 달성한 날</div></div></div>
    </div>
    <div class="section-title">오늘의 목표</div>
    <div class="card goal-card">
      <div class="goal-top"><span><b>${t}</b> / ${st.dailyGoal} XP</span><b style="color:var(--gold-d)">${pct}%</b></div>
      <div class="meter"><div style="width:${pct}%"></div></div>
      <div class="goal-opts">${[50, 100, 150, 200].map((g) => `<button data-goal="${g}" class="${g === st.dailyGoal ? 'on' : ''}">${g} XP</button>`).join('')}</div>
    </div>
    <div class="section-title">최근 활동</div>
    <div class="card">${calendar(st)}</div>
    <div class="section-title">계정 · 데이터</div>
    <div class="card">
      ${Sync.firebaseEnabled
        ? st.profile
          ? `<p style="margin-top:0">👤 <b>${esc(st.profile.name)}</b>(으)로 로그인됨 · 기기 간 동기화 중</p><button class="btn" data-act="logout">로그아웃</button>`
          : `<p style="margin-top:0">로그인하면 다른 기기와 기록이 동기화되고 순위에 올라가요.</p><a class="btn blue" href="#/login">로그인</a>`
        : `<p style="margin:0 0 12px" class="muted">기록은 이 기기(브라우저)에만 저장돼요.</p>`}
      <button class="btn ghost" data-act="reset">이 기기의 학습 기록 초기화</button>
    </div>
  </div>`;
  app.querySelectorAll('[data-goal]').forEach((b) => (b.onclick = () => { S.setDailyGoal(Number(b.dataset.goal)); stats(subj.id); }));
  const lo = app.querySelector('[data-act="logout"]');
  if (lo) lo.onclick = async () => {
    if (!confirm('로그아웃할까요? 이 기기의 기록은 지워지고, 서버에는 남아 있어요.')) return;
    await Sync.logout();
    toast('로그아웃했어요');
    stats(subj.id);
  };
  app.querySelector('[data-act="reset"]').onclick = async () => {
    const msg = st.profile
      ? '이 기기와 서버(로그인한 계정)의 XP, 스트릭, 오답노트를 모두 지울까요? 되돌릴 수 없어요.\n(기록이 남은 다른 기기를 열면 그 기록은 다시 합쳐져요)'
      : '이 기기의 XP, 스트릭, 오답노트를 모두 지울까요? 되돌릴 수 없어요.';
    if (!confirm(msg)) return;
    const profile = st.profile;
    S.resetAll();
    if (profile) { S.getState().profile = profile; S.save(); await Sync.overwriteRemote(); }
    toast('초기화했어요');
    stats(subj.id);
  };
}

function calendar(st) {
  const WEEKS = 16;
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - now.getDay() - (WEEKS - 1) * 7); // 16주 전 일요일
  const todayK = S.today();
  let cells = '';
  let lastMonth = -1;
  for (let w = 0; w < WEEKS; w++) {
    const first = new Date(start);
    first.setDate(start.getDate() + w * 7);
    const mlabel = first.getMonth() !== lastMonth ? `${first.getMonth() + 1}월` : '';
    lastMonth = first.getMonth();
    cells += `<div class="m">${mlabel}</div>`;
    for (let d = 0; d < 7; d++) {
      const day = new Date(first);
      day.setDate(first.getDate() + d);
      const k = S.dateKey(day);
      if (day > now && k !== todayK) { cells += `<div class="d future"></div>`; continue; }
      const xp = st.xpByDay[k] || 0;
      const lv = xp === 0 ? 0 : xp >= st.dailyGoal ? 3 : xp >= st.dailyGoal / 2 ? 2 : 1;
      cells += `<div class="d ${lv ? 'l' + lv : ''} ${k === todayK ? 'today' : ''}" title="${k}: ${xp} XP"></div>`;
    }
  }
  return `<div class="cal-wrap"><div class="cal">${cells}</div></div>
    <div class="cal-legend">적음 <span class="d" style="background:#ebedf0"></span><span class="d" style="background:#c6f0a3"></span><span class="d" style="background:#8fdc4f"></span><span class="d" style="background:var(--green-d)"></span> 목표 달성</div>`;
}

// ---------- 리더보드 ----------
const AVATAR_COLORS = ['#58cc02', '#1cb0f6', '#ce82ff', '#ff9600', '#ff4b4b', '#2b70c9', '#e5a400'];
function lbRow(rank, r, me) {
  const color = AVATAR_COLORS[[...r.name].reduce((n, c) => n + c.charCodeAt(0), 0) % AVATAR_COLORS.length];
  const medal = ['🥇', '🥈', '🥉'][rank - 1] || rank;
  return `<div class="lb-row ${me ? 'me' : ''}"><div class="lb-rank">${medal}</div>
    <div class="lb-avatar" style="background:${color}">${esc([...r.name][0] || '?')}</div>
    <div class="lb-name">${esc(r.name)}${me && r.name !== '나' ? ' (나)' : ''}${r.streak ? `<small>🔥 ${r.streak}일</small>` : ''}</div>
    <div class="lb-xp">${r.xp} XP</div></div>`;
}

async function leaderboard(alive) {
  const st = S.getState();
  const me = { name: st.profile?.name || '나', xp: st.xp, streak: S.currentStreak() };
  const head = `<div class="screen">${topBar()}<h1 class="screen-title">🏆 리더보드</h1>`;
  if (!Sync.firebaseEnabled || !st.profile) {
    app.innerHTML = `${head}<div class="card">${lbRow(1, me, true)}</div>
      <div class="empty">${Sync.firebaseEnabled
        ? '로그인하면 같은 앱을 쓰는 친구들과 XP 순위를 겨룰 수 있어요.<br><br><a class="btn blue small" href="#/login">로그인</a>'
        : '지금은 이 기기에만 기록이 저장돼요.<br>Firebase를 연결하면 친구들과 XP 순위를 겨룰 수 있어요.<br><small>(README의 “Firebase 설정” 참고)</small>'}</div></div>`;
    return;
  }
  app.innerHTML = `${head}<div class="empty">순위 불러오는 중…</div></div>`;
  try {
    const rows = await Sync.fetchLeaderboard(50);
    if (!alive()) return;
    let list = rows.map((r, i) => lbRow(i + 1, r, r.uid === st.profile.uid)).join('');
    if (!rows.some((r) => r.uid === st.profile.uid)) list += `<div class="muted" style="text-align:center;padding:8px">⋯</div>${lbRow('-', me, true)}`;
    app.innerHTML = `${head}<div>${list || '<div class="empty">아직 아무도 없어요</div>'}</div></div>`;
  } catch (e) {
    if (!alive()) return;
    app.innerHTML = `${head}<div class="card">${lbRow(1, me, true)}</div><div class="empty">순위를 불러오지 못했어요 (오프라인?)<br><small>${esc(e.message)}</small></div></div>`;
  }
}

// ---------- 로그인 (Firebase 사용 시) ----------
function loginScreen() {
  if (!Sync.firebaseEnabled) return location.replace('#/');
  app.innerHTML = `<div class="login">
    <div style="text-align:center;font-size:3.5rem">🅰️</div>
    <h1>${APP_NAME}</h1>
    <p class="sub">이름과 생년월일로 로그인하면<br>휴대폰·PC 어디서든 이어서 공부할 수 있어요.</p>
    <form>
      <label class="field"><span>이름</span><input name="name" required maxlength="20" autocomplete="name" placeholder="홍길동"></label>
      <label class="field"><span>생년월일</span><input name="birth" type="date" required min="1950-01-01" max="2020-12-31"></label>
      <button class="btn primary" type="submit">시작하기</button>
    </form>
    <button class="link-btn" data-act="skip">로그인 없이 이 기기에서만 쓰기</button>
    <p class="note">※ 이름+생년월일이 같으면 같은 계정으로 취급돼요. 비밀번호가 없는 간단한 방식이라 민감한 정보는 저장하지 않아요. 리더보드에는 이름이 표시돼요.</p>
  </div>`;
  const form = app.querySelector('form');
  form.onsubmit = async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const birth = form.birth.value;
    if (!name || !birth) return;
    const btn = form.querySelector('button');
    btn.disabled = true;
    btn.textContent = '로그인 중…';
    try {
      await Sync.login(name, birth);
      toast(`${name}님, 환영해요!`);
      location.hash = '#/';
    } catch (err) {
      console.error(err);
      toast('로그인 실패: ' + err.message);
      btn.disabled = false;
      btn.textContent = '시작하기';
    }
  };
  app.querySelector('[data-act="skip"]').onclick = () => {
    S.getState().skipLogin = true;
    S.save();
    location.hash = '#/';
  };
}

// ---------- 시작 ----------
S.onSave((_, meta) => {
  if (!meta.remote) return;
  pruneOrphans(); // 다른 기기에서 받은 기록에도 지워진 단원이 있을 수 있음
  if (!location.hash.startsWith('#/lesson') && !location.hash.startsWith('#/review')) route();
});
window.addEventListener('hashchange', route);

const st0 = S.getState();
if (Sync.firebaseEnabled && !st0.profile && !st0.skipLogin && !location.hash.startsWith('#/login')) {
  location.replace('#/login');
}
pruneOrphans();
route();
Sync.init();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js').catch((e) => console.warn('SW 등록 실패', e));
  });
}
