// 자동 생성: tools/ai_gen/build.py — 직접 고치지 말고 tools/ai_gen/items.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "기말 모의고사 1",
 "emoji": "📝",
 "notes": [
  {
   "title": "기말 모의고사 1",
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
   "prompt": "다음 코드에서 `loss='mean_squared_error'`의 의미는?",
   "code": "model.compile(optimizer=Adamax(learning_rate=0.01),\n    loss='mean_squared_error')",
   "lang": "python",
   "concept": "AI8-13",
   "explanation": "정리본: model.compile(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error'): 가중치 고치는 방법으로 Adamax를, 손실함수는 MSE를 사용 (정리본)",
   "choices": [
    "활성화 함수로 MSE를 사용",
    "손실함수로 MSE를 사용",
    "손실함수로 MAE를 사용",
    "가중치 고치는 방법으로 MSE를 사용"
   ],
   "answer": 1,
   "id": "fc7075b601"
  },
  {
   "type": "tf",
   "prompt": "**model.fit()**: 실제로 학습 시작",
   "answer": true,
   "concept": "AI8-09",
   "explanation": "정리본: model.fit(x_train, y_train, batch_size=32, epochs=10) → 실제로 학습 시작 (정리본)",
   "id": "f3f79c9bce"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“필터를 몇칸씩 이동할지”",
   "concept": "AI8-05",
   "explanation": "정리본: stride: 필터를 몇칸씩 이동할지 · 강의자료 보충: Keras 코드에서는 인자 이름이 strides(복수형)다. (정리본)",
   "choices": [
    "Conv2D",
    "MaxPooling",
    "stride",
    "kernel_size"
   ],
   "answer": 2,
   "id": "6849597ee4"
  },
  {
   "type": "tf",
   "prompt": "**상관계수**: 한 변수가 다른 변수의 직접적 원인이 됨",
   "answer": false,
   "concept": "AI1-05",
   "explanation": "거짓 — 이 설명은 인과관계이다. 상관계수과(와) 헷갈리지 말 것. · 정리본: 인과관계: 한 변수가 다른 변수의 직접적 원인이 됨 · 강의자료 보충: 아이스크림 판매량과 익사 사고는 상관관계는 높지만 인과관계는 찾기 어렵다 (p.35~36). (07_인공지능과_데이터_과학 p.36)",
   "id": "1eba5f66ea"
  },
  {
   "type": "fill",
   "prompt": "___ : 사람이 일일이 규칙을 코딩, 단순한 규칙에 적합, 오류 적음, 정해진 그 일만 가능, 예외에 약함\n(빈칸에 들어갈 용어)",
   "answer": "명시적 프로그래밍",
   "acceptableAnswers": [
    "명시적프로그래밍"
   ],
   "concept": "AI2-06",
   "explanation": "정리본: 명시적 프로그래밍: 사람이 일일이 규칙을 코딩, 단순한 규칙에 적합, 오류 적음, 정해진 그 일만 가능, 예외에 약함 · 강의자료 보충: 손글씨 숫자 0을 \"하나의 닫힌 원\"으로 정의하면 위쪽에 틈이 있는 0은 인식하지 못한다 (p.15~16). (08_스스로_학습하는_머신러닝 p.9~16)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "343eaea9d3"
  },
  {
   "type": "fill",
   "prompt": "머신러닝에서의 학습: 오차를 줄이는 방향으로 가중치(w)와 ___(b)를 조정 = 최적화",
   "answer": "편향",
   "acceptableAnswers": [
    "bias"
   ],
   "concept": "AI3-01",
   "explanation": "정리본: 학습: 가중치(w)를 조정해 지금 있는 데이터에 fit하게 하는 것. 머신러닝에서의 학습: 오차를 줄이는 방향으로 가중치(w)와 편향(b)를 조정 = 최적화 (08_스스로_학습하는_머신러닝 p.28 · 선형회귀_1 p.6)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "432cce75f8"
  },
  {
   "type": "mcq",
   "prompt": "**환경**에 대한 설명으로 옳은 것은?",
   "concept": "AI4-04",
   "explanation": "정리본: 에이전트: 학습하고 행동하는 주체 / 환경: 에이전트가 놓인 공간, 행동에 반응함 / 상태: 지금 이 순간의 에이전트 상황 / 행동: 상태에서 에이전트가 고를 수 있는 선택 / 보상: 행동의 결과로 받는 이득 또는 벌칙 / 정책: 어떤 상태에서 어떤 행동을 할지 정하는 전략 (08_스스로_학습하는_머신러닝 p.38~39)",
   "choices": [
    "지금 이 순간의 에이전트 상황",
    "상태에서 에이전트가 고를 수 있는 선택",
    "학습하고 행동하는 주체",
    "에이전트가 놓인 공간, 행동에 반응함"
   ],
   "answer": 3,
   "id": "ca363d10d7"
  },
  {
   "type": "tf",
   "prompt": "**퍼셉트론의 계산**: 활성화 함수에 입력된 신호 합산 값을 다음 퍼셉트론에 전달할지 말지를 결정하는 값",
   "answer": false,
   "concept": "AI5-05",
   "explanation": "거짓 — 이 설명은 임계값(문턱값)이다. 퍼셉트론의 계산과(와) 헷갈리지 말 것. · 정리본: 임계값(문턱값): 활성화 함수에 입력된 신호 합산 값을 다음 퍼셉트론에 전달할지 말지를 결정하는 값 (09_인공_신경망_기술 p.12, 34)",
   "id": "493bda726b"
  },
  {
   "type": "fill",
   "prompt": "___ : 객체가 속한 영역과 다른 객체가 속한 영역 나누기\n(빈칸에 들어갈 용어)",
   "answer": "객체 분할",
   "acceptableAnswers": [
    "객체분할"
   ],
   "concept": "AI6-08",
   "explanation": "정리본: 객체분할: 객체가 속한 영역과 다른 객체가 속한 영역 나누기 (10_딥러닝의_세계로 p.38)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "9b8aaaf1d9"
  },
  {
   "type": "mcq",
   "prompt": "**자연어처리**에 대한 설명으로 옳은 것은?",
   "concept": "AI7-07",
   "explanation": "정리본: 자연어처리: 컴퓨터가 인간의 말을 알아들을 수 있게 함 - RNN이 잘함 (11.1_순환_신경망과_적대적_생성_신경망_1 p.18)",
   "choices": [
    "컴퓨터가 인간의 말을 알아들을 수 있게 함",
    "설명 가능한 인공지능, AI의 의사결정 근거를 사람이 이해할 수 있게 설명하려는 분야",
    "특정 이미지에서 경계상자로 영역 설정, 물체 판별",
    "대규모 데이터에서 체계적이고 자동적으로 통계적 규칙이나 패턴 분석 같은 가치 있는 정보를 추출하는 것"
   ],
   "answer": 0,
   "id": "0fa0b9c606"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“시계열 데이터 학습에 사용(ex 주가, 날씨), 자기 자신을 참조하는 재귀형식(출력이 자기 자신에게 입력)”",
   "concept": "AI7-04",
   "explanation": "정리본: RNN(Recurrent Neural Network): 시계열 데이터 학습에 사용 ex) 주가, 날씨 등. 자기 자신을 참조하는 재귀형식(순환구조-출력이 자기 자신에게 입력) (11._인공지능개요 p.17 · 11.1RNN_1 p.3)",
   "choices": [
    "RNN",
    "CNN",
    "FFNN",
    "LSTM"
   ],
   "answer": 0,
   "id": "9c9a86a59a"
  },
  {
   "type": "mcq",
   "prompt": "**DQN**에 대한 설명으로 옳은 것은?",
   "concept": "AI7-12",
   "explanation": "정리본: DQN(Deep-Q Network): 강화학습 이용, 환경과 상호작용하는 에이전트 학습, 임의의 상태에서 액션을 취하며 보상을 받음, 에이전트는 보상을 최대로 받는 쪽으로 액션, 학습하면서 의사결정 전략 정책 수립 ex)알파고, 자율주행 (11._인공지능개요 p.20~21)",
   "choices": [
    "설명 가능한 인공지능, AI의 의사결정 근거를 사람이 이해할 수 있게 설명하려는 분야",
    "강화학습 이용, 환경과 상호작용하는 에이전트 학습, 보상을 최대로 받는 쪽으로 액션, 학습하면서 의사결정 전략 정책 수립",
    "RNN의 단점을 극복함, 기존 RNN의 hidden 상태에 cell-state를 추가한 모델(장기 기억)",
    "생성적 적대 신경망, 기존에 존재하지 않는 새로운 이미지 생성, 다른 형태나 정보를 지닌 이미지로 변환"
   ],
   "answer": 1,
   "id": "801ed107e0"
  },
  {
   "type": "tf",
   "prompt": "**FFNN**: 모든 신호가 출력층 방향으로만 흐르는 신경망",
   "answer": true,
   "concept": "AI7-14",
   "explanation": "정리본: FFNN(Feed-Forward Neural Network): 모든 신호가 출력층 방향으로만 흐름 · 강의자료 보충: 피드포워드 신경망은 한 시점의 이미지나 정보만 이용한다는 단점이 있다 (p.3). (11.1_순환_신경망과_적대적_생성_신경망_1 p.3)",
   "id": "fe0a84b135"
  },
  {
   "type": "mcq",
   "prompt": "**DNN**에 대한 설명으로 옳은 것은?",
   "concept": "AI7-02",
   "explanation": "정리본: DNN(Deep Neural Network): 딥러닝의 핵심모델, ANN에 2개 이상의 은닉층이 포함된 구조, 은닉층이 많아지면 연산량 많아짐, 1차원 데이터 처리 (11._인공지능개요 p.14~15)",
   "choices": [
    "2차원데이터 학습을 위한 합성곱연산, 입력 이미지에 가중치를 곱해 특성 추출, 출력 이미지와 원본을 비교해 오차가 줄도록 학습",
    "시계열 데이터 학습에 사용(ex 주가, 날씨), 자기 자신을 참조하는 재귀형식(출력이 자기 자신에게 입력)",
    "딥러닝의 핵심모델, ANN에 2개 이상의 은닉층이 포함된 구조, 은닉층이 많아지면 연산량 많아짐, 1차원 데이터 처리",
    "인공신경망, 머신러닝의 세부 방법"
   ],
   "answer": 2,
   "id": "a7131ad9fb"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“생성적 적대 신경망, 기존에 존재하지 않는 새로운 이미지 생성, 다른 형태나 정보를 지닌 이미지로 변환”",
   "concept": "AI7-09",
   "explanation": "정리본: GAN(Generative Adversarial networks-생성적 적대 신경망): 기존에 존재하지 않는 새로운 이미지 생성, 다른 형태나 정보를 지닌 이미지로 변환 (11.1_순환_신경망과_적대적_생성_신경망_1 p.25~32 · 11._인공지능개요 p.18)",
   "choices": [
    "XAI",
    "CNN",
    "DQN",
    "GAN"
   ],
   "answer": 3,
   "id": "da83aa3153"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“설명 가능한 인공지능, AI의 의사결정 근거를 사람이 이해할 수 있게 설명하려는 분야”",
   "concept": "AI7-13",
   "explanation": "정리본: XAI: 설명 가능한 인공지능, AI의 의사결정 근거를 사람이 이해할 수 있게 설명하려는 분야 · 강의자료 보충: eXplainable Artificial Intelligence의 머리글자다 (p.48). (11.1_순환_신경망과_적대적_생성_신경망_1 p.48 · 11._인공지능개요 p.25)",
   "choices": [
    "DQN",
    "GAN",
    "XAI",
    "자연어처리"
   ],
   "answer": 2,
   "id": "cbec385d00"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**ANN**: 인공신경망, 머신러닝의 ___",
   "answer": "세부 방법",
   "acceptableAnswers": [
    "세부방법"
   ],
   "concept": "AI7-01",
   "explanation": "정리본: ANN(Artificial Neural Network-인공신경망): 머신러닝의 세부 방법 · 강의자료 보충: 신경세포 뉴런을 모방해 입력 데이터에 가중치를 주어 연산하고, 퍼셉트론이 네트워크화되어 학습한다 (p.13). (11._인공지능개요 p.13)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "e7450ae6b2"
  },
  {
   "type": "tf",
   "prompt": "**CNN**: 2차원데이터 학습을 위한 합성곱연산, 입력 이미지에 가중치를 곱해 특성 추출, 출력 이미지와 원본을 비교해 오차가 줄도록 학습",
   "answer": true,
   "concept": "AI7-03",
   "explanation": "정리본: CNN(Convolutional Neural Network-합성곱신경망): 2차원데이터 학습을 위한 합성곱연산, 입력 이미지에 가중치를 곱해 특성 추출, 출력 이미지와 원본을 비교해 오차가 줄도록 학습 (11._인공지능개요 p.15)",
   "id": "90ffc9e92e"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“RNN의 단점을 극복함, 기존 RNN의 hidden 상태에 cell-state를 추가한 모델(장기 기억)”",
   "concept": "AI7-08",
   "explanation": "정리본: LSTM: RNN의 단점을 극복함, 기존 RNN에 hidden 상태의 cell-state를 추가한 모델 (cell-state로 장기 기억을 보겠다) · 강의자료 보충: cell state는 컨베이어 벨트처럼 이어지며 어떤 정보를 버리고 가져올지 학습한다 (RNN p.11). (11.1RNN_1 p.8~11)",
   "choices": [
    "DQN",
    "LSTM",
    "RNN",
    "GAN"
   ],
   "answer": 1,
   "id": "a7ee2b2a7e"
  },
  {
   "type": "mcq",
   "prompt": "다음 코드에서 **가중치 고치는 방법**은?",
   "code": "model.compile(optimizer=Adamax(learning_rate=0.01),\n    loss='mean_squared_error')",
   "lang": "python",
   "concept": "AI8-13",
   "explanation": "정리본: model.compile(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error'): 가중치 고치는 방법으로 Adamax를, 손실함수는 MSE를 사용 (정리본)",
   "choices": [
    "tanh",
    "MSE",
    "relu",
    "Adamax"
   ],
   "answer": 3,
   "id": "d7ea27a039"
  },
  {
   "type": "fill",
   "prompt": "RNN은 기준정보와 그 정보를 사용하는 지점의 거리가 ___ 경우 학습능력이 저하된다.",
   "answer": "멀",
   "acceptableAnswers": [
    "먼"
   ],
   "concept": "AI7-06",
   "explanation": "정리본: RNN: 기준정보와 그 정보를 사용하는 지점의 거리가 멀 경우 학습능력이 저하된다는 단점이 있음 · 강의자료 보충: 이 문제를 Vanishing Gradient라고 부르고, 이를 극복한 모델이 LSTM이다 (RNN p.7). (11.1RNN_1 p.7)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "1b238841c6"
  },
  {
   "type": "tf",
   "prompt": "`batch_size=32`는 전체 데이터를 32번 학습하라는 뜻이다.",
   "answer": false,
   "concept": "AI8-10",
   "explanation": "정리본: batch_size=32 라는 것은 데이터를 한 번에 32개씩 보라는 것 (정리본)",
   "id": "81ccd52744"
  },
  {
   "type": "fill",
   "prompt": "cell 개수가 250개인 LSTM 층을 완성하세요.",
   "answer": "250",
   "acceptableAnswers": [],
   "code": "model.add(LSTM(___, activation='tanh'))",
   "lang": "python",
   "concept": "AI8-12",
   "explanation": "정리본: LSTM(250, activation='tanh'): cell 개수가 250개 활성화 함수는 tanh (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "a3dbe4007b"
  },
  {
   "type": "tf",
   "prompt": "`epochs=10`은 전체 데이터를 10번 학습하라는 뜻이다.",
   "answer": true,
   "concept": "AI8-11",
   "explanation": "정리본: epochs=10 이라는 것은 전체 데이터를 10번 학습하라는 것 (정리본)",
   "id": "8804dac8fe"
  },
  {
   "type": "tf",
   "prompt": "`kernel_size=(3, 3)`은 필터를 3칸씩 이동한다는 뜻이다.",
   "answer": false,
   "concept": "AI8-03",
   "explanation": "정리본: kernel_size(x,y): 필터 크기는 x*y (정리본)",
   "id": "7a5e202c47"
  },
  {
   "type": "mcq",
   "prompt": "뉴런 개수와 활성화 함수를 받는 층은?",
   "concept": "AI8-07",
   "explanation": "정리본: Dense(뉴런개수, 활성화함수) (정리본)",
   "choices": [
    "Dense",
    "Conv2D",
    "MaxPooling",
    "LSTM"
   ],
   "answer": 0,
   "id": "13e81f2577"
  },
  {
   "type": "fill",
   "prompt": "GAN에서 예측값이 ___에 가까울수록 진위여부를 판별 못하는 것이니 좋은 모델이다.",
   "answer": "0.5",
   "acceptableAnswers": [
    ".5",
    "1/2"
   ],
   "concept": "AI7-11",
   "explanation": "정리본: 예측값이 0.5에 가까울수록 진위여부를 판별 못하는 것이니 좋은 모델이다 (11.1_순환_신경망과_적대적_생성_신경망_1 p.29~31)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "b3ce076d13"
  },
  {
   "type": "essay",
   "prompt": "명시적 프로그래밍과 머신러닝을 장점과 단점 중심으로 비교해 서술하시오.",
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
   "id": "5b4df4ec4b"
  },
  {
   "type": "essay",
   "prompt": "회귀와 분류의 차이를 쓰시오.",
   "answer": "회귀는 연속적인 숫자 값을 예측하고, 분류는 정해진 클래스 중 하나를 고르는 것이다.",
   "keywords": [
    "연속|숫자",
    "예측",
    "클래스",
    "고르|하나"
   ],
   "concept": "AI4-07",
   "explanation": "정리본: 회귀는 연속적인 숫자 값을 예측하고, 분류는 정해진 클래스 중 하나를 고르는 것이다. (08_스스로_학습하는_머신러닝 p.42~44)",
   "id": "f28e9898c4"
  },
  {
   "type": "essay",
   "prompt": "강화학습이 학습하는 과정을 에이전트 중심으로 서술하시오.",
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
   "id": "9069e07441"
  }
 ]
};
