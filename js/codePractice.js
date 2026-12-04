// SQL 직접 작성 문제: sql.js(vendor/)로 실제 실행 → 정답 쿼리 결과와 비교
import setups from './sqlSetups.js';
import { esc, shuffle, toast } from './ui.js';

let sqlPromise = null;
export function loadSql() {
  if (!sqlPromise) {
    sqlPromise = new Promise((resolve, reject) => {
      if (window.initSqlJs) return resolve();
      const s = document.createElement('script');
      s.src = 'vendor/sql-wasm.js';
      s.onload = resolve;
      s.onerror = () => reject(new Error('sql.js를 불러오지 못했어요'));
      document.head.append(s);
    })
      .then(() => window.initSqlJs({ locateFile: (f) => `vendor/${f}` }))
      .catch((e) => { sqlPromise = null; throw e; });
  }
  return sqlPromise;
}

function execAll(db, sql) {
  let last = null;
  for (const stmt of db.iterateStatements(sql)) {
    try {
      const columns = stmt.getColumnNames();
      const values = [];
      while (stmt.step()) values.push(stmt.get());
      if (columns.length) last = { columns, values };
    } finally {
      stmt.free();
    }
  }
  return last;
}

/** 새 메모리 DB에서 setup → sql → (check) 순서로 실행하고 마지막 결과 테이블을 돌려준다 */
export async function runQuery(setupKey, sql, checkSql) {
  const SQL = await loadSql();
  const db = new SQL.Database();
  try {
    if (setupKey) {
      if (!(setupKey in setups)) throw new Error(`sqlSetups.js에 "${setupKey}" 설정이 없어요`);
      db.run(setups[setupKey]);
    }
    let res = execAll(db, sql);
    if (checkSql) res = execAll(db, checkSql);
    return res;
  } finally {
    db.close();
  }
}

const normCell = (v) => (v === null ? '\u0000NULL' : typeof v === 'number' ? String(Math.round(v * 1e6) / 1e6) : String(v));

/** 열 개수·행 집합 비교 (열 이름/별칭은 무시). orderMatters면 행 순서까지 비교 */
export function sameResult(a, b, orderMatters) {
  if (!a || !b) return !a && !b;
  if (a.columns.length !== b.columns.length || a.values.length !== b.values.length) return false;
  const rows = (r) => r.values.map((row) => row.map(normCell).join('\u0001'));
  const x = rows(a), y = rows(b);
  if (!orderMatters) { x.sort(); y.sort(); }
  return x.every((v, i) => v === y[i]);
}

export function resultTable(res, limit = 50) {
  if (!res) return `<div class="muted" style="font-size:.9rem">결과 테이블이 없어요 (SELECT 문이 있나요?)</div>`;
  const rows = res.values.slice(0, limit);
  return `<div class="rel"><div class="rel-scroll"><table>
    <thead><tr>${res.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((r) => `<tr>${r.map((v) => `<td>${v === null ? '<span class="null">NULL</span>' : esc(v)}</td>`).join('')}</tr>`).join('')}
    ${res.values.length === 0 ? `<tr><td colspan="${res.columns.length}" class="null">(0행)</td></tr>` : ''}</tbody>
  </table></div>${res.values.length > limit ? `<div class="muted" style="font-size:.8rem">… 외 ${res.values.length - limit}행</div>` : ''}</div>`;
}

function tokenize(answer) {
  return answer.replace(/\s+/g, ' ').trim().split(' ');
}

