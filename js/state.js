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
    xpByDay: {},               // { 'YYYY-MM-DD': xp }
    streak: { count: 0, last: null, best: 0 },
    dailyGoal: 100,
    lessons: {},               // { lessonId: { best, total, completed, lastAt } }
    progress: {},              // { lessonId: 진행 중 레슨 상태 }
    wrong: {},                 // { 'lessonId::qid': { lessonId, qid, type, prompt, concept, count, addedAt } }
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
  for (const k of ['xpByDay', 'lessons', 'progress', 'wrong']) out[k] = out[k] || {};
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
  const profile = state.profile;
  state = normalize(next);
  if (remote) state.profile = profile;
  save({ touch: false, remote });
}
export function resetAll() {
  state = defaults();
  save();
}

// ---------- XP · 스트릭 ----------
export function addXp(n) {
  const d = today();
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
  state.progress[id] = p;
  save();
}
export function clearProgress(id) {
  delete state.progress[id];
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
  };
  save();
}
export function removeWrong(key) {
  if (!state.wrong[key]) return;
  delete state.wrong[key];
  save();
}

// ---------- 기기 간 병합 (처음 로그인할 때) ----------
export function mergeStates(a, b) {
  const m = normalize({ ...b, ...a });
  m.xpByDay = { ...b.xpByDay };
  for (const [d, v] of Object.entries(a.xpByDay || {})) m.xpByDay[d] = Math.max(v, m.xpByDay[d] || 0);
  m.xp = Math.max(a.xp || 0, b.xp || 0);
  m.lessons = { ...b.lessons };
  for (const [id, r] of Object.entries(a.lessons || {})) {
    const o = m.lessons[id];
    if (!o || r.best / r.total > o.best / o.total) m.lessons[id] = { ...r, completed: (r.completed || 0) + (o?.completed || 0) };
  }
  m.wrong = { ...b.wrong, ...a.wrong };
  m.progress = { ...b.progress, ...a.progress };
  const sa = a.streak || {}, sb = b.streak || {};
  m.streak = (sa.last || '') > (sb.last || '') || ((sa.last || '') === (sb.last || '') && (sa.count || 0) >= (sb.count || 0)) ? { ...sa } : { ...sb };
  m.streak.best = Math.max(sa.best || 0, sb.best || 0, m.streak.count || 0);
  m.updatedAt = Date.now();
  return m;
}
