// 공통 UI 도우미: 이스케이프, 인라인 서식, 코드 하이라이트, 표, 요약 노트 블록

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

/** `코드`, **굵게**, 줄바꿈 지원 */
export function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\n/g, '<br>');
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const SQL_KW = new Set(
  ('SELECT FROM WHERE AND OR NOT NULL IS IN LIKE BETWEEN ORDER BY GROUP HAVING AS DISTINCT ASC DESC ' +
    'INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE PRIMARY KEY FOREIGN REFERENCES JOIN INNER LEFT ' +
    'RIGHT FULL OUTER CROSS NATURAL ON USING COUNT SUM AVG MIN MAX LIMIT OFFSET UNION INTERSECT EXCEPT ALL ' +
    'EXISTS ANY CASE WHEN THEN ELSE END DROP ALTER ADD INTEGER TEXT VARCHAR CHAR INT REAL DEFAULT UNIQUE CHECK VIEW INDEX')
    .split(' '),
);
const GEN_KW = new Set(
  'def return if elif else for while in import from class True False None and or not print const let var function new this null true false public static void int'.split(' '),
);

export function highlight(code, lang = '') {
  const isSql = /sql/i.test(lang);
  const kw = isSql ? SQL_KW : GEN_KW;
  const comment = isSql ? '--[^\\n]*' : lang && /py/i.test(lang) ? '#[^\\n]*' : '\\/\\/[^\\n]*';
  const re = new RegExp(`('(?:[^'\\\\]|''|\\\\.)*'|"(?:[^"\\\\]|\\\\.)*"|${comment}|\\b[A-Za-z_][A-Za-z_0-9]*\\b|\\b\\d+(?:\\.\\d+)?\\b)`);
  return String(code ?? '')
    .split(re)
    .map((tok, i) => {
      if (i % 2 === 0) return esc(tok);
      if (tok[0] === "'" || tok[0] === '"') return `<span class="tk-str">${esc(tok)}</span>`;
      if (tok.startsWith('--') || tok[0] === '#' || tok.startsWith('//')) return `<span class="tk-com">${esc(tok)}</span>`;
      if (/^\d/.test(tok)) return `<span class="tk-num">${tok}</span>`;
      if (kw.has(isSql ? tok.toUpperCase() : tok)) return `<span class="tk-kw">${esc(tok)}</span>`;
      return esc(tok);
    })
    .join('');
}

export function codeBlock(code, lang, label) {
  return `<div class="code"><div class="code-lang">${esc(label || lang || 'code')}</div><pre><code>${highlight(code, lang)}</code></pre></div>`;
}

export function outputBlock(output) {
  return `<div class="code output"><div class="code-lang">실행 결과</div><pre>${esc(output)}</pre></div>`;
}

function cell(v) {
  return v === null || v === undefined ? '<span class="null">NULL</span>' : esc(v);
}

/** { name?, headers, rows, wrap? } → 릴레이션 표 (wrap: 긴 글을 줄바꿈하는 설명 표) */
export function tableHtml(t) {
  const title = t.name || t.caption;
  return `<div class="rel${t.wrap ? ' wrap' : ''}">${title ? `<div class="rel-name">${esc(title)}</div>` : ''}
    <div class="rel-scroll"><table>
      <thead><tr>${(t.headers || []).map((x) => `<th>${esc(x)}</th>`).join('')}</tr></thead>
      <tbody>${(t.rows || []).map((r) => `<tr>${r.map((v) => `<td>${cell(v)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div></div>`;
}

/** 요약 노트 블록 렌더러: h, p, list, code, table, tip, warn */
export function renderBlocks(blocks = []) {
  return blocks
    .map((b) => {
      switch (b.type) {
        case 'h': return `<h3 class="nb-h">${inline(b.text)}</h3>`;
        case 'p': return `<p class="nb-p">${inline(b.text)}</p>`;
        case 'list': {
          const tag = b.ordered ? 'ol' : 'ul';
          return `<${tag} class="nb-list">${(b.items || []).map((i) => `<li>${inline(i)}</li>`).join('')}</${tag}>`;
        }
        case 'code': return codeBlock(b.code, b.lang, b.caption);
        case 'table': return tableHtml(b);
        case 'tip': return `<div class="callout tip"><span class="callout-icon">💡</span><div>${inline(b.text)}</div></div>`;
        case 'warn': return `<div class="callout warn"><span class="callout-icon">⚠️</span><div><b>시험 주의</b> ${inline(b.text)}</div></div>`;
        default: return '';
      }
    })
    .join('');
}

let toastTimer;
export function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    document.body.append(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}
