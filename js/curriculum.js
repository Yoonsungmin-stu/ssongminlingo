// 챕터 → 소단원 목록.
// 챕터: { id, title, hideId?, icon?, status?: "ready" | "locked", units: [...] }
//   hideId: true면 홈에서 "CHAPTER {id}" 대신 아이콘만 보여 준다. id는 숫자·문자 모두 가능.
// 소단원: { id, title, status: "ready"(문제 있음) | "locked"(준비 중), file?, set? }
//   기본: 소단원 id = data/lessons/{id}.js 파일 이름.
//   file·set을 주면 data/lessons/{file}.js 의 sets[set] 묶음을 쓴다 (하루치 파일 하나를 세트로 나눌 때).
//   이때 요약 노트(notes)는 set 0에서만 보여 준다.
function weekUnits() {
  const units = [];
  for (let d = 1; d <= 7; d++)
    for (let k = 0; k < 4; k++)
      units.push({ id: `WK.${d}-${k + 1}`, title: `${d}일차 · ${k + 1}/4${d === 7 ? ' (모의고사)' : ''}`, status: 'ready', file: `chWK-${d}`, set: k });
  return units;
}

export const curriculum = [
  {
    id: 'WK',
    hideId: true,
    title: '1주 집중 복습 (하루 100문제)',
    icon: '🔥',
    status: 'ready',
    units: weekUnits(),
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

export async function loadLesson(id) {
  const unit = findUnit(id);
  if (!unit || !unit.file) return loadFile(id);
  const m = await loadFile(unit.file);
  const k = unit.set || 0;
  return {
    title: `${m.title} · 세트 ${k + 1}/${m.sets.length}`,
    emoji: m.emoji,
    notes: k === 0 ? m.notes || [] : [],
    questions: m.sets[k] || [],
  };
}
