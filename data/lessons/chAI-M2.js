// 자동 생성: tools/ai_gen/build.py — 직접 고치지 말고 tools/ai_gen/items.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "기말 모의고사 2",
 "emoji": "📝",
 "notes": [
  {
   "title": "기말 모의고사 2",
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
   "prompt": "`LSTM(250, activation='tanh')`에서 250은?",
   "code": "model.add(LSTM(250, activation='tanh'))",
   "lang": "python",
   "concept": "AI8-12",
   "explanation": "정리본: LSTM(250, activation='tanh'): cell 개수가 250개 활성화 함수는 tanh (정리본)",
   "choices": [
    "전체 데이터 학습 횟수",
    "필터 크기",
    "뉴런의 활성화 기준값",
    "cell 개수"
   ],
   "answer": 3,
   "id": "f5f01b7932"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“CNN 등 대부분의 은닉층 (기본값)”",
   "concept": "AI8-04",
   "explanation": "정리본: activation: 사용한 활성화 함수 ex) relu(렐루-CNN 등 대부분의 은닉층 (기본값)), tanh(하이퍼볼릭탄젠트-RNN, LSTM 내부), softmax(소프트맥스-여러 개 중 하나 고르기(마지막 층)), sigmoid(시그모이드-둘 중 하나 고르기(마지막 층), LSTM의 게이트) · 강의자료 보충: softmax는 입력값이 여러 항목 중 하나일 확률을 0~1로 계산한다 (CNN p.4). relu는 0보다 작으면 0, 크면 그대로 출력한다 (CNN p.13). (정리본 · 10.1_CNN_1 p.4, 13)",
   "choices": [
    "softmax",
    "relu",
    "sigmoid",
    "tanh"
   ],
   "answer": 1,
   "id": "f1c30f5587"
  },
  {
   "type": "tf",
   "prompt": "**model.compile()**: 모델 학습방법 정하기",
   "answer": true,
   "concept": "AI8-08",
   "explanation": "정리본: model.compile() → 모델 학습방법 정하기. optimizer: 가중치 고치는 방법: adam(like 경사하강법) (정리본)",
   "id": "b3d5f316db"
  },
  {
   "type": "tf",
   "prompt": "**상관계수**: 두 변수가 서로 영향을 줌",
   "answer": false,
   "concept": "AI1-06",
   "explanation": "거짓 — 이 설명은 상관관계이다. 상관계수과(와) 헷갈리지 말 것. · 정리본: 상관관계: 두 변수가 서로 영향을 줌 (07_인공지능과_데이터_과학 p.34~36)",
   "id": "7fba2e62f6"
  },
  {
   "type": "fill",
   "prompt": "___ : 인간의 학습, 추론, 지각능력을 인공적으로(컴퓨터로) 구현한 기술\n(빈칸에 들어갈 용어)",
   "answer": "인공지능",
   "acceptableAnswers": [
    "AI"
   ],
   "concept": "AI2-01",
   "explanation": "정리본: 인공지능: 인간의 학습, 추론, 지각능력을 인공적으로(컴퓨터로) 구현한 기술 (09_인공_신경망_기술 p.60)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "b6bfae0c93"
  },
  {
   "type": "fill",
   "prompt": "___ : 오차제곱의 평균 (오차 크기를 표현하는 법)\n(빈칸에 들어갈 용어)",
   "answer": "MSE",
   "acceptableAnswers": [
    "Mean Squared Error"
   ],
   "concept": "AI3-03",
   "explanation": "정리본: MSE(Mean Squared Error-오차제곱의 평균) · 강의자료 보충: 회귀 모델의 오차는 일반적으로 MSE를 널리 사용한다 (p.28). (08_스스로_학습하는_머신러닝 p.26~28)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "96f8a7ddf1"
  },
  {
   "type": "mcq",
   "prompt": "예시가 **알파고, DQN, 큐러닝**인 학습 방법은?",
   "concept": "AI4-03",
   "explanation": "정리본: 강화학습: 실수로부터 학습, 보상을 최대화 하는 행동을 결정하는 방향으로 학습 ex) 알파고, DQN, 큐러닝 (08_스스로_학습하는_머신러닝 p.34, 37~39)",
   "choices": [
    "강화학습",
    "지도학습",
    "오차역전파",
    "비지도학습"
   ],
   "answer": 0,
   "id": "68c939418b"
  },
  {
   "type": "fill",
   "prompt": "(입력×가중치의 합+편향)을 ___ 함수를 거쳐 출력",
   "answer": "활성화",
   "acceptableAnswers": [
    "활성"
   ],
   "concept": "AI5-04",
   "explanation": "정리본: (입력×가중치의 합+편향)을 활성화 함수를 거쳐 출력 · 강의자료 보충: 예: AND 게이트를 가중치 0.6, 편향 −0.7로 만들면 1·0.6+1·0.6−0.7=0.5 → 1 (인공지능개요 p.10). (09_인공_신경망_기술 p.11 · 11._인공지능개요 p.10~11)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "91e0d54fe7"
  },
  {
   "type": "tf",
   "prompt": "**특징추출**: 찾은 특징을 가지고 클래스를 고름",
   "answer": false,
   "concept": "AI6-04",
   "explanation": "거짓 — 이 설명은 분류 (CNN 구조의 2단계)이다. 특징추출과(와) 헷갈리지 말 것. · 정리본: 분류: 찾은 특징을 가지고 클래스를 고름 (CNN 구조: 특징추출 → 분류) (10_딥러닝의_세계로 p.33)",
   "id": "7282de15bf"
  },
  {
   "type": "mcq",
   "prompt": "**영화 리뷰 문장을 읽고 긍정/부정**을 내는 RNN 구조는?",
   "concept": "AI7-05",
   "explanation": "정리본: 1:n구조 - 입력 1개, 출력 여러 개, ex) 이미지 한 개를 분석해 이미지를 묘사하는 문장 생성 / n:1구조 - ex) 문장을 분석해 긍정/부정 or Yes/No 출력 / n:m구조 - ex) 번역 · 강의자료 보충: 강의자료는 일대다를 1:m으로 쓰고, 이미지 캡셔닝이라고 부른다 (p.9). 다대다는 시퀀스 매칭이라고도 한다 (p.12). (11.1_순환_신경망과_적대적_생성_신경망_1 p.8~12)",
   "choices": [
    "n:m",
    "1:n",
    "n:1",
    "1:1"
   ],
   "answer": 2,
   "id": "a763737dc6"
  },
  {
   "type": "mcq",
   "prompt": "**판별모델(식별모델)**에 대한 설명으로 옳은 것은?",
   "concept": "AI7-10",
   "explanation": "정리본: 생성모델은 세상에 없는 이미지를 생성하고, 판별모델은 여러장의 가짜와 진짜 이미지로 학습 후 새 이미지가 진짜인지 가짜인지 판별. 생성모델과 식별모델이 대립해 서로의 성능을 점차 개선한다. · 강의자료 보충: 위조지폐범(생성 모델)과 경찰(판별 모델)에 비유한다 (p.31). (11.1_순환_신경망과_적대적_생성_신경망_1 p.27~31)",
   "choices": [
    "학습하고 행동하는 주체",
    "학습하고자 하는 가중치 집합",
    "세상에 없는 이미지를 생성",
    "여러 장의 가짜와 진짜 이미지로 학습 후 새 이미지가 진짜인지 가짜인지 판별"
   ],
   "answer": 3,
   "id": "b874cb7d7f"
  },
  {
   "type": "tf",
   "prompt": "**MaxPooling**: 합성곱 층",
   "answer": false,
   "concept": "AI8-02",
   "explanation": "거짓 — 이 설명은 Conv2D이다. MaxPooling과(와) 헷갈리지 말 것. · 정리본: Conv2D: 합성곱 / filter: 필터 개수 · 강의자료 보충: Keras 코드에서는 인자 이름이 filters(복수형)다. (정리본 · 10.1_CNN_1 p.11)",
   "id": "f91e84a131"
  },
  {
   "type": "fill",
   "prompt": "___ : 특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법\n(빈칸에 들어갈 용어)",
   "answer": "MaxPooling",
   "acceptableAnswers": [
    "MaxPooling2D",
    "맥스풀링",
    "풀링"
   ],
   "concept": "AI8-06",
   "explanation": "정리본: MaxPooling: 특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법 · 강의자료 보충: Pooling은 크기를 줄이거나 특정 데이터를 강조하고, 입력의 변화에 영향을 적게 받는다 (CNN p.14). (정리본 · 10.1_CNN_1 p.14)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "ce1208595a"
  },
  {
   "type": "tf",
   "prompt": "**자연어처리**: 컴퓨터가 인간의 말을 알아들을 수 있게 함",
   "answer": true,
   "concept": "AI7-07",
   "explanation": "정리본: 자연어처리: 컴퓨터가 인간의 말을 알아들을 수 있게 함 - RNN이 잘함 (11.1_순환_신경망과_적대적_생성_신경망_1 p.18)",
   "id": "56cb8daaaa"
  },
  {
   "type": "fill",
   "prompt": "___ : 층 추가\n(빈칸에 들어갈 용어)",
   "answer": "model.add()",
   "acceptableAnswers": [
    "model.add",
    "add"
   ],
   "concept": "AI8-01",
   "explanation": "정리본: model.add(): 층 추가 (정리본 (Keras 코드는 강의자료에 없음))",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "18f0203c03"
  },
  {
   "type": "tf",
   "prompt": "**RNN**: 시계열 데이터 학습에 사용(ex 주가, 날씨), 자기 자신을 참조하는 재귀형식(출력이 자기 자신에게 입력)",
   "answer": true,
   "concept": "AI7-04",
   "explanation": "정리본: RNN(Recurrent Neural Network): 시계열 데이터 학습에 사용 ex) 주가, 날씨 등. 자기 자신을 참조하는 재귀형식(순환구조-출력이 자기 자신에게 입력) (11._인공지능개요 p.17 · 11.1RNN_1 p.3)",
   "id": "5f2aede70a"
  },
  {
   "type": "fill",
   "prompt": "___ : 생성적 적대 신경망, 기존에 존재하지 않는 새로운 이미지 생성, 다른 형태나 정보를 지닌 이미지로 변환\n(빈칸에 들어갈 용어)",
   "answer": "GAN",
   "acceptableAnswers": [
    "생성적 적대 신경망",
    "생성적적대신경망"
   ],
   "concept": "AI7-09",
   "explanation": "정리본: GAN(Generative Adversarial networks-생성적 적대 신경망): 기존에 존재하지 않는 새로운 이미지 생성, 다른 형태나 정보를 지닌 이미지로 변환 (11.1_순환_신경망과_적대적_생성_신경망_1 p.25~32 · 11._인공지능개요 p.18)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "a16a251732"
  },
  {
   "type": "mcq",
   "prompt": "`strides=2`의 의미는?",
   "code": "model.add(Conv2D(32,\n    kernel_size=(3, 3),\n    strides=2,\n    activation='relu'))",
   "lang": "python",
   "concept": "AI8-05",
   "explanation": "정리본: stride: 필터를 몇칸씩 이동할지 · 강의자료 보충: Keras 코드에서는 인자 이름이 strides(복수형)다. (정리본)",
   "choices": [
    "필터 개수가 2개",
    "필터 크기가 2×2",
    "필터를 2칸씩 이동",
    "데이터를 한 번에 2개씩 봄"
   ],
   "answer": 2,
   "id": "a392e6b02f"
  },
  {
   "type": "tf",
   "prompt": "**DQN**: 강화학습 이용, 환경과 상호작용하는 에이전트 학습, 보상을 최대로 받는 쪽으로 액션, 학습하면서 의사결정 전략 정책 수립",
   "answer": true,
   "concept": "AI7-12",
   "explanation": "정리본: DQN(Deep-Q Network): 강화학습 이용, 환경과 상호작용하는 에이전트 학습, 임의의 상태에서 액션을 취하며 보상을 받음, 에이전트는 보상을 최대로 받는 쪽으로 액션, 학습하면서 의사결정 전략 정책 수립 ex)알파고, 자율주행 (11._인공지능개요 p.20~21)",
   "id": "19c7f28843"
  },
  {
   "type": "fill",
   "prompt": "___ : 딥러닝의 핵심모델, ANN에 2개 이상의 은닉층이 포함된 구조, 은닉층이 많아지면 연산량 많아짐, 1차원 데이터 처리\n(빈칸에 들어갈 용어)",
   "answer": "DNN",
   "acceptableAnswers": [
    "심층신경망",
    "심층 신경망"
   ],
   "concept": "AI7-02",
   "explanation": "정리본: DNN(Deep Neural Network): 딥러닝의 핵심모델, ANN에 2개 이상의 은닉층이 포함된 구조, 은닉층이 많아지면 연산량 많아짐, 1차원 데이터 처리 (11._인공지능개요 p.14~15)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "770f62561e"
  },
  {
   "type": "fill",
   "prompt": "___ : 실제로 학습 시작\n(빈칸에 들어갈 용어)",
   "answer": "model.fit()",
   "acceptableAnswers": [
    "model.fit",
    "fit"
   ],
   "concept": "AI8-09",
   "explanation": "정리본: model.fit(x_train, y_train, batch_size=32, epochs=10) → 실제로 학습 시작 (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "a0cc264b38"
  },
  {
   "type": "fill",
   "prompt": "___ : 모든 신호가 출력층 방향으로만 흐르는 신경망\n(빈칸에 들어갈 용어)",
   "answer": "FFNN",
   "acceptableAnswers": [
    "피드포워드 신경망",
    "Feed-Forward Neural Network"
   ],
   "concept": "AI7-14",
   "explanation": "정리본: FFNN(Feed-Forward Neural Network): 모든 신호가 출력층 방향으로만 흐름 · 강의자료 보충: 피드포워드 신경망은 한 시점의 이미지나 정보만 이용한다는 단점이 있다 (p.3). (11.1_순환_신경망과_적대적_생성_신경망_1 p.3)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "b1085d6f84"
  },
  {
   "type": "tf",
   "prompt": "**RNN**: RNN의 단점을 극복함, 기존 RNN의 hidden 상태에 cell-state를 추가한 모델(장기 기억)",
   "answer": false,
   "concept": "AI7-08",
   "explanation": "거짓 — 이 설명은 LSTM이다. RNN과(와) 헷갈리지 말 것. · 정리본: LSTM: RNN의 단점을 극복함, 기존 RNN에 hidden 상태의 cell-state를 추가한 모델 (cell-state로 장기 기억을 보겠다) · 강의자료 보충: cell state는 컨베이어 벨트처럼 이어지며 어떤 정보를 버리고 가져올지 학습한다 (RNN p.11). (11.1RNN_1 p.8~11)",
   "id": "a6d467d1a8"
  },
  {
   "type": "fill",
   "prompt": "___ : 2차원데이터 학습을 위한 합성곱연산, 입력 이미지에 가중치를 곱해 특성 추출, 출력 이미지와 원본을 비교해 오차가 줄도록 학습\n(빈칸에 들어갈 용어)",
   "answer": "CNN",
   "acceptableAnswers": [
    "합성곱신경망",
    "합성곱 신경망"
   ],
   "concept": "AI7-03",
   "explanation": "정리본: CNN(Convolutional Neural Network-합성곱신경망): 2차원데이터 학습을 위한 합성곱연산, 입력 이미지에 가중치를 곱해 특성 추출, 출력 이미지와 원본을 비교해 오차가 줄도록 학습 (11._인공지능개요 p.15)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "07a9e530b0"
  },
  {
   "type": "tf",
   "prompt": "**XAI**: 설명 가능한 인공지능, AI의 의사결정 근거를 사람이 이해할 수 있게 설명하려는 분야",
   "answer": true,
   "concept": "AI7-13",
   "explanation": "정리본: XAI: 설명 가능한 인공지능, AI의 의사결정 근거를 사람이 이해할 수 있게 설명하려는 분야 · 강의자료 보충: eXplainable Artificial Intelligence의 머리글자다 (p.48). (11.1_순환_신경망과_적대적_생성_신경망_1 p.48 · 11._인공지능개요 p.25)",
   "id": "f03eb3fae0"
  },
  {
   "type": "tf",
   "prompt": "**FFNN**: 인공신경망, 머신러닝의 세부 방법",
   "answer": false,
   "concept": "AI7-01",
   "explanation": "거짓 — 이 설명은 ANN이다. FFNN과(와) 헷갈리지 말 것. · 정리본: ANN(Artificial Neural Network-인공신경망): 머신러닝의 세부 방법 · 강의자료 보충: 신경세포 뉴런을 모방해 입력 데이터에 가중치를 주어 연산하고, 퍼셉트론이 네트워크화되어 학습한다 (p.13). (11._인공지능개요 p.13)",
   "id": "9433c87cb2"
  },
  {
   "type": "tf",
   "prompt": "model.compile(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error')는 가중치 고치는 방법으로 Adamax를, 손실함수로 MSE를 쓴다.",
   "answer": true,
   "concept": "AI8-13",
   "explanation": "정리본: model.compile(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error'): 가중치 고치는 방법으로 Adamax를, 손실함수는 MSE를 사용 (정리본)",
   "id": "720ceb373d"
  },
  {
   "type": "essay",
   "prompt": "규칙을 누가 만드는지에 주목해 명시적 프로그래밍과 머신러닝의 차이를 쓰시오.",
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
   "id": "2e26cc7938"
  },
  {
   "type": "essay",
   "prompt": "회귀와 분류는 각각 무엇을 예측하는지 서술하시오.",
   "answer": "회귀는 연속적인 숫자 값을 예측하고, 분류는 정해진 클래스 중 하나를 고르는 것이다.",
   "keywords": [
    "연속|숫자",
    "예측",
    "클래스",
    "고르|하나"
   ],
   "concept": "AI4-07",
   "explanation": "정리본: 회귀는 연속적인 숫자 값을 예측하고, 분류는 정해진 클래스 중 하나를 고르는 것이다. (08_스스로_학습하는_머신러닝 p.42~44)",
   "id": "cc4a791200"
  },
  {
   "type": "essay",
   "prompt": "강화학습의 동작 과정을 용어(에이전트·상태·행동·보상·정책)를 써서 설명하시오.",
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
   "id": "f2e1a0467a"
  }
 ]
};
