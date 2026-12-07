// 과목 → 챕터 → 소단원.
// 과목: { id, title, icon, chapters: [...] }
// 챕터: { id, title, hideId?, icon?, status?: "ready" | "locked", units: [...] }
//   hideId: true면 홈에서 "CHAPTER {id}" 대신 아이콘만 보여 준다. id는 숫자·문자 모두 가능.
// 소단원: { id, title, status: "ready"(문제 있음) | "locked"(준비 중), file?, set? }
//   기본: 소단원 id를 첫 점(.)에서 나눠 data/lessons/ch{챕터}-{나머지}.js 를 찾는다. (AI.R1 → chAI-R1.js)
//   점이 없으면 data/lessons/{id}.js.
//   file·set을 주면 data/lessons/{file}.js 의 sets[set] 묶음을 쓴다 (하루치 파일 하나를 세트로 나눌 때).
//   이때 요약 노트(notes)는 set 0에서만 보여 준다.
// 소단원 id는 진행 기록의 키라서, 한 번 정한 id와 파일 이름은 바꾸지 말 것.
function weekUnits() {
  const units = [];
  for (let d = 1; d <= 7; d++)
    for (let k = 0; k < 4; k++)
      units.push({ id: `WK.${d}-${k + 1}`, title: `${d}일차 · ${k + 1}/4${d === 7 ? ' (모의고사)' : ''}`, status: 'ready', file: `chWK-${d}`, set: k });
  return units;
}

const AI_TOPICS = [
  '데이터와 데이터 과학',
  '머신러닝 정의·TPE',
  '학습·오차·경사하강법',
  '지도·비지도·강화학습',
  '퍼셉트론·논리 게이트',
  'CNN·객체 탐지',
  '신경망 종류',
  '코드 읽기 (Keras)',
];
// 문제 파일: data/lessons/chAI-*.js (tools/ai_gen/build.py가 생성)
function aiUnits() {
  return [
    ...AI_TOPICS.map((t, i) => ({ id: `AI.${i + 1}`, title: `${i + 1}. ${t}`, status: 'ready' })),
    ...[[1, 2], [3, 4], [5, 6], [7, 8]].map(([a, b], k) => ({ id: `AI.R${k + 1}`, title: `섞어서 복습 ${k + 1} (${a}·${b})`, status: 'ready' })),
    ...[1, 2, 3].map((k) => ({ id: `AI.M${k}`, title: `기말 모의고사 ${k}`, status: 'ready' })),
    ...[1, 2, 3, 4, 5].map((k) => ({ id: `AI.H${k}`, title: `실전 모의고사 ${k} (중상)`, status: 'ready' })),
    ...[1, 2, 3].map((k) => ({ id: `AI.F${k}`, title: `최종 점검 모의고사 ${k} (전 범위)`, status: 'ready' })),
  ];
}

export const SUBJECTS = [
  {
    id: 'db',
    title: '데이터베이스',
    icon: '🗄️',
    chapters: [
      { id: 'WK', hideId: true, title: '1주 집중 복습 (하루 100문제)', icon: '🔥', status: 'ready', units: weekUnits() },
    ],
  },
  {
    id: 'ai',
    title: '인공지능 입문',
    icon: '🤖',
    chapters: [
      { id: 'AI', hideId: true, title: '기말 암기', icon: '🧠', status: 'ready', units: aiUnits() },
    ],
  },
];

/** 모든 과목의 챕터를 한 줄로 (과목 순서 그대로) */
export const curriculum = SUBJECTS.flatMap((s) => s.chapters);

export const findSubject = (id) => SUBJECTS.find((s) => s.id === id) || null;
export const subjectOfChapter = (ch) => SUBJECTS.find((s) => s.chapters.includes(ch)) || null;

export function findUnit(id) {
  for (const ch of curriculum) {
    const u = ch.units.find((x) => x.id === id);
    if (u) return { ...u, status: ch.status === 'locked' ? 'locked' : u.status, chapter: ch, subject: subjectOfChapter(ch) };
  }
  return null;
}

export function chapterOf(lessonId) {
  return curriculum.find((ch) => ch.units.some((u) => u.id === lessonId)) || null;
}

export function subjectOf(lessonId) {
  const ch = chapterOf(lessonId);
  return ch ? subjectOfChapter(ch) : null;
}

/** 과목의 문제 있는 소단원 목록 */
export function readyUnits(subject) {
  return subject.chapters.flatMap((ch) => (ch.status === 'locked' ? [] : ch.units.filter((u) => u.status === 'ready')));
}

/** 화면에 보일 챕터 이름: "1장 · SQL 기초" 또는 (hideId) "🔥 1주 집중 복습" */
export function chapterLabel(ch) {
  if (!ch) return '기타';
  if (ch.hideId) return `${ch.icon ? ch.icon + ' ' : ''}${ch.title}`;
  return typeof ch.id === 'number' ? `${ch.id}장 · ${ch.title}` : `${ch.id} · ${ch.title}`;
}

const cache = new Map();
function loadFile(file) {
  if (!/^[\w.-]+$/.test(file)) return Promise.reject(new Error('잘못된 소단원 id'));
  if (!cache.has(file)) {
    cache.set(
      file,
      import(`../data/lessons/${file}.js`).then((m) => m.default).catch((e) => {
        cache.delete(file);
        throw e;
      }),
    );
  }
  return cache.get(file);
}

/** 소단원 id → 파일 이름. "AI.R1" → "chAI-R1", 점이 없으면 id 그대로 */
export function lessonFile(id) {
  const i = id.indexOf('.');
  return i < 0 ? id : `ch${id.slice(0, i)}-${id.slice(i + 1)}`;
}

export async function loadLesson(id) {
  const unit = findUnit(id);
  if (!unit || !unit.file) return loadFile(lessonFile(id));
  const m = await loadFile(unit.file);
  const k = unit.set || 0;
  return {
    title: `${m.title} · 세트 ${k + 1}/${m.sets.length}`,
    emoji: m.emoji,
    notes: k === 0 ? m.notes || [] : [],
    questions: m.sets[k] || [],
  };
}
