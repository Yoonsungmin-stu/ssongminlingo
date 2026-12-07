"""최종 점검 모의고사 3회: AI.F1~F3 (시험 직전 전 범위 점검).

build.py가 실전 모의고사(AI.H1~H5)까지 만든 뒤, 같은 Hard 객체(문장 사용 기록)를 이어 받아 부른다.
앞 단원의 문제와 id는 바뀌지 않는다.

한 회마다 정리본의 77개 항목을 **모두** 묻는다:
- 항목을 세 회에 나눠 각 회의 '중심 항목'으로 정하고, 중심 항목마다 문제 하나를 낸다
  (옳지 않은 것·옳은 것·ㄱㄴㄷ 고르기·용어/설명/빈칸 문제를 돌아가며).
- 여러 문장을 보여 주는 문제의 나머지 보기는 그 회에서 아직 안 나온 항목부터 채운다.
- 그래도 안 나온 항목이 있으면 그 항목 문제를 하나 더 낸다.
- 코드 분석·코드 빈칸·게이트·순서 추론·상황 적용·서술형 3개를 더한다.
"""
import random
from collections import Counter
from itertools import combinations

from hard import GLYPH, SCENARIOS

FINAL_MOCKS = 3
FINAL_SEED = 20261207
# 회마다 코드 숫자: filters, kernel, strides, 클래스 수, batch, epochs, LSTM cell, batch, epochs
CODE_VALS = [(128, 3, 1, 6, 16, 25, 32, 256, 30), (8, 5, 2, 7, 256, 8, 50, 8, 12), (48, 3, 2, 8, 8, 60, 300, 48, 60)]
GATE_M = [7, 6, 9]  # Hard.gate2에 넘길 번호: 실전 모의고사와 겹치지 않는 식·진리표
ROTATION = ['neg', 'pos', 'combo', 'pool', 'neg', 'combo', 'pos', 'pool', 'neg']

ESSAY_PROMPTS_F = {
    'AI2-07': [
        '규칙을 미리 정하기 어려운 문제에서 명시적 프로그래밍보다 머신러닝이 유리한 까닭을 두 방식의 차이와 함께 서술하시오.',
        '명시적 프로그래밍과 머신러닝에서 규칙을 누가 정하는지 비교하고, 각각의 장점과 한계를 한 가지씩 쓰시오.',
        '명시적 프로그래밍과 머신러닝의 차이를 설명하고, 머신러닝이 성능을 높이려면 무엇이 필요한지 서술하시오.',
    ],
    'AI4-07': [
        '회귀와 분류의 차이를 "예측"과 "고르기"라는 말을 써서 서술하시오.',
        '"내일 기온 예측"과 "사진 속 동물 맞히기"가 각각 회귀와 분류 중 무엇인지 쓰고, 그렇게 나눈 기준을 서술하시오.',
        '회귀와 분류를 각각 한 문장으로 정의하시오.',
    ],
    'AI4-08': [
        '강화학습의 구성 요소(에이전트·환경·상태·행동·보상·정책)를 쓰고, 정책이 좋아지는 과정을 서술하시오.',
        '강화학습을 "실수로부터 학습하는 방법"이라고 하는 까닭을 에이전트·보상·정책을 써서 서술하시오.',
        '에이전트가 환경을 관찰한 뒤 정책을 고치기까지의 강화학습 과정을 순서대로 서술하시오.',
    ],
}


