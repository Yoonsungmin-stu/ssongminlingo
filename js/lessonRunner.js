// 레슨 진행: 진행 바, 확인 → 피드백, 오답 재출제, XP, 이어 풀기 저장
import * as S from './state.js';
import { renderQuestion } from './lessonEngine.js';
import { inline, esc, codeBlock } from './ui.js';

/**
 * opts: { mode: 'lesson'|'review', lessonId?, items: [{key, lessonId, q}], progress?, xpPerCorrect,
 *         onExit(), onFinish(summary) }
 * 반환값: 정리 함수
 */
export function runLesson(root, opts) {
  const { mode, lessonId, items, onExit, onFinish } = opts;
  const XP = opts.xpPerCorrect ?? 10;
  const byKey = new Map(items.map((it) => [it.key, it]));

  let p = opts.progress;
  if (p && Array.isArray(p.queue)) {
    p.queue = p.queue.filter((e) => byKey.has(e.key));
    p.pos = Math.min(p.pos, p.queue.length);
  } else {
    p = {
      queue: items.map((it) => ({ key: it.key, retry: false })),
      pos: 0,
      correct: 0,
      xp: 0,
      wrongKeys: [],
      streakBefore: S.currentStreak(),
      startedAt: Date.now(),
    };
  }
  const persist = () => { if (mode === 'lesson') S.setProgress(lessonId, p); };
  persist();

  let alive = true;

  function render() {
    if (!alive) return;
    if (p.pos >= p.queue.length) return finish();
    const entry = p.queue[p.pos];
    const it = byKey.get(entry.key);
    const pct = (p.pos / p.queue.length) * 100;
    root.innerHTML = `<div class="lesson">
      <header class="lesson-top">
        <button class="icon-btn" data-act="exit" aria-label="나가기">✕</button>
        <div class="progress" role="progressbar" aria-valuenow="${p.pos}" aria-valuemax="${p.queue.length}"><div class="bar" style="width:${pct}%"></div></div>
        <div class="lesson-xp">⚡ ${p.xp}</div>
      </header>
      ${entry.retry ? `<div class="retry-badge">↻ 아까 틀린 문제예요. 한 번 더!</div>` : ''}
      <main class="q-body"></main>
      <footer class="q-foot"><button class="btn primary" data-act="check" disabled>확인</button></footer>
    </div>`;
    window.scrollTo(0, 0);
    const body = root.querySelector('.q-body');
    const foot = root.querySelector('.q-foot');
    const checkBtn = root.querySelector('[data-act="check"]');
    if (it.q.type === 'essay') checkBtn.textContent = '모범답안 확인';

    const ctrl = renderQuestion(it.q, body, {
      onChange: () => (checkBtn.disabled = !ctrl.canCheck()),
      submit: () => { if (!checkBtn.disabled) checkBtn.click(); },
      setFooter: (v) => (foot.hidden = !v),
    });

    root.querySelector('[data-act="exit"]').onclick = () => {
      const msg = mode === 'lesson' ? '레슨을 그만둘까요?\n지금까지 푼 문제는 저장돼서 나중에 이어 풀 수 있어요.' : '오답 복습을 그만둘까요?';
      if (confirm(msg)) { alive = false; onExit(); }
    };

    let busy = false;
    checkBtn.onclick = async () => {
      if (busy || !ctrl.canCheck()) return;
      busy = true;
      checkBtn.disabled = true;
      let res;
      try {
        res = await ctrl.check();
      } catch (e) {
        console.error(e);
        res = { invalid: true };
      }
      busy = false;
      if (!alive) return;
      if (res.invalid) { checkBtn.disabled = !ctrl.canCheck(); return; }
      ctrl.disable();
      grade(entry, it, res.correct);
      showFeedback(foot, it.q, ctrl, res.correct);
    };
  }

  function grade(entry, it, correct) {
    if (correct) {
      S.addXp(XP);
      p.xp += XP;
      if (!entry.retry) p.correct++;
      if (mode === 'review') S.removeWrong(entry.key);
    } else {
      if (!entry.retry) {
        p.queue.push({ key: entry.key, retry: true }); // 레슨 끝에 한 번 더
        p.wrongKeys.push(entry.key);
      }
      if (mode === 'lesson') S.addWrong(entry.key, it);
    }
    p.pos++; // 피드백 화면에서 나가도 XP가 두 번 들어가지 않도록 바로 저장
    persist();
  }

  function showFeedback(foot, q, ctrl, ok) {
    const ans = ctrl.answerText();
    const ansHtml = !ok && ans
      ? `<div class="fb-ans"><b>정답</b>${ctrl.answerLang ? codeBlock(ans, ctrl.answerLang, ctrl.answerLang === 'text' ? '정답' : ctrl.answerLang) : inline(ans)}</div>`
      : '';
    foot.className = `q-foot ${ok ? 'ok' : 'bad'}`;
    foot.innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'}">
      <div class="fb-title">${ok ? `🎉 정답이에요! <span style="margin-left:auto">+${XP} XP</span>` : '😢 아쉬워요'}</div>
      <div class="fb-scroll">${ansHtml}<div class="fb-exp">${inline(q.explanation || '')}</div>
        ${q.concept ? `<span class="fb-concept">#${esc(q.concept)}</span>` : ''}</div>
      <button class="btn ${ok ? 'primary' : 'danger'}" data-act="next">계속</button></div>`;
    const next = foot.querySelector('[data-act="next"]');
    next.onclick = render;
    next.focus({ preventScroll: true });
  }

  function finish() {
    const total = p.queue.filter((e) => !e.retry).length;
    if (mode === 'lesson') {
      S.clearProgress(lessonId);
      S.recordLessonResult(lessonId, p.correct, total);
    }
    alive = false;
    const solved = mode === 'review' ? total - p.queue.filter((e) => !e.retry && S.getState().wrong[e.key]).length : p.correct;
    onFinish({
      correct: solved,
      total,
      xp: p.xp,
      streakBefore: p.streakBefore ?? 0,
      streak: S.currentStreak(),
      wrongCount: p.wrongKeys.length,
    });
  }

  render();
  return () => { alive = false; };
}
