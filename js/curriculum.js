// 챕터 → 소단원 목록. status: "ready"(문제 있음) | "locked"(준비 중)
// 소단원 id는 data/lessons/{id}.js 파일 이름과 같아야 한다.
export const curriculum = [
  {
    id: 1,
    title: 'SQL 기초',
    units: [
      { id: 'ch1-1', title: 'SELECT와 WHERE', status: 'ready' },
      { id: 'ch1-2', title: '집계 함수와 GROUP BY', status: 'locked' },
      { id: 'ch1-3', title: 'HAVING과 서브쿼리', status: 'locked' },
    ],
  },
  {
    id: 2,
    title: '조인과 집합 연산',
    units: [
      { id: 'ch2-1', title: '내부 조인', status: 'locked' },
      { id: 'ch2-2', title: '외부 조인', status: 'locked' },
      { id: 'ch2-3', title: 'UNION · INTERSECT', status: 'locked' },
    ],
  },
  {
    id: 3,
    title: '관계 데이터 모델',
    units: [
      { id: 'ch3-1', title: '릴레이션과 키', status: 'locked' },
      { id: 'ch3-2', title: '무결성 제약조건', status: 'locked' },
    ],
  },
];

export function findUnit(id) {
  for (const ch of curriculum) {
    const u = ch.units.find((x) => x.id === id);
    if (u) return { ...u, chapter: ch };
  }
  return null;
}

export function chapterOf(lessonId) {
  return curriculum.find((ch) => ch.units.some((u) => u.id === lessonId)) || null;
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
