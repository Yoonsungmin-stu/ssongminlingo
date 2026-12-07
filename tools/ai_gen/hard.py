"""실전 모의고사 (중상) 5회: AI.H1~H5.

build.py가 기존 단원(AI.1~8, R1~R4, M1~M3)을 다 만든 뒤에 부른다. 따로 만든 난수를 써서
기존 단원의 문제와 id는 바뀌지 않는다.

중상 난이도를 만드는 방법 (내용은 모두 정리본 안):
- 옳지 않은 것 / 옳은 것 고르기: 헷갈리는 짝(confuse)끼리 문장 4개를 한 문제에 모은다
- ㄱ·ㄴ·ㄷ 모두 고르기: 문장 3개를 하나씩 참/거짓으로 판단해야 한다
- 코드 분석: 여러 줄 Keras 코드를 읽고 문장 판단 + 숫자·인자 빈칸
- 논리 게이트 조합 / 진리표 보고 게이트 고르기
- 순서 추론: 바로 다음 단계, n번째 단계
- 상황 적용: 정리본의 정의를 새 상황에 적용
- 서술형 3개: 정리본 모범답안, 조건이 붙은 새 지문
"""
import random
import re
from collections import Counter
from itertools import combinations

HARD_MOCKS = 5
HARD_SEED = 20261206
GLYPH = ['ㄱ', 'ㄴ', 'ㄷ']

FORM_LABEL_HARD = {
    'neg': '⑥ 옳지 않은 것', 'pos': '⑥ 옳은 것', 'combo': '⑦ ㄱㄴㄷ 고르기', 'codeblock': '코드 분석',
    'codefill': '코드 빈칸', 'gate2': '결과 예측(조합)', 'step': '⑤ 순서 추론', 'apply': '상황 적용',
}

# 모의고사 한 회 구성 (서술형 3개 포함 30문제)
PLAN = {'neg': 7, 'pos': 4, 'combo': 4, 'codeblock': 2, 'codefill': 2, 'gate2': 1, 'step': 2, 'apply': 3, 'fill': 2}

ESSAY_PROMPTS = {
    'AI2-07': [
        '명시적 프로그래밍은 어떤 문제에 알맞고 어떤 한계가 있는지 쓰고, 머신러닝이 그 한계를 어떻게 넘는지 서술하시오.',
        '"규칙을 사람이 정하는가, 컴퓨터가 찾는가"를 기준으로 명시적 프로그래밍과 머신러닝을 비교하고, 머신러닝의 단점도 함께 쓰시오.',
        '예외 상황이 많은 문제를 풀려고 한다. 명시적 프로그래밍과 머신러닝 중 무엇이 알맞은지 두 방식의 차이를 들어 서술하시오.',
        '명시적 프로그래밍과 머신러닝의 장점과 단점을 각각 서술하시오.',
        '머신러닝이 데이터로 성능을 높여 가는 방식과 명시적 프로그래밍이 동작하는 방식을 대비해 서술하시오.',
    ],
    'AI4-07': [
        '회귀와 분류가 각각 출력하는 값의 형태를 비교하고, 예를 하나씩 들어 서술하시오.',
        '"몸무게 예측"과 "이진분류"가 각각 회귀와 분류 중 무엇인지 쓰고, 두 방식의 차이를 서술하시오.',
        '지도학습에서 회귀와 분류를 나누는 기준을 서술하시오.',
        '"연속적인 숫자 값"과 "정해진 클래스"라는 말을 써서 회귀와 분류를 구분하시오.',
        '주가 예측과 다중분류를 예로 들어 회귀와 분류의 차이를 쓰시오.',
    ],
    'AI4-08': [
        '강화학습에서 에이전트·환경·상태·행동·보상·정책이 어떻게 이어지는지 학습 과정 순서대로 서술하시오.',
        '강화학습이 "실수로부터 학습한다"는 말의 뜻을 학습 과정과 함께 서술하시오.',
        '강화학습에서 정책이 어떻게 바뀌어 가는지 보상과 연결해 서술하시오.',
        '강화학습의 학습 목표와 한 번의 학습 과정(관찰 → 행동 → 보상 → 정책 수정)을 서술하시오.',
        '에이전트가 보상을 최대화하는 방향으로 학습하는 과정을 단계별로 서술하시오.',
    ],
}

