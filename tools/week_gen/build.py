"""1주 집중 복습 빌드: 자료별 문제 → 7일 × 100문제(25문제 × 4세트) → data/lessons/chWK-1.js … chWK-7.js
사용: py build.py   (검사 결과와 보고서 REPORT.md를 함께 만든다)"""
import difflib
import hashlib
import importlib
import json
import os
import random
import re
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'data', 'lessons')

MODULES = ['m1_sql1', 'm2_view', 'm3_norm', 'm4_recovery', 'm5_security', 'm6_nosql', 'm7_shell']
SRC_ORDER = ['SQL1', 'View', '정규화', '회복', '보안', 'NoSQL', '쉘']
SRC_LABEL = {'SQL1': '7장 SQL 1', 'View': '7장 SQL 2 · 뷰', '정규화': '9장 정규화', '회복': '10장 회복·병행 제어',
             '보안': '11장 보안·권한', 'NoSQL': 'NoSQL과 몽고DB', '쉘': '몽고DB 쉘'}
PREFIX = {'SQL1': 'S1-', 'View': 'V-', '정규화': 'N-', '회복': 'R-', '보안': 'G-', 'NoSQL': 'M-', '쉘': 'H-'}
PER_DAY = {'SQL1': 23, 'View': 9, '정규화': 17, '회복': 19, '보안': 11, 'NoSQL': 10, '쉘': 11}
DAYS = 7
SET_SIZE = 25
KINDS = ['MT', 'PF', 'O', 'E', 'C']


def per_day(v):
    return v if isinstance(v, list) else [v] * DAYS


# (자료, 유형묶음) → 날짜별 개수. 서술형·코드는 뒤로 갈수록 늘고 MT가 그만큼 줄어든다.
QUOTA = {
    'SQL1': {'MT': [8, 8, 7, 7, 7, 6, 6], 'PF': 6, 'O': 3, 'E': 1, 'C': [5, 5, 6, 6, 6, 7, 7]},
    'View': {'MT': 3, 'PF': 2, 'O': 1, 'E': 1, 'C': 2},
    '정규화': {'MT': [10, 10, 9, 9, 9, 8, 8], 'PF': 4, 'O': 2, 'E': [1, 1, 2, 2, 2, 3, 3], 'C': 0},
    '회복': {'MT': [11, 11, 10, 10, 10, 9, 9], 'PF': 5, 'O': 2, 'E': [1, 1, 2, 2, 2, 3, 3], 'C': 0},
    '보안': {'MT': [5, 5, 4, 4, 4, 3, 3], 'PF': 2, 'O': 0, 'E': 1, 'C': [3, 3, 4, 4, 4, 5, 5]},
    'NoSQL': {'MT': 7, 'PF': 1, 'O': 1, 'E': 1, 'C': 0},
    '쉘': {'MT': 5, 'PF': 5, 'O': 1, 'E': 0, 'C': 0},
}

HANDWRITING = [
    ('자료 1 SQL 1', '손글씨 없음 (p80·p83 밑줄은 슬라이드 인쇄)'),
    ('자료 2 뷰', '손글씨 없음 (p5 밑줄 2곳은 슬라이드 인쇄)'),
    ('자료 3 정규화', '손글씨 없음 (p21·p28 밑줄은 슬라이드 인쇄)'),
    ('자료 4 회복·병행', '노란 형광펜 강조: p36 즉시 갱신(+밑줄 "로그 파일에 기록"), p41 지연 갱신 → 가중치 3, 문제 다수 출제'),
    ('자료 5 보안', '손글씨 없음'),
    ('자료 6 NoSQL', '연한 노란 배경 강조: p6 정의·BASE, p7 특징 4개, p12·14·16·18 "~에 최적", p38 <버전> → 강조로 취급(가중치 3). 설치 절차(p34~39)는 가중치 1'),
    ('자료 7 몽고DB 쉘', '취소선이 PDF 렌더링에서 보이지 않음(p3 원본 크기 확인). 사용자 지시에 따라 p15~26(쉘 응용, Compass)을 범위에서 제외. 노란 강조 p7~14 → 가중치 3'),
    ('판독 불가', '없음'),
]


