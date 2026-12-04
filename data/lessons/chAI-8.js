// 자동 생성: tools/ai_gen/build.py — 직접 고치지 말고 tools/ai_gen/items.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "8. 코드 보고 내용 알기 (Keras)",
 "emoji": "🧠",
 "notes": [
  {
   "title": "8. 코드 보고 내용 알기 (Keras)",
   "blocks": [
    {
     "type": "p",
     "text": "정리본의 **코드 보고 내용 알기 (Keras)** 부분이에요. 표를 한 번 읽고 문제로 외워요. 같은 내용을 여러 방향에서 물어봐요."
    },
    {
     "type": "table",
     "headers": [
      "용어",
      "외울 내용 (정리본)"
     ],
     "rows": [
      [
       "model.add()",
       "층 추가"
      ],
      [
       "Conv2D와 filter",
       "합성곱 / filter: 필터 개수"
      ],
      [
       "kernel_size",
       "필터 크기는 x*y"
      ],
      [
       "activation (활성화 함수)",
       "사용한 활성화 함수 ex) relu(렐루-CNN 등 대부분의 은닉층 (기본값)), tanh(하이퍼볼릭탄젠트-RNN, LSTM 내부), softmax(소프트맥스-여러 개 중 하나 고르기(마지막 층)), sigmoid(시그모이드-둘 중 하나 고르기(마지막 층), LSTM의 게이트)"
      ],
      [
       "stride",
       "필터를 몇칸씩 이동할지"
      ],
      [
       "MaxPooling",
       "특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법"
      ],
      [
       "Dense",
       "Dense(뉴런개수, 활성화함수)"
      ],
      [
       "model.compile()과 optimizer",
       "가중치 고치는 방법: adam(like 경사하강법)"
      ],
      [
       "model.fit()",
       "model.fit(x_train, y_train, batch_size=32, epochs=10) → 실제로 학습 시작"
      ],
      [
       "batch_size",
       "batch_size=32 라는 것은 데이터를 한 번에 32개씩 보라는 것"
      ],
      [
       "epochs",
       "epochs=10 이라는 것은 전체 데이터를 10번 학습하라는 것"
      ],
      [
       "LSTM(250, activation='tanh')",
       "cell 개수가 250개 활성화 함수는 tanh"
      ],
      [
       "compile(Adamax, MSE)",
       "model.compile(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error'): 가중치 고치는 방법으로 Adamax를, 손실함수는 MSE를 사용"
      ]
     ],
     "wrap": true
    },
    {
     "type": "warn",
     "text": "헷갈리기 쉬운 짝: softmax(여러 개 중 하나) ↔ sigmoid(둘 중 하나), batch_size ↔ epochs"
    }
   ]
  }
 ],
 "questions": [
  {
   "type": "mcq",
   "prompt": "**relu**에 대한 설명으로 옳은 것은?",
   "concept": "AI8-04",
   "explanation": "정리본: activation: 사용한 활성화 함수 ex) relu(렐루-CNN 등 대부분의 은닉층 (기본값)), tanh(하이퍼볼릭탄젠트-RNN, LSTM 내부), softmax(소프트맥스-여러 개 중 하나 고르기(마지막 층)), sigmoid(시그모이드-둘 중 하나 고르기(마지막 층), LSTM의 게이트) · 강의자료 보충: softmax는 입력값이 여러 항목 중 하나일 확률을 0~1로 계산한다 (CNN p.4). relu는 0보다 작으면 0, 크면 그대로 출력한다 (CNN p.13). (정리본 · 10.1_CNN_1 p.4, 13)",
   "choices": [
    "CNN 등 대부분의 은닉층 (기본값)",
    "둘 중 하나 고르기 (마지막 층), LSTM의 게이트",
    "RNN, LSTM 내부",
    "여러 개 중 하나 고르기 (마지막 층)"
   ],
   "answer": 0,
   "id": "8c778059fe"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“층 추가”",
   "concept": "AI8-01",
   "explanation": "정리본: model.add(): 층 추가 (정리본 (Keras 코드는 강의자료에 없음))",
   "choices": [
    "model.compile()",
    "model.fit()",
    "optimizer",
    "model.add()"
   ],
   "answer": 3,
   "id": "2f3d376840"
  },
  {
   "type": "mcq",
   "prompt": "**stride**에 대한 설명으로 옳은 것은?",
   "concept": "AI8-05",
   "explanation": "정리본: stride: 필터를 몇칸씩 이동할지 · 강의자료 보충: Keras 코드에서는 인자 이름이 strides(복수형)다. (정리본)",
   "choices": [
    "필터 크기는 x*y",
    "필터를 몇칸씩 이동할지",
    "특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법",
    "합성곱 층"
   ],
   "answer": 1,
   "id": "511e04f6c8"
  },
  {
   "type": "mcq",
   "prompt": "‘전체 데이터를 몇 번 학습할지’를 정하는 인자는?",
   "concept": "AI8-11",
   "explanation": "정리본: epochs=10 이라는 것은 전체 데이터를 10번 학습하라는 것 (정리본)",
   "choices": [
    "filters",
    "strides",
    "epochs",
    "batch_size"
   ],
   "answer": 2,
   "id": "9bfe079bad"
  },
  {
   "type": "mcq",
   "prompt": "필터 크기를 정하는 인자는?",
   "concept": "AI8-03",
   "explanation": "정리본: kernel_size(x,y): 필터 크기는 x*y (정리본)",
   "choices": [
    "strides",
    "batch_size",
    "kernel_size",
    "filters"
   ],
   "answer": 2,
   "id": "19afd1e586"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법”",
   "concept": "AI8-06",
   "explanation": "정리본: MaxPooling: 특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법 · 강의자료 보충: Pooling은 크기를 줄이거나 특정 데이터를 강조하고, 입력의 변화에 영향을 적게 받는다 (CNN p.14). (정리본 · 10.1_CNN_1 p.14)",
   "choices": [
    "MaxPooling",
    "Conv2D",
    "stride",
    "커널(필터)"
   ],
   "answer": 0,
   "id": "d3baa84523"
  },
  {
   "type": "mcq",
   "prompt": "가중치 고치는 방법은 Adamax, 손실함수는 MSE로 **학습방법을 정하는** 코드는?",
   "concept": "AI8-13",
   "explanation": "정리본: model.compile(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error'): 가중치 고치는 방법으로 Adamax를, 손실함수는 MSE를 사용 (정리본)",
   "choices": [
    "model.fit(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error')",
    "model.compile(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error')",
    "model.compile(optimizer='mean_squared_error', loss=Adamax(learning_rate=0.01))",
    "model.add(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error')"
   ],
   "answer": 1,
   "id": "c844e80b9a"
  },
  {
   "type": "mcq",
   "prompt": "**Conv2D**에 대한 설명으로 옳은 것은?",
   "concept": "AI8-02",
   "explanation": "정리본: Conv2D: 합성곱 / filter: 필터 개수 · 강의자료 보충: Keras 코드에서는 인자 이름이 filters(복수형)다. (정리본 · 10.1_CNN_1 p.11)",
   "choices": [
    "cell 개수가 250개 활성화 함수는 tanh",
    "특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법",
    "Dense(뉴런개수, 활성화함수)",
    "합성곱 층"
   ],
   "answer": 3,
   "id": "f84c2d9e33"
  },
  {
   "type": "mcq",
   "prompt": "**model.compile()**에 대한 설명으로 옳은 것은?",
   "concept": "AI8-08",
   "explanation": "정리본: model.compile() → 모델 학습방법 정하기. optimizer: 가중치 고치는 방법: adam(like 경사하강법) (정리본)",
   "choices": [
    "모델 학습방법 정하기",
    "층 추가",
    "가중치 고치는 방법 (예: adam — 경사하강법 같은 것)",
    "실제로 학습 시작"
   ],
   "answer": 0,
   "id": "2a2a5cf249"
  },
  {
   "type": "mcq",
   "prompt": "**model.add()**에 대한 설명으로 옳은 것은?",
   "concept": "AI8-01",
   "explanation": "정리본: model.add(): 층 추가 (정리본 (Keras 코드는 강의자료에 없음))",
   "choices": [
    "모델 학습방법 정하기",
    "층 추가",
    "가중치 고치는 방법 (예: adam — 경사하강법 같은 것)",
    "실제로 학습 시작"
   ],
   "answer": 1,
   "id": "750563680c"
  },
  {
   "type": "mcq",
   "prompt": "다음 설명에 해당하는 것은?\n“실제로 학습 시작”",
   "concept": "AI8-09",
   "explanation": "정리본: model.fit(x_train, y_train, batch_size=32, epochs=10) → 실제로 학습 시작 (정리본)",
   "choices": [
    "model.add()",
    "optimizer",
    "model.fit()",
    "model.compile()"
   ],
   "answer": 2,
   "id": "6ef1bd18aa"
  },
  {
   "type": "fill",
   "prompt": "Dense의 인자를 완성하세요: Dense(뉴런개수, ___)",
   "answer": "활성화함수",
   "acceptableAnswers": [
    "활성화 함수",
    "activation"
   ],
   "concept": "AI8-07",
   "explanation": "정리본: Dense(뉴런개수, 활성화함수) (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "24c1ddd995"
  },
  {
   "type": "predict",
   "prompt": "2×2 MaxPooling을 적용한 결과는?",
   "code": "특징 맵 (4×4)\n1 3 | 2 0\n4 2 | 1 5\n---------\n0 1 | 3 2\n2 6 | 1 1\n\nMaxPooling2D(pool_size=(2, 2))",
   "lang": "text",
   "concept": "AI8-06",
   "explanation": "정리본: MaxPooling: 특징 맵을 작은 구역으로 나눈 뒤, 각 구역에서 가장 큰 값 하나만 남기는 방법 · 강의자료 보충: Pooling은 크기를 줄이거나 특정 데이터를 강조하고, 입력의 변화에 영향을 적게 받는다 (CNN p.14). (정리본 · 10.1_CNN_1 p.14)",
   "choices": [
    "1 0\n0 1",
    "10 8\n9 7",
    "2.5 2\n2.25 1.75",
    "4 5\n6 3"
   ],
   "answer": 3,
   "id": "5345455343"
  },
  {
   "type": "mcq",
   "prompt": "`Dense(64, activation='relu')`에서 64는?",
   "code": "model.add(Dense(64, activation='relu'))",
   "lang": "python",
   "concept": "AI8-07",
   "explanation": "정리본: Dense(뉴런개수, 활성화함수) (정리본)",
   "choices": [
    "한 번에 보는 데이터 개수",
    "필터 개수",
    "cell 개수",
    "뉴런 개수"
   ],
   "answer": 3,
   "id": "7e87d54d42"
  },
  {
   "type": "fill",
   "prompt": "필터 크기를 5×5로 하도록 코드를 완성하세요.",
   "answer": "kernel_size",
   "acceptableAnswers": [],
   "code": "model.add(Conv2D(32,\n    ___=(5, 5),\n    activation='relu'))",
   "lang": "python",
   "concept": "AI8-03",
   "explanation": "정리본: kernel_size(x,y): 필터 크기는 x*y (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "05fd7ed372"
  },
  {
   "type": "fill",
   "prompt": "전체 데이터를 20번 학습하도록 코드를 완성하세요.",
   "answer": "epochs",
   "acceptableAnswers": [
    "epoch"
   ],
   "code": "model.fit(x_train, y_train,\n    batch_size=32,\n    ___=20)",
   "lang": "python",
   "concept": "AI8-11",
   "explanation": "정리본: epochs=10 이라는 것은 전체 데이터를 10번 학습하라는 것 (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "8c3efd6f1c"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**stride**: 필터를 몇칸씩 ___할지",
   "answer": "이동",
   "acceptableAnswers": [],
   "concept": "AI8-05",
   "explanation": "정리본: stride: 필터를 몇칸씩 이동할지 · 강의자료 보충: Keras 코드에서는 인자 이름이 strides(복수형)다. (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "84ec3facd7"
  },
  {
   "type": "mcq",
   "prompt": "`kernel_size=(3, 3)`의 의미는?",
   "code": "model.add(Conv2D(32,\n    kernel_size=(3, 3),\n    activation='relu'))",
   "lang": "python",
   "concept": "AI8-03",
   "explanation": "정리본: kernel_size(x,y): 필터 크기는 x*y (정리본)",
   "choices": [
    "필터를 3칸씩 이동",
    "필터 개수가 3개",
    "필터 크기가 3×3",
    "전체 데이터를 3번 학습"
   ],
   "answer": 2,
   "id": "1dd30d7249"
  },
  {
   "type": "mcq",
   "prompt": "`LSTM(250, activation='tanh')`의 활성화 함수는?",
   "code": "model.add(LSTM(250, activation='tanh'))",
   "lang": "python",
   "concept": "AI8-12",
   "explanation": "정리본: LSTM(250, activation='tanh'): cell 개수가 250개 활성화 함수는 tanh (정리본)",
   "choices": [
    "tanh",
    "sigmoid",
    "relu",
    "softmax"
   ],
   "answer": 0,
   "id": "022d201bc4"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**model.fit()**: 실제로 ___ 시작",
   "answer": "학습",
   "acceptableAnswers": [],
   "concept": "AI8-09",
   "explanation": "정리본: model.fit(x_train, y_train, batch_size=32, epochs=10) → 실제로 학습 시작 (정리본)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "73356b15bf"
  },
  {
   "type": "mcq",
   "prompt": "`filters=32`의 의미는?",
   "code": "model.add(Conv2D(filters=32,\n    kernel_size=(3, 3),\n    activation='relu'))",
   "lang": "python",
   "concept": "AI8-02",
   "explanation": "정리본: Conv2D: 합성곱 / filter: 필터 개수 · 강의자료 보충: Keras 코드에서는 인자 이름이 filters(복수형)다. (정리본 · 10.1_CNN_1 p.11)",
   "choices": [
    "필터를 32칸씩 이동",
    "필터 크기가 32×32",
    "데이터를 한 번에 32개씩 봄",
    "필터 개수가 32개"
   ],
   "answer": 3,
   "id": "4966d76999"
  },
  {
   "type": "fill",
   "prompt": "빈칸을 채우세요.\n**relu**: CNN 등 대부분의 ___ (기본값)",
   "answer": "은닉층",
   "acceptableAnswers": [],
   "concept": "AI8-04",
   "explanation": "정리본: activation: 사용한 활성화 함수 ex) relu(렐루-CNN 등 대부분의 은닉층 (기본값)), tanh(하이퍼볼릭탄젠트-RNN, LSTM 내부), softmax(소프트맥스-여러 개 중 하나 고르기(마지막 층)), sigmoid(시그모이드-둘 중 하나 고르기(마지막 층), LSTM의 게이트) · 강의자료 보충: softmax는 입력값이 여러 항목 중 하나일 확률을 0~1로 계산한다 (CNN p.4). relu는 0보다 작으면 0, 크면 그대로 출력한다 (CNN p.13). (정리본 · 10.1_CNN_1 p.4, 13)",
   "ignoreSpaces": true,
   "ignoreCase": true,
   "id": "5f950bca4b"
  },
  {
   "type": "mcq",
   "prompt": "코드에서 `model.add()`의 역할은?",
   "code": "model = Sequential()\nmodel.add(Dense(64, activation='relu'))",
   "lang": "python",
   "concept": "AI8-01",
   "explanation": "정리본: model.add(): 층 추가 (정리본 (Keras 코드는 강의자료에 없음))",
   "choices": [
    "모델 학습방법 정하기",
    "층 추가",
    "필터 개수 정하기",
    "실제로 학습 시작"
   ],
   "answer": 1,
   "id": "e2253dbabc"
  },
  {
   "type": "mcq",
   "prompt": "`batch_size=32`의 의미는?",
   "code": "model.fit(x_train, y_train,\n    batch_size=32,\n    epochs=10)",
   "lang": "python",
   "concept": "AI8-10",
   "explanation": "정리본: batch_size=32 라는 것은 데이터를 한 번에 32개씩 보라는 것 (정리본)",
   "choices": [
    "전체 데이터를 32번 학습한다",
    "cell 개수가 32개",
    "데이터를 한 번에 32개씩 본다",
    "필터 개수가 32개"
   ],
   "answer": 2,
   "id": "12da7cd654"
  },
  {
   "type": "tf",
   "prompt": "model.compile(optimizer=Adamax(...), loss='mean_squared_error')는 손실함수로 MAE를 쓴다.",
   "answer": false,
   "concept": "AI8-13",
   "explanation": "정리본: model.compile(optimizer=Adamax(learning_rate=0.01), loss='mean_squared_error'): 가중치 고치는 방법으로 Adamax를, 손실함수는 MSE를 사용 (정리본)",
   "id": "8a9f0cce74"
  },
  {
   "type": "tf",
   "prompt": "`LSTM(250, activation='tanh')`는 cell 개수가 250개, 활성화 함수가 tanh인 층이다.",
   "answer": true,
   "concept": "AI8-12",
   "explanation": "정리본: LSTM(250, activation='tanh'): cell 개수가 250개 활성화 함수는 tanh (정리본)",
   "id": "4bb929ba37"
  },
  {
   "type": "tf",
   "prompt": "**kernel_size**: 필터를 몇칸씩 이동할지",
   "answer": false,
   "concept": "AI8-05",
   "explanation": "거짓 — 이 설명은 stride이다. kernel_size과(와) 헷갈리지 말 것. · 정리본: stride: 필터를 몇칸씩 이동할지 · 강의자료 보충: Keras 코드에서는 인자 이름이 strides(복수형)다. (정리본)",
   "id": "21dfc10462"
  },
  {
   "type": "tf",
   "prompt": "**Conv2D**: 합성곱 층",
   "answer": true,
   "concept": "AI8-02",
   "explanation": "정리본: Conv2D: 합성곱 / filter: 필터 개수 · 강의자료 보충: Keras 코드에서는 인자 이름이 filters(복수형)다. (정리본 · 10.1_CNN_1 p.11)",
   "id": "18a726b79e"
  },
  {
   "type": "tf",
   "prompt": "**optimizer**: 모델 학습방법 정하기",
   "answer": false,
   "concept": "AI8-08",
   "explanation": "거짓 — 이 설명은 model.compile()이다. optimizer과(와) 헷갈리지 말 것. · 정리본: model.compile() → 모델 학습방법 정하기. optimizer: 가중치 고치는 방법: adam(like 경사하강법) (정리본)",
   "id": "b24248e450"
  },
  {
   "type": "tf",
   "prompt": "`batch_size=32`는 데이터를 한 번에 32개씩 보라는 뜻이다.",
   "answer": true,
   "concept": "AI8-10",
   "explanation": "정리본: batch_size=32 라는 것은 데이터를 한 번에 32개씩 보라는 것 (정리본)",
   "id": "142f3ac8a6"
  }
 ]
};
