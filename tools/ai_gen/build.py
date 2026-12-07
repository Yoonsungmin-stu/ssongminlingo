"""인공지능 입문 기말 암기 빌드: items.py → items.json + data/lessons/chAI-*.js + REPORT.md

사용: py tools/ai_gen/build.py
- 항목마다 여러 형태의 문제(설명→용어, 용어→설명, 빈칸, 참/거짓, 순서, 예시, 결과 예측, 코드, 서술형)를 만들고
- AI.1~8(주제별) → AI.R1~4(두 주제씩 섞어서) → AI.M1~3(전 범위 모의고사) → AI.H1~5(실전, 중상)
  → AI.F1~3(최종 점검: 한 회에 77개 항목을 모두 묻는다) 순서로 배치한다.
- 같은 문제는 두 번 나오지 않는다 (서술형만 모의고사마다 질문을 바꿔 다시 출제).
- 마지막에 검사하고, 하나라도 어긋나면 종료 코드 1.
"""
import hashlib
import json
import os
import random
import re
import sys
import zipfile
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'data', 'lessons')
DOCX = os.path.join(ROOT, 'materials', 'ai', '인공지능_입문_기말.docx')
sys.path.insert(0, HERE)
from items import ITEMS, TOPICS, FIXES, DIFFS  # noqa: E402
from hard import Hard, FORM_LABEL_HARD  # noqa: E402
from final import Final  # noqa: E402

SEED = 20261205
TOPIC_SIZE = 30
REVIEW_SIZE = 25
MOCK_SIZE = 30
REVIEWS = [(1, 2), (3, 4), (5, 6), (7, 8)]
MOCKS = 3
MIN_TIMES = 5
MIN_FORMS = 3

FORM_LABEL = {
    'd2t': '① 설명→용어', 't2d': '② 용어→설명', 'fill': '③ 빈칸', 'tf': '④ 참/거짓', 'order': '⑤ 순서',
    'order-mcq': '⑤ 순서(객관식)', 'example': '예시 짝', 'list': '목록', 'predict': '결과 예측', 'code': '코드', 'essay': '서술형',
    **FORM_LABEL_HARD,
}
TOPIC_FORM_ORDER = ['d2t', 't2d', 'example', 'list', 'order-mcq', 'code', 'predict', 'fill', 'tf', 'order', 'essay']

BY_ID = {it['id']: it for it in ITEMS}


# ---------------------------------------------------------------- 문제 만들기
def explanation(it, extra=None):
    text = f"정리본: {it['fact']}"
    if extra:
        text = f'{extra} · {text}'
    if it.get('note'):
        text += f" · 강의자료 보충: {it['note']}"
    return f"{text} ({it['slide']})"


def facts_of(item_id):
    it = BY_ID[item_id]
    if it['facts']:
        return [(item_id, f) for f in it['facts']]
    return [(item_id, {'term': it['term'], 'desc': it['fact'].split(': ', 1)[-1], 'ans': [it['term']]})]


def blank(desc, key):
    i = desc.find(key)
    return desc[:i] + '___' + desc[i + len(key):]


def auto_variants(it):
    """facts에서 ①②③④ 문제를 자동으로 만든다"""
    out = []
    for f in it['facts']:
        others = [(it['id'], g) for g in it['facts'] if g is not f]
        for cid in it.get('confuse', []):
            others += facts_of(cid)
        seen_t, seen_d = {f['term']}, {f['desc']}
        terms, descs, partners = [], [], []
        for _, g in others:
            if g['term'] not in seen_t:
                seen_t.add(g['term'])
                terms.append(g['term'])
                partners.append(g['term'])
            if g['desc'] not in seen_d:
                seen_d.add(g['desc'])
                descs.append(g['desc'])
        if len(terms) >= 3:
            out.append({'form': 'd2t', 'type': 'mcq', 'prompt': f"다음 설명에 해당하는 것은?\n“{f['desc']}”", 'correct': f['term'], 'wrong': terms[:3]})
        if len(descs) >= 3:
            out.append({'form': 't2d', 'type': 'mcq', 'prompt': f"**{f['term']}**에 대한 설명으로 옳은 것은?", 'correct': f['desc'], 'wrong': descs[:3]})
        if f.get('key') and f['key'] in f['desc']:
            out.append({'form': 'fill', 'type': 'fill', 'prompt': f"빈칸을 채우세요.\n**{f['term']}**: {blank(f['desc'], f['key'])}",
                        'answer': f['key'], 'acceptableAnswers': f.get('keyalts', [])})
        out.append({'form': 'fill', 'type': 'fill', 'prompt': f"___ : {f['desc']}\n(빈칸에 들어갈 용어)", 'answer': f['ans'][0], 'acceptableAnswers': f['ans'][1:]})
        out.append({'form': 'tf', 'type': 'tf', 'prompt': f"**{f['term']}**: {f['desc']}", 'answer': True})
        for p in partners[:2]:
            out.append({'form': 'tf', 'type': 'tf', 'prompt': f"**{p}**: {f['desc']}", 'answer': False,
                        'explain': f"거짓 — 이 설명은 {f['term']}이다. {p}과(와) 헷갈리지 말 것."})
    return out