# (항목, 상황, 정답, 오답 3개, 근거) — 정리본의 정의를 새 상황에 적용
SCENARIOS = [
    ('AI4-05', '아파트의 넓이·층수 데이터로 **매매 가격(원)**을 예측하는 문제는?', '회귀', ['분류', '군집화', '강화학습'], '가격처럼 연속적인 숫자 값을 예측하면 회귀다.'),
    ('AI4-06', '이메일을 **스팸 / 정상 둘 중 하나**로 나누는 문제는?', '분류(이진분류)', ['회귀', '분류(다중분류)', '군집화'], '정해진 클래스 2개 중 하나를 고르면 이진분류다.'),
    ('AI4-06', '손글씨 숫자 사진을 **0~9 중 하나**로 맞히는 문제는?', '분류(다중분류)', ['분류(이진분류)', '회귀', '군집화'], '정해진 클래스 여러 개 중 하나를 고르면 다중분류다.'),
    ('AI4-02', '정답 없이 고객들의 구매 기록만 주고 **비슷한 고객끼리 스스로 묶게** 했다. 알맞은 학습 방법은?', '비지도학습', ['지도학습', '강화학습', '회귀'], '정답 없이 비슷한 것끼리 스스로 묶는 것(군집화)은 비지도학습이다.'),
    ('AI4-03', '로봇이 넘어지면 벌칙, 앞으로 걸으면 보상을 받으며 **보상이 최대가 되도록** 걷는 법을 익힌다. 알맞은 학습 방법은?', '강화학습', ['지도학습', '비지도학습', '분류'], '실수로부터 학습하며 보상을 최대화하는 행동을 찾으면 강화학습이다.'),
    ('AI4-01', '사진마다 "개"·"고양이" **정답이 붙은 데이터**로 학습해 정답과 비교하며 오차를 줄인다. 알맞은 학습 방법은?', '지도학습', ['비지도학습', '강화학습', '군집화'], '정답을 제공받아 정답과 비교해 오차를 줄이면 지도학습이다.'),
    ('AI7-05', '영화 리뷰 문장을 읽고 **긍정 / 부정**을 출력하는 RNN 구조는?', 'n:1 구조', ['1:n 구조', 'n:m 구조', 'FFNN'], '문장(여러 입력)을 보고 긍정/부정 하나를 출력하므로 n:1이다.'),
    ('AI7-05', '한국어 문장을 영어 문장으로 바꾸는 RNN 구조는?', 'n:m 구조', ['n:1 구조', '1:n 구조', 'FFNN'], '번역은 여러 입력 → 여러 출력인 n:m 구조다.'),
    ('AI7-05', '사진 **한 장**을 보고 그 사진을 묘사하는 **문장**을 만드는 RNN 구조는?', '1:n 구조', ['n:1 구조', 'n:m 구조', 'FFNN'], '입력 1개(이미지) → 출력 여러 개(문장)이므로 1:n이다.'),
    ('AI6-10', '자율주행차가 카메라 영상에서 사람과 차를 **실시간으로** 찾아야 한다. 더 알맞은 객체 탐지 구조는?', 'YOLO', ['R-CNN', 'GAN', 'LSTM'], 'R-CNN은 실시간 응답이 어렵고, YOLO는 한 번 보고 실시간으로 객체를 탐지한다.'),
    ('AI6-07', '사진 속 물체마다 **경계상자**를 그리고 무엇인지 판별하는 작업은?', '객체 탐지', ['객체 분할', '분류(객체 분류)', '분류와 영역 지정'], '경계상자로 영역을 설정하고 물체를 판별하는 것은 객체 탐지다.'),
    ('AI6-08', '사진에서 **각 객체가 속한 영역을 다른 객체의 영역과 나누는** 작업은?', '객체 분할', ['객체 탐지', '분류와 영역 지정', '분류(객체 분류)'], '객체가 속한 영역과 다른 객체가 속한 영역을 나누는 것은 객체 분할이다.'),
    ('AI7-09', '**세상에 없는** 사람 얼굴 사진을 새로 만들어 내는 신경망은?', 'GAN', ['XAI', 'DQN', 'CNN'], '기존에 존재하지 않는 새로운 이미지를 생성하는 것은 GAN이다.'),
    ('AI7-13', '은행 AI가 대출을 거절했을 때 **왜 그렇게 결정했는지 사람이 이해할 수 있게** 설명하려는 분야는?', 'XAI', ['GAN', 'DQN', '자연어처리'], 'AI의 의사결정 근거를 사람이 이해할 수 있게 설명하려는 분야는 XAI다.'),
    ('AI8-04', '개·고양이·새·말 **4종류 중 하나**를 고르는 모델의 마지막 층 활성화 함수는?', 'softmax', ['sigmoid', 'relu', 'tanh'], '여러 개 중 하나 고르기(마지막 층)는 softmax다.'),
    ('AI8-04', '합격 / 불합격 **둘 중 하나**를 고르는 모델의 마지막 층 활성화 함수는?', 'sigmoid', ['softmax', 'relu', 'tanh'], '둘 중 하나 고르기(마지막 층)는 sigmoid다.'),
    ('AI7-04', '지난 30일의 **날씨(시계열) 데이터**로 내일 날씨를 예측할 때 알맞은 신경망은?', 'RNN', ['CNN', 'GAN', 'XAI'], 'RNN은 주가·날씨 같은 시계열 데이터 학습에 쓴다.'),
    ('AI7-03', '사진(2차원 데이터)을 보고 무엇인지 알아보는 모델로 가장 알맞은 신경망은?', 'CNN', ['RNN', 'DQN', 'XAI'], 'CNN은 2차원 데이터 학습을 위한 합성곱 연산을 쓰는, 이미지를 이해하는 모델이다.'),
    ('AI2-05', '바둑 AI에서 "**상대를 이길 확률**"은 T·P·E 중 무엇인가?', 'P(성능척도)', ['T(작업)', 'E(경험)', '정책'], '체스 예시처럼 상대를 이길 확률은 성능척도 P다.'),
    ('AI2-05', '바둑 AI에서 "**스스로 연습 대국을 두는 것**"은 T·P·E 중 무엇인가?', 'E(경험)', ['T(작업)', 'P(성능척도)', '보상'], '체스 예시처럼 스스로 연습게임을 하는 것은 경험 E다.'),
    ('AI1-02', '센서가 기록한 온도 숫자들을 가공해 "이번 주는 지난주보다 덥다"처럼 **목적과 의미를 담은** 자료는?', '정보', ['데이터', '데이터마이닝', '상관계수'], '데이터를 가공해 목적·의미·의도가 포함된 자료는 정보다.'),
    ('AI4-04', '자율주행 강화학습에서 "**차가 지금 있는 위치와 속도**"는 무엇에 해당하는가?', '상태', ['행동', '정책', '보상'], '지금 이 순간의 에이전트 상황은 상태다.'),
    ('AI4-04', '게임 강화학습에서 "**어떤 상황에서 어떤 수를 둘지 정한 전략**"은 무엇에 해당하는가?', '정책', ['상태', '보상', '환경'], '어떤 상태에서 어떤 행동을 할지 정하는 전략은 정책이다.'),
]