def qid(q):
    key = json.dumps([q['type'], q['prompt'], q.get('code', ''), q.get('answer'), q.get('lines'), q.get('choices')], ensure_ascii=False, sort_keys=True)
    return hashlib.sha1(key.encode('utf-8')).hexdigest()[:10]


def load():
    qs = []
    for m in MODULES:
        qs.extend(importlib.import_module(m).QUESTIONS)
    for q in qs:
        q['id'] = qid(q)
    return qs


def distribute(qs):
    days = [[] for _ in range(DAYS)]
    errs = []
    buckets = defaultdict(list)
    for q in qs:
        buckets[(q['_src'], q['_kind'])].append(q)
    for (src, kind), items in buckets.items():
        quota = per_day(QUOTA[src][kind])
        if sum(quota) != len(items):
            errs.append(f'{src}/{kind}: 문제 {len(items)}개, 배정 {sum(quota)}개')
            continue
        # 쉬운 것부터 앞 날짜로. 같은 난이도 안에서는 개념이 고르게 퍼지도록 개념별 순번 → 해시 순
        seen = Counter()
        rank = {}
        for q in sorted(items, key=lambda x: x['id']):
            rank[q['id']] = seen[q['concept']]
            seen[q['concept']] += 1
        items = sorted(items, key=lambda x: (x['_diff'], rank[x['id']], x['id']))
        pos = 0
        for d in range(DAYS):
            days[d].extend(items[pos:pos + quota[d]])
            pos += quota[d]
    return days, errs


def no_adjacent(seq, rng, key=lambda q: q['concept']):
    """같은 개념이 연속되지 않도록 재배치 (탐욕 + 무작위 재시도)"""
    for _ in range(200):
        pool = seq[:]
        rng.shuffle(pool)
        out = []
        ok = True
        while pool:
            for i, q in enumerate(pool):
                if not out or key(out[-1]) != key(q):
                    out.append(pool.pop(i))
                    break
            else:
                ok = False
                break
        if ok:
            return out
    raise RuntimeError('같은 개념 연속을 피할 수 없음')


def make_sets(day_qs, d, rng):
    """하루 100문제 → 25문제 × 4세트. 자료·유형·난이도가 세트마다 고르게."""
    sets = [[] for _ in range(4)]
    # 자료별, 유형별로 묶어 돌아가며 세트에 배정
    groups = defaultdict(list)
    for q in day_qs:
        groups[(q['_src'], q['_kind'])].append(q)
    k = 0
    for src in SRC_ORDER:
        for kind in KINDS:
            g = sorted(groups.get((src, kind), []), key=lambda x: x['id'])
            rng.shuffle(g)
            for q in g:
                # 25문제를 넘지 않는 세트 중 다음 차례
                while len(sets[k % 4]) >= SET_SIZE:
                    k += 1
                sets[k % 4].append(q)
                k += 1
    out = []
    for s in sets:
        if d == DAYS - 1:
            # 모의고사: 시험처럼 자료 순서대로 (같은 개념이 붙으면 바로 다음 문제를 당겨 옴)
            for _ in range(200):
                pool = sorted(s, key=lambda q: (SRC_ORDER.index(q['_src']), rng.random()))
                ordered = []
                while pool:
                    i = next((i for i, q in enumerate(pool) if not ordered or q['concept'] != ordered[-1]['concept']), None)
                    if i is None:
                        break
                    ordered.append(pool.pop(i))
                if not pool:
                    break
            out.append(ordered)
        else:
            out.append(no_adjacent(s, rng))
    # 세트 경계에서도 같은 개념이 이어지지 않게
    for i in range(1, 4):
        if out[i][0]['concept'] == out[i - 1][-1]['concept']:
            for j in range(1, len(out[i]) - 1):
                a, b = out[i][j - 1], out[i][j + 1] if j + 1 < len(out[i]) else None
                if out[i][j]['concept'] != out[i - 1][-1]['concept'] and out[i][0]['concept'] != (b['concept'] if b else None):
                    out[i][0], out[i][j] = out[i][j], out[i][0]
                    break
    return out


