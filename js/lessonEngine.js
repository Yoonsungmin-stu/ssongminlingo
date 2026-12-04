// 문제 렌더링 + 채점.
// renderQuestion(q, el, ctx) → { canCheck(), check(): Promise<{correct, invalid?}>, answerText(), answerLang?, disable() }
// ctx: { onChange(), submit(), setFooter(visible) }
import { esc, inline, codeBlock, outputBlock, tableHtml, highlight, shuffle } from './ui.js';
import { renderCodeQuestion } from './codePractice.js';

export const TYPE_LABEL = {
  mcq: '객관식',
  predict: '결과 예측',
  tf: '참 / 거짓',
  fill: '빈칸 채우기',
  order: '순서 맞추기',
  essay: '서술형',
  code: 'SQL 작성',
};

const BLANK = /_{3,}/g;

/** 문제 공통 부분: 유형, 지문, 코드, 실행 결과, 릴레이션 표 */
export function commonHtml(q, { code = true } = {}) {
  let html = `<div class="q-type">${esc(TYPE_LABEL[q.type] || q.type)}</div><h2 class="q-prompt">${inline(q.prompt)}</h2>`;
  if (q.tables) html += q.tables.map(tableHtml).join('');
  if (code && q.code) html += codeBlock(q.code, q.lang);
  if (q.output) html += outputBlock(q.output);
  return html;
}

export function renderQuestion(q, el, ctx) {
  const r = RENDERERS[q.type];
  if (!r) {
    el.innerHTML = `<div class="empty">알 수 없는 문제 유형: ${esc(q.type)}</div>`;
    return { canCheck: () => true, check: async () => ({ correct: true }), answerText: () => '', disable() {} };
  }
  return r(q, el, ctx);
}

// ---------- mcq / predict ----------
function choiceQ(q, el, ctx) {
  const mono = q.type === 'predict';
  el.innerHTML = commonHtml(q) + `<div class="choices">${q.choices
    .map((c, i) => `<button class="choice" data-i="${i}"><span class="key">${i + 1}</span><span>${mono ? `<pre>${esc(c)}</pre>` : inline(c)}</span></button>`)
    .join('')}</div>`;
  let sel = null;
  const btns = [...el.querySelectorAll('.choice')];
  btns.forEach((b) => (b.onclick = () => {
    sel = Number(b.dataset.i);
    btns.forEach((x) => x.classList.toggle('sel', x === b));
    ctx.onChange();
  }));
  return {
    canCheck: () => sel !== null,
    async check() {
      const correct = sel === q.answer;
      btns.forEach((b, i) => {
        b.classList.remove('sel');
        if (i === q.answer) b.classList.add('right');
        else if (i === sel) b.classList.add('wrong');
      });
      return { correct };
    },
    answerText: () => q.choices[q.answer],
    answerLang: mono ? 'text' : null,
    disable: () => btns.forEach((b) => (b.disabled = true)),
  };
}

// ---------- tf ----------
function tfQ(q, el, ctx) {
  el.innerHTML = commonHtml(q) + `<div class="tf">
    <button class="choice" data-v="true"><span class="big">⭕</span>참</button>
    <button class="choice" data-v="false"><span class="big">❌</span>거짓</button></div>`;
  let sel = null;
  const btns = [...el.querySelectorAll('.choice')];
  btns.forEach((b) => (b.onclick = () => {
    sel = b.dataset.v === 'true';
    btns.forEach((x) => x.classList.toggle('sel', x === b));
    ctx.onChange();
  }));
  return {
    canCheck: () => sel !== null,
    async check() {
      const correct = sel === q.answer;
      btns.forEach((b) => {
        const v = b.dataset.v === 'true';
        b.classList.remove('sel');
        if (v === q.answer) b.classList.add('right');
        else if (v === sel) b.classList.add('wrong');
      });
      return { correct };
    },
    answerText: () => (q.answer ? '⭕ 참' : '❌ 거짓'),
    disable: () => btns.forEach((b) => (b.disabled = true)),
  };
}

