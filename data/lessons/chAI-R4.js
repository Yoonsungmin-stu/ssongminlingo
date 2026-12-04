// 자동 생성: tools/ai_gen/build.py — 직접 고치지 말고 tools/ai_gen/items.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "섞어서 복습 4 (7·8단원)",
 "emoji": "🔁",
 "notes": [
  {
   "title": "섞어서 복습: 7·8단원",
   "blocks": [
    {
     "type": "p",
     "text": "7. 신경망 종류 (ANN·DNN·CNN·RNN·LSTM·GAN·DQN·XAI·FFNN) + 8. 코드 보고 내용 알기 (Keras)"
    },
    {
     "type": "tip",
     "text": "앞 단원에서 본 항목을 다른 방향에서 물어요. 용어를 봤으면 이번엔 설명으로, 객관식이었으면 빈칸으로."
    }
   ]
  }
 ],
 "questions": [
  {
   "type": "tf",
   "prompt": "**1:n 구조**: 입력 1개, 출력 여러 개 — 이미지 한 개를 분석해 이미지를 묘사하는 문장 생성",
   "answer": true,
   "concept": "AI7-05",
   "explanation": "정리본: 1:n구조 - 입력 1개, 출력 여러 개, ex) 이미지 한 개를 분석해 이미지를 묘사하는 문장 생성 / n:1구조 - ex) 문장을 분석해 긍정/부정 or Yes/No 출력 / n:m구조 - ex) 번역 · 강의자료 보충: 강의자료는 일대다를 1:m으로 쓰고, 이미지 캡셔닝이라고 부른다 (p.9). 다대다는 시퀀스 매칭이라고도 한다 (p.12). (11.1_순환_신경망과_적대적_생성_신경망_1 p.8~12)",
   "id": "deed43daec"
  },
  {
   "type": "mcq",
   "prompt": "`optimizer='adam'`의 의미는?",
   "code": "model.compile(optimizer='adam',\n    loss='mse')",
   "lang": "python",
   "concept": "AI8-08",
   "explanation": "정리본: model.compile() → 모델 학습방법 정하기. optimizer: 가중치 고치는 방법: adam(like 경사하강법) (정리본)",
   "choices": [
    "손실함수로 adam을 쓴다",
    "데이터를 adam개씩 본다",
    "활성화 함수로 adam을 쓴다",
    "가중치 고치는 방법으로 adam(경사하강법 같은 것)을 쓴다"
   ],
   "answer": 3,
   "id": "202062216e"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“세상에 없는 이미지를 생성”",
   "concept": "AI7-10",
   "explanation": "정리본: 생성모델은 세상에 없는 이미지를 생성하고, 판별모델은 여러장의 가짜와 진짜 이미지로 학습 후 새 이미지가 진짜인지 가짜인지 판별. 생성모델과 식별모델이 대립해 서로의 성능을 점차 개선한다. · 강의자료 보충: 위조지폐범(생성 모델)과 경찰(판별 모델)에 비유한다 (p.31). (11.1_순환_신경망과_적대적_생성_신경망_1 p.27~31)",
   "choices": [
    "판별모델(식별모델)",
    "에이전트",
    "생성모델",
    "커널(필터)"
   ],
   "answer": 2,
   "id": "81622b0a13"
  },
  {
   "type": "mcq",
   "prompt": "**MaxPooling**에 대한 설명으로 옳은 것은?",
   "concept": "AI8-06",
   "explanation": "정리본: MaxPooling: 특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법 · 강의자료 보충: Pooling은 크기를 줄이거나 특정 데이터를 강조하고, 입력의 변화에 영향을 적게 받는다 (CNN p.14). (정리본 · 10.1_CNN_1 p.14)",
   "choices": [
    "합성곱 층",
    "특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법",
    "필터를 몇칸씩 이동할지",
    "학습하고자 하는 가중치 집합"
   ],
   "answer": 1,
   "id": "12873cb393"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**자연어처리**: 컴퓨터가 인간의 ___을 알아들을 수 있게 함",
   "answer": "말",
   "acceptableAnswers": [],
   "concept": "AI7-07",
   "explanation": "정리본: 자연어처리: 컴퓨터가 인간의 말을 알아들을 수 있게 함 - RNN이 잘함 (11.1_순환_신경망과_적대적_생성_신경망_1 p.18)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "31a8bfea43"
  },
  {
   "type": "tf",
   "prompt": "**GAN**: 강화학습 이용, 환경과 상호작용하는 에이전트 학습, 보상을 최대로 받는 쪽으로 액션, 학습하면서 의사결정 전략 정책 수립",
   "answer": false,
   "concept": "AI7-12",
   "explanation": "거짓 — 이 설명은 DQN이다. GAN과(와) 헷갈리지 말 것. · 정리본: DQN(Deep-Q Network): 강화학습 이용, 환경과 상호작용하는 에이전트 학습, 임의의 상태에서 액션을 취하며 보상을 받음, 에이전트는 보상을 최대로 받는 쪽으로 액션, 학습하면서 의사결정 전략 정책 수립 ex)알파고, 자율주행 (11._인공지능개요 p.20~21)",
   "id": "452f6ac803"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“모든 신호가 출력층 방향으로만 흐르는 신경망”",
   "concept": "AI7-14",
   "explanation": "정리본: FFNN(Feed-Forward Neural Network): 모든 신호가 출력층 방향으로만 흐름 · 강의자료 보충: 피드포워드 신경망은 한 시점의 이미지나 정보만 이용한다는 단점이 있다 (p.3). (11.1_순환_신경망과_적대적_생성_신경망_1 p.3)",
   "choices": [
    "FFNN",
    "ANN",
    "오차역전파",
    "RNN"
   ],
   "answer": 0,
   "id": "a8c04ddebb"
  },
  {
   "type": "tf",
   "prompt": "**GAN**: 생성적 적대 신경망, 기존에 존재하지 않는 새로운 이미지 생성, 다른 형태나 정보를 지닌 이미지로 변환",
   "answer": true,
   "concept": "AI7-09",
   "explanation": "정리본: GAN(Generative Adversarial networks-생성적 적대 신경망): 기존에 존재하지 않는 새로운 이미지 생성, 다른 형태나 정보를 지닌 이미지로 변환 (11.1_순환_신경망과_적대적_생성_신경망_1 p.25~32 · 11._인공지능개요 p.18)",
   "id": "a6f9287055"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**RNN**: ___ 데이터 학습에 사용(ex 주가, 날씨), 자기 자신을 참조하는 재귀형식(출력이 자기 자신에게 입력)",
   "answer": "시계열",
   "acceptableAnswers": [],
   "concept": "AI7-04",
   "explanation": "정리본: RNN(Recurrent Neural Network): 시계열 데이터 학습에 사용 ex) 주가, 날씨 등. 자기 자신을 참조하는 재귀형식(순환구조-출력이 자기 자신에게 입력) (11._인공지능개요 p.17 · 11.1RNN_1 p.3)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "1dd3dcb218"
  },
  {
   "type": "mcq",
   "prompt": "**model.fit()**에 대한 설명으로 옳은 것은?",
   "concept": "AI8-09",
   "explanation": "정리본: model.fit(x_train, y_train, batch_size=32, epochs=10) → 실제로 학습 시작 (정리본)",
   "choices": [
    "모델 학습방법 정하기",
    "층 추가",
    "실제로 학습 시작",
    "가중치 고치는 방법 (예: adam — 경사하강법 같은 것)"
   ],
   "answer": 2,
   "id": "1b811b0ac6"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“2차원데이터 학습을 위한 합성곱연산, 입력 이미지에 가중치를 곱해 특성 추출, 출력 이미지와 원본을 비교해 오차가 줄도록 학습”",
   "concept": "AI7-03",
   "explanation": "정리본: CNN(Convolutional Neural Network-합성곱신경망): 2차원데이터 학습을 위한 합성곱연산, 입력 이미지에 가중치를 곱해 특성 추출, 출력 이미지와 원본을 비교해 오차가 줄도록 학습 (11._인공지능개요 p.15)",
   "choices": [
    "GAN",
    "CNN",
    "DNN",
    "RNN"
   ],
   "answer": 1,
   "id": "7db4f8c4e7"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**LSTM**: RNN의 단점을 극복함, 기존 RNN의 hidden 상태에 ___를 추가한 모델(장기 기억)",
   "answer": "cell-state",
   "acceptableAnswers": [
    "cell state",
    "cellstate",
    "셀스테이트"
   ],
   "concept": "AI7-08",
   "explanation": "정리본: LSTM: RNN의 단점을 극복함, 기존 RNN에 hidden 상태의 cell-state를 추가한 모델 (cell-state로 장기 기억을 보겠다) · 강의자료 보충: cell state는 컨베이어 벨트처럼 이어지며 어떤 정보를 버리고 가져올지 학습한다 (RNN p.11). (11.1RNN_1 p.8~11)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "9032725206"
  },
  {
   "type": "tf",
   "prompt": "**DQN**: 설명 가능한 인공지능, AI의 의사결정 근거를 사람이 이해할 수 있게 설명하려는 분야",
   "answer": false,
   "concept": "AI7-13",
   "explanation": "거짓 — 이 설명은 XAI이다. DQN과(와) 헷갈리지 말 것. · 정리본: XAI: 설명 가능한 인공지능, AI의 의사결정 근거를 사람이 이해할 수 있게 설명하려는 분야 · 강의자료 보충: eXplainable Artificial Intelligence의 머리글자다 (p.48). (11.1_순환_신경망과_적대적_생성_신경망_1 p.48 · 11._인공지능개요 p.25)",
   "id": "084145dcd0"
  },
  {
   "type": "mcq",
   "prompt": "**RNN의 단점**은?",
   "concept": "AI7-06",
   "explanation": "정리본: RNN: 기준정보와 그 정보를 사용하는 지점의 거리가 멀 경우 학습능력이 저하된다는 단점이 있음 · 강의자료 보충: 이 문제를 Vanishing Gradient라고 부르고, 이를 극복한 모델이 LSTM이다 (RNN p.7). (11.1RNN_1 p.7)",
   "choices": [
    "기준정보와 그 정보를 사용하는 지점의 거리가 멀 경우 학습능력이 저하된다",
    "판별모델이 없어 진위여부를 모른다",
    "모든 신호가 출력층 방향으로만 흐른다",
    "2차원 데이터를 처리하지 못한다"
   ],
   "answer": 0,
   "id": "ebe1ac6f9f"
  },
  {
   "type": "mcq",
   "prompt": "‘데이터를 한 번에 몇 개씩 볼지’를 정하는 인자는?",
   "concept": "AI8-10",
   "explanation": "정리본: batch_size=32 라는 것은 데이터를 한 번에 32개씩 보라는 것 (정리본)",
   "choices": [
    "epochs",
    "filters",
    "kernel_size",
    "batch_size"
   ],
   "answer": 3,
   "id": "87f7e3ea2e"
  },
  {
   "type": "tf",
   "prompt": "Dense(128, activation='relu')는 뉴런 128개, 활성화 함수 relu인 층이다.",
   "answer": true,
   "concept": "AI8-07",
   "explanation": "정리본: Dense(뉴런개수, 활성화함수) (정리본)",
   "id": "eba82aa3a6"
  },
  {
   "type": "mcq",
   "prompt": "GAN에서 판별모델의 예측값이 몇에 가까울수록 좋은 모델인가?",
   "concept": "AI7-11",
   "explanation": "정리본: 예측값이 0.5에 가까울수록 진위여부를 판별 못하는 것이니 좋은 모델이다 (11.1_순환_신경망과_적대적_생성_신경망_1 p.29~31)",
   "choices": [
    "0",
    "2",
    "0.5",
    "1"
   ],
   "answer": 2,
   "id": "dd2ebe52bd"
  },
  {
   "type": "mcq",
   "prompt": "`epochs=10`의 의미는?",
   "code": "model.fit(x_train, y_train,\n    batch_size=32,\n    epochs=10)",
   "lang": "python",
   "concept": "AI8-11",
   "explanation": "정리본: epochs=10 이라는 것은 전체 데이터를 10번 학습하라는 것 (정리본)",
   "choices": [
    "뉴런 개수가 10개",
    "데이터를 한 번에 10개씩 본다",
    "필터를 10칸씩 이동한다",
    "전체 데이터를 10번 학습한다"
   ],
   "answer": 3,
   "id": "4ee609d297"
  },
  {
   "type": "mcq",
   "prompt": "**마지막 층**의 활성화 함수로 알맞은 것은? (개·고양이·새 중 하나 고르기)",
   "code": "model.add(Dense(3, activation=?))",
   "lang": "python",
   "concept": "AI8-04",
   "explanation": "정리본: activation: 사용한 활성화 함수 ex) relu(렐루-CNN 등 대부분의 은닉층 (기본값)), tanh(하이퍼볼릭탄젠트-RNN, LSTM 내부), softmax(소프트맥스-여러 개 중 하나 고르기(마지막 층)), sigmoid(시그모이드-둘 중 하나 고르기(마지막 층), LSTM의 게이트) · 강의자료 보충: softmax는 입력값이 여러 항목 중 하나일 확률을 0~1로 계산한다 (CNN p.4). relu는 0보다 작으면 0, 크면 그대로 출력한다 (CNN p.13). (정리본 · 10.1_CNN_1 p.4, 13)",
   "choices": [
    "softmax",
    "relu",
    "sigmoid",
    "tanh"
   ],
   "answer": 0,
   "id": "8f3b6f55a3"
  },
  {
   "type": "tf",
   "prompt": "**n:1 구조**: 입력 1개, 출력 여러 개 — 이미지 한 개를 분석해 이미지를 묘사하는 문장 생성",
   "answer": false,
   "concept": "AI7-05",
   "explanation": "거짓 — 이 설명은 1:n 구조이다. n:1 구조과(와) 헷갈리지 말 것. · 정리본: 1:n구조 - 입력 1개, 출력 여러 개, ex) 이미지 한 개를 분석해 이미지를 묘사하는 문장 생성 / n:1구조 - ex) 문장을 분석해 긍정/부정 or Yes/No 출력 / n:m구조 - ex) 번역 · 강의자료 보충: 강의자료는 일대다를 1:m으로 쓰고, 이미지 캡셔닝이라고 부른다 (p.9). 다대다는 시퀀스 매칭이라고도 한다 (p.12). (11.1_순환_신경망과_적대적_생성_신경망_1 p.8~12)",
   "id": "86287dd4ac"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**model.compile()**: 모델 ___ 정하기",
   "answer": "학습방법",
   "acceptableAnswers": [
    "학습 방법"
   ],
   "concept": "AI8-08",
   "explanation": "정리본: model.compile() → 모델 학습방법 정하기. optimizer: 가중치 고치는 방법: adam(like 경사하강법) (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "a838e52f87"
  },
  {
   "type": "mcq",
   "prompt": "**생성모델**에 대한 설명으로 옳은 것은?",
   "concept": "AI7-10",
   "explanation": "정리본: 생성모델은 세상에 없는 이미지를 생성하고, 판별모델은 여러장의 가짜와 진짜 이미지로 학습 후 새 이미지가 진짜인지 가짜인지 판별. 생성모델과 식별모델이 대립해 서로의 성능을 점차 개선한다. · 강의자료 보충: 위조지폐범(생성 모델)과 경찰(판별 모델)에 비유한다 (p.31). (11.1_순환_신경망과_적대적_생성_신경망_1 p.27~31)",
   "choices": [
    "여러 장의 가짜와 진짜 이미지로 학습 후 새 이미지가 진짜인지 가짜인지 판별",
    "세상에 없는 이미지를 생성",
    "학습하고자 하는 가중치 집합",
    "학습하고 행동하는 주체"
   ],
   "answer": 1,
   "id": "e5ef059d66"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“합성곱 층”",
   "concept": "AI8-02",
   "explanation": "정리본: Conv2D: 합성곱 / filter: 필터 개수 · 강의자료 보충: Keras 코드에서는 인자 이름이 filters(복수형)다. (정리본 · 10.1_CNN_1 p.11)",
   "choices": [
    "Conv2D",
    "Dense",
    "LSTM(250, activation='tanh')",
    "MaxPooling"
   ],
   "answer": 0,
   "id": "d099e83a55"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**MaxPooling**: 특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 ___ 값 하나만 남기는 방법",
   "answer": "큰",
   "acceptableAnswers": [
    "가장 큰",
    "최대"
   ],
   "concept": "AI8-06",
   "explanation": "정리본: MaxPooling: 특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법 · 강의자료 보충: Pooling은 크기를 줄이거나 특정 데이터를 강조하고, 입력의 변화에 영향을 적게 받는다 (CNN p.14). (정리본 · 10.1_CNN_1 p.14)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "c4f1fc5176"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**model.add()**: ___ 추가",
   "answer": "층",
   "acceptableAnswers": [],
   "concept": "AI8-01",
   "explanation": "정리본: model.add(): 층 추가 (정리본 (Keras 코드는 강의자료에 없음))",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "15d71c1674"
  }
 ]
};
