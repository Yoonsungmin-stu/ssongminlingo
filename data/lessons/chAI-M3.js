// 자동 생성: tools/ai_gen/build.py — 직접 고치지 말고 tools/ai_gen/items.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "기말 모의고사 3",
 "emoji": "📝",
 "notes": [
  {
   "title": "기말 모의고사 3",
   "blocks": [
    {
     "type": "p",
     "text": "전 범위 30문제: 서술형 3개(회귀와 분류의 구분, 명시적 프로그래밍과 머신러닝 차이, 강화학습)와 코드 문제를 포함해요."
    },
    {
     "type": "tip",
     "text": "서술형은 다 쓴 뒤 모범답안과 키워드를 보고 스스로 채점해요."
    }
   ]
  }
 ],
 "questions": [
  {
   "type": "mcq",
   "prompt": "CNN 은닉층에 가장 많이 쓰는(기본값) 활성화 함수는?",
   "code": "model.add(Conv2D(32,\n    kernel_size=(3, 3),\n    activation=?))",
   "lang": "python",
   "concept": "AI8-04",
   "explanation": "정리본: activation: 사용한 활성화 함수 ex) relu(렐루-CNN 등 대부분의 은닉층 (기본값)), tanh(하이퍼볼릭탄젠트-RNN, LSTM 내부), softmax(소프트맥스-여러 개 중 하나 고르기(마지막 층)), sigmoid(시그모이드-둘 중 하나 고르기(마지막 층), LSTM의 게이트) · 강의자료 보충: softmax는 입력값이 여러 항목 중 하나일 확률을 0~1로 계산한다 (CNN p.4). relu는 0보다 작으면 0, 크면 그대로 출력한다 (CNN p.13). (정리본 · 10.1_CNN_1 p.4, 13)",
   "choices": [
    "relu",
    "tanh",
    "sigmoid",
    "softmax"
   ],
   "answer": 0,
   "id": "f033e6ccbd"
  },
  {
   "type": "tf",
   "prompt": "Dense(10, ...)의 10은 전체 데이터를 10번 학습한다는 뜻이다.",
   "answer": false,
   "concept": "AI8-07",
   "explanation": "정리본: Dense(뉴런개수, 활성화함수) (정리본)",
   "id": "0bf38b4119"
  },
  {
   "type": "tf",
   "prompt": "`epochs=10`은 데이터를 한 번에 10개씩 보라는 뜻이다.",
   "answer": false,
   "concept": "AI8-11",
   "explanation": "정리본: epochs=10 이라는 것은 전체 데이터를 10번 학습하라는 것 (정리본)",
   "id": "5d08f5d046"
  },
  {
   "type": "mcq",
   "prompt": "데이터 분석 순서에서 **모델링 바로 다음** 단계는?",
   "concept": "AI1-09",
   "explanation": "정리본: 데이터 분석 순서: 문제 정의 → 데이터 수집 → 탐색 및 전처리 → 모델링 → 시각화 → 결과 해석 · 강의자료 보충: 문제 정의는 쉬워 보이지만 가장 중요하고 어려운 단계다 (p.59). (07_인공지능과_데이터_과학 p.58)",
   "choices": [
    "데이터 수집",
    "시각화",
    "탐색 및 전처리",
    "결과 해석"
   ],
   "answer": 1,
   "id": "4dfa843f3d"
  },
  {
   "type": "tf",
   "prompt": "**인공지능**: 명시적 프로그래밍 없이 학습을 통해 성능을 높여 나가는 인공지능",
   "answer": false,
   "concept": "AI2-02",
   "explanation": "거짓 — 이 설명은 머신러닝이다. 인공지능과(와) 헷갈리지 말 것. · 정리본: 머신러닝: 명시적 프로그래밍 없이 학습을 통해 성능을 높여 나가는 인공지능 (09_인공_신경망_기술 p.60)",
   "id": "f8b797a6f6"
  },
  {
   "type": "tf",
   "prompt": "**MSE**: 오차값의 평균 (오차 크기를 표현하는 법)",
   "answer": false,
   "concept": "AI3-02",
   "explanation": "거짓 — 이 설명은 MAE이다. MSE과(와) 헷갈리지 말 것. · 정리본: MAE(Mean Absolute Error-오차값의 평균) · 강의자료 보충: 강의자료 명칭은 평균 절대값 오차(Mean Absolute Error)로, 오차의 (절대)값을 더해 데이터 개수로 나눈다 (p.26). (08_스스로_학습하는_머신러닝 p.26)",
   "id": "9e11acb399"
  },
  {
   "type": "fill",
   "prompt": "___ : 주어진 데이터를 바탕으로 예측하고자 하는 값을 유추\n(빈칸에 들어갈 용어)",
   "answer": "회귀",
   "acceptableAnswers": [
    "regression"
   ],
   "concept": "AI4-05",
   "explanation": "정리본: 회귀: 주어진 데이터를 바탕으로 예측하고자 하는 값을 유추 ex) 몸무게, 주가 (08_스스로_학습하는_머신러닝 p.42~43)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "4db8f4f910"
  },
  {
   "type": "fill",
   "prompt": "AI의 1차겨울(XOR을 못품) → 다층퍼셉트론(___)로 해결",
   "answer": "MLP",
   "acceptableAnswers": [],
   "concept": "AI5-06",
   "explanation": "정리본: AI의 1차겨울(XOR을 못품) → 다층퍼셉트론(MLP)로 해결 · 강의자료 보충: 민스키 교수는 퍼셉트론이 AND·OR은 구현하지만 XOR은 못 한다는 것을 증명했다. 두 입력에 가중치를 곱한 값은 선형이라 XOR을 나누는 직선이 없다 (p.37~39). (09_인공_신경망_기술 p.35~42)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "926ad1a35e"
  },
  {
   "type": "fill",
   "prompt": "___ : 객체가 있을만한 영역을 선택적으로 탐색, 실시간 응답 제공이 어려움\n(빈칸에 들어갈 용어)",
   "answer": "R-CNN",
   "acceptableAnswers": [
    "RCNN"
   ],
   "concept": "AI6-09",
   "explanation": "정리본: R-CNN: 기존 합성곱 신경망 모델 중에서 객체가 있을만한 영역을 선택적으로 탐색, 실시간 응답 제공이 어려움, 후보영역을 찾고 각 영역을 CNN에 적용해 특징 추출, 추출한 특징을 이용해 분류모델 적용해 각 영역별 클래스를 판단. (10_딥러닝의_세계로 p.41)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "3ba19d51e3"
  },
  {
   "type": "tf",
   "prompt": "GAN에서 예측값이 0.5에 가까울수록 진위여부를 판별 못하는 것이니 좋은 모델이다.",
   "answer": true,
   "concept": "AI7-11",
   "explanation": "정리본: 예측값이 0.5에 가까울수록 진위여부를 판별 못하는 것이니 좋은 모델이다 (11.1_순환_신경망과_적대적_생성_신경망_1 p.29~31)",
   "id": "d299be82ff"
  },
  {
   "type": "mcq",
   "prompt": "퍼셉트론에서 **가중치 바로 다음** 단계는?",
   "concept": "AI5-03",
   "explanation": "정리본: 퍼셉트론: 입력 → 가중치 → 신호합침 → 활성화함수 → 출력 (09_인공_신경망_기술 p.10~11)",
   "choices": [
    "활성화 함수",
    "입력",
    "신호 합침",
    "출력"
   ],
   "answer": 2,
   "id": "c836f1a143"
  },
  {
   "type": "tf",
   "prompt": "`kernel_size=(2, 2)`는 필터 크기가 2×2라는 뜻이다.",
   "answer": true,
   "concept": "AI8-03",
   "explanation": "정리본: kernel_size(x,y): 필터 크기는 x*y (정리본)",
   "id": "272394579d"
  },
  {
   "type": "tf",
   "prompt": "`LSTM(250, activation='tanh')`의 250은 epochs 수다.",
   "answer": false,
   "concept": "AI8-12",
   "explanation": "정리본: LSTM(250, activation='tanh'): cell 개수가 250개 활성화 함수는 tanh (정리본)",
   "id": "40655ac060"
  },
  {
   "type": "tf",
   "prompt": "RNN은 기준정보와 그 정보를 사용하는 지점의 거리가 멀 경우 학습능력이 저하된다.",
   "answer": true,
   "concept": "AI7-06",
   "explanation": "정리본: RNN: 기준정보와 그 정보를 사용하는 지점의 거리가 멀 경우 학습능력이 저하된다는 단점이 있음 · 강의자료 보충: 이 문제를 Vanishing Gradient라고 부르고, 이를 극복한 모델이 LSTM이다 (RNN p.7). (11.1RNN_1 p.7)",
   "id": "2b8f254898"
  },
  {
   "type": "fill",
   "prompt": "데이터를 한 번에 64개씩 보도록 코드를 완성하세요.",
   "answer": "batch_size",
   "acceptableAnswers": [],
   "code": "model.fit(x_train, y_train,\n    ___=64,\n    epochs=10)",
   "lang": "python",
   "concept": "AI8-10",
   "explanation": "정리본: batch_size=32 라는 것은 데이터를 한 번에 32개씩 보라는 것 (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "26aa77bd52"
  },
  {
   "type": "predict",
   "prompt": "AND 게이트에 다음 값을 넣으면 출력은?",
   "code": "입력: 1, 1\nAND(1, 1) = ?",
   "lang": "text",
   "concept": "AI5-08",
   "explanation": "정리본: NOT: 1개 입력→1개 출력, 논리부정연산, 입력값과 반대값 출력 / OR: 2개 이상 입력→1개 출력, 논리합연산, 입력이 하나라도 1이면 1출력 / AND: 2개 이상 입력→1개 출력, 논리곱연산, 입력이 하나라도 0이면 0출력 / XOR: 배타적논리합연산, 입력값이 서로 다르면 1, 서로 같으면 0 출력 (09_인공_신경망_기술 p.14~20, 35~41)",
   "choices": [
    "0",
    "1"
   ],
   "answer": 1,
   "id": "a78b9a537d"
  },
  {
   "type": "mcq",
   "prompt": "**tanh**에 대한 설명으로 옳은 것은?",
   "concept": "AI8-04",
   "explanation": "정리본: activation: 사용한 활성화 함수 ex) relu(렐루-CNN 등 대부분의 은닉층 (기본값)), tanh(하이퍼볼릭탄젠트-RNN, LSTM 내부), softmax(소프트맥스-여러 개 중 하나 고르기(마지막 층)), sigmoid(시그모이드-둘 중 하나 고르기(마지막 층), LSTM의 게이트) · 강의자료 보충: softmax는 입력값이 여러 항목 중 하나일 확률을 0~1로 계산한다 (CNN p.4). relu는 0보다 작으면 0, 크면 그대로 출력한다 (CNN p.13). (정리본 · 10.1_CNN_1 p.4, 13)",
   "choices": [
    "CNN 등 대부분의 은닉층 (기본값)",
    "둘 중 하나 고르기 (마지막 층), LSTM의 게이트",
    "여러 개 중 하나 고르기 (마지막 층)",
    "RNN, LSTM 내부"
   ],
   "answer": 3,
   "id": "90941d0f1c"
  },
  {
   "type": "fill",
   "prompt": "___ : 입력 1개, 출력 여러 개 — 이미지 한 개를 분석해 이미지를 묘사하는 문장 생성\n(빈칸에 들어갈 용어)",
   "answer": "1:n",
   "acceptableAnswers": [
    "1 : n",
    "일대다"
   ],
   "concept": "AI7-05",
   "explanation": "정리본: 1:n구조 - 입력 1개, 출력 여러 개, ex) 이미지 한 개를 분석해 이미지를 묘사하는 문장 생성 / n:1구조 - ex) 문장을 분석해 긍정/부정 or Yes/No 출력 / n:m구조 - ex) 번역 · 강의자료 보충: 강의자료는 일대다를 1:m으로 쓰고, 이미지 캡셔닝이라고 부른다 (p.9). 다대다는 시퀀스 매칭이라고도 한다 (p.12). (11.1_순환_신경망과_적대적_생성_신경망_1 p.8~12)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "23c83c96f5"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“모델 학습방법 정하기”",
   "concept": "AI8-08",
   "explanation": "정리본: model.compile() → 모델 학습방법 정하기. optimizer: 가중치 고치는 방법: adam(like 경사하강법) (정리본)",
   "choices": [
    "model.add()",
    "model.compile()",
    "model.fit()",
    "optimizer"
   ],
   "answer": 1,
   "id": "3e272d27f1"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“여러 장의 가짜와 진짜 이미지로 학습 후 새 이미지가 진짜인지 가짜인지 판별”",
   "concept": "AI7-10",
   "explanation": "정리본: 생성모델은 세상에 없는 이미지를 생성하고, 판별모델은 여러장의 가짜와 진짜 이미지로 학습 후 새 이미지가 진짜인지 가짜인지 판별. 생성모델과 식별모델이 대립해 서로의 성능을 점차 개선한다. · 강의자료 보충: 위조지폐범(생성 모델)과 경찰(판별 모델)에 비유한다 (p.31). (11.1_순환_신경망과_적대적_생성_신경망_1 p.27~31)",
   "choices": [
    "생성모델",
    "에이전트",
    "판별모델(식별모델)",
    "커널(필터)"
   ],
   "answer": 2,
   "id": "e3717a80c7"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**Conv2D**: ___ 층",
   "answer": "합성곱",
   "acceptableAnswers": [],
   "concept": "AI8-02",
   "explanation": "정리본: Conv2D: 합성곱 / filter: 필터 개수 · 강의자료 보충: Keras 코드에서는 인자 이름이 filters(복수형)다. (정리본 · 10.1_CNN_1 p.11)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "357c4bfe52"
  },
  {
   "type": "fill",
   "prompt": "___ : 컴퓨터가 인간의 말을 알아들을 수 있게 함\n(빈칸에 들어갈 용어)",
   "answer": "자연어처리",
   "acceptableAnswers": [
    "자연어 처리"
   ],
   "concept": "AI7-07",
   "explanation": "정리본: 자연어처리: 컴퓨터가 인간의 말을 알아들을 수 있게 함 - RNN이 잘함 (11.1_순환_신경망과_적대적_생성_신경망_1 p.18)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "d04608c743"
  },
  {
   "type": "tf",
   "prompt": "**model.add()**: 층 추가",
   "answer": true,
   "concept": "AI8-01",
   "explanation": "정리본: model.add(): 층 추가 (정리본 (Keras 코드는 강의자료에 없음))",
   "id": "93bc08ca5e"
  },
  {
   "type": "tf",
   "prompt": "**MaxPooling**: 특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법",
   "answer": true,
   "concept": "AI8-06",
   "explanation": "정리본: MaxPooling: 특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법 · 강의자료 보충: Pooling은 크기를 줄이거나 특정 데이터를 강조하고, 입력의 변화에 영향을 적게 받는다 (CNN p.14). (정리본 · 10.1_CNN_1 p.14)",
   "id": "7397bbbae3"
  },
  {
   "type": "fill",
   "prompt": "학습을 실제로 시작하는 코드를 완성하세요.",
   "answer": "fit",
   "acceptableAnswers": [
    "fit()"
   ],
   "code": "model.___(x_train, y_train,\n    batch_size=32,\n    epochs=10)",
   "lang": "python",
   "concept": "AI8-09",
   "explanation": "정리본: model.fit(x_train, y_train, batch_size=32, epochs=10) → 실제로 학습 시작 (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "89b6cd6376"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**DQN**: ___ 이용, 환경과 상호작용하는 에이전트 학습, 보상을 최대로 받는 쪽으로 액션, 학습하면서 의사결정 전략 정책 수립",
   "answer": "강화학습",
   "acceptableAnswers": [
    "강화 학습"
   ],
   "concept": "AI7-12",
   "explanation": "정리본: DQN(Deep-Q Network): 강화학습 이용, 환경과 상호작용하는 에이전트 학습, 임의의 상태에서 액션을 취하며 보상을 받음, 에이전트는 보상을 최대로 받는 쪽으로 액션, 학습하면서 의사결정 전략 정책 수립 ex)알파고, 자율주행 (11._인공지능개요 p.20~21)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "39cb90dbae"
  },
  {
   "type": "fill",
   "prompt": "___ : 필터를 몇칸씩 이동할지\n(빈칸에 들어갈 용어)",
   "answer": "stride",
   "acceptableAnswers": [
    "strides"
   ],
   "concept": "AI8-05",
   "explanation": "정리본: stride: 필터를 몇칸씩 이동할지 · 강의자료 보충: Keras 코드에서는 인자 이름이 strides(복수형)다. (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "2512c8f79c"
  },
  {
   "type": "essay",
   "prompt": "명시적 프로그래밍과 비교했을 때 머신러닝의 장단점을 서술하시오.",
   "answer": "명시적프로그래밍은 사람이 입력에 대한 규칙 하나하나를 직접 코드로 정해주는 방식으로 단순한 규칙의 문제에선 정확하고 오류가 적다. 하지만 정해준 일만 할 수 있고, 규칙에 벗어난 예외에 대응하지 못한다. 머신러닝은 데이터를 학습시키면 컴퓨터가 스스로 규칙을 찾아낸다. 학습을 반복하며 오차를 줄여 성능을 높이고 사람이 찾기 어려운 규칙도 찾아내고, 새로운 데이터에 대응할 수 있지만 많은 데이터가 필요하고 긴 학습시간이 필요하다.",
   "keywords": [
    "규칙",
    "직접|일일이",
    "오류",
    "예외",
    "스스로",
    "데이터",
    "학습시간|학습 시간"
   ],
   "concept": "AI2-07",
   "explanation": "정리본: 명시적프로그래밍은 사람이 입력에 대한 규칙 하나하나를 직접 코드로 정해주는 방식으로 단순한 규칙의 문제에선 정확하고 오류가 적다. 하지만 정해준 일만 할 수 있고, 규칙에 벗어난 예외에 대응하지 못한다. 머신러닝은 데이터를 학습시키면 컴퓨터가 스스로 규칙을 찾아낸다. 학습을 반복하며 오차를 줄여 성능을 높이고 사람이 찾기 어려운 규칙도 찾아내고, 새로운 데이터에 대응할 수 있지만 많은 데이터가 필요하고 긴 학습시간이 필요하다. (08_스스로_학습하는_머신러닝 p.9~16)",
   "id": "2632cef0ac"
  },
  {
   "type": "essay",
   "prompt": "지도학습의 회귀와 분류를 비교해 설명하시오.",
   "answer": "회귀는 연속적인 숫자 값을 예측하고, 분류는 정해진 클래스 중 하나를 고르는 것이다.",
   "keywords": [
    "연속|숫자",
    "예측",
    "클래스",
    "고르|하나"
   ],
   "concept": "AI4-07",
   "explanation": "정리본: 회귀는 연속적인 숫자 값을 예측하고, 분류는 정해진 클래스 중 하나를 고르는 것이다. (08_스스로_학습하는_머신러닝 p.42~44)",
   "id": "ac4f27a64d"
  },
  {
   "type": "essay",
   "prompt": "강화학습이 무엇인지와 그 과정을 쓰시오.",
   "answer": "강화학습은 실수로부터 학습하는 방법이다. 에이전트는 현재 상태를 관찰하고 정책에 따라 행동을 고른다. 그러면 환경이 반응해 상태가 바뀌고 에이전트는 보상을 받는다. 에이전트는 이 경험으로 보상을 최대화하는 방향으로 정책을 고친다. 이 과정을 반복한다.",
   "keywords": [
    "에이전트",
    "상태",
    "행동",
    "보상",
    "정책",
    "환경|반응",
    "실수"
   ],
   "concept": "AI4-08",
   "explanation": "정리본: 강화학습은 실수로부터 학습하는 방법이다. 에이전트는 현재 상태를 관찰하고 정책에 따라 행동을 고른다. 그러면 환경이 반응해 상태가 바뀌고 에이전트는 보상을 받는다. 에이전트는 이 경험으로 보상을 최대화하는 방향으로 정책을 고친다. 이 과정을 반복한다. (08_스스로_학습하는_머신러닝 p.37~39)",
   "id": "81d2ae5390"
  }
 ]
};