// ---------- fill ----------
export function normalizeAnswer(s, ignoreCase, ignoreSpaces = false) {
  let v = String(s ?? '').trim().replace(/\s+/g, ' ').replace(/\s*([(),;=<>])\s*/g, '$1').replace(/;+$/, '');
  if (ignoreSpaces) v = v.replace(/\s+/g, ''); // 한국어 답: "탐색 및 전처리" = "탐색및전처리"
  if (ignoreCase) v = v.toLowerCase();
  return v;
}

function fillQ(q, el, ctx) {
  const answers = Array.isArray(q.answer) ? q.answer : [q.answer];
  const acc = answers.map((a, i) => {
    let extra = [];
    if (q.acceptableAnswers) extra = answers.length === 1 && !Array.isArray(q.acceptableAnswers[0]) ? q.acceptableAnswers : q.acceptableAnswers[i] || [];
    return [a, ...extra];
  });
  const ignoreCase = q.ignoreCase ?? /sql/i.test(q.lang || 'sql');
  const inp = (i) => `<input class="blank" data-i="${i}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="빈칸 ${i + 1}">`;

  const codeHasBlank = q.code && q.code.match(BLANK);
  const promptHasBlank = !codeHasBlank && q.prompt.match(BLANK);
  let html;
  if (codeHasBlank) {
    let n = 0;
    const parts = q.code.split(BLANK).map((seg) => highlight(seg, q.lang));
    const body = parts.reduce((out, seg, i) => out + seg + (i < parts.length - 1 ? inp(n++) : ''), '');
    html = commonHtml(q, { code: false }).replace(/<div class="code output">|$/, (m) =>
      `<div class="code"><div class="code-lang">${esc(q.lang || 'code')}</div><pre><code>${body}</code></pre></div>${m}`);
  } else if (promptHasBlank) {
    let n = 0;
    const promptHtml = q.prompt.split(BLANK).map(inline).reduce((out, seg, i, arr) => out + seg + (i < arr.length - 1 ? inp(n++) : ''), '');
    html = commonHtml(q).replace(/<h2 class="q-prompt">[\s\S]*?<\/h2>/, `<h2 class="q-prompt">${promptHtml}</h2>`);
  } else {
    html = commonHtml(q) + `<input class="fill-input" data-i="0" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="정답 입력">`;
  }
  el.innerHTML = html;
  const inputs = [...el.querySelectorAll('[data-i]')].filter((x) => x.tagName === 'INPUT');
  inputs.forEach((x, k) => {
    x.oninput = () => {
      if (x.classList.contains('blank')) x.style.width = Math.max(7, x.value.length + 2) + 'ch';
      ctx.onChange();
    };
    x.onkeydown = (e) => {
      if (e.key !== 'Enter' || e.isComposing) return;
      e.preventDefault();
      if (inputs[k + 1]) inputs[k + 1].focus();
      else ctx.submit();
    };
  });
  setTimeout(() => inputs[0]?.focus({ preventScroll: true }), 50);
  return {
    canCheck: () => inputs.every((x) => x.value.trim() !== ''),
    async check() {
      let all = true;
      inputs.forEach((x, i) => {
        const ok = (acc[i] || []).some((a) => normalizeAnswer(a, ignoreCase, q.ignoreSpaces) === normalizeAnswer(x.value, ignoreCase, q.ignoreSpaces));
        x.classList.add(ok ? 'right' : 'wrong');
        all = all && ok;
      });
      return { correct: all };
    },
    answerText: () => answers.join('  /  '),
    answerLang: q.lang || 'sql',
    disable: () => inputs.forEach((x) => (x.readOnly = true)),
  };
}