// grading:'text' 문제(GRANT·REVOKE·ROLE 등 sql.js로 실행할 수 없는 문장)용 정규화:
// 공백·대소문자·괄호/쉼표/세미콜론 주변 공백·따옴표 종류 차이를 무시하고 비교
export function normalizeSql(s) {
  return String(s ?? '').replace(/["`]/g, "'").replace(/\s+/g, ' ').trim()
    .replace(/\s*([(),;=<>'])\s*/g, '$1').replace(/;+$/, '').toLowerCase();
}

export function renderCodeQuestion(q, el, ctx, common) {
  const textMode = q.grading === 'text';
  el.innerHTML = common + `
    ${q.setup && !textMode ? `<div class="code-tools"><button class="btn small" data-act="tables">📋 테이블 보기</button></div><div class="setup-tables" hidden></div>` : ''}
    <textarea class="sql-editor" rows="5" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" placeholder="${esc(q.placeholder || 'SELECT ...')}"></textarea>
    ${textMode ? `<div class="muted" style="font-size:.8rem">이 문장은 브라우저 DB로 실행할 수 없어 표준 문장과 글자로 비교해 채점해요 (공백·대소문자 무시)</div>` : ''}
    <div class="code-actions">
      ${textMode ? '' : `<button class="btn small" data-act="run">▶ 실행해 보기</button>`}
      <button class="btn small" data-act="blocks">🧩 코드블록으로 넣기</button>
    </div>
    <div class="block-panel" hidden>
      <div class="block-tools"><button data-act="undo">⌫ 되돌리기</button><button data-act="clear">모두 지우기</button></div>
      <div class="block-chips"></div>
    </div>
    <div class="run-result"></div>`;

  const ta = el.querySelector('.sql-editor');
  const out = el.querySelector('.run-result');
  const panel = el.querySelector('.block-panel');
  const chipsEl = el.querySelector('.block-chips');
  const tablesEl = el.querySelector('.setup-tables');
  let locked = false;
  ta.oninput = () => ctx.onChange();

  if (!textMode) loadSql().catch(() => {}); // 미리 로드

  // 테이블 보기
  const tblBtn = el.querySelector('[data-act="tables"]');
  if (tblBtn) tblBtn.onclick = async () => {
    if (!tablesEl.hidden) { tablesEl.hidden = true; return; }
    if (!tablesEl.innerHTML) {
      try {
        const names = await runQuery(q.setup, "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name");
        let html = '';
        for (const [name] of names?.values || []) {
          const r = await runQuery(q.setup, `SELECT * FROM "${name.replace(/"/g, '""')}"`);
          html += `<div class="rel-name">${esc(name)}</div>${resultTable(r)}`;
        }
        tablesEl.innerHTML = html;
      } catch (e) {
        tablesEl.innerHTML = `<div class="sql-error">${esc(e.message)}</div>`;
      }
    }
    tablesEl.hidden = false;
  };

  // 코드블록 입력
  const tokens = q.blocks || tokenize(q.answer);
  const chips = shuffle([...tokens, ...(q.distractors || [])]);
  const history = []; // [{idx, text}]
  chipsEl.innerHTML = chips.map((t, i) => `<button class="block-chip" data-i="${i}">${esc(t)}</button>`).join('');
  const chipBtns = [...chipsEl.querySelectorAll('.block-chip')];
  chipBtns.forEach((b) => (b.onclick = () => {
    if (locked) return;
    const v = ta.value;
    const piece = (v && !/\s$/.test(v) ? ' ' : '') + chips[b.dataset.i];
    ta.value = v + piece;
    history.push({ idx: Number(b.dataset.i), piece });
    b.disabled = true;
    ctx.onChange();
  }));
  el.querySelector('[data-act="undo"]').onclick = () => {
    if (locked) return;
    const h = history.pop();
    if (!h) return;
    if (ta.value.endsWith(h.piece)) ta.value = ta.value.slice(0, -h.piece.length);
    chipBtns[h.idx].disabled = false;
    ctx.onChange();
  };
  el.querySelector('[data-act="clear"]').onclick = () => {
    if (locked) return;
    ta.value = '';
    out.innerHTML = '';
    history.length = 0;
    chipBtns.forEach((b) => (b.disabled = false));
    ctx.onChange();
  };
  el.querySelector('[data-act="blocks"]').onclick = (e) => {
    panel.hidden = !panel.hidden;
    e.currentTarget.textContent = panel.hidden ? '🧩 코드블록으로 넣기' : '⌨️ 키보드로 입력';
    if (!panel.hidden && !ta.value.trim()) { ta.value = ''; }
  };

  // 실행해 보기 (채점 없음)
  const runBtn = el.querySelector('[data-act="run"]');
  if (runBtn) runBtn.onclick = async () => {
    const sql = ta.value.trim();
    if (!sql) return toast('SQL을 먼저 입력하세요');
    try {
      const r = await runQuery(q.setup, sql, q.check);
      out.innerHTML = `<div class="label">실행 결과</div>${resultTable(r)}`;
    } catch (e) {
      out.innerHTML = `<div class="label bad">SQL 오류</div><div class="sql-error">${esc(e.message)}</div>`;
    }
  };

  return {
    canCheck: () => ta.value.trim().length > 0,
    async check() {
      const sql = ta.value.trim();
      if (textMode) {
        const mineN = normalizeSql(sql);
        const correct = [q.answer, ...(q.acceptableAnswers || [])].some((a) => normalizeSql(a) === mineN);
        out.innerHTML = `<div class="label ${correct ? 'ok' : 'bad'}">${correct ? '✓ 표준 문장과 같아요' : '✗ 표준 문장과 달라요'}</div>`;
        return { correct };
      }
      let mine;
      try {
        mine = await runQuery(q.setup, sql, q.check);
      } catch (e) {
        out.innerHTML = `<div class="label bad">SQL 오류 — 고쳐서 다시 확인해 보세요 (채점 안 됨)</div><div class="sql-error">${esc(e.message)}</div>`;
        toast('SQL 오류가 있어요');
        return { invalid: true };
      }
      const expected = await runQuery(q.setup, q.answer, q.check);
      const orderMatters = q.orderMatters ?? /order\s+by/i.test(q.answer);
      const correct = sameResult(mine, expected, orderMatters);
      out.innerHTML = `<div class="label ${correct ? 'ok' : 'bad'}">내 결과 ${correct ? '✓ 정답 결과와 같아요' : '✗ 정답 결과와 달라요'}</div>${resultTable(mine)}
        ${correct ? '' : `<div class="label ok">정답 결과${orderMatters ? ' (행 순서까지 비교)' : ''}</div>${resultTable(expected)}`}`;
      return { correct };
    },
    answerText: () => q.answer,
    answerLang: 'sql',
    disable: () => {
      locked = true;
      ta.readOnly = true;
      chipBtns.forEach((b) => (b.disabled = true));
    },
  };
}
