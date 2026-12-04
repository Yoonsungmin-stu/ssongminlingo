// 챕터 → 소단원 목록.
// 챕터: { id, title, hideId?, icon?, status?: "ready" | "locked", units: [...] }
//   hideId: true면 홈에서 "CHAPTER {id}" 대신 아이콘만 보여 준다. id는 숫자·문자 모두 가능.
// 소단원: { id, title, status: "ready"(문제 있음) | "locked"(준비 중) }
//   소단원 id는 data/lessons/{id}.js 파일 이름과 같아야 한다.
export const curriculum = [
  {
    id: 'WK',
    hideId: true,
    title: '1주 집중 복습 (하루 100문제)',
    icon: '🔥',
    status: 'locked',
    units: [],
  },
];

export function findUnit(id) {
  for (const ch of curriculum) {
    const u = ch.units.find((x) => x.id === id);
    if (u) return { ...u, status: ch.status === 'locked' ? 'locked' : u.status, chapter: ch };
  }
  return null;
}

export function chapterOf(lessonId) {
  return curriculum.find((ch) => ch.units.some((u) => u.id === lessonId)) || null;
}

/** 화면에 보일 챕터 이름: "1장 · SQL 기초" 또는 (hideId) "🔥 1주 집중 복습" */
export function chapterLabel(ch) {
  if (!ch) return '기타';
  if (ch.hideId) return `${ch.icon ? ch.icon + ' ' : ''}${ch.title}`;
  return typeof ch.id === 'number' ? `${ch.id}장 · ${ch.title}` : `${ch.id} · ${ch.title}`;
}

const cache = new Map();
export function loadLesson(id) {
  if (!/^[\w-]+$/.test(id)) return Promise.reject(new Error('잘못된 소단원 id'));
  if (!cache.has(id)) {
    cache.set(
      id,
      import(`../data/lessons/${id}.js`).then((m) => m.default).catch((e) => {
        cache.delete(id);
        throw e;
      }),
    );
  }
  return cache.get(id);
}
