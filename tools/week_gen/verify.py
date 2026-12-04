"""자료별 문제 검증: 유형 수, SQL 실행, 보기 중복 등. 사용: py verify.py m1_sql1 [m2_view ...]"""
import importlib
import re
import sys
from collections import Counter

from qlib import run_sql, SALES_SQL

TARGET = {  # 7일 합계 (MT, PF, O, E, C)
    'SQL1': (49, 42, 21, 7, 42), 'View': (21, 14, 7, 7, 14), '정규화': (63, 28, 14, 14, 0),
    '회복': (70, 35, 14, 14, 0), '보안': (28, 14, 0, 7, 28), 'NoSQL': (49, 7, 7, 7, 0), '쉘': (35, 35, 7, 0, 0),
}


def check_module(name):
    m = importlib.import_module(name)
    qs = m.QUESTIONS
    errs, unverified = [], []
    src = qs[0]['_src']
    kinds = Counter(q['_kind'] for q in qs)
    want = dict(zip(['MT', 'PF', 'O', 'E', 'C'], TARGET[src]))
    for k, v in want.items():
        if kinds[k] != v:
            errs.append(f'{k}: {kinds[k]}개 (목표 {v})')
    for i, q in enumerate(qs):
        tag = f"#{i} [{q['type']}] {q['prompt'][:30]}"
        if not re.search(r'\(p\.[\d\-, ~]+\)$', q['explanation']):
            errs.append(f'{tag}: 쪽 근거 없음')
        if q['type'] in ('mcq', 'predict'):
            if len(set(q['choices'])) != len(q['choices']):
                errs.append(f'{tag}: 보기 중복')
            if not 0 <= q['answer'] < len(q['choices']):
                errs.append(f'{tag}: 정답 범위')
        if q['type'] == 'code':
            if q.get('grading') == 'text':
                unverified.append(f"{q['concept']} {q['prompt'][:40]} → 텍스트 채점: {q['answer']}")
            else:
                setup = q.get('setup')
                try:
                    cols, rows = run_sql(q['answer'], q.get('check'), setup)
                    if not rows:
                        errs.append(f'{tag}: 정답 결과가 0행')
                except Exception as e:
                    errs.append(f'{tag}: 정답 SQL 오류 {e}')
        if q.get('_runnable'):
            ans = q['answer'] if isinstance(q['answer'], list) else [q['answer']]
            sql = q['code']
            for a in ans:
                sql = re.sub(r'_{3,}', a, sql, count=1)
            try:
                run_sql(sql)
            except Exception as e:
                errs.append(f'{tag}: 빈칸 채운 SQL 오류 {e}')
        if q['type'] == 'order' and len(set(q['lines'])) != len(q['lines']):
            errs.append(f'{tag}: 순서 줄 중복')
    # 개념 커버리지
    import json
    concepts = [c for c in json.load(open('concepts.json', encoding='utf-8')) if c['id'].startswith(PREFIX[src])]
    used = Counter(q['concept'] for q in qs)
    for c in concepts:
        if not used[c['id']]:
            errs.append(f"개념 미출제: {c['id']}")
        elif c['weight'] == 3 and used[c['id']] < 3:
            errs.append(f"고가중치 개념 출제 부족: {c['id']} {used[c['id']]}회")
    unknown = set(used) - {c['id'] for c in concepts}
    if unknown:
        errs.append(f'알 수 없는 개념 id: {unknown}')
    print(f'== {name} ({src}) {len(qs)}문제  유형 {dict(kinds)}  타입 {dict(Counter(q["type"] for q in qs))}')
    print(f'   난이도 {dict(sorted(Counter(q["_diff"] for q in qs).items()))}')
    for e in errs:
        print('  ✗', e)
    if not errs:
        print('  ✓ 오류 없음')
    return errs, unverified


PREFIX = {'SQL1': 'S1-', 'View': 'V-', '정규화': 'N-', '회복': 'R-', '보안': 'G-', 'NoSQL': 'M-', '쉘': 'H-'}

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    for n in sys.argv[1:]:
        check_module(n)