def variants(it):
    vs = auto_variants(it) + [dict(v) for v in it.get('extra', [])]
    for v in vs:
        v['concept'] = it['id']
        v['explanation'] = explanation(it, v.pop('explain', None))
        if v['type'] == 'fill':
            v['ignoreSpaces'] = True
            v['ignoreCase'] = True
    return vs


def vkey(v):
    return json.dumps([v['type'], v['prompt'], v.get('code', ''), v.get('correct', v.get('answer')), v.get('lines')], ensure_ascii=False)


# ---------------------------------------------------------------- 배치
def fam(f):
    return 'order' if f.startswith('order') else f


def tfkind(v):
    """참/거짓 문제는 단원 안에서 참과 거짓이 고르게 섞이도록 따로 센다"""
    return f"tf-{v['answer']}" if v['type'] == 'tf' else '-'


class Pool:
    def __init__(self):
        self.vs = {it['id']: variants(it) for it in ITEMS}
        self.used = set()
        self.count = Counter()
        self.forms = defaultdict(Counter)

    def take(self, iid, prefer=None, avoid=(), unit_fc=None, allow_essay=False):
        """항목 iid의 아직 안 쓴 문제 하나. 이 항목에 이미 낸 형태(avoid)는 피하고,
        단원 안에서 적게 나온 형태(unit_fc)를 먼저 골라 한 단원이 한 형태로 쏠리지 않게 한다."""
        cands = [v for v in self.vs[iid] if vkey(v) not in self.used and (allow_essay or v['form'] != 'essay')]
        if not cands:
            return None
        rank = {f: i for i, f in enumerate(prefer or TOPIC_FORM_ORDER)}
        ufc = unit_fc if unit_fc is not None else Counter()
        cands.sort(key=lambda v: (v['form'] in avoid, ufc[fam(v['form'])], ufc[tfkind(v)], self.forms[iid][v['form']], rank.get(v['form'], 99)))
        v = cands[0]
        self.used.add(vkey(v))
        self.count[iid] += 1
        self.forms[iid][v['form']] += 1
        if unit_fc is not None:
            unit_fc[fam(v['form'])] += 1
            unit_fc[tfkind(v)] += 1
        return v

    def take_form(self, iid, form, unit_fc):
        v = next(v for v in self.vs[iid] if v['form'] == form and vkey(v) not in self.used)
        self.used.add(vkey(v))
        self.count[iid] += 1
        self.forms[iid][form] += 1
        unit_fc[fam(form)] += 1
        unit_fc[tfkind(v)] += 1
        return v

    def left(self, iid, allow_essay=False):
        return sum(1 for v in self.vs[iid] if vkey(v) not in self.used and (allow_essay or v['form'] != 'essay'))

    def essay(self, iid, k):
        es = [v for v in self.vs[iid] if v['form'] == 'essay']
        v = es[k]
        self.used.add(vkey(v))
        self.count[iid] += 1
        self.forms[iid]['essay'] += 1
        return v


def no_adjacent(qs, rng):
    """같은 항목이 연달아 나오지 않게"""
    for _ in range(200):
        bad = [i for i in range(1, len(qs)) if qs[i]['concept'] == qs[i - 1]['concept']]
        if not bad:
            return qs
        i = bad[0]
        j = rng.randrange(len(qs))
        qs[i], qs[j] = qs[j], qs[i]
    return qs