GATES = {
    'AND': lambda *x: int(all(x)), 'OR': lambda *x: int(any(x)),
    'XOR': lambda a, b: int(a != b), 'NOT': lambda a: 1 - a,
}
GATE_EXPRS = ['XOR(A, AND(A, B))', 'NOT(OR(A, B))', 'AND(OR(A, B), NOT(C))', 'XOR(OR(A, B), AND(A, B))',
              'OR(NOT(A), AND(B, C))', 'XOR(XOR(A, B), C)', 'NOT(AND(A, XOR(B, C)))']
TRUTH = {'XOR': [0, 1, 1, 0], 'OR': [0, 1, 1, 1], 'AND': [0, 0, 0, 1]}


def eval_gate(expr, env):
    """'XOR(A, AND(A, B))' 계산과 풀이 과정"""
    steps = []

    def ev(s):
        s = s.strip()
        if s in env:
            return env[s]
        name, inner = re.fullmatch(r'(\w+)\((.*)\)', s).groups()
        args, depth, cur = [], 0, ''
        for ch in inner:
            if ch == ',' and depth == 0:
                args.append(cur)
                cur = ''
                continue
            depth += ch == '('
            depth -= ch == ')'
            cur += ch
        args.append(cur)
        vals = [ev(a) for a in args]
        out = GATES[name](*vals)
        steps.append(f"{name}({', '.join(map(str, vals))}) = {out}")
        return out

    return ev(expr), steps


