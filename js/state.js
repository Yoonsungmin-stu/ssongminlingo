// 진행상황 저장 (localStorage). Firebase 동기화는 sync.js가 onSave()로 구독한다.
const KEY = 'agp-state-v1';
const listeners = new Set();

export function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}
export const today = () => dateKey(new Date());
export function yesterday() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateKey(d);
}

export function defaults() {
  return {
    version: 1,
    xp: 0,
    xpByDay: {},               // { 'YYYY-MM-DD': xp } (모든 기기 합계)
    xpDev: {},                 // { 기기id: { 'YYYY-MM-DD': xp } } — 같은 날 여러 기기에서 얻은 XP를 정확히 더하기 위함
    dev: null,                 // 이 기기 id (동기화하지 않음)
    streak: { count: 0, last: null, best: 0 },
    dailyGoal: 100,
    lessons: {},               // { lessonId: { best, total, completed, lastAt } }
    progress: {},              // { lessonId: 진행 중 레슨 상태 }
    wrong: {},                 // { 'lessonId::qid': { lessonId, qid, type, prompt, concept, count, addedAt, at } }
    wrongDel: {},              // { 'lessonId::qid': 지운 시각 } — 다른 기기와 합칠 때 지운 항목이 되살아나지 않게
    progressDel: {},           // { lessonId: 끝낸(지운) 시각 }
    profile: null,             // { uid, name } (Firebase 로그인 시)
    skipLogin: false,
    lastSubject: null,         // 마지막으로 연 과목 id ('db', 'ai', ...)
    updatedAt: 0,
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return normalize(JSON.parse(raw));
  } catch (e) {
    console.warn('저장된 상태를 읽지 못했습니다', e);
  }
  return defaults();
}
function normalize(s) {
  const d = defaults();
  const out = { ...d, ...s };
  out.streak = { ...d.streak, ...(s && s.streak) };
  for (const k of ['xpByDay', 'xpDev', 'lessons', 'progress', 'wrong', 'wrongDel', 'progressDel']) out[k] = out[k] || {};
  return out;
}

let state = load();

export function getState() { return state; }