def topic_unit(pool, t, rng):
    ids = [it['id'] for it in ITEMS if it['topic'] == t]
    qs = []
    for iid in ids:  # 서술형은 주제 단원에서 한 번
        if any(v['form'] == 'essay' for v in pool.vs[iid]):
            qs.append(pool.essay(iid, 0))
    unit_forms = defaultdict(set)
    ufc = Counter()
    while len(qs) < TOPIC_SIZE:
        progressed = False
        for iid in sorted(ids, key=lambda i: pool.count[i]):
            if len(qs) >= TOPIC_SIZE:
                break
            v = pool.take(iid, avoid=unit_forms[iid], unit_fc=ufc)
            if v:
                unit_forms[iid].add(v['form'])
                qs.append(v)
                progressed = True
        if not progressed:
            break
    # 쉬운 것부터 세 묶음: 고르기(설명↔용어·예시) → 빈칸·목록·코드 → 참/거짓·순서, 묶음 안에서는 섞는다
    stage = {'d2t': 0, 't2d': 0, 'example': 0, 'list': 1, 'order-mcq': 1, 'code': 1, 'predict': 1, 'fill': 1, 'tf': 2, 'order': 2}
    qs.sort(key=lambda v: (stage.get(v['form'], 3), rng.random()))
    essays = [q for q in qs if q['form'] == 'essay']
    body = no_adjacent([q for q in qs if q['form'] != 'essay'], rng)
    return body + essays


def greedy_pick(pool, ids, n, rng, avoid_forms=None, extra_filter=None, unit_fc=None, prefer=None):
    qs = []
    for _ in range(n):
        cands = [i for i in ids if pool.left(i) and (not extra_filter or extra_filter(i))]
        if not cands:
            break
        rng.shuffle(cands)
        iid = min(cands, key=lambda i: (pool.count[i], -pool.left(i)))
        prev = avoid_forms(iid) if avoid_forms else ()
        v = pool.take(iid, prefer=prefer or ['code', 'example', 'predict', 'order', 'd2t', 't2d', 'fill', 'tf', 'order-mcq', 'list'], avoid=prev, unit_fc=unit_fc)
        qs.append(v)
    return qs


def build_units():
    rng = random.Random(SEED)
    pool = Pool()
    units = []
    # 모의고사마다 코드를 보여 주는 문제 하나씩은 미리 떼어 둔다 (주제 단원이 다 써 버리지 않게)
    code_items = [it['id'] for it in ITEMS if sum(v['form'] == 'code' for v in pool.vs[it['id']]) >= 2]
    rng.shuffle(code_items)
    reserved = [pool.take_form(iid, 'code', Counter()) for iid in code_items[:MOCKS]]
    topic_forms = defaultdict(set)
    for t in sorted(TOPICS):
        qs = topic_unit(pool, t, rng)
        for q in qs:
            topic_forms[q['concept']].add(q['form'])
        units.append((f'AI.{t}', qs))
    for k, (a, b) in enumerate(REVIEWS, 1):
        ids = [it['id'] for it in ITEMS if it['topic'] in (a, b)]
        qs = greedy_pick(pool, ids, REVIEW_SIZE, rng, avoid_forms=lambda i: topic_forms[i], unit_fc=Counter())
        units.append((f'AI.R{k}', no_adjacent(qs, rng)))
    essay_ids = [it['id'] for it in ITEMS if any(v['form'] == 'essay' for v in pool.vs[it['id']])]
    code_ids = [it['id'] for it in ITEMS if it['topic'] == 8]
    mock_forms = defaultdict(set)
    for m in range(1, MOCKS + 1):
        essays = [pool.essay(i, m) for i in essay_ids]
        qs = []
        ufc = Counter()
        # 코드 문제 3개 이상(그중 코드를 보여 주는 문제 1개 이상), 모든 주제 1개 이상
        qs.append(reserved[m - 1])
        ufc['code'] += 1
        qs += greedy_pick(pool, code_ids, 2, rng, avoid_forms=lambda i: mock_forms[i], unit_fc=ufc)
        for t in sorted(TOPICS):
            if not any(BY_ID[q['concept']]['topic'] == t for q in qs):
                qs += greedy_pick(pool, [it['id'] for it in ITEMS if it['topic'] == t], 1, rng, avoid_forms=lambda i: mock_forms[i], unit_fc=ufc)
        all_ids = [it['id'] for it in ITEMS]
        qs += greedy_pick(pool, all_ids, MOCK_SIZE - len(essays) - len(qs), rng, avoid_forms=lambda i: mock_forms[i], unit_fc=ufc)
        for q in qs:
            mock_forms[q['concept']].add(q['form'])
        units.append((f'AI.M{m}', no_adjacent(qs, rng) + essays))
    # 실전 모의고사(중상): 위 단원을 다 만든 뒤 따로 만든다 → 위 단원의 문제는 그대로
    hard = Hard(ITEMS, BY_ID, variants, explanation, pool, vkey)
    units += hard.build(no_adjacent)
    # 최종 점검 모의고사: 실전 모의고사에서 정답으로 쓴 문장은 다시 정답으로 쓰지 않는다
    units += Final(hard, ITEMS, BY_ID, pool, vkey, explanation).build(no_adjacent)
    return units, pool