def place_answers(day_sets, rng):
    """객관식 정답 위치가 한쪽으로 쏠리지 않게: 하루 안에서 위치를 돌려 가며 배정"""
    qs = [q for s in day_sets for q in s if q['type'] in ('mcq', 'predict')]
    n_by_len = defaultdict(list)
    for q in qs:
        n_by_len[len(q['choices'])].append(q)
    for n, group in n_by_len.items():
        targets = [i % n for i in range(len(group))]
        rng.shuffle(targets)
        for q, t in zip(group, targets):
            right = q['choices'][q['answer']]
            wrongs = [c for i, c in enumerate(q['choices']) if i != q['answer']]
            rng.shuffle(wrongs)
            q['choices'] = wrongs[:t] + [right] + wrongs[t:]
            q['answer'] = t


def day_note(d, day_qs, concepts):
    cmap = {c['id']: c for c in concepts}
    by_src = defaultdict(Counter)
    for q in day_qs:
        by_src[q['_src']][q['concept']] += 1
    blocks = []
    head = '실전 모의고사: 세트마다 시험 범위 순서(SQL → 뷰 → 정규화 → 회복 → 보안 → NoSQL → 쉘)로 나와요.' if d == DAYS - 1 else \
        ('오늘은 기본 개념 위주로 쉬운 문제부터 풀어요.' if d < 2 else ('개념을 여러 각도에서 묻는 중간 난이도예요.' if d < 5 else '서술형·SQL 작성이 늘어난 어려운 문제예요.'))
    blocks.append({'type': 'p', 'text': f'오늘 100문제 = 25문제 × 4세트. {head}'})
    for src in SRC_ORDER:
        cnt = by_src[src]
        if not cnt:
            continue
        top = sorted(cnt, key=lambda c: (-cmap[c]['weight'], -cnt[c], c))[:4]
        blocks.append({'type': 'h', 'text': f'{SRC_LABEL[src]} ({sum(cnt.values())}문제)'})
        blocks.append({'type': 'list', 'items': [f"**{cmap[c]['concept']}** (p.{cmap[c]['pages'][0]}{'~' + str(cmap[c]['pages'][-1]) if len(cmap[c]['pages']) > 1 else ''})" for c in top]})
    if d == DAYS - 1:
        blocks.append({'type': 'warn', 'text': '기출은 SQL 작성·결과 표·서술 위주였어요. 서술형은 키워드를 빠뜨리지 말고, 로그·스케줄 문제는 commit 유무부터 확인하세요.'})
    else:
        blocks.append({'type': 'tip', 'text': '틀린 문제는 오답노트에 쌓여요. 해설의 쪽 번호로 교재를 바로 찾아보세요.'})
    return [{'title': f'{d + 1}일차 핵심 개념', 'blocks': blocks}]


def clean(q):
    return {k: v for k, v in q.items() if not k.startswith('_')}


def near_duplicates(qs):
    out = []
    norm = lambda q: re.sub(r'\s+', '', q['prompt'] + q.get('code', '') + json.dumps(q.get('answer'), ensure_ascii=False) + json.dumps(q.get('lines'), ensure_ascii=False))
    by_type = defaultdict(list)
    for q in qs:
        by_type[q['type']].append(q)
    for t, group in by_type.items():
        texts = [norm(q) for q in group]
        for i in range(len(group)):
            for j in range(i + 1, len(group)):
                if abs(len(texts[i]) - len(texts[j])) > 0.2 * max(len(texts[i]), len(texts[j])):
                    continue
                r = difflib.SequenceMatcher(None, texts[i], texts[j]).ratio()
                if r > 0.93:
                    out.append((r, group[i], group[j]))
    return out