// ---------- order ----------
function orderQ(q, el, ctx) {
  const lines = q.lines;
  let pool = shuffle(lines.map((_, i) => i));
  if (lines.length > 1) {
    let guard = 0;
    while (pool.every((v, i) => lines[v] === lines[i]) && guard++ < 20) pool = shuffle(pool);
  }
  const picked = [];
  el.innerHTML = commonHtml(q) + `<div class="order-answer"></div><div class="order-pool"></div>`;
  const ansEl = el.querySelector('.order-answer');
  const poolEl = el.querySelector('.order-pool');
  let locked = false;
  const chip = (i, extra = '') => `<button class="line-chip ${extra}" data-i="${i}">${highlight(lines[i], q.lang)}</button>`;
  const render = () => {
    ansEl.innerHTML = picked.map((i, k) => chip(i).replace('">', `"><span class="no">${k + 1}</span>`)).join('');
    poolEl.innerHTML = pool.map((i) => chip(i, picked.includes(i) ? 'used' : '')).join('');
    ansEl.querySelectorAll('.line-chip').forEach((b) => (b.onclick = () => {
      if (locked) return;
      picked.splice(picked.indexOf(Number(b.dataset.i)), 1);
      render();
      ctx.onChange();
    }));
    poolEl.querySelectorAll('.line-chip:not(.used)').forEach((b) => (b.onclick = () => {
      if (locked) return;
      picked.push(Number(b.dataset.i));
      render();
      ctx.onChange();
    }));
  };
  render();
  return {
    canCheck: () => picked.length === lines.length,
    async check() {
      const correct = picked.every((li, k) => lines[li] === lines[k]);
      ansEl.classList.add(correct ? 'right' : 'wrong');
      return { correct };
    },
    answerText: () => lines.join('\n'),
    answerLang: q.lang || 'sql',
    disable: () => { locked = true; },
  };
}

// ---------- essay (자기 채점) ----------
function essayQ(q, el, ctx) {
  el.innerHTML = commonHtml(q) + `<textarea class="essay" rows="6" placeholder="생각나는 대로 적어 보세요. 다 쓴 뒤 모범답안과 비교해 스스로 채점해요."></textarea><div class="essay-review"></div>`;
  const ta = el.querySelector('textarea');
  const rev = el.querySelector('.essay-review');
  ta.oninput = () => ctx.onChange();
  const keywords = q.keywords || [];
  return {
    canCheck: () => ta.value.trim().length > 0,
    check() {
      ta.readOnly = true;
      const text = ta.value.toLowerCase().replace(/\s+/g, '');
      const chips = keywords.map((k) => {
        const alts = k.split('|').map((s) => s.trim()).filter(Boolean);
        const hit = alts.some((a) => text.includes(a.toLowerCase().replace(/\s+/g, '')));
        return `<span class="kw ${hit ? 'hit' : ''}">${hit ? '✓ ' : ''}${esc(alts.join(' / '))}</span>`;
      });
      const hits = chips.filter((c) => c.includes('kw hit')).length;
      rev.innerHTML = `<h4>모범답안</h4><div class="model-answer">${inline(q.answer)}</div>
        ${keywords.length ? `<h4>핵심 키워드 <span class="muted">(${hits}/${keywords.length}개 포함)</span></h4><div class="kw-chips">${chips.join('')}</div>` : ''}
        <h4>내 답안은 어땠나요?</h4>
        <div class="self-grade"><button class="btn danger" data-g="0">❌ 부족했어요</button><button class="btn primary" data-g="1">⭕ 맞았어요</button></div>`;
      ctx.setFooter(false);
      rev.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return new Promise((resolve) => {
        rev.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => {
          rev.querySelector('.self-grade').remove();
          ctx.setFooter(true);
          resolve({ correct: b.dataset.g === '1', selfGraded: true });
        }));
      });
    },
    answerText: () => '',
    disable: () => { ta.readOnly = true; },
  };
}

const RENDERERS = {
  mcq: choiceQ,
  predict: choiceQ,
  tf: tfQ,
  fill: fillQ,
  order: orderQ,
  essay: essayQ,
  code: (q, el, ctx) => renderCodeQuestion(q, el, ctx, commonHtml(q)),
};