class Hard:
    def __init__(self, ITEMS, BY_ID, variants, explanation, pool, vkey):
        self.ITEMS, self.BY_ID, self.variants, self.explanation, self.pool, self.vkey = ITEMS, BY_ID, variants, explanation, pool, vkey
        self.rng = random.Random(HARD_SEED)
        self.bank = []
        for it in ITEMS:
            for v in variants(it):
                if v['type'] == 'tf':
                    self.bank.append({'iid': it['id'], 'topic': it['topic'], 'text': v['prompt'].strip(), 'truth': v['answer'],
                                      'why': v['explanation']})
        self.use = Counter()       # 문장이 보기로 나온 횟수
        self.item_use = Counter()  # 항목이 문제의 중심(concept)이 된 횟수
        self.keys = set()          # 정답 문장(한 번만)
        self.steps_used = set()
        self.apply_used = []

    # ------------------------------------------------------------ 문장 고르기
    @staticmethod
    def desc(s):
        return s['text'].split(': ', 1)[-1]

    @staticmethod
    def head(s):
        """'**정보**: …' → '정보' (용어가 앞에 붙은 문장만)"""
        return s['text'].split(': ', 1)[0].strip('*') if ': ' in s['text'] else None

    def key_statement(self, topic, truth):
        c = [s for s in self.bank if s['topic'] == topic and s['truth'] == truth and s['text'] not in self.keys]
        self.rng.shuffle(c)
        c.sort(key=lambda s: (self.item_use[s['iid']], self.use[s['text']]))
        s = c[0]
        self.keys.add(s['text'])
        return s

    def companions(self, key, truths, chosen):
        """key와 헷갈리는 항목(confuse) → 같은 주제 → 나머지 순으로, 항목·설명이 겹치지 않게"""
        rel = set(self.BY_ID[key['iid']].get('confuse') or [])
        for c in chosen:
            rel |= set(self.BY_ID[c['iid']].get('confuse') or [])
        out = []
        for truth in truths:
            cands = [s for s in self.bank if s['truth'] == truth and s['text'] not in self.keys
                     and s['iid'] not in {c['iid'] for c in chosen + out}
                     and self.desc(s) not in {self.desc(c) for c in chosen + out}
                     and (self.head(s) is None or self.head(s) not in {self.head(c) for c in chosen + out})]
            self.rng.shuffle(cands)
            cands.sort(key=lambda s: (0 if s['iid'] in rel else 1 if s['topic'] == key['topic'] else 2, self.use[s['text']]))
            out.append(cands[0])
        return out

    # ------------------------------------------------------------ 문제 형태
    def neg(self, topic):
        key = self.key_statement(topic, False)
        others = self.companions(key, [True, True, True], [key])
        return self._choose(key, others, '다음 설명 중 옳지 **않은** 것은?', 'neg')

    def pos(self, topic):
        key = self.key_statement(topic, True)
        others = self.companions(key, [False, False, False], [key])
        return self._choose(key, others, '다음 설명 중 옳은 것은?', 'pos')

    def _choose(self, key, others, prompt, form):
        for s in [key] + others:
            self.use[s['text']] += 1
        self.item_use[key['iid']] += 1
        if form == 'neg':
            expl = f"틀린 문장: {key['text']}\n{key['why']}"
        else:
            expl = f"옳은 문장: {key['text']}\n" + '\n'.join(f"틀림 — {s['text']}: {s['why']}" for s in others)
        return {'form': form, 'type': 'mcq', 'prompt': prompt, 'correct': key['text'], 'wrong': [s['text'] for s in others],
                'concept': key['iid'], 'explanation': expl}

    def combo(self, topic):
        pattern = self.rng.choice([(True, True, False), (True, False, True), (False, True, True), (True, False, False),
                                   (False, True, False), (True, True, True), (False, False, True), (True, False, True)])
        key = self.key_statement(topic, pattern[0])
        rest = self.companions(key, list(pattern[1:]), [key])
        sts = [key] + rest
        self.rng.shuffle(sts)
        for s in sts:
            self.use[s['text']] += 1
        correct = tuple(i for i, s in enumerate(sts) if s['truth'])
        label = lambda sub: ', '.join(GLYPH[i] for i in sub)  # noqa: E731
        subsets = [s for r in (1, 2, 3) for s in combinations(range(3), r) if s != correct]
        self.rng.shuffle(subsets)
        subsets.sort(key=lambda s: len(set(s) ^ set(correct)))
        concept = next((s['iid'] for s in sts if not s['truth']), key['iid'])
        self.item_use[concept] += 1
        body = '\n'.join(f'{GLYPH[i]}. {s["text"]}' for i, s in enumerate(sts))
        expl = '\n'.join(f"{GLYPH[i]} {'옳음' if s['truth'] else '틀림'}: {s['why']}" for i, s in enumerate(sts))
        return {'form': 'combo', 'type': 'mcq', 'prompt': f'옳은 것을 **모두** 고른 것은?\n{body}', 'correct': label(correct),
                'wrong': [label(s) for s in subsets[:3]], 'concept': concept, 'explanation': expl}

    # ------------------------------------------------------------ 코드
    def code_sets(self, m, vals=None, seed=HARD_SEED):
        rng = random.Random(seed + m)
        if vals:  # 최종 점검 모의고사: 숫자를 따로 준다
            F, K, S, N, B, E, C, B2, E2 = vals
        else:
            F, K, S = [16, 32, 64, 32, 64][m - 1], [3, 5, 3, 5, 3][m - 1], [1, 2, 2, 1, 2][m - 1]
            N, B, E = [10, 3, 4, 5, 10][m - 1], [32, 64, 16, 128, 32][m - 1], [10, 20, 5, 30, 15][m - 1]
            C, B2, E2 = [250, 128, 64, 100, 200][m - 1], [64, 32, 128, 16, 64][m - 1], [20, 10, 50, 25, 40][m - 1]
        cnn = (f"model = Sequential()\nmodel.add(Conv2D(filters={F}, kernel_size=({K}, {K}), strides={S}, activation='relu'))\n"
               f"model.add(MaxPooling2D(pool_size=(2, 2)))\nmodel.add(Dense({N}, activation='softmax'))\n"
               f"model.compile(optimizer='adam', loss='mean_squared_error')\nmodel.fit(x_train, y_train, batch_size={B}, epochs={E})")
        cnn_st = [
            ('AI8-02', True, f'`filters={F}`이므로 필터 개수는 {F}개다.', ''),
            ('AI8-02', False, f'`filters={F}`이므로 필터 크기는 {F}×{F}이다.', f'filters는 필터 개수다. 필터 크기는 kernel_size=({K}, {K})로 {K}×{K}이다.'),
            ('AI8-03', True, f'필터 크기는 {K}×{K}이다.', ''),
            ('AI8-03', False, f'`kernel_size=({K}, {K})`는 필터를 {K}칸씩 이동한다는 뜻이다.', '필터를 몇 칸씩 이동할지는 stride(strides)다. kernel_size는 필터 크기다.'),
            ('AI8-05', True, f'필터는 {S}칸씩 이동한다.', ''),
            ('AI8-05', False, f'`strides={S}`는 필터 개수가 {S}개라는 뜻이다.', f'strides는 필터를 몇 칸씩 이동할지다. 필터 개수는 filters={F}이다.'),
            ('AI8-06', True, 'MaxPooling은 특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남긴다.', ''),
            ('AI8-04', True, f'마지막 층은 {N}개 중 하나를 고르므로 softmax를 썼다.', ''),
            ('AI8-04', False, '마지막 층의 softmax는 둘 중 하나를 고를 때 쓰는 함수다.', '둘 중 하나 고르기는 sigmoid, 여러 개 중 하나 고르기는 softmax다.'),
            ('AI8-04', False, '합성곱 층의 relu는 둘 중 하나를 고르는 마지막 층에 쓰는 함수다.', 'relu는 CNN 등 대부분의 은닉층에 쓰는 기본값이다.'),
            ('AI8-08', True, '`model.compile()`은 모델의 학습방법을 정한다.', ''),
            ('AI8-08', False, '`model.compile()`을 실행하면 실제로 학습이 시작된다.', '학습 시작은 model.fit()이고, compile()은 학습방법을 정한다.'),
            ('AI8-08', True, "`optimizer='adam'`은 가중치를 고치는 방법을 정한다.", ''),
            ('AI8-08', False, "`optimizer='adam'`은 손실함수로 adam을 쓴다는 뜻이다.", 'optimizer는 가중치 고치는 방법이다. 손실함수는 loss로 정한다.'),
            ('AI8-10', True, f'데이터를 한 번에 {B}개씩 본다.', ''),
            ('AI8-10', False, f'전체 데이터를 {B}번 학습한다.', f'batch_size={B}는 한 번에 {B}개씩 본다는 뜻이고, 전체 데이터를 학습하는 횟수는 epochs={E}이다.'),
            ('AI8-11', True, f'전체 데이터를 {E}번 학습한다.', ''),
            ('AI8-11', False, f'데이터를 한 번에 {E}개씩 본다.', f'epochs={E}는 전체 데이터를 {E}번 학습한다는 뜻이다. 한 번에 보는 개수는 batch_size={B}이다.'),
            ('AI8-01', True, '`model.add()`로 층을 하나씩 추가한다.', ''),
        ]
        cnn_fill = [
            ('AI8-11', '위 코드는 전체 데이터를 **몇 번** 학습하나요? (숫자만)', str(E)),
            ('AI8-10', '위 코드는 데이터를 한 번에 **몇 개씩** 보나요? (숫자만)', str(B)),
            ('AI8-02', '위 코드의 합성곱 층은 필터를 **몇 개** 쓰나요? (숫자만)', str(F)),
            ('AI8-05', '위 코드의 필터는 **몇 칸씩** 이동하나요? (숫자만)', str(S)),
            ('AI8-04', '위 코드의 마지막 층은 **몇 개 중 하나**를 고르나요? (숫자만)', str(N)),
        ]
        lstm = (f"model = Sequential()\nmodel.add(LSTM({C}, activation='tanh'))\nmodel.add(Dense(1, activation='sigmoid'))\n"
                f"model.compile(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error')\n"
                f"model.fit(x_train, y_train, batch_size={B2}, epochs={E2})")
        lstm_st = [
            ('AI8-12', True, f'LSTM 층의 cell 개수는 {C}개다.', ''),
            ('AI8-12', False, f'LSTM 층의 필터 개수는 {C}개다.', f"LSTM({C}, activation='tanh')에서 {C}는 cell 개수다."),
            ('AI8-12', True, 'LSTM 층의 활성화 함수는 tanh이다.', ''),
            ('AI8-04', False, 'LSTM 층의 tanh는 CNN 등 대부분의 은닉층에 쓰는 기본값이다.', '그것은 relu다. tanh는 RNN, LSTM 내부에 쓴다.'),
            ('AI8-04', True, '마지막 층의 sigmoid는 둘 중 하나를 고를 때 쓴다.', ''),
            ('AI8-04', False, '마지막 층의 sigmoid는 여러 개 중 하나를 고를 때 쓴다.', '여러 개 중 하나 고르기는 softmax, 둘 중 하나 고르기는 sigmoid다.'),
            ('AI8-13', True, '가중치를 고치는 방법으로 Adamax를 쓴다.', ''),
            ('AI8-13', False, '손실함수로 Adamax를 쓴다.', "Adamax는 optimizer(가중치 고치는 방법)이고, 손실함수는 loss='mean_squared_error'(MSE)다."),
            ('AI8-13', True, '손실함수로 MSE(오차제곱의 평균)를 쓴다.', ''),
            ('AI8-13', False, '손실함수로 MAE를 쓴다.', "loss='mean_squared_error'는 MSE다."),
            ('AI8-10', True, f'데이터를 한 번에 {B2}개씩 본다.', ''),
            ('AI8-11', False, f'데이터를 한 번에 {E2}개씩 본다.', f'epochs={E2}는 전체 데이터를 {E2}번 학습한다는 뜻이다.'),
            ('AI7-08', True, 'LSTM은 RNN의 단점을 극복한 모델이다.', ''),
        ]
        lstm_fill = [
            ('AI8-12', '위 코드의 LSTM 층은 cell이 **몇 개**인가요? (숫자만)', str(C)),
            ('AI8-11', '위 코드는 전체 데이터를 **몇 번** 학습하나요? (숫자만)', str(E2)),
            ('AI8-10', '위 코드는 데이터를 한 번에 **몇 개씩** 보나요? (숫자만)', str(B2)),
            ('AI8-13', '위 코드에서 **가중치를 고치는 방법**을 정하는 인자 이름은?', 'optimizer'),
            ('AI8-13', '위 코드에서 **손실함수**를 정하는 인자 이름은?', 'loss'),
        ]
        return rng, (cnn, cnn_st, cnn_fill), (lstm, lstm_st, lstm_fill)

    def codeblock(self, rng, code, sts, negative):
        trues = [s for s in sts if s[1]]
        falses = [s for s in sts if not s[1]]
        rng.shuffle(trues)
        rng.shuffle(falses)
        if negative:
            key, others = falses[0], self._distinct(trues, 3, falses[0])
            prompt = '다음 코드에 대한 설명으로 옳지 **않은** 것은?'
        else:
            key, others = trues[0], self._distinct(falses, 3, trues[0])
            prompt = '다음 코드에 대한 설명으로 옳은 것은?'
        it = self.BY_ID[key[0]]
        self.item_use[key[0]] += 1
        why = '\n'.join(f"{'X' if not s[1] else 'O'} {s[2]}" + (f' → {s[3]}' if s[3] else '') for s in [key] + others if not s[1])
        return {'form': 'codeblock', 'type': 'mcq', 'prompt': prompt, 'code': code, 'lang': 'python', 'correct': key[2],
                'wrong': [s[2] for s in others], 'concept': key[0],
                'explanation': self.explanation(it, f'틀린 문장: {why}')}

    @staticmethod
    def _distinct(pool, n, key):
        out = []
        for s in pool:
            if s[2] != key[2] and all(s[2] != o[2] for o in out):
                out.append(s)
            if len(out) == n:
                break
        return out

    def codefill(self, rng, code, fills):
        iid, prompt, ans = rng.choice(fills)
        self.item_use[iid] += 1
        it = self.BY_ID[iid]
        return {'form': 'codefill', 'type': 'fill', 'prompt': prompt, 'code': code, 'lang': 'python', 'answer': ans,
                'acceptableAnswers': [], 'ignoreSpaces': True, 'ignoreCase': True, 'concept': iid,
                'explanation': self.explanation(it, f'정답: {ans}')}

    # ------------------------------------------------------------ 게이트
    def gate2(self, m):
        it = self.BY_ID['AI5-08']
        if m % 2:  # 조합 계산
            expr = GATE_EXPRS[(m // 2) % len(GATE_EXPRS)]
            env = {'A': self.rng.randint(0, 1), 'B': self.rng.randint(0, 1), 'C': self.rng.randint(0, 1)}
            used = [v for v in 'ABC' if v in expr]
            out, steps = eval_gate(expr, env)
            code = ', '.join(f'{v} = {env[v]}' for v in used) + f'\n{expr} = ?'
            return {'form': 'gate2', 'type': 'predict', 'prompt': '논리 게이트를 조합했다. 출력은?', 'code': code, 'lang': 'text',
                    'correct': str(out), 'wrong': [str(1 - out)], 'fixed': True, 'concept': 'AI5-08',
                    'explanation': self.explanation(it, '안쪽부터 계산: ' + ' → '.join(steps))}
        g = ['XOR', 'OR', 'AND'][(m // 2 - 1) % 3]
        rows = [(0, 0), (0, 1), (1, 0), (1, 1)]
        code = 'A B | 출력\n' + '\n'.join(f'{a} {b} | {o}' for (a, b), o in zip(rows, TRUTH[g]))
        return {'form': 'gate2', 'type': 'mcq', 'prompt': '다음 진리표처럼 동작하는 게이트는?', 'code': code, 'lang': 'text',
                'correct': g, 'wrong': [x for x in ['AND', 'OR', 'XOR', 'NOT'] if x != g][:3], 'concept': 'AI5-08',
                'explanation': self.explanation(it)}

    # ------------------------------------------------------------ 순서 추론
    def step_questions(self):
        out = []
        for iid, name in [('AI1-09', '데이터 분석 순서'), ('AI5-03', '퍼셉트론에서 신호가 지나가는 순서'), ('AI4-08', '강화학습 과정')]:
            lines = next(v['lines'] for v in self.BY_ID[iid]['extra'] if v['form'] == 'order')
            n = len(lines)
            for i in range(n - 1):
                wrong = [lines[j] for j in sorted(range(n), key=lambda j: abs(j - i - 1)) if j not in (i, i + 1)][:3]
                out.append((iid, f"**{name}**에서 “{lines[i]}” **바로 다음** 단계는?", lines[i + 1], wrong))
            for i in range(1, n - 1):
                wrong = [lines[j] for j in sorted(range(n), key=lambda j: abs(j - i)) if j != i][:3]
                out.append((iid, f"**{name}**에서 **{i + 1}번째** 단계는?", lines[i], wrong))
        self.rng.shuffle(out)
        return out

    def step(self, bank):
        iid, prompt, correct, wrong = bank.pop()
        self.item_use[iid] += 1
        self.steps_used.add(prompt)
        return {'form': 'step', 'type': 'mcq', 'prompt': prompt, 'correct': correct, 'wrong': wrong, 'concept': iid,
                'explanation': self.explanation(self.BY_ID[iid])}

    def apply(self, sc):
        iid, prompt, correct, wrong, why = sc
        self.item_use[iid] += 1
        self.apply_used.append(sc)
        return {'form': 'apply', 'type': 'mcq', 'prompt': prompt, 'correct': correct, 'wrong': wrong, 'concept': iid,
                'explanation': self.explanation(self.BY_ID[iid], why)}

    # ------------------------------------------------------------ 남은 빈칸 문제
    def leftover_fill(self, topics):
        vkey = self.vkey
        for t in topics:
            for it in self.ITEMS:
                if it['topic'] != t:
                    continue
                for v in self.pool.vs[it['id']]:
                    if v['form'] == 'fill' and vkey(v) not in self.pool.used and '___' in v['prompt'] and not v['prompt'].startswith('___'):
                        self.pool.used.add(vkey(v))
                        self.item_use[it['id']] += 1
                        return dict(v)
        return None

    def essay(self, iid, m):
        base = next(v for v in self.variants(self.BY_ID[iid]) if v['form'] == 'essay')
        q = dict(base)
        q['prompt'] = ESSAY_PROMPTS[iid][m - 1]
        return q

    # ------------------------------------------------------------ 한 회
    def mock(self, m, steps):
        T = list(range(1, 9))
        rng = self.rng
        qs = []
        skip = T[(m * 3) % 8]
        for t in [t for t in T if t != skip][:PLAN['neg']]:
            qs.append(self.neg(t))
        pos_t = rng.sample(T, PLAN['pos'])
        if skip not in pos_t:
            pos_t[0] = skip
        for t in pos_t:
            qs.append(self.pos(t))
        for t in rng.sample(T, PLAN['combo']):
            qs.append(self.combo(t))
        crng, (cnn, cnn_st, cnn_fill), (lstm, lstm_st, lstm_fill) = self.code_sets(m)
        neg_first = m % 2 == 1
        qs.append(self.codeblock(crng, cnn, cnn_st, neg_first))
        qs.append(self.codeblock(crng, lstm, lstm_st, not neg_first))
        qs.append(self.codefill(crng, cnn, cnn_fill))
        qs.append(self.codefill(crng, lstm, lstm_fill))
        qs.append(self.gate2(m))
        for _ in range(PLAN['step']):
            qs.append(self.step(steps))
        for sc in SCENARIOS[(m - 1) * PLAN['apply']:m * PLAN['apply']]:
            qs.append(self.apply(sc))
        covered = Counter(self.BY_ID[q['concept']]['topic'] for q in qs)
        for _ in range(PLAN['fill']):
            f = self.leftover_fill(sorted(T, key=lambda t: (covered[t], rng.random())))
            if f:
                covered[self.BY_ID[f['concept']]['topic']] += 1
                qs.append(f)
        return qs

    def build(self, no_adjacent):
        # 상황 문제는 회마다 겹치지 않게 섞어 둔다
        self.rng.shuffle(SCENARIOS)
        steps = self.step_questions()
        units = []
        for m in range(1, HARD_MOCKS + 1):
            body = no_adjacent(self.mock(m, steps), self.rng)
            essays = [self.essay(i, m) for i in ('AI4-07', 'AI2-07', 'AI4-08')]
            units.append((f'AI.H{m}', body + essays))
        return units