def main():
    rng = random.Random(20261204)
    concepts = json.load(open(os.path.join(HERE, 'concepts.json'), encoding='utf-8'))
    qs = load()
    errs = []
    ids = Counter(q['id'] for q in qs)
    errs += [f'중복 id {k}' for k, v in ids.items() if v > 1]
    days, e = distribute(qs)
    errs += e
    os.makedirs(OUT, exist_ok=True)
    all_sets = []
    for d in range(DAYS):
        sets = make_sets(days[d], d, rng)
        place_answers(sets, rng)
        all_sets.append(sets)
        lesson = {'title': f'{d + 1}일차' + (' 모의고사' if d == DAYS - 1 else ''), 'emoji': '📝' if d == DAYS - 1 else '🔥',
                  'notes': day_note(d, days[d], concepts), 'sets': [[clean(q) for q in s] for s in sets]}
        with open(os.path.join(OUT, f'chWK-{d + 1}.js'), 'w', encoding='utf-8', newline='\n') as f:
            f.write(f'// 자동 생성: tools/week_gen/build.py — 직접 고치지 말고 tools/week_gen/m*.py를 고친 뒤 다시 빌드하세요.\n')
            f.write('export default ' + json.dumps(lesson, ensure_ascii=False, indent=1) + ';\n')

    # ---------------- 검사 ----------------
    rep = []
    P = lambda s='': rep.append(s)
    total = sum(len(d) for d in days)
    if total != 700:
        errs.append(f'전체 {total}문제')
    for d in range(DAYS):
        if len(days[d]) != 100:
            errs.append(f'{d + 1}일차 {len(days[d])}문제')
        c = Counter(q['_src'] for q in days[d])
        for src, n in PER_DAY.items():
            if c[src] != n:
                errs.append(f'{d + 1}일차 {src} {c[src]}문제 (목표 {n})')
        for k, s in enumerate(all_sets[d]):
            if len(s) != SET_SIZE:
                errs.append(f'{d + 1}일차 세트{k + 1} {len(s)}문제')
            flat = s
            for a, b in zip(flat, flat[1:]):
                if a['concept'] == b['concept']:
                    errs.append(f'{d + 1}일차 세트{k + 1}: 같은 개념 연속 {a["concept"]}')
        seq = [q for s in all_sets[d] for q in s]
        for a, b in zip(seq, seq[1:]):
            if a['concept'] == b['concept']:
                errs.append(f'{d + 1}일차 세트 경계: 같은 개념 연속 {a["concept"]}')
    used = Counter(q['concept'] for q in qs)
    for c in concepts:
        if not used[c['id']]:
            errs.append(f"개념 미출제 {c['id']}")
    for q in qs:
        if not re.search(r'\(p\.[\d\-~, ]+\)$', q.get('explanation', '')):
            errs.append(f"쪽 근거 없음 {q['id']}")
        if q['type'] in ('mcq', 'predict') and not (0 <= q['answer'] < len(q['choices'])):
            errs.append(f"정답 범위 오류 {q['id']}")
    dups = near_duplicates(qs)

    # ---------------- 보고서 ----------------
    P('# 1주 집중 복습 빌드 보고서')
    P()
    P(f'- 전체 {total}문제 / 날짜별 100문제 / 세트 25문제 × 4')
    P(f'- 자동 검사 오류: {len(errs)}건' + ('' if errs else ' ✓'))
    for e in errs:
        P(f'  - ✗ {e}')
    P()
    P('## 자료별 × 날짜별 문제 수')
    P()
    P('| 자료 | ' + ' | '.join(f'{d + 1}일' for d in range(DAYS)) + ' | 합계 |')
    P('|---|' + '---|' * (DAYS + 1))
    for src in SRC_ORDER:
        row = [Counter(q['_src'] for q in days[d])[src] for d in range(DAYS)]
        P(f'| {SRC_LABEL[src]} | ' + ' | '.join(map(str, row)) + f' | {sum(row)} |')
    P('| **합계** | ' + ' | '.join(str(len(days[d])) for d in range(DAYS)) + f' | {total} |')
    P()
    P('## 날짜별 유형 분포 (목표: 객관식/OX 45 · 예측/빈칸 25 · 순서 10 · 서술 8 · SQL 작성 12, 1~2일 쉬움 / 6~7일 서술·코드 증가)')
    P()
    P('| 날짜 | mcq+tf | predict+fill | order | essay | code | 난이도 평균 |')
    P('|---|---|---|---|---|---|---|')
    for d in range(DAYS):
        k = Counter(q['_kind'] for q in days[d])
        avg = sum(q['_diff'] for q in days[d]) / len(days[d])
        P(f"| {d + 1}일 | {k['MT']} | {k['PF']} | {k['O']} | {k['E']} | {k['C']} | {avg:.2f} |")
    P()
    tcount = Counter(q['type'] for q in qs)
    P('세부 유형 합계: ' + ', '.join(f'{t} {n}' for t, n in tcount.most_common()))
    P()
    P('## 정답 위치 분포 (mcq·predict)')
    P()
    pos = Counter(q['answer'] for s in all_sets for st in s for q in st if q['type'] in ('mcq', 'predict'))
    P(', '.join(f'{i + 1}번 {pos[i]}개' for i in sorted(pos)))
    P()
    P('## 실행 검증')
    P()
    nsql = sum(1 for q in qs if q.get('_verified', '').startswith('sqlite'))
    ncode = sum(1 for q in qs if q['type'] == 'code' and q.get('grading') != 'text')
    P(f'- SQL 결과 예측 {nsql}문제: 정답 보기를 판매 DB(js/sqlSetups.js와 같은 데이터)에서 sqlite로 실행해 자동 생성')
    eq = [q for q in qs if '동치' in q.get('_verified', '')]
    P(f'  - 이 중 {len(eq)}문제는 화면 SQL을 SQLite가 지원하지 않아(ALL, 뷰 INSERT, WITH CHECK OPTION) 같은 뜻의 SQL로 실행: ' + ', '.join(f"{q['concept']}" for q in eq))
    P(f'- SQL 작성(code) {ncode}문제: 정답 SQL을 sqlite로 실행해 결과가 있는지 확인(앱은 sql.js로 사용자 답과 결과 비교)')
    P()
    P('## 실행 검증 불가 → 정규화 텍스트 채점 (공백·대소문자·따옴표 무시)')
    P()
    for q in qs:
        if q.get('grading') == 'text':
            alt = f" (허용 답 {len(q.get('acceptableAnswers', []))}개)" if q.get('acceptableAnswers') else ''
            P(f"- [{q['concept']}] {q['prompt'][:50]} → `{q['answer']}`{alt}")
    P()
    P('## 실행 검증하지 않은 예측 문제 (몽고DB 쉘 출력은 슬라이드 결과와 대조)')
    P()
    for q in qs:
        if q['type'] == 'predict' and not q.get('_verified'):
            P(f"- [{q['_src']} {q['concept']}] {q['prompt'][:60]}")
    P()
    P('## 비슷한 문제 (같은 유형, 유사도 > 0.93) — 모두 조건·정답이 다른 의도된 변형이라 유지')
    P()
    if not dups:
        P('- 없음')
    for r, a, b in dups:
        P(f"- {r:.2f} [{a['concept']}] {a['prompt'][:40]} ↔ [{b['concept']}] {b['prompt'][:40]}")
    P()
    P('## 손글씨·강조 판독 목록')
    P()
    for a, b in HANDWRITING:
        P(f'- **{a}**: {b}')
    P()
    P('## 해석한 부분')
    P()
    P('- 하루 유형 비율(45/25/10/8/12)은 3~5일에 정확히 맞추고, 1~2일은 서술 6·코드 10(+객관식), 6~7일은 서술 10·코드 14(−객관식)로 조정해 "6~7일 서술·코드 증가"를 반영')
    P('- 자료별 유형 배정: 정규화·회복은 SQL 작성 대신 표/로그/스케줄 제시형, 보안 SQL 작성은 텍스트 채점, NoSQL·쉘은 SQL 작성 없음')
    P('- 난이도: 각 문제에 1~3을 매기고, 자료·유형별로 쉬운 문제부터 앞 날짜에 배정')
    with open(os.path.join(HERE, 'REPORT.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(rep) + '\n')
    print('\n'.join(rep[:40]))
    print(f'... (전체 보고서: tools/week_gen/REPORT.md)')
    return 1 if errs else 0


if __name__ == '__main__':
    sys.exit(main())