export function save({ touch = true, remote = false } = {}) {
  if (touch) state.updatedAt = Date.now();
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('저장 실패', e);
  }
  listeners.forEach((fn) => fn(state, { remote }));
}
export function onSave(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
/** 원격(Firebase)에서 받은 상태로 교체. 로그인 정보는 유지한다. */
export function replaceState(next, { remote = true } = {}) {
  const { profile, dev } = state;
  state = normalize(next);
  if (remote) state.profile = profile;
  state.dev = dev;
  save({ touch: false, remote });
}
export function resetAll() {
  state = defaults();
  save();
}

// ---------- XP · 스트릭 ----------
export function addXp(n) {
  const d = today();
  if (!state.dev) state.dev = Math.random().toString(36).slice(2, 10);
  const mine = (state.xpDev[state.dev] ||= {});
  mine[d] = (mine[d] || 0) + n;
  state.xp += n;
  state.xpByDay[d] = (state.xpByDay[d] || 0) + n;
  const s = state.streak;
  if (s.last !== d) {
    s.count = s.last === yesterday() ? s.count + 1 : 1;
    s.last = d;
    s.best = Math.max(s.best || 0, s.count);
  }
  save();
}
/** 오늘이나 어제 공부했으면 이어지는 스트릭, 아니면 0 */
export function currentStreak() {
  const s = state.streak;
  if (!s.last) return 0;
  return s.last === today() || s.last === yesterday() ? s.count : 0;
}
export function studiedToday() { return state.streak.last === today(); }
export function todayXp() { return state.xpByDay[today()] || 0; }
export function setLastSubject(id) {
  if (state.lastSubject === id) return;
  state.lastSubject = id;
  save();
}
export function setDailyGoal(n) {
  state.dailyGoal = n;
  save();
}

// ---------- 레슨 ----------
export function recordLessonResult(id, correct, total) {
  const prev = state.lessons[id];
  const better = !prev || correct / total > prev.best / prev.total;
  state.lessons[id] = {
    best: better ? correct : prev.best,
    total: better ? total : prev.total,
    completed: (prev?.completed || 0) + 1,
    lastAt: Date.now(),
  };
  save();
}
export function getProgress(id) { return state.progress[id] || null; }
export function setProgress(id, p) {
  state.progress[id] = { ...p, _at: Date.now() };
  delete state.progressDel[id];
  save();
}
export function clearProgress(id) {
  if (!state.progress[id]) return;
  delete state.progress[id];
  state.progressDel[id] = Date.now();
  save();
}

// ---------- 오답노트 ----------
export function addWrong(key, { lessonId, q }) {
  const prev = state.wrong[key];
  state.wrong[key] = {
    lessonId,
    qid: q.id,
    type: q.type,
    prompt: q.prompt,
    concept: q.concept || '',
    count: (prev?.count || 0) + 1,
    addedAt: prev?.addedAt || Date.now(),
    at: Date.now(),
  };
  delete state.wrongDel[key];
  save();
}
export function removeWrong(key) {
  if (!state.wrong[key]) return;
  delete state.wrong[key];
  state.wrongDel[key] = Date.now();
  save();
}

// ---------- 기기 간 병합 ----------
// 서버 기록과 기기 기록을 합친다. 몇 번을 합쳐도 결과가 같고(멱등), 순서를 바꿔도 같다.
// 어느 쪽도 다른 쪽을 통째로 덮어쓰지 않으므로, 빈 기록을 가진 기기가 서버 기록을 지울 수 없다.
const TOMBSTONE_DAYS = 120;
const stamp = (e) => (e && (e.at || e._at || e.lastAt || e.addedAt)) || 0;

function mergeKeyed(ea = {}, eb = {}, da = {}, db = {}, pick = (x, y) => (stamp(x) >= stamp(y) ? x : y)) {
  const del = { ...db };
  for (const [k, t] of Object.entries(da)) del[k] = Math.max(t, del[k] || 0);
  const out = {};
  for (const k of new Set([...Object.keys(ea), ...Object.keys(eb)])) {
    const x = ea[k], y = eb[k];
    const e = !x ? y : !y ? x : pick(x, y);
    if (!del[k] || stamp(e) > del[k]) out[k] = e;
  }
  const cut = Date.now() - TOMBSTONE_DAYS * 864e5;
  for (const k of Object.keys(del)) if (del[k] < cut || out[k]) delete del[k];
  return [out, del];
}

const rate = (r) => (r && r.total ? r.best / r.total : 0);

export function mergeStates(a, b) {
  a = normalize(a); b = normalize(b);
  const newer = (a.updatedAt || 0) >= (b.updatedAt || 0) ? a : b;
  const m = normalize({ ...b, ...a });
  for (const k of ['dailyGoal', 'lastSubject', 'syncedUid']) if (newer[k] !== undefined) m[k] = newer[k];

  // XP: 기기별 기록은 각 기기만 늘리므로 기기·날짜별 최댓값이 정확하다.
  // 기기별 기록이 없던 예전 XP(legacy)는 양쪽 중 큰 값을 쓴다.
  m.xpDev = {};
  for (const src of [a.xpDev, b.xpDev]) for (const [dv, days] of Object.entries(src)) {
    const o = (m.xpDev[dv] ||= {});
    for (const [d, v] of Object.entries(days)) o[d] = Math.max(v, o[d] || 0);
  }
  const devDay = (x, d) => Object.values(x).reduce((t, days) => t + (days[d] || 0), 0);
  const allDays = (x) => Object.values(x).reduce((t, v) => t + v, 0);
  m.xpByDay = {};
  for (const d of new Set([...Object.keys(a.xpByDay), ...Object.keys(b.xpByDay), ...Object.values(m.xpDev).flatMap(Object.keys)])) {
    const legacy = Math.max((a.xpByDay[d] || 0) - devDay(a.xpDev, d), (b.xpByDay[d] || 0) - devDay(b.xpDev, d), 0);
    m.xpByDay[d] = legacy + devDay(m.xpDev, d);
  }
  const xpLegacy = Math.max((a.xp || 0) - allDays(a.xpByDay), (b.xp || 0) - allDays(b.xpByDay), 0);
  m.xp = xpLegacy + allDays(m.xpByDay);

  m.lessons = {};
  for (const id of new Set([...Object.keys(a.lessons), ...Object.keys(b.lessons)])) {
    const x = a.lessons[id], y = b.lessons[id];
    if (!x || !y) { m.lessons[id] = x || y; continue; }
    const best = rate(x) !== rate(y) ? (rate(x) > rate(y) ? x : y) : (x.lastAt || 0) >= (y.lastAt || 0) ? x : y;
    m.lessons[id] = { ...best, completed: Math.max(x.completed || 0, y.completed || 0), lastAt: Math.max(x.lastAt || 0, y.lastAt || 0) };
  }

  [m.wrong, m.wrongDel] = mergeKeyed(a.wrong, b.wrong, a.wrongDel, b.wrongDel, (x, y) => {
    const e = stamp(x) >= stamp(y) ? x : y;
    const added = [x.addedAt, y.addedAt].filter(Boolean);
    return { ...e, count: Math.max(x.count || 0, y.count || 0), addedAt: added.length ? Math.min(...added) : e.addedAt };
  });
  [m.progress, m.progressDel] = mergeKeyed(a.progress, b.progress, a.progressDel, b.progressDel);

  const sa = a.streak, sb = b.streak;
  m.streak = (sa.last || '') > (sb.last || '') || ((sa.last || '') === (sb.last || '') && (sa.count || 0) >= (sb.count || 0)) ? { ...sa } : { ...sb };
  m.streak.best = Math.max(sa.best || 0, sb.best || 0, m.streak.count || 0);
  m.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
  return m;
}

/** 키 순서와 상관없이 같은 내용이면 같은 문자열 (동기화할 필요가 있는지 비교용) */
export function sameContent(x, y) {
  const st = (v) => (v && typeof v === 'object' && !Array.isArray(v)
    ? `{${Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + st(v[k])).join(',')}}`
    : Array.isArray(v) ? `[${v.map(st).join(',')}]` : JSON.stringify(v));
  return st(x) === st(y);
}