# ---------------------------------------------------------------- 정답 위치 섞기, id
def qid(q):
    key = json.dumps([q['type'], q['prompt'], q.get('code', ''), sorted(q.get('choices') or []), q.get('lines'),
                      q['choices'][q['answer']] if q.get('choices') else q.get('answer')], ensure_ascii=False, sort_keys=True)
    return hashlib.sha1(key.encode('utf-8')).hexdigest()[:10]


def wrap_code(code, width=40):
    """모바일에서 가로 스크롤 없이 보이도록 긴 줄을 키워드 인자 앞에서 줄바꿈."""
    out = []
    for line in code.split('\n'):
        if len(line) > width:
            line = re.sub(r', (?=\w+=)', ',\n    ', line)
        out.append(line)
    return '\n'.join(out)


def finalize(units):
    rng = random.Random(SEED + 1)
    out = []
    for uid, qs in units:
        slots = []
        fin = []
        for v in qs:
            q = {k: v[k] for k in v if k not in ('form', 'correct', 'wrong', 'fixed', '_items')}
            if q.get('code') and q.get('lang') != 'text':
                q['code'] = wrap_code(q['code'])
            if v['type'] in ('mcq', 'predict'):
                if v.get('fixed'):
                    choices = sorted([v['correct']] + v['wrong'])
                else:
                    if not slots:
                        slots = [0, 1, 2, 3]
                        rng.shuffle(slots)
                    pos = slots.pop()
                    wrong = list(v['wrong'])
                    rng.shuffle(wrong)
                    choices = wrong[:pos] + [v['correct']] + wrong[pos:]
                q['choices'] = choices
                q['answer'] = choices.index(v['correct'])
            q['id'] = qid(q)
            q['_form'] = v['form']
            q['_items'] = set(v.get('_items') or []) | {v['concept']}
            fin.append(q)
        out.append((uid, fin))
    return out


# ---------------------------------------------------------------- 노트
def topic_notes(t):
    its = [it for it in ITEMS if it['topic'] == t]
    def body(it):  # "데이터: 단순 수집한 원시자료" → 용어 칸과 겹치는 앞부분은 뺀다
        head, sep, rest = it['fact'].partition(': ')
        return rest if sep and len(head) <= 40 and norm(head)[:4] == norm(it['term'])[:4] else it['fact']
    rows = [[it['term'], body(it)] for it in its if it['kind'] in ('정의', '비교', '코드', '예시')]
    blocks = [{'type': 'p', 'text': f'정리본의 **{TOPICS[t]}** 부분이에요. 표를 한 번 읽고 문제로 외워요. 같은 내용을 여러 방향에서 물어봐요.'}]
    if rows:
        blocks.append({'type': 'table', 'headers': ['용어', '외울 내용 (정리본)'], 'rows': rows, 'wrap': True})
    for it in its:
        if it['kind'] == '순서':
            steps = re.split(r'\s*(?:→|->)\s*', it['fact'].split(': ', 1)[-1])
            blocks.append({'type': 'h', 'text': it['term']})
            blocks.append({'type': 'list', 'ordered': True, 'items': steps})
        elif it['kind'] == '목록':
            blocks.append({'type': 'h', 'text': it['term']})
            if ' / ' in it['fact']:
                parts = re.split(r'\s*/\s*', it['fact'])
            else:  # "데이터의 문제 3가지: 편향, 부정확성, 무관한 데이터" → 항목별로
                head, _, rest = it['fact'].partition(': ')
                parts = [p.strip() for p in re.split(r',\s*(?![^()]*\))', rest or head)]
            blocks.append({'type': 'list', 'items': parts})
        elif it['kind'] == '서술형':
            blocks.append({'type': 'h', 'text': it['term']})
            blocks.append({'type': 'p', 'text': f"모범답안: {it['fact']}"})
    pairs = {1: '상관관계 ↔ 인과관계, 데이터 ↔ 정보', 2: 'T(작업) ↔ P(성능척도) ↔ E(경험), 명시적 프로그래밍 ↔ 머신러닝',
             3: 'MAE(오차값의 평균) ↔ MSE(오차제곱의 평균), 최적화 ↔ 경사하강법', 4: '지도 ↔ 비지도 ↔ 강화, 회귀(연속적인 숫자) ↔ 분류(클래스)',
             5: 'AND(하나라도 0이면 0) ↔ OR(하나라도 1이면 1) ↔ XOR(다르면 1)', 6: 'R-CNN(실시간 어려움) ↔ YOLO(실시간), 커널 ↔ 풀링, 객체 탐지 ↔ 객체 분할',
             7: '1:n ↔ n:1 ↔ n:m, DNN(1차원) ↔ CNN(2차원), FFNN(한 방향) ↔ RNN(순환)', 8: 'softmax(여러 개 중 하나) ↔ sigmoid(둘 중 하나), batch_size ↔ epochs'}
    blocks.append({'type': 'warn', 'text': f'헷갈리기 쉬운 짝: {pairs[t]}'})
    return [{'title': f'{t}. {TOPICS[t]}', 'blocks': blocks}]