class Final:
    def __init__(self, hard, ITEMS, BY_ID, pool, vkey, explanation):
        self.h, self.ITEMS, self.BY_ID, self.pool, self.vkey, self.explanation = hard, ITEMS, BY_ID, pool, vkey, explanation
        self.rng = random.Random(FINAL_SEED)
        hard.rng = self.rng  # 실전 모의고사는 이미 다 만들었다
        self.seen = set()

    # ------------------------------------------------------------ 문장
    def key_for(self, iid, truth):
        h = self.h
        c = [s for s in h.bank if s['iid'] == iid and s['truth'] == truth and s['text'] not in h.keys]
        if not c:  # 정답으로 아직 안 쓴 문장이 없으면, 앞 모의고사에서 정답이었던 문장도 쓴다 (보기는 다르다)
            c = [s for s in h.bank if s['iid'] == iid and s['truth'] == truth and s['text'] not in self.mine]
        if not c:
            return None
        self.rng.shuffle(c)
        c.sort(key=lambda s: h.use[s['text']])
        h.keys.add(c[0]['text'])
        self.mine.add(c[0]['text'])
        return c[0]

    def fresh(self, key, others):
        sig = (key['text'], frozenset(o['text'] for o in others))
        if sig in self.seen:
            return False
        self.seen.add(sig)
        return True

    def companions(self, key, truths, covered):
        """이 회에서 아직 안 나온 항목 → 헷갈리는 항목 → 같은 주제 순. 한 문제 안에서 항목·설명·용어가 겹치지 않게"""
        h = self.h
        rel = set(self.BY_ID[key['iid']].get('confuse') or [])
        out = []
        for truth in truths:
            chosen = [key] + out
            cands = [s for s in h.bank if s['truth'] == truth and s['text'] not in h.keys
                     and s['iid'] not in {c['iid'] for c in chosen}
                     and h.desc(s) not in {h.desc(c) for c in chosen}
                     and (h.head(s) is None or h.head(s) not in {h.head(c) for c in chosen})]
            self.rng.shuffle(cands)
            cands.sort(key=lambda s: (s['iid'] in covered, s['iid'] in self.pending, 0 if s['iid'] in rel else 1 if s['topic'] == key['topic'] else 2, h.use[s['text']]))
            out.append(cands[0])
            covered.add(cands[0]['iid'])
        return out

    # ------------------------------------------------------------ 문제
    def choose(self, iid, form, covered):
        """항목 iid를 중심으로 form 문제 하나. 만들 수 없으면 다른 형태로."""
        order = {'neg': ['neg', 'pool', 'combo', 'pos'], 'pos': ['pos', 'neg', 'pool', 'combo'],
                 'combo': ['combo', 'neg', 'pool', 'pos'], 'pool': ['pool', 'neg', 'pos', 'combo']}[form]
        for f in order:
            q = getattr(self, 'q_' + f)(iid, covered)
            if q:
                covered.add(iid)
                return q
        raise RuntimeError(f'{iid}: 낼 문제가 없음')

    def q_neg(self, iid, covered):
        key = self.key_for(iid, False)
        if not key:
            return None
        others = self.companions(key, [True, True, True], covered)
        if not self.fresh(key, others):
            return None
        q = self.h._choose(key, others, '다음 설명 중 옳지 **않은** 것은?', 'neg')
        q['_items'] = [s['iid'] for s in [key] + others]
        return q

    def q_pos(self, iid, covered):
        key = self.key_for(iid, True)
        if not key:
            return None
        others = self.companions(key, [False, False, False], covered)
        if not self.fresh(key, others):
            return None
        q = self.h._choose(key, others, '다음 설명 중 옳은 것은?', 'pos')
        q['_items'] = [s['iid'] for s in [key] + others]
        return q

    def q_combo(self, iid, covered):
        pattern = self.rng.choice([(False, True, True), (False, True, False), (False, False, True), (True, True, False),
                                   (True, False, True), (False, True, True), (True, False, False)])
        key = self.key_for(iid, pattern[0])
        if not key:
            return None
        h = self.h
        sts = [key] + self.companions(key, list(pattern[1:]), covered)
        self.rng.shuffle(sts)
        for s in sts:
            h.use[s['text']] += 1
        h.item_use[iid] += 1
        correct = tuple(i for i, s in enumerate(sts) if s['truth'])
        if not correct:
            return None
        label = lambda sub: ', '.join(GLYPH[i] for i in sub)  # noqa: E731
        subsets = [s for r in (1, 2, 3) for s in combinations(range(3), r) if s != correct]
        self.rng.shuffle(subsets)
        subsets.sort(key=lambda s: len(set(s) ^ set(correct)))
        body = '\n'.join(f'{GLYPH[i]}. {s["text"]}' for i, s in enumerate(sts))
        expl = '\n'.join(f"{GLYPH[i]} {'옳음' if s['truth'] else '틀림'}: {s['why']}" for i, s in enumerate(sts))
        return {'form': 'combo', 'type': 'mcq', 'prompt': f'옳은 것을 **모두** 고른 것은?\n{body}', 'correct': label(correct),
                'wrong': [label(s) for s in subsets[:3]], 'concept': iid, 'explanation': expl, '_items': [s['iid'] for s in sts]}

    def q_pool(self, iid, covered):
        if not self.pool.left(iid):
            return None
        v = self.pool.take(iid, prefer=['d2t', 't2d', 'fill', 'example', 'predict', 'tf'], unit_fc=self.ufc)
        return dict(v)

    def codeblock(self, m, covered):
        crng, cnn, lstm = self.h.code_sets(m, CODE_VALS[m - 1], FINAL_SEED)
        code, sts, fills = cnn if m != 2 else lstm
        q = self.h.codeblock(crng, code, sts, negative=m != 3)
        by_text = {s[2]: s[0] for s in sts}
        q['_items'] = [by_text[t] for t in [q['correct']] + q['wrong']]
        covered.update(q['_items'])
        code2, _, fills2 = lstm if m != 2 else cnn
        f = self.h.codefill(crng, code2, fills2)
        covered.add(f['concept'])
        return [q, f]

    def steps(self):
        bank = [s for s in self.h.step_questions() if s[1] not in self.h.steps_used]
        return bank

    # ------------------------------------------------------------ 한 회
    def mock(self, m, steps, scenarios):
        ids = [it['id'] for it in self.ITEMS]
        by_topic = {}
        for it in self.ITEMS:
            by_topic.setdefault(it['topic'], []).append(it['id'])
        keys = [iid for t, lst in by_topic.items() for i, iid in enumerate(lst) if (i + t) % FINAL_MOCKS == m - 1]
        self.rng.shuffle(keys)
        self.ufc = Counter()
        self.mine = set()  # 이 회에서 정답으로 쓴 문장
        self.pending = set(keys)  # 아직 중심 문제를 안 낸 중심 항목 (보기로는 뒤로 미룬다)
        covered = set(ESSAY_PROMPTS_F)  # 서술형 3개가 묻는 항목
        qs = []
        qs += self.codeblock(m, covered)
        g = self.h.gate2(GATE_M[m - 1])
        qs.append(g)
        covered.add(g['concept'])
        st = self.h.step(steps)
        qs.append(st)
        covered.add(st['concept'])
        for sc in scenarios[(m - 1) * 2:m * 2]:
            a = self.h.apply(sc)
            qs.append(a)
            covered.add(a['concept'])
        for k, iid in enumerate(keys):
            self.pending.discard(iid)
            qs.append(self.choose(iid, ROTATION[(k + m) % len(ROTATION)], covered))
        # 아직 안 나온 항목
        for iid in ids:
            if iid not in covered:
                qs.append(self.choose(iid, 'neg', covered))
        assert covered >= set(ids), set(ids) - covered
        return qs

    def essay(self, iid, m):
        base = next(v for v in self.pool.vs[iid] if v['form'] == 'essay')
        q = dict(base)
        q['prompt'] = ESSAY_PROMPTS_F[iid][m - 1]
        return q

    def build(self, no_adjacent):
        steps = self.steps()
        self.rng.shuffle(steps)
        used = {s[1] for s in self.h.apply_used}
        scenarios = [s for s in SCENARIOS if s[1] not in used]
        units = []
        for m in range(1, FINAL_MOCKS + 1):
            body = self.mock(m, steps, scenarios)
            order = random.Random(FINAL_SEED + 100 + m)  # 문제 순서만 섞는 난수 (출제 내용에 영향 없게)
            order.shuffle(body)
            body = no_adjacent(body, order)
            essays = [self.essay(i, m) for i in ('AI4-07', 'AI2-07', 'AI4-08')]
            units.append((f'AI.F{m}', body + essays))
        return units
