"""문제 작성용 헬퍼. 자료별 파일(m1_sql1.py …)이 Bank를 만들어 문제를 쌓는다.

공통 인자: c=개념 id, p=근거 쪽(int 또는 '15-17'), d=난이도 1~3
mcq/predict는 정답을 choices[0]에 두고 쓴다 → build.py가 정답 위치를 고르게 섞는다.
"""
import os
import sqlite3

HERE = os.path.dirname(os.path.abspath(__file__))
SALES_SQL = open(os.path.join(HERE, 'sales.sql'), encoding='utf-8').read()
SETUPS = {'sales': SALES_SQL, 'sales_view': SALES_SQL + open(os.path.join(HERE, 'sales_view_extra.sql'), encoding='utf-8').read()}

KIND = {'mcq': 'MT', 'tf': 'MT', 'predict': 'PF', 'fill': 'PF', 'order': 'O', 'essay': 'E', 'code': 'C'}


def sales_db():
    db = sqlite3.connect(':memory:')
    db.executescript(SALES_SQL)
    return db


def fmt(v):
    if v is None:
        return 'NULL'
    if isinstance(v, float):
        if abs(v - round(v)) < 1e-9:
            return str(int(round(v)))
        return f'{v:.2f}'.rstrip('0').rstrip('.')
    return str(v)


def run_sql(sql, check=None, setup=None):
    """sqlite에서 실행해 (열 이름, 행 목록)을 돌려준다"""
    db = sqlite3.connect(':memory:')
    db.executescript(SETUPS.get(setup, setup) if setup is not None else SALES_SQL)
    cur = None
    for stmt in [s for s in split_sql(sql)]:
        cur = db.execute(stmt)
    if check:
        cur = db.execute(check)
    cols = [x[0] for x in cur.description] if cur.description else []
    return cols, cur.fetchall()


def split_sql(sql):
    out, buf = [], ''
    for part in sql.split(';'):
        buf += part
        if sqlite3.complete_statement(buf + ';'):
            if buf.strip():
                out.append(buf.strip())
            buf = ''
        else:
            buf += ';'
    if buf.strip():
        out.append(buf.strip())
    return out


def table_text(cols, rows, header=True):
    lines = []
    if header:
        lines.append(' | '.join(cols))
    for r in rows:
        lines.append(' | '.join(fmt(v) for v in r))
    if not rows:
        lines.append('(0행)')
    return '\n'.join(lines)


def T(name, headers, rows):
    return {'name': name, 'headers': headers, 'rows': rows}


class Bank:
    def __init__(self, src):
        self.src = src
        self.qs = []

    def _add(self, q, c, p, d, exp):
        assert d in (1, 2, 3), q
        q['explanation'] = f'{exp.strip()} (p.{p})'
        q['concept'] = c
        q['_src'] = self.src
        q['_diff'] = d
        q['_kind'] = KIND[q['type']]
        self.qs.append(q)
        return q

    def mcq(self, c, p, d, prompt, right, wrongs, exp, **kw):
        q = {'type': 'mcq', 'prompt': prompt, 'choices': [right] + list(wrongs), 'answer': 0, **kw}
        return self._add(q, c, p, d, exp)

    def predict(self, c, p, d, prompt, right, wrongs, exp, **kw):
        q = {'type': 'predict', 'prompt': prompt, 'choices': [right] + list(wrongs), 'answer': 0, **kw}
        return self._add(q, c, p, d, exp)

    def predict_sql(self, c, p, d, prompt, sql, wrongs, exp, check=None, header=True, display=None, setup=None, **kw):
        """정답 보기를 sqlite 실행 결과로 자동 생성 (검증 겸용).
        display: 화면에 보여 줄 SQL(ALL/ANY처럼 SQLite가 지원하지 않는 문장은 같은 뜻의 sql로 실행)"""
        cols, rows = run_sql(sql, check, setup)
        right = table_text(cols, rows, header)
        shown = display or sql
        code = shown if not check else shown + '\n-- 실행 후\n' + check
        q = {'type': 'predict', 'prompt': prompt, 'code': code, 'lang': 'sql',
             'choices': [right] + list(wrongs), 'answer': 0, '_verified': 'sqlite' + (' (동치 질의)' if display else ''), **kw}
        return self._add(q, c, p, d, exp)

    def tf(self, c, p, d, prompt, ans, exp, **kw):
        q = {'type': 'tf', 'prompt': prompt, 'answer': bool(ans), **kw}
        return self._add(q, c, p, d, exp)

    def fill(self, c, p, d, prompt, answers, exp, code=None, acc=None, lang='sql', ignoreCase=True, runnable=False, **kw):
        q = {'type': 'fill', 'prompt': prompt, 'answer': answers, 'lang': lang, 'ignoreCase': ignoreCase, **kw}
        if code:
            q['code'] = code
        if acc:
            q['acceptableAnswers'] = acc
        if runnable:
            q['_runnable'] = True
        return self._add(q, c, p, d, exp)

    def order(self, c, p, d, prompt, lines, exp, lang='sql', **kw):
        q = {'type': 'order', 'prompt': prompt, 'lines': list(lines), 'lang': lang, **kw}
        return self._add(q, c, p, d, exp)

    def essay(self, c, p, d, prompt, answer, keywords, exp, **kw):
        q = {'type': 'essay', 'prompt': prompt, 'answer': answer, 'keywords': list(keywords), **kw}
        return self._add(q, c, p, d, exp)

    def code(self, c, p, d, prompt, answer, exp, setup='sales', check=None, grading=None, acc=None, placeholder=None, **kw):
        q = {'type': 'code', 'prompt': prompt, 'answer': answer, **kw}
        if setup and grading != 'text':
            q['setup'] = setup
        if check:
            q['check'] = check
        if grading:
            q['grading'] = grading
        if acc:
            q['acceptableAnswers'] = acc
        if placeholder:
            q['placeholder'] = placeholder
        return self._add(q, c, p, d, exp)