def unit_meta(uid):
    tail = uid.split('.', 1)[1]
    if tail.isdigit():
        t = int(tail)
        return f'{t}. {TOPICS[t]}', '🧠', topic_notes(t)
    if tail.startswith('R'):
        a, b = REVIEWS[int(tail[1:]) - 1]
        return f'섞어서 복습 {tail[1:]} ({a}·{b}단원)', '🔁', [{'title': f'섞어서 복습: {a}·{b}단원', 'blocks': [
            {'type': 'p', 'text': f'{a}. {TOPICS[a]} + {b}. {TOPICS[b]}'},
            {'type': 'tip', 'text': '앞 단원에서 본 항목을 다른 방향에서 물어요. 용어를 봤으면 이번엔 설명으로, 객관식이었으면 빈칸으로.'}]}]
    if tail.startswith('H'):
        n = tail[1:]
        return f'실전 모의고사 {n} (중상)', '🔥', [{'title': f'실전 모의고사 {n} (중상)', 'blocks': [
            {'type': 'p', 'text': '전 범위 30문제, 난이도 중상: 옳지 않은 것·옳은 것 고르기, ㄱ·ㄴ·ㄷ 모두 고르기, 코드 분석, 상황 적용, 순서 추론, 게이트 조합, 서술형 3개.'},
            {'type': 'tip', 'text': '보기를 하나씩 참/거짓으로 판단한 뒤 고르세요. 헷갈리는 짝끼리 섞여 있어요. 서술형은 지문의 조건(예시·용어)을 지켜 쓰고, 모범답안과 키워드로 스스로 채점해요.'}]}]
    if tail.startswith('F'):
        n = tail[1:]
        return f'최종 점검 모의고사 {n} (전 범위)', '✅', [{'title': f'최종 점검 모의고사 {n} (전 범위)', 'blocks': [
            {'type': 'p', 'text': '시험 직전 마지막 점검: 한 회에 정리본의 77개 항목을 빠짐없이 다 물어봐요. 보기 속 문장까지 합치면 모든 항목이 한 번 이상 나와요.'},
            {'type': 'p', 'text': '용어·설명·빈칸 문제와 옳지 않은 것·옳은 것·ㄱㄴㄷ 고르기, 코드 분석, 게이트, 순서, 상황 적용, 서술형 3개가 섞여 있어요.'},
            {'type': 'tip', 'text': '틀린 문제는 오답노트에 모여요. 세 회를 다 풀고 오답노트만 한 번 더 보면 전 범위 점검 끝!'}]}]
    return f'기말 모의고사 {tail[1:]}', '📝', [{'title': f'기말 모의고사 {tail[1:]}', 'blocks': [
        {'type': 'p', 'text': '전 범위 30문제: 서술형 3개(회귀와 분류의 구분, 명시적 프로그래밍과 머신러닝 차이, 강화학습)와 코드 문제를 포함해요.'},
        {'type': 'tip', 'text': '서술형은 다 쓴 뒤 모범답안과 키워드를 보고 스스로 채점해요.'}]}]


def write_units(final):
    for uid, qs in final:
        title, emoji, notes = unit_meta(uid)
        data = {'title': title, 'emoji': emoji, 'notes': notes, 'questions': [{k: v for k, v in q.items() if not k.startswith('_')} for q in qs]}
        fname = 'ch' + uid.replace('.', '-', 1) + '.js'
        with open(os.path.join(OUT, fname), 'w', encoding='utf-8', newline='\n') as fp:
            fp.write('// 자동 생성: tools/ai_gen/build.py — 직접 고치지 말고 tools/ai_gen/items.py를 고친 뒤 다시 빌드하세요.\n')
            fp.write('export default ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')


# ---------------------------------------------------------------- 검사
def norm(s):
    return re.sub(r'[\s\W_]+', '', str(s)).lower()


def docx_lines():
    if not os.path.exists(DOCX):
        return None
    x = zipfile.ZipFile(DOCX).read('word/document.xml').decode('utf-8')
    lines = []
    for p in re.findall(r'<w:p[ >].*?</w:p>', x, flags=re.S):
        t = ''.join(re.findall(r'<w:t(?: [^>]*)?>([^<]*)</w:t>', p))
        t = t.replace('&gt;', '>').replace('&lt;', '<').replace('&amp;', '&').strip()
        if t:
            lines.append(t)
    return lines


def tokens(s):
    return [w for w in re.findall(r'[가-힣]+|[A-Za-z]+|\d+(?:\.\d+)?', s) if len(w) > 1 or w.isdigit()]


def check(final, pool):
    errs, warn = [], []
    corpus = norm(' '.join(it['fact'] + ' ' + it['term'] for it in ITEMS))
    allq = [(uid, q) for uid, qs in final for q in qs]
    # 1) 항목별 횟수·형태
    cnt, forms = Counter(), defaultdict(set)
    for _, q in allq:
        cnt[q['concept']] += 1
        forms[q['concept']].add(FORM_LABEL[q['_form']].split(' ')[0] if q['_form'] != 'order-mcq' else '⑤')
    for it in ITEMS:
        if cnt[it['id']] < MIN_TIMES:
            errs.append(f"{it['id']} {it['term']}: {cnt[it['id']]}번 출제 (< {MIN_TIMES})")
        if len(forms[it['id']]) < MIN_FORMS:
            errs.append(f"{it['id']} {it['term']}: 형태 {len(forms[it['id']])}가지 (< {MIN_FORMS})")
    # 2) 정리본에 없는 내용: 정답(참인 문장, 빈칸 정답, 순서 줄, 객관식 정답)의 낱말이 정리본에 있는지
    soft = {'다음', '설명', '해당', '것은', '옳은', '대한', '빈칸', '용어', '구조', '한다', '이다', '있다', '본다', '정한다', '고른다', '학습한다', '이동', '같은',
            '뜻이다', '개라는', '이므로', '개다', '쓴다', 'filters', 'strides'}  # 조사·어미, 실제 Keras 인자 이름

    def known(w):  # 조사·어미가 붙은 낱말: 앞 2글자 이상이 정리본에 있으면 통과
        return any(norm(w[:k]) in corpus for k in range(len(w), 1, -1)) if re.match('[가-힣]', w) else norm(w) in corpus
    for uid, q in allq:
        if q['type'] in ('mcq', 'predict'):
            # 옳지 않은 것 고르기는 정답이 일부러 틀린 문장이므로, 나머지(옳은) 보기를 검사한다
            neg = '옳지 **않은**' in q['prompt']
            atoms = [c for i, c in enumerate(q['choices']) if i != q['answer']] if neg else [q['choices'][q['answer']]]
        elif q['type'] == 'fill':
            atoms = q['answer'] if isinstance(q['answer'], list) else [q['answer']]
        elif q['type'] == 'tf':
            atoms = [q['prompt']] if q['answer'] else []
        elif q['type'] == 'order':
            atoms = q['lines']
        else:
            atoms = [q['answer']]
        for a in atoms:
            if q['type'] == 'predict':
                continue  # 게이트·풀링 계산 결과: 정의에서 나온 값
            miss = [w for w in tokens(a) if not known(w) and w not in soft and not re.fullmatch(r'\d+', w)]
            if len(miss) > max(1, len(tokens(a)) // 3):
                errs.append(f"{uid} {q['id']} 정리본에 없는 낱말 {miss}: {a[:60]}")
    # 3) 객관식: 정답이 보기 안에, 보기 중복 없음, 위치 분포
    pos = Counter()
    for uid, q in allq:
        if q['type'] in ('mcq', 'predict'):
            if not (0 <= q['answer'] < len(q['choices'])):
                errs.append(f"{uid} {q['id']} 정답 번호가 보기 밖")
            if len(set(q['choices'])) != len(q['choices']):
                errs.append(f"{uid} {q['id']} 보기 중복 {q['choices']}")
            if len(q['choices']) == 4:
                pos[q['answer']] += 1
    total4 = sum(pos.values())
    for k in range(4):
        if total4 and abs(pos[k] / total4 - 0.25) > 0.05:
            errs.append(f'정답 위치 {k + 1}번 비율 {pos[k] / total4:.0%} (25%±5% 밖)')
    # 4) 완전히 같은 문제
    ids = Counter(q['id'] for _, q in allq)
    for k, n in ids.items():
        if n > 1:
            errs.append(f'같은 문제 {k} {n}번')
    prompts = Counter((q['type'], q['prompt'], q.get('code', ''), tuple(sorted(q.get('choices') or []))) for _, q in allq)
    for k, n in prompts.items():
        if n > 1:
            errs.append(f'같은 지문 {n}번: {k[1][:50]}')
    # 5) 서술형 키워드가 모범답안에 있는지
    for uid, q in allq:
        if q['type'] == 'essay':
            for kw in q['keywords']:
                if not any(norm(a) in norm(q['answer']) for a in kw.split('|')):
                    errs.append(f'{uid} 서술형 키워드 "{kw}"가 모범답안에 없음')
    # 6) 단원 크기
    for uid, qs in final:
        n = len(qs)
        lim = (20, 30) if uid.split('.')[1].isdigit() else (REVIEW_SIZE, REVIEW_SIZE) if 'R' in uid else (35, 45) if 'F' in uid else (MOCK_SIZE, MOCK_SIZE)
        if not lim[0] <= n <= lim[1]:
            errs.append(f'{uid} 문제 수 {n} (기대 {lim[0]}~{lim[1]})')
        kind = uid.split('.')[1][0]
        if kind == 'F':
            missing = {it['id'] for it in ITEMS} - set().union(*(q['_items'] for q in qs))
            if missing:
                errs.append(f'{uid} 한 번도 안 나온 항목 {sorted(missing)}')
        if kind in 'MHF':
            if sum(1 for q in qs if q['type'] == 'essay') != 3:
                errs.append(f'{uid} 서술형이 3개가 아님')
            shown = sum(1 for q in qs if q['_form'] in ('code', 'codeblock', 'codefill'))
            if shown < {'H': 3, 'F': 2}.get(kind, 1) or sum(BY_ID[q['concept']]['topic'] == 8 for q in qs) < 3:
                errs.append(f'{uid} 코드 문제 부족 (코드를 보여 주는 문제, 코드 항목 3개 이상)')
            missing = set(TOPICS) - {BY_ID[q['concept']]['topic'] for q in qs}
            if missing:
                errs.append(f'{uid} 빠진 주제 {sorted(missing)}')
    return errs, warn, cnt, forms, pos


# 내용이 다음 줄에 있는 제목 줄
HEADS = {'회귀와 분류의 구분': 'AI4-07', '명시적 프로그램과 머신러닝 차이': 'AI2-07', '강화학습': 'AI4-08', 'Model.comlile()': 'AI8-08'}


def coverage():
    """정리본 한 줄씩 → 어느 항목에 들어갔는지"""
    lines = docx_lines()
    if lines is None:
        return None
    fixes = {norm(a.split('(')[0]): b for a, b, _ in FIXES}
    rows = []
    skip = {'<서술형 문제 예시>', '<오차줄이기>', '<논리게이트>', '<코드보고 내용알기>', '데이터의 문제 3가지', '오차 크기를 표현 하는 법', '예시) 체스'}
    for ln in lines:
        if ln in skip:
            rows.append((ln, '(제목)', ''))
            continue
        if ln in HEADS:
            rows.append((ln, HEADS[ln], '(제목)'))
            continue
        lt = set(norm(w) for w in tokens(ln))
        if not lt:
            continue
        toks = {it['id']: set(norm(w) for w in tokens(it['fact'] + ' ' + it['term'])) for it in ITEMS}
        # 긴 줄은 여러 항목으로 나뉘므로, 겹치는 낱말이 많은 항목부터 최대 4개까지 모아 덮이는 비율을 본다
        chosen, covered = [], set()
        for _ in range(4):
            iid = max(toks, key=lambda i: len((lt - covered) & toks[i]))
            gain = (lt - covered) & toks[iid]
            if len(gain) < 2 and chosen:
                break
            chosen.append(iid)
            covered |= gain
        score = len(covered) / len(lt)
        rows.append((ln, ', '.join(chosen) if score >= 0.6 else '❌ 없음', f'{score:.0%}'))
    return rows


def report(final, pool, errs, cnt, forms, pos, cov):
    L = ['# 인공지능 입문 기말 암기 — 빌드 보고서', '', '`py tools/ai_gen/build.py`가 만든다. 직접 고치지 말 것.', '']
    L += ['## 주제별 항목 수와 문제 수', '', '| 주제 | 항목 | 주제 단원 문제 | 전체 출제 횟수 |', '|---|---|---|---|']
    for t in sorted(TOPICS):
        ids = [it['id'] for it in ITEMS if it['topic'] == t]
        tu = dict(final)[f'AI.{t}']
        L.append(f'| {t}. {TOPICS[t]} | {len(ids)} | {len(tu)} | {sum(cnt[i] for i in ids)} |')
    total = sum(len(qs) for _, qs in final)
    L.append(f'| **합계** | **{len(ITEMS)}** | | **{total}** |')
    L += ['', '## 단원별 문제 수', '', '| 단원 | 문제 | 형태 |', '|---|---|---|']
    for uid, qs in final:
        fc = Counter(FORM_LABEL[q['_form']] for q in qs)
        L.append(f"| {uid} | {len(qs)} | {', '.join(f'{k} {v}' for k, v in fc.most_common())} |")
    L += ['', '## 유형 분포 (전체)', '', '| 형태 | 문제 수 |', '|---|---|']
    fc = Counter(FORM_LABEL[q['_form']] for _, qs in final for q in qs)
    for k, v in sorted(fc.items()):
        L.append(f'| {k} | {v} |')
    tc = Counter(q['type'] for _, qs in final for q in qs)
    L += ['', '앱 문제 유형: ' + ', '.join(f'{k} {v}' for k, v in tc.most_common())]
    t4 = sum(pos.values())
    L += ['', '4지선다 정답 위치: ' + ', '.join(f'{k + 1}번 {pos[k]}({pos[k] / t4:.0%})' for k in range(4))]
    L += ['', '## 항목별 출제 횟수', '', '| id | 항목 | 종류 | 횟수 | 형태 |', '|---|---|---|---|---|']
    for it in ITEMS:
        L.append(f"| {it['id']} | {it['term']} | {it['kind']} | {cnt[it['id']]} | {' '.join(sorted(forms[it['id']]))} |")
    L += ['', '## 검사', '']
    L += [f'- ❌ {e}' for e in errs] or ['- ✅ 모든 항목 5번 이상·3가지 형태 이상, 정답은 정리본 안의 내용, 객관식 정답이 보기 안에 있고 위치가 고르며, 같은 문제 없음']
    L += ['', '## 고친 철자 (정리본 → 강의자료 기준)', '', '| 정리본 | 고친 것 | 근거 |', '|---|---|---|']
    L += [f'| {a} | {b} | {c} |' for a, b, c in FIXES]
    L += ['', '## 정리본과 강의자료가 다른 곳 (고치지 않음)', '', '| 항목 | 정리본 | 강의자료 |', '|---|---|---|']
    L += [f'| {a} | {b} | {c} |' for a, b, c in DIFFS]
    if cov:
        L += ['', '## 정리본 한 줄씩 대조', '', '| # | 정리본 줄 | 항목 | 일치도 |', '|---|---|---|---|']
        for i, (ln, iid, sc) in enumerate(cov, 1):
            L.append(f"| {i} | {ln[:70].replace('|', '/')}{'…' if len(ln) > 70 else ''} | {iid} | {sc} |")
    with open(os.path.join(HERE, 'REPORT.md'), 'w', encoding='utf-8', newline='\n') as fp:
        fp.write('\n'.join(L) + '\n')


def main():
    with open(os.path.join(HERE, 'items.json'), 'w', encoding='utf-8', newline='\n') as fp:
        json.dump([{'id': it['id'], 'topic': TOPICS[it['topic']], 'term': it['term'], 'fact': it['fact'], 'kind': it['kind'], 'slide': it['slide']}
                   for it in ITEMS], fp, ensure_ascii=False, indent=1)
    units, pool = build_units()
    final = finalize(units)
    write_units(final)
    errs, warn, cnt, forms, pos = check(final, pool)
    cov = coverage()
    if cov:
        for ln, iid, sc in cov:
            if iid.startswith('❌'):
                errs.append(f'정리본 줄이 어느 항목에도 없음: {ln[:60]}')
    report(final, pool, errs, cnt, forms, pos, cov)
    print(f'항목 {len(ITEMS)}개, 단원 {len(final)}개, 문제 {sum(len(q) for _, q in final)}개')
    for uid, qs in final:
        print(f'  {uid}: {len(qs)}')
    if errs:
        print(f'\n검사 실패 {len(errs)}건:')
        for e in errs:
            print('  -', e)
        sys.exit(1)
    print('검사 통과 → tools/ai_gen/REPORT.md')


if __name__ == '__main__':
    main()
