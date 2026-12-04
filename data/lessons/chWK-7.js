// 자동 생성: tools/week_gen/build.py — 직접 고치지 말고 tools/week_gen/m*.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "7일차 모의고사",
 "emoji": "📝",
 "notes": [
  {
   "title": "7일차 핵심 개념",
   "blocks": [
    {
     "type": "p",
     "text": "오늘 100문제 = 25문제 × 4세트. 실전 모의고사: 세트마다 시험 범위 순서(SQL → 뷰 → 정규화 → 회복 → 보안 → NoSQL → 쉘)로 나와요."
    },
    {
     "type": "h",
     "text": "7장 SQL 1 (23문제)"
    },
    {
     "type": "list",
     "items": [
      "**HAVING(집계 조건은 WHERE 불가)** (p.71~72)",
      "**FOREIGN KEY와 ON DELETE/ON UPDATE 옵션(NO ACTION·CASCADE·SET NULL·SET DEFAULT)** (p.15~17)",
      "**부속 질의문 개념과 단일 행 부속 질의(비교 연산자)** (p.80~82)",
      "**조인 검색(조인 속성·조인 조건·테이블 별명)** (p.74~79)"
     ]
    },
    {
     "type": "h",
     "text": "7장 SQL 2 · 뷰 (9문제)"
    },
    {
     "type": "list",
     "items": [
      "**WITH CHECK OPTION** (p.5~6)",
      "**변경 불가능한 뷰의 특징(기본키 미포함·집계·DISTINCT·GROUP BY·조인)** (p.10~15)",
      "**뷰의 개념: 기본 테이블 기반 가상 테이블** (p.3~4)",
      "**집계 함수로 만든 뷰(업체별제품수)** (p.8)"
     ]
    },
    {
     "type": "h",
     "text": "9장 정규화 (17문제)"
    },
    {
     "type": "list",
     "items": [
      "**보이스/코드 정규형(BCNF)** (p.45~50)",
      "**갱신 이상** (p.4~9)",
      "**제2정규형과 부분 함수 종속 제거 분해** (p.28~36)",
      "**삽입 이상** (p.4~7)"
     ]
    },
    {
     "type": "h",
     "text": "10장 회복·병행 제어 (19문제)"
    },
    {
     "type": "list",
     "items": [
      "**즉시 갱신에서 로그를 보고 undo/redo 판단** (p.39~40)",
      "**갱신 분실** (p.47~49)",
      "**직렬 가능 스케줄** (p.63~64)",
      "**지연 갱신 회복 기법(형광펜 강조)** (p.41~43)"
     ]
    },
    {
     "type": "h",
     "text": "11장 보안·권한 (11문제)"
    },
    {
     "type": "list",
     "items": [
      "**REVOKE의 CASCADE / RESTRICT** (p.15~17)",
      "**PUBLIC과 WITH GRANT OPTION** (p.11~13)",
      "**GRANT 객체 권한 구문과 주요 권한(REFERENCES 포함)** (p.10~12)",
      "**역할의 개념과 필요성** (p.20~26)"
     ]
    },
    {
     "type": "h",
     "text": "NoSQL과 몽고DB (10문제)"
    },
    {
     "type": "list",
     "items": [
      "**데이터베이스의 정의·이름 규칙·예약 DB** (p.32~33)",
      "**NoSQL 정의와 BASE** (p.6)",
      "**NoSQL 특징 4가지** (p.7)",
      "**관계 데이터베이스 vs NoSQL 비교** (p.8)"
     ]
    },
    {
     "type": "h",
     "text": "몽고DB 쉘 (11문제)"
    },
    {
     "type": "list",
     "items": [
      "**updateOne의 두 매개변수와 $set** (p.10)",
      "**find().pretty()와 _id 자동 추가** (p.8)",
      "**findOne과 쿼리 도큐먼트** (p.9)",
      "**deleteOne·deleteMany와 deletedCount** (p.11)"
     ]
    },
    {
     "type": "warn",
     "text": "기출은 SQL 작성·결과 표·서술 위주였어요. 서술형은 키워드를 빠뜨리지 말고, 로그·스케줄 문제는 commit 유무부터 확인하세요."
    }
   ]
  }
 ],
 "sets": [
  [
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 고객이름 FROM 고객 WHERE EXISTS (SELECT * FROM 주문 WHERE 주문일자 = '2019-03-15' AND 주문.주문고객 = 고객.고객아이디);",
    "lang": "sql",
    "choices": [
     "고객이름\n(0행)",
     "고객이름\n김선우",
     "고객이름\n정소화",
     "고객이름\n정소화\n김선우\n고명석\n김용욱\n성원용\n오형준\n채광주"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "고객",
      "headers": [
       "고객아이디",
       "고객이름",
       "나이",
       "등급",
       "직업",
       "적립금"
      ],
      "rows": [
       [
        "apple",
        "정소화",
        20,
        "gold",
        "학생",
        1000
       ],
       [
        "banana",
        "김선우",
        25,
        "vip",
        "간호사",
        2500
       ],
       [
        "carrot",
        "고명석",
        28,
        "gold",
        "교사",
        4500
       ],
       [
        "orange",
        "김용욱",
        22,
        "silver",
        "학생",
        0
       ],
       [
        "melon",
        "성원용",
        35,
        "gold",
        "회사원",
        5000
       ],
       [
        "peach",
        "오형준",
        null,
        "silver",
        "의사",
        300
       ],
       [
        "pear",
        "채광주",
        31,
        "silver",
        "회사원",
        500
       ]
      ]
     },
     {
      "name": "주문",
      "headers": [
       "주문번호",
       "주문고객",
       "주문제품",
       "수량",
       "배송지",
       "주문일자"
      ],
      "rows": [
       [
        "o01",
        "apple",
        "p03",
        10,
        "서울시 마포구",
        "2019-01-01"
       ],
       [
        "o02",
        "melon",
        "p01",
        5,
        "인천시 계양구",
        "2019-01-10"
       ],
       [
        "o03",
        "banana",
        "p06",
        45,
        "경기도 부천시",
        "2019-01-11"
       ],
       [
        "o04",
        "carrot",
        "p02",
        8,
        "부산시 금정구",
        "2019-02-01"
       ],
       [
        "o05",
        "melon",
        "p06",
        36,
        "경기도 용인시",
        "2019-02-20"
       ],
       [
        "o06",
        "banana",
        "p01",
        19,
        "충청북도 보은군",
        "2019-03-02"
       ],
       [
        "o07",
        "apple",
        "p03",
        22,
        "서울시 영등포구",
        "2019-03-15"
       ],
       [
        "o08",
        "pear",
        "p02",
        50,
        "강원도 춘천시",
        "2019-04-10"
       ],
       [
        "o09",
        "banana",
        "p04",
        15,
        "전라남도 목포시",
        "2019-04-11"
       ],
       [
        "o10",
        "carrot",
        "p03",
        20,
        "경기도 안양시",
        "2019-05-22"
       ]
      ]
     }
    ],
    "explanation": "2019-03-15 주문(o07)을 한 고객은 apple이므로 EXISTS가 참인 고객은 정소화뿐이다. (p.87)",
    "concept": "S1-25",
    "id": "4cae4fb563"
   },
   {
    "type": "mcq",
    "prompt": "외래키 옵션에 대한 설명으로 옳지 않은 것은?",
    "choices": [
     "SET NULL은 관련 투플의 외래키 값을 NULL로 바꾼다",
     "SET DEFAULT는 참조되는 투플이 삭제되면 관련 투플도 함께 삭제한다",
     "CASCADE는 관련 투플도 함께 삭제·변경한다",
     "NO ACTION은 참조되는 투플의 삭제·변경을 허용하지 않는다"
    ],
    "answer": 1,
    "explanation": "SET DEFAULT는 관련 투플의 외래키 값을 미리 지정한 기본값으로 바꾸며, 함께 삭제하는 것은 CASCADE다. (p.16)",
    "concept": "S1-06",
    "id": "3a55b9c1b3"
   },
   {
    "type": "code",
    "prompt": "주문을 한 번도 하지 않은 고객의 고객이름을 NOT EXISTS로 검색하세요.",
    "answer": "SELECT 고객이름 FROM 고객 WHERE NOT EXISTS (SELECT * FROM 주문 WHERE 주문.주문고객 = 고객.고객아이디);",
    "setup": "sales",
    "explanation": "NOT EXISTS는 하위 질의 결과가 하나도 없을 때 참이므로 주문이 없는 orange, peach가 검색된다. (p.88)",
    "concept": "S1-25",
    "id": "e07ef293cb"
   },
   {
    "type": "order",
    "prompt": "단가가 가장 높은 제품을 주문한 주문의 주문번호와 주문일자를 검색하는 문장을 배열하세요. (기출 1번 유형)",
    "lines": [
     "SELECT 주문번호, 주문일자",
     "FROM 주문",
     "WHERE 주문제품 = (",
     "SELECT 제품번호 FROM 제품",
     "WHERE 단가 = (",
     "SELECT MAX(단가) FROM 제품));"
    ],
    "lang": "sql",
    "explanation": "가장 안쪽 하위 질의문(MAX)부터 수행되어 최고 단가 → 그 제품번호 → 해당 주문 순으로 처리된다. (p.81)",
    "concept": "S1-23",
    "id": "e1357f7d02"
   },
   {
    "type": "code",
    "prompt": "대한식품이 제조한 모든 제품의 단가보다 비싼 제품의 제품명, 단가, 제조업체를 검색하세요. (브라우저 DB는 ALL을 지원하지 않으므로 같은 뜻의 MAX 부속 질의로 작성하세요)",
    "answer": "SELECT 제품명, 단가, 제조업체 FROM 제품 WHERE 단가 > (SELECT MAX(단가) FROM 제품 WHERE 제조업체 = '대한식품');",
    "setup": "sales",
    "explanation": "시험에서는 > ALL (SELECT 단가 ...)로 쓰며, 모든 값보다 크다는 것은 최댓값보다 크다는 것과 같다(예제 7-44). (p.86)",
    "concept": "S1-25",
    "id": "73cac01679"
   },
   {
    "type": "tf",
    "prompt": "ON DELETE CASCADE이면 홍보부(3)를 삭제할 때 홍보부에 소속된 정소화 사원 투플도 함께 삭제된다.",
    "answer": true,
    "tables": [
     {
      "name": "부서",
      "headers": [
       "부서번호",
       "부서이름"
      ],
      "rows": [
       [
        1,
        "인사부"
       ],
       [
        2,
        "연구부"
       ],
       [
        3,
        "홍보부"
       ]
      ]
     },
     {
      "name": "사원",
      "headers": [
       "사원번호",
       "사원이름",
       "소속부서"
      ],
      "rows": [
       [
        1001,
        "정소화",
        3
       ],
       [
        1002,
        "김용욱",
        1
       ],
       [
        1003,
        "고명석",
        2
       ]
      ]
     }
    ],
    "explanation": "CASCADE는 참조되는 투플이 삭제되면 관련 투플도 함께 삭제한다. (p.17)",
    "concept": "S1-06",
    "id": "f8798d9e1a"
   },
   {
    "type": "mcq",
    "prompt": "WITH CHECK OPTION에 대한 설명으로 옳은 것은?",
    "choices": [
     "뷰를 삭제할 때 기본 테이블도 함께 삭제한다",
     "뷰에 삽입·수정할 때 뷰 정의의 SELECT 문 조건을 만족해야만 적용된다",
     "뷰에 대한 접근 권한을 검사한다",
     "뷰를 검색할 때 결과를 정렬해 준다"
    ],
    "answer": 1,
    "explanation": "WITH CHECK OPTION은 뷰에 대한 삽입·수정 연산이 SELECT 문의 조건을 만족해야만 적용되도록 하는 제약조건이다. (p.5)",
    "concept": "V-03",
    "id": "c258ea4a00"
   },
   {
    "type": "order",
    "prompt": "뷰를 기반으로 또 다른 뷰를 만들어 검색하려 한다. 실행 순서대로 배열하세요.",
    "lines": [
     "CREATE VIEW 한빛제품 AS SELECT * FROM 제품 WHERE 제조업체 = '한빛제과';",
     "CREATE VIEW 비싼한빛 AS SELECT 제품명 FROM 한빛제품 WHERE 단가 >= 2000;",
     "SELECT * FROM 비싼한빛;"
    ],
    "lang": "sql",
    "explanation": "기반이 되는 뷰가 먼저 있어야 그 뷰를 이용한 새 뷰를 만들 수 있다. (p.3)",
    "concept": "V-01",
    "id": "bf0d719c76"
   },
   {
    "type": "mcq",
    "prompt": "강좌신청에서 banana 투플을 삭제하면 생기는 문제는?",
    "choices": [
     "P004 강사의 강좌가 바뀐다",
     "P002 강사가 기초토익을 담당한다는 정보가 사라진다",
     "영어회화 강좌 정보가 모두 사라진다",
     "아무 문제도 없다"
    ],
    "answer": 1,
    "tables": [
     {
      "name": "강좌신청 (기본키: 고객아이디+인터넷강좌)",
      "headers": [
       "고객아이디",
       "인터넷강좌",
       "담당강사번호"
      ],
      "rows": [
       [
        "apple",
        "영어회화",
        "P001"
       ],
       [
        "banana",
        "기초토익",
        "P002"
       ],
       [
        "carrot",
        "영어회화",
        "P001"
       ],
       [
        "carrot",
        "기초토익",
        "P004"
       ],
       [
        "orange",
        "영어회화",
        "P003"
       ],
       [
        "orange",
        "기초토익",
        "P004"
       ]
      ]
     }
    ],
    "explanation": "P002를 담당하는 수강생이 banana뿐이라 강사·강좌 정보까지 함께 손실되는 삭제 이상이다. (p.48)",
    "concept": "N-04",
    "id": "cd86937765"
   },
   {
    "type": "mcq",
    "prompt": "학생(학번, 학과, 학과사무실)에서 학번 → 학과, 학과 → 학과사무실이 성립한다. 옳은 설명은?",
    "choices": [
     "학과사무실은 학번에 이행적으로 함수 종속되어 3NF가 아니다",
     "학과사무실은 학번에 부분 함수 종속되어 2NF가 아니다",
     "이미 BCNF를 만족한다",
     "1NF를 만족하지 않는다"
    ],
    "answer": 0,
    "explanation": "X → Y, Y → Z이면 Z는 X에 이행적으로 종속되며, 이행적 함수 종속이 있으면 3NF가 아니다. (p.40)",
    "concept": "N-14",
    "id": "ba790acb0b"
   },
   {
    "type": "order",
    "prompt": "강좌신청(고객아이디, 인터넷강좌, 담당강사번호)을 BCNF로 정규화하는 과정을 순서대로 배열하세요.",
    "lines": [
     "함수 종속 {고객아이디, 인터넷강좌} → 담당강사번호, 담당강사번호 → 인터넷강좌를 확인한다",
     "결정자 담당강사번호가 후보키가 아님을 찾는다",
     "고객담당강사(고객아이디, 담당강사번호)와 강좌담당(담당강사번호, 인터넷강좌)으로 분해한다",
     "분해된 두 릴레이션 모두 BCNF임을 확인한다"
    ],
    "lang": "text",
    "explanation": "후보키가 아닌 결정자를 제거하도록 분해한다. (p.49)",
    "concept": "N-16",
    "id": "94bffd0be3"
   },
   {
    "type": "predict",
    "prompt": "즉시 갱신 로그에서 2번 기록 직후 장애가 발생했다. 회복 동작은? (기출 7번 ①)",
    "choices": [
     "undo(T1)",
     "redo(T1)",
     "아무것도 하지 않음",
     "undo(T1), redo(T2)"
    ],
    "answer": 0,
    "tables": [
     {
      "name": "즉시 갱신 로그 (초기 A=5000, B=0, C=3000, D=0)",
      "headers": [
       "순서",
       "로그 레코드"
      ],
      "rows": [
       [
        1,
        "<T1, start>"
       ],
       [
        2,
        "<T1, A, 5000, 4000>"
       ],
       [
        3,
        "<T1, B, 0, 1000>"
       ],
       [
        4,
        "<T1, commit>"
       ],
       [
        5,
        "<T2, start>"
       ],
       [
        6,
        "<T2, C, 3000, 1000>"
       ],
       [
        7,
        "<T2, D, 0, 2000>"
       ],
       [
        8,
        "<T2, commit>"
       ]
      ]
     }
    ],
    "explanation": "T1은 <T1, start>만 있고 commit이 없으므로 이미 반영된 변경을 undo한다. (p.40)",
    "concept": "R-16",
    "id": "cefc9faad0"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: BCNF는 3NF보다 엄격하여 강한 제___정규형(strong 3NF)이라고도 한다.",
    "answer": "3",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "삼"
    ],
    "explanation": "BCNF는 강한 제3정규형이라고도 한다. (p.45)",
    "concept": "N-16",
    "id": "2b4911099d"
   },
   {
    "type": "order",
    "prompt": "즉시 갱신 로그에서 6번 기록 직후 장애가 났을 때 회복 판단 순서를 배열하세요.",
    "lines": [
     "로그에서 T1의 start와 commit을 확인한다",
     "T1을 redo 대상으로 정한다",
     "T2는 start만 있고 commit이 없음을 확인한다",
     "T2를 undo 대상으로 정한다"
    ],
    "lang": "text",
    "tables": [
     {
      "name": "즉시 갱신 로그 (초기 A=5000, B=0, C=3000, D=0)",
      "headers": [
       "순서",
       "로그 레코드"
      ],
      "rows": [
       [
        1,
        "<T1, start>"
       ],
       [
        2,
        "<T1, A, 5000, 4000>"
       ],
       [
        3,
        "<T1, B, 0, 1000>"
       ],
       [
        4,
        "<T1, commit>"
       ],
       [
        5,
        "<T2, start>"
       ],
       [
        6,
        "<T2, C, 3000, 1000>"
       ],
       [
        7,
        "<T2, D, 0, 2000>"
       ],
       [
        8,
        "<T2, commit>"
       ]
      ]
     }
    ],
    "explanation": "start·commit이 모두 있으면 redo, start만 있으면 undo로 판단한다. (p.40)",
    "concept": "R-16",
    "id": "0e57394c52"
   },
   {
    "type": "essay",
    "prompt": "강좌신청(고객아이디, 인터넷강좌, 담당강사번호)이 3NF이지만 BCNF가 아닌 이유를 설명하고 BCNF로 분해하세요.",
    "answer": "함수 종속 {고객아이디, 인터넷강좌} → 담당강사번호, 담당강사번호 → 인터넷강좌가 존재한다. 담당강사번호는 후보키가 아님에도 인터넷강좌를 결정하므로 모든 결정자가 후보키라는 BCNF 조건을 만족하지 않는다. 후보키가 아닌 결정자를 제거하도록 고객담당강사(고객아이디, 담당강사번호)와 강좌담당(담당강사번호, 인터넷강좌)으로 분해하면 모두 BCNF가 된다.",
    "keywords": [
     "담당강사번호",
     "후보키",
     "결정자",
     "고객담당강사",
     "강좌담당"
    ],
    "tables": [
     {
      "name": "강좌신청 (기본키: 고객아이디+인터넷강좌)",
      "headers": [
       "고객아이디",
       "인터넷강좌",
       "담당강사번호"
      ],
      "rows": [
       [
        "apple",
        "영어회화",
        "P001"
       ],
       [
        "banana",
        "기초토익",
        "P002"
       ],
       [
        "carrot",
        "영어회화",
        "P001"
       ],
       [
        "carrot",
        "기초토익",
        "P004"
       ],
       [
        "orange",
        "영어회화",
        "P003"
       ],
       [
        "orange",
        "기초토익",
        "P004"
       ]
      ]
     }
    ],
    "explanation": "BCNF는 모든 결정자가 후보키여야 한다. (p.48)",
    "concept": "N-16",
    "id": "5e754a03bf"
   },
   {
    "type": "mcq",
    "prompt": "다음 트랜잭션 연산 순서 중 2단계 로킹 규약을 지키는 것은?",
    "choices": [
     "lock(X) → lock(Y) → unlock(X) → unlock(Y)",
     "lock(X) → unlock(X) → lock(X) → unlock(X)",
     "lock(Y) → unlock(Y) → lock(X) → unlock(X)",
     "lock(X) → unlock(X) → lock(Y) → unlock(Y)"
    ],
    "answer": 0,
    "explanation": "모든 lock을 첫 unlock 전에 실행해야 하므로 unlock 뒤에 lock이 나오면 규약 위반이다. (p.70)",
    "concept": "R-28",
    "id": "e7031cd654"
   },
   {
    "type": "tf",
    "prompt": "아래 비직렬 스케줄 A는 T1→T2 직렬 스케줄과 같은 결과(X=2000, Y=2000)를 내므로 직렬 가능 스케줄이다.",
    "answer": true,
    "tables": [
     {
      "name": "비직렬 스케줄 A (초기 X=3000, Y=3000)",
      "headers": [
       "T1",
       "T2"
      ],
      "rows": [
       [
        "read(X); X = X + 1000; write(X)",
        ""
       ],
       [
        "",
        "read(X); X = X * 0.5; write(X)"
       ],
       [
        "read(Y); Y = Y + 1000; write(Y)",
        ""
       ],
       [
        "",
        "read(Y); Y = Y * 0.5; write(Y)"
       ]
      ]
     }
    ],
    "explanation": "비직렬이면서 직렬 스케줄과 같은 정확한 결과를 생성하므로 직렬 가능 스케줄이다. (p.64)",
    "concept": "R-25",
    "id": "dd041a0aa8"
   },
   {
    "type": "predict",
    "prompt": "아래 문장을 순서대로 실행한 뒤 최종 권한 상태는? (기출 8번)",
    "choices": [
     "Hong: SELECT(WITH GRANT OPTION) / Park: SELECT, UPDATE(등급, 적립금)",
     "Hong: 권한 없음 / Park: SELECT",
     "Hong: 권한 없음 / Park: 권한 없음",
     "Hong: SELECT(WITH GRANT OPTION) / Park: SELECT"
    ],
    "answer": 3,
    "code": "-- Kim(고객 테이블 소유자)\nGRANT SELECT ON 고객 TO Hong WITH GRANT OPTION;\n-- Hong\nGRANT SELECT ON 고객 TO Park;\n-- Hong\nGRANT UPDATE(등급, 적립금) ON 고객 TO Park;\n-- Kim\nREVOKE SELECT ON 고객 FROM Hong RESTRICT;",
    "lang": "sql",
    "explanation": "Hong은 UPDATE 권한이 없어 Park에게 UPDATE를 부여할 수 없고, Hong이 Park에게 SELECT를 부여했으므로 RESTRICT 취소는 거부되어 둘 다 권한이 남는다. (p.16)",
    "concept": "G-08",
    "id": "a7ab4f9231"
   },
   {
    "type": "tf",
    "prompt": "GRANT SELECT ON 고객 TO Lee WITH GRANT OPTION; 이 실행되면 Lee는 고객 테이블의 검색 권한을 다른 사용자에게 부여할 수 있다.",
    "answer": true,
    "explanation": "WITH GRANT OPTION으로 권한을 받았으므로 Lee는 검색 권한을 다른 사용자에게 부여할 수 있다(예제 11-4). (p.13)",
    "concept": "G-05",
    "id": "f571c39503"
   },
   {
    "type": "mcq",
    "prompt": "다양한 속성을 가진 콘텐츠 저장에 가장 적합한 NoSQL 유형은?",
    "choices": [
     "컬럼 기반 데이터베이스",
     "그래프 기반 데이터베이스",
     "키-값 데이터베이스",
     "문서 기반 데이터베이스"
    ],
    "answer": 3,
    "explanation": "문서 기반 DB는 JSON·XML 같은 반정형 문서를 저장해 다양한 속성의 콘텐츠 저장에 최적이다. (p.14)",
    "concept": "M-09",
    "id": "9d64f3a2df"
   },
   {
    "type": "code",
    "prompt": "고객 테이블의 소유자 Kim이 Hong에게 검색 권한을 부여하되 Hong이 다른 사용자에게도 부여할 수 있게 하는 문장을 쓰세요. (기출 8번)",
    "answer": "GRANT SELECT ON 고객 TO Hong WITH GRANT OPTION;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "그림 11-5에서 Kim이 실행한 문장이다. (p.16)",
    "concept": "G-05",
    "id": "73fd39037d"
   },
   {
    "type": "essay",
    "prompt": "몽고DB는 별도 스키마가 필요 없는데도 컬렉션으로 도큐먼트를 그룹 관리하는 이유를 설명하세요.",
    "answer": "다른 역할을 수행하는 도큐먼트들을 구분해 관리하기 위해서다. 또한 컬렉션별로 목록을 조회하면 데이터형으로 조회하는 것보다 빠르게 조회할 수 있다.",
    "keywords": [
     "역할",
     "구분",
     "빠르게|빠른"
    ],
    "explanation": "컬렉션은 도큐먼트 구분과 빠른 조회를 위해 필요하다. (p.29)",
    "concept": "M-15",
    "id": "ddcc637de7"
   },
   {
    "type": "mcq",
    "prompt": "그래프 기반 데이터베이스에 대한 설명으로 옳지 않은 것은?",
    "choices": [
     "노드에 데이터를, 간선에 데이터 간 관계를 표현한다",
     "질의는 그래프 순회 과정으로 처리한다",
     "트랜잭션을 통해 ACID를 지원한다",
     "클러스터 환경에 특히 적합하다"
    ],
    "answer": 3,
    "explanation": "그래프 기반 DB는 트랜잭션으로 ACID를 지원하지만 클러스터 환경에는 적합하지 않다. (p.17)",
    "concept": "M-11",
    "id": "85d9c1f4f4"
   },
   {
    "type": "predict",
    "prompt": "위와 같은 factorial 함수를 정의한 뒤 다음을 실행한 결과는?",
    "choices": [
     "3",
     "1",
     "9",
     "6"
    ],
    "answer": 3,
    "code": "> function factorial(n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n  }\n> factorial(3);",
    "lang": "javascript",
    "explanation": "3 × 2 × 1 = 6이다. (p.5)",
    "concept": "H-02",
    "id": "c96c950abc"
   },
   {
    "type": "mcq",
    "prompt": "movie 변수에는 title, director, year 키만 있었다. insertOne 후 find().pretty() 결과의 키 목록은?",
    "choices": [
     "_id, acknowledged",
     "_id, title, director, year",
     "insertedId, title, director, year",
     "title, director, year"
    ],
    "answer": 1,
    "explanation": "저장 시 _id가 자동으로 추가되므로 _id와 원래 키 세 개가 출력된다. (p.8)",
    "concept": "H-06",
    "id": "e73f09c207"
   }
  ],
  [
   {
    "type": "code",
    "prompt": "고명석 고객이 주문한 제품의 제품명을 검색하세요.",
    "answer": "SELECT 제품.제품명 FROM 고객, 제품, 주문 WHERE 고객.고객이름 = '고명석' AND 고객.고객아이디 = 주문.주문고객 AND 제품.제품번호 = 주문.주문제품;",
    "setup": "sales",
    "explanation": "세 테이블을 조인하려면 조인 조건이 두 개 필요하다(예제 7-39). (p.79)",
    "concept": "S1-22",
    "id": "fbdc09c184"
   },
   {
    "type": "code",
    "prompt": "적립금이 가장 많은 고객의 고객이름과 적립금을 부속 질의문으로 검색하세요.",
    "answer": "SELECT 고객이름, 적립금 FROM 고객 WHERE 적립금 = (SELECT MAX(적립금) FROM 고객);",
    "setup": "sales",
    "explanation": "하위 질의문에서 MAX로 최대 적립금을 구한 뒤 주 질의문에서 그 값과 같은 고객을 찾는다. (p.80)",
    "concept": "S1-23",
    "id": "d0fca2400f"
   },
   {
    "type": "order",
    "prompt": "대한식품이 제조한 모든 제품보다 단가가 비싼 제품을 검색하는 문장을 배열하세요.",
    "lines": [
     "SELECT 제품명, 단가, 제조업체",
     "FROM 제품",
     "WHERE 단가 > ALL (",
     "SELECT 단가 FROM 제품",
     "WHERE 제조업체 = '대한식품');"
    ],
    "lang": "sql",
    "explanation": "ALL은 비교 연산자와 함께 써서 하위 질의 결과 모두와의 비교가 참일 때 만족한다(예제 7-44). (p.86)",
    "concept": "S1-25",
    "id": "dfbbec27ce"
   },
   {
    "type": "mcq",
    "prompt": "다음 중 오류가 나는(교재 규칙 위반) 문장은?",
    "choices": [
     "SELECT 등급, AVG(적립금) FROM 고객 GROUP BY 등급;",
     "SELECT 제조업체, 제품명, COUNT(*) FROM 제품 GROUP BY 제조업체;",
     "SELECT 주문제품, 주문고객, SUM(수량) FROM 주문 GROUP BY 주문제품, 주문고객;",
     "SELECT 제조업체, COUNT(*) FROM 제품 GROUP BY 제조업체;"
    ],
    "answer": 1,
    "explanation": "그룹별 검색에서는 집계 함수나 GROUP BY 절에 명시된 속성 외의 속성(여기선 제품명)을 SELECT 절에 쓸 수 없다. (p.73)",
    "concept": "S1-20",
    "id": "baa70944af"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 제품.제품명 FROM 고객, 제품, 주문 WHERE 고객.고객이름 = '고명석' AND 고객.고객아이디 = 주문.주문고객 AND 제품.제품번호 = 주문.주문제품;",
    "lang": "sql",
    "choices": [
     "제품명\n매운쫄면\n쿵떡파이\n맛난초콜릿",
     "제품명\n쿵떡파이",
     "제품명\n그냥만두\n통통우동",
     "제품명\n매운쫄면\n쿵떡파이"
    ],
    "answer": 3,
    "tables": [
     {
      "name": "고객",
      "headers": [
       "고객아이디",
       "고객이름",
       "나이",
       "등급",
       "직업",
       "적립금"
      ],
      "rows": [
       [
        "apple",
        "정소화",
        20,
        "gold",
        "학생",
        1000
       ],
       [
        "banana",
        "김선우",
        25,
        "vip",
        "간호사",
        2500
       ],
       [
        "carrot",
        "고명석",
        28,
        "gold",
        "교사",
        4500
       ],
       [
        "orange",
        "김용욱",
        22,
        "silver",
        "학생",
        0
       ],
       [
        "melon",
        "성원용",
        35,
        "gold",
        "회사원",
        5000
       ],
       [
        "peach",
        "오형준",
        null,
        "silver",
        "의사",
        300
       ],
       [
        "pear",
        "채광주",
        31,
        "silver",
        "회사원",
        500
       ]
      ]
     },
     {
      "name": "제품",
      "headers": [
       "제품번호",
       "제품명",
       "재고량",
       "단가",
       "제조업체"
      ],
      "rows": [
       [
        "p01",
        "그냥만두",
        5000,
        4500,
        "대한식품"
       ],
       [
        "p02",
        "매운쫄면",
        2500,
        5500,
        "민국푸드"
       ],
       [
        "p03",
        "쿵떡파이",
        3600,
        2600,
        "한빛제과"
       ],
       [
        "p04",
        "맛난초콜릿",
        1250,
        2500,
        "한빛제과"
       ],
       [
        "p05",
        "얼큰라면",
        2200,
        1200,
        "대한식품"
       ],
       [
        "p06",
        "통통우동",
        1000,
        1550,
        "민국푸드"
       ],
       [
        "p07",
        "달콤비스킷",
        1650,
        1500,
        "한빛제과"
       ]
      ]
     },
     {
      "name": "주문",
      "headers": [
       "주문번호",
       "주문고객",
       "주문제품",
       "수량",
       "배송지",
       "주문일자"
      ],
      "rows": [
       [
        "o01",
        "apple",
        "p03",
        10,
        "서울시 마포구",
        "2019-01-01"
       ],
       [
        "o02",
        "melon",
        "p01",
        5,
        "인천시 계양구",
        "2019-01-10"
       ],
       [
        "o03",
        "banana",
        "p06",
        45,
        "경기도 부천시",
        "2019-01-11"
       ],
       [
        "o04",
        "carrot",
        "p02",
        8,
        "부산시 금정구",
        "2019-02-01"
       ],
       [
        "o05",
        "melon",
        "p06",
        36,
        "경기도 용인시",
        "2019-02-20"
       ],
       [
        "o06",
        "banana",
        "p01",
        19,
        "충청북도 보은군",
        "2019-03-02"
       ],
       [
        "o07",
        "apple",
        "p03",
        22,
        "서울시 영등포구",
        "2019-03-15"
       ],
       [
        "o08",
        "pear",
        "p02",
        50,
        "강원도 춘천시",
        "2019-04-10"
       ],
       [
        "o09",
        "banana",
        "p04",
        15,
        "전라남도 목포시",
        "2019-04-11"
       ],
       [
        "o10",
        "carrot",
        "p03",
        20,
        "경기도 안양시",
        "2019-05-22"
       ]
      ]
     }
    ],
    "explanation": "고명석(carrot)의 주문 o04(p02), o10(p03)을 제품과 연결하면 매운쫄면, 쿵떡파이다. (p.79)",
    "concept": "S1-22",
    "id": "4aa3ba33a7"
   },
   {
    "type": "mcq",
    "prompt": "[부서]의 홍보부(부서번호 3)를 삭제하려 할 때, 이를 참조하는 정소화 사원의 소속부서가 NULL로 바뀌었다. 사원 테이블의 외래키에 지정된 옵션은?",
    "choices": [
     "ON DELETE SET NULL",
     "ON DELETE SET DEFAULT",
     "ON DELETE NO ACTION",
     "ON DELETE CASCADE"
    ],
    "answer": 0,
    "tables": [
     {
      "name": "부서",
      "headers": [
       "부서번호",
       "부서이름"
      ],
      "rows": [
       [
        1,
        "인사부"
       ],
       [
        2,
        "연구부"
       ],
       [
        3,
        "홍보부"
       ]
      ]
     },
     {
      "name": "사원",
      "headers": [
       "사원번호",
       "사원이름",
       "소속부서"
      ],
      "rows": [
       [
        1001,
        "정소화",
        3
       ],
       [
        1002,
        "김용욱",
        1
       ],
       [
        1003,
        "고명석",
        2
       ]
      ]
     }
    ],
    "explanation": "SET NULL은 참조되는 투플이 삭제되면 관련 투플의 외래키 값을 NULL로 변경한다. (p.17)",
    "concept": "S1-06",
    "id": "e002fc70f1"
   },
   {
    "type": "mcq",
    "prompt": "제품2(제품명, 재고량, 제조업체) 뷰에 ('시원냉면', 1000, '신선식품')을 삽입하면 실패한다. 그 이유는?",
    "choices": [
     "제품명에 한글이 들어 있기 때문",
     "제조업체 신선식품이 기본 테이블에 없기 때문",
     "제품2에는 기본키인 제품번호가 없어 새 투플의 제품번호가 널이 되기 때문",
     "재고량이 CHECK 범위를 넘기 때문"
    ],
    "answer": 2,
    "explanation": "기본키 속성을 포함하지 않은 뷰에 삽입하면 기본 테이블의 기본키가 널이 되어 삽입이 실패한다. (p.15)",
    "concept": "V-07",
    "id": "8151e723b9"
   },
   {
    "type": "predict",
    "prompt": "강좌신청을 BCNF로 분해했을 때 강좌담당(담당강사번호, 인터넷강좌) 릴레이션의 내용은?",
    "choices": [
     "담당강사번호 | 인터넷강좌\nP001 | 영어회화\nP002 | 기초토익\nP003 | 영어회화\nP004 | 기초토익",
     "인터넷강좌 | 담당강사번호\n영어회화 | P001\n기초토익 | P002",
     "고객아이디 | 담당강사번호\napple | P001\nbanana | P002\ncarrot | P001\ncarrot | P004\norange | P003\norange | P004",
     "담당강사번호 | 인터넷강좌\nP001 | 영어회화\nP002 | 기초토익"
    ],
    "answer": 0,
    "tables": [
     {
      "name": "강좌신청 (기본키: 고객아이디+인터넷강좌)",
      "headers": [
       "고객아이디",
       "인터넷강좌",
       "담당강사번호"
      ],
      "rows": [
       [
        "apple",
        "영어회화",
        "P001"
       ],
       [
        "banana",
        "기초토익",
        "P002"
       ],
       [
        "carrot",
        "영어회화",
        "P001"
       ],
       [
        "carrot",
        "기초토익",
        "P004"
       ],
       [
        "orange",
        "영어회화",
        "P003"
       ],
       [
        "orange",
        "기초토익",
        "P004"
       ]
      ]
     }
    ],
    "explanation": "후보키가 아닌 결정자 담당강사번호를 기본키로 하는 강좌담당 릴레이션에는 강사마다 한 행씩 4개 투플이 저장된다. (p.50)",
    "concept": "N-16",
    "id": "5c165375e7"
   },
   {
    "type": "essay",
    "prompt": "변경 불가능한 뷰의 특징을 세 가지 이상 쓰세요.",
    "answer": "기본 테이블의 기본키를 구성하는 속성이 포함되어 있지 않은 뷰, 집계 함수로 새로 계산된 내용을 포함하는 뷰, DISTINCT 키워드를 포함하여 정의한 뷰, GROUP BY 절을 포함하여 정의한 뷰는 변경할 수 없다. 여러 테이블을 조인하여 정의한 뷰도 변경 불가능한 경우가 많다.",
    "keywords": [
     "기본키",
     "집계 함수",
     "DISTINCT",
     "GROUP BY",
     "조인"
    ],
    "explanation": "기본키 미포함·집계 함수·DISTINCT·GROUP BY·조인 뷰는 변경이 제한된다. (p.10)",
    "concept": "V-07",
    "id": "d95031d08e"
   },
   {
    "type": "order",
    "prompt": "함수 종속이 {고객아이디, 이벤트번호} → 당첨여부, 고객아이디 → 고객이름인 릴레이션을 2NF로 만드는 풀이 순서를 배열하세요. (기출 4번 유형)",
    "lines": [
     "기본키가 {고객아이디, 이벤트번호}임을 확인한다",
     "고객이름이 기본키 일부(고객아이디)에만 종속된 부분 함수 종속임을 찾는다",
     "이벤트참여(고객아이디, 이벤트번호, 당첨여부)와 고객(고객아이디, 고객이름)으로 분해한다",
     "두 릴레이션의 모든 속성이 기본키에 완전 함수 종속됨을 확인한다"
    ],
    "lang": "text",
    "explanation": "부분 함수 종속을 분리하면 모든 속성이 기본키에 완전 함수 종속되는 2NF가 된다. (p.33)",
    "concept": "N-13",
    "id": "09994aaac6"
   },
   {
    "type": "mcq",
    "prompt": "강좌신청 릴레이션에 아직 수강생이 없는 강사 P005(중급토익)를 등록할 수 없다. 이 현상은?",
    "choices": [
     "삭제 이상",
     "삽입 이상",
     "갱신 이상",
     "이상 현상이 아님"
    ],
    "answer": 1,
    "tables": [
     {
      "name": "강좌신청 (기본키: 고객아이디+인터넷강좌)",
      "headers": [
       "고객아이디",
       "인터넷강좌",
       "담당강사번호"
      ],
      "rows": [
       [
        "apple",
        "영어회화",
        "P001"
       ],
       [
        "banana",
        "기초토익",
        "P002"
       ],
       [
        "carrot",
        "영어회화",
        "P001"
       ],
       [
        "carrot",
        "기초토익",
        "P004"
       ],
       [
        "orange",
        "영어회화",
        "P003"
       ],
       [
        "orange",
        "기초토익",
        "P004"
       ]
      ]
     }
    ],
    "explanation": "고객아이디가 기본키의 일부라 수강생 없는 강사 정보를 삽입할 수 없어 삽입 이상이 발생한다. (p.48)",
    "concept": "N-02",
    "id": "7a5b414a97"
   },
   {
    "type": "tf",
    "prompt": "기본키가 하나의 속성으로만 구성된 릴레이션에서는 기본키에 대한 부분 함수 종속이 생길 수 없다.",
    "answer": true,
    "explanation": "부분 함수 종속은 결정자의 \"일부분\"에 종속되는 것이므로 단일 속성 기본키에는 일부분이 없다. (p.19)",
    "concept": "N-08",
    "id": "112d80fae2"
   },
   {
    "type": "mcq",
    "prompt": "아래 스케줄의 결과가 X=2000, Y=2500이 되었다. 이 문제는?",
    "choices": [
     "연쇄 복귀",
     "갱신 분실",
     "모순성",
     "교착 상태"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "스케줄 (초기 X=3000, Y=3000)",
      "headers": [
       "T1",
       "T2"
      ],
      "rows": [
       [
        "read(X); X = X + 1000; write(X)",
        ""
       ],
       [
        "",
        "read(X); X = X * 0.5; write(X)"
       ],
       [
        "",
        "read(Y); Y = Y * 0.5; write(Y)"
       ],
       [
        "read(Y); Y = Y + 1000; write(Y)",
        ""
       ]
      ]
     }
    ],
    "explanation": "T1이 X는 T2 실행 전 상태에서, Y는 T2 실행 후 상태에서 가져와 연산해 일관성 없는 결과가 나왔다. (p.51)",
    "concept": "R-22",
    "id": "026c9ea0a3"
   },
   {
    "type": "mcq",
    "prompt": "아래 기본 로킹 스케줄의 결과는 X=2000, Y=2500이다. 직렬 가능성이 보장되지 않은 원인은?",
    "choices": [
     "T2가 lock을 실행하지 않았기 때문",
     "T1이 X에 대한 unlock을 너무 이른 시점에 수행해 T2가 일관성 없는 데이터에 접근했기 때문",
     "T1이 Y에 lock을 두 번 실행했기 때문",
     "로킹 단위가 너무 작기 때문"
    ],
    "answer": 1,
    "tables": [
     {
      "name": "기본 로킹 스케줄 (초기 X=3000, Y=3000)",
      "headers": [
       "T1",
       "T2"
      ],
      "rows": [
       [
        "lock(X); read(X); X = X + 1000; write(X); unlock(X)",
        ""
       ],
       [
        "",
        "lock(X); read(X); X = X * 0.5; write(X); unlock(X)"
       ],
       [
        "",
        "lock(Y); read(Y); Y = Y * 0.5; write(Y); unlock(Y)"
       ],
       [
        "lock(Y); read(Y); Y = Y + 1000; write(Y); unlock(Y)",
        ""
       ]
      ]
     }
    ],
    "explanation": "기본 로킹 규약만으로는 unlock 시점 때문에 직렬 가능성이 보장되지 않으며, 2단계 로킹 규약으로 해결한다. (p.69)",
    "concept": "R-26",
    "id": "ec46e2b266"
   },
   {
    "type": "mcq",
    "prompt": "아래 스케줄에서 결과가 반영되지 않은(분실된) 트랜잭션은?",
    "choices": [
     "없음",
     "T1과 T2 모두",
     "T1",
     "T2"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "스케줄 (초기 X=3000)",
      "headers": [
       "T1",
       "T2"
      ],
      "rows": [
       [
        "read(X)  ← X=3000",
        ""
       ],
       [
        "X = X + 1000",
        ""
       ],
       [
        "",
        "read(X)  ← X=3000"
       ],
       [
        "",
        "X = X * 0.5"
       ],
       [
        "write(X)  → X=4000",
        ""
       ],
       [
        "",
        "write(X)  → X=1500"
       ]
      ]
     }
    ],
    "explanation": "T1이 write한 4000을 T2가 자신의 계산값 1500으로 덮어써 T1의 갱신이 분실되었다. (p.48)",
    "concept": "R-21",
    "id": "a6f767c6a8"
   },
   {
    "type": "predict",
    "prompt": "즉시 갱신 로그에서 6번 기록 직후 장애가 발생했다. 회복 동작은? (기출 7번 ②)",
    "choices": [
     "undo(T2), redo(T1)",
     "undo(T1), undo(T2)",
     "redo(T1), redo(T2)",
     "undo(T2)만"
    ],
    "answer": 0,
    "tables": [
     {
      "name": "즉시 갱신 로그 (초기 A=5000, B=0, C=3000, D=0)",
      "headers": [
       "순서",
       "로그 레코드"
      ],
      "rows": [
       [
        1,
        "<T1, start>"
       ],
       [
        2,
        "<T1, A, 5000, 4000>"
       ],
       [
        3,
        "<T1, B, 0, 1000>"
       ],
       [
        4,
        "<T1, commit>"
       ],
       [
        5,
        "<T2, start>"
       ],
       [
        6,
        "<T2, C, 3000, 1000>"
       ],
       [
        7,
        "<T2, D, 0, 2000>"
       ],
       [
        8,
        "<T2, commit>"
       ]
      ]
     }
    ],
    "explanation": "T1은 start와 commit이 모두 있어 redo, T2는 commit이 없어 undo한다. (p.40)",
    "concept": "R-16",
    "id": "fa8dc4b498"
   },
   {
    "type": "essay",
    "prompt": "직렬 가능 스케줄이 무엇인지 설명하고, 아래 비직렬 스케줄 A가 직렬 가능한지 판단하세요.",
    "answer": "직렬 가능 스케줄은 직렬 스케줄에 따라 수행한 것과 같은 정확한 결과를 생성하는 비직렬 스케줄이다. 스케줄 A의 결과는 X=2000, Y=2000으로 T1→T2 직렬 스케줄의 결과와 같으므로 직렬 가능 스케줄이다.",
    "keywords": [
     "비직렬",
     "직렬 스케줄",
     "같은 결과|정확한 결과",
     "2000"
    ],
    "tables": [
     {
      "name": "비직렬 스케줄 A (초기 X=3000, Y=3000)",
      "headers": [
       "T1",
       "T2"
      ],
      "rows": [
       [
        "read(X); X = X + 1000; write(X)",
        ""
       ],
       [
        "",
        "read(X); X = X * 0.5; write(X)"
       ],
       [
        "read(Y); Y = Y + 1000; write(Y)",
        ""
       ],
       [
        "",
        "read(Y); Y = Y * 0.5; write(Y)"
       ]
      ]
     }
    ],
    "explanation": "같은 결과를 내는 직렬 스케줄이 있으면 직렬 가능하다. (p.63)",
    "concept": "R-25",
    "id": "922571b51f"
   },
   {
    "type": "essay",
    "prompt": "아래 문장을 순서대로 실행했을 때 최종 권한 목록(Kim, Hong, Park)을 쓰고 그 이유를 설명하세요. (기출 8번)",
    "answer": "Kim: 소유자, Hong: SELECT(WITH GRANT OPTION), Park: SELECT. Hong은 WITH GRANT OPTION으로 검색 권한을 받아 Park에게 SELECT를 부여할 수 있었다. Hong은 UPDATE 권한이 없으므로 Park에게 UPDATE(등급, 적립금)를 부여하는 것은 실패한다. 마지막 REVOKE는 RESTRICT인데 Hong이 Park에게 권한을 부여했으므로 취소가 거부된다.",
    "keywords": [
     "소유자",
     "WITH GRANT OPTION",
     "UPDATE",
     "RESTRICT",
     "거부"
    ],
    "code": "-- Kim(고객 테이블 소유자)\nGRANT SELECT ON 고객 TO Hong WITH GRANT OPTION;\n-- Hong\nGRANT SELECT ON 고객 TO Park;\n-- Hong\nGRANT UPDATE(등급, 적립금) ON 고객 TO Park;\n-- Kim\nREVOKE SELECT ON 고객 FROM Hong RESTRICT;",
    "lang": "sql",
    "explanation": "RESTRICT는 다른 사용자에게 권한을 부여한 경우 취소가 거부된다. (p.16)",
    "concept": "G-08",
    "id": "912cfc96ec"
   },
   {
    "type": "mcq",
    "prompt": "REFERENCES 권한의 의미는?",
    "choices": [
     "권한을 다른 사용자에게 넘길 수 있는 권한",
     "외래키 제약조건을 정의할 수 있는 권한",
     "테이블을 검색할 수 있는 권한",
     "뷰를 만들 수 있는 권한"
    ],
    "answer": 1,
    "explanation": "REFERENCES는 외래키 제약조건을 정의할 수 있는 권한이다. (p.10)",
    "concept": "G-04",
    "id": "fce3796d5a"
   },
   {
    "type": "code",
    "prompt": "Park에게 부여한 고객 테이블의 삭제 권한을, Park이 다른 사용자에게 부여하지 않은 경우에만 취소하세요.",
    "answer": "REVOKE DELETE ON 고객 FROM Park RESTRICT;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "RESTRICT를 사용한다. (p.15)",
    "concept": "G-08",
    "id": "c29c466e93"
   },
   {
    "type": "mcq",
    "prompt": "NoSQL이 지원하는 다양한 데이터 모델에 속하지 않는 것은?",
    "choices": [
     "키-값",
     "그래프",
     "계층형 레코드 모델",
     "문서"
    ],
    "answer": 2,
    "explanation": "NoSQL의 데이터 모델은 키-값, 문서, 컬럼 패밀리, 그래프다. (p.7)",
    "concept": "M-04",
    "id": "a7a016dddd"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB 데이터베이스 이름 규칙으로 옳은 것은?",
    "choices": [
     "$와 / 문자를 자유롭게 쓸 수 있다",
     "빈 문자열도 이름으로 쓸 수 있다",
     "대소문자를 구분하지 않는다",
     "대소문자를 구분하며 최대 64바이트까지 가능하다"
    ],
    "answer": 3,
    "explanation": "DB 이름은 빈 문자열과 \\0, /, \\, ., 공백, *, <, >, :, |, ?, $ 문자를 쓸 수 없고 대소문자를 구분하며 최대 64바이트다. (p.32)",
    "concept": "M-17",
    "id": "aa2433d201"
   },
   {
    "type": "mcq",
    "prompt": "컬렉션에 도큐먼트가 여러 개 있을 때 db.movies.find()와 db.movies.findOne()의 결과 차이는?",
    "choices": [
     "find는 도큐먼트를 삭제하고 findOne은 읽는다",
     "find는 조건에 맞는 도큐먼트들을, findOne은 그중 단일 도큐먼트만 보여 준다",
     "findOne은 도큐먼트 개수만 보여 준다",
     "둘 다 항상 도큐먼트 하나만 보여 준다"
    ],
    "answer": 1,
    "explanation": "find와 findOne 모두 읽기 함수이지만 findOne은 단일 도큐먼트를 읽는다. (p.9)",
    "concept": "H-07",
    "id": "e4fc2628c8"
   },
   {
    "type": "predict",
    "prompt": "movie를 insertOne으로 저장한 뒤 다음을 실행한 결과로 옳은 것은?",
    "choices": [
     "{\n  \"title\" : \"Star Wars: Episode 4 - A New Hope\",\n  \"director\" : \"George Lucas\",\n  \"year\" : 1977\n}",
     "{ \"acknowledged\" : true, \"insertedId\" : ObjectId(\"61a5...\") }",
     "{\n  \"_id\" : ObjectId(\"61a5...\"),\n  \"title\" : \"Star Wars: Episode 4 - A New Hope\",\n  \"director\" : \"George Lucas\",\n  \"year\" : 1977\n}",
     "{\n  \"insertedId\" : ObjectId(\"61a5...\"),\n  \"title\" : \"Star Wars: Episode 4 - A New Hope\"\n}"
    ],
    "answer": 2,
    "code": "> db.movies.find().pretty()",
    "lang": "javascript",
    "explanation": "find().pretty()는 저장된 도큐먼트를 정렬해 보여 주며 _id가 자동으로 추가되어 있다. (p.8)",
    "concept": "H-06",
    "id": "b924bfbd05"
   },
   {
    "type": "tf",
    "prompt": "find와 findOne에는 쿼리 도큐먼트 형태로 조건을 전달해 결과를 제한할 수 있다.",
    "answer": true,
    "explanation": "쿼리 도큐먼트로 조건을 전달해 결과를 제한한다. (p.9)",
    "concept": "H-07",
    "id": "ebe98ec04c"
   }
  ],
  [
   {
    "type": "predict",
    "prompt": "실행 결과는? (기출 2번 유형)",
    "code": "SELECT 주문고객, COUNT(*) AS 주문수, SUM(수량) AS 총수량 FROM 주문 GROUP BY 주문고객 HAVING SUM(수량) >= 50;",
    "lang": "sql",
    "choices": [
     "주문고객 | 주문수 | 총수량\nbanana | 3 | 79\nmelon | 2 | 41\npear | 1 | 50",
     "주문고객 | 주문수 | 총수량\nbanana | 3 | 79",
     "주문고객 | 주문수 | 총수량\nbanana | 3 | 79\npear | 1 | 50",
     "주문고객 | 주문수 | 총수량\npear | 1 | 50"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "주문",
      "headers": [
       "주문번호",
       "주문고객",
       "주문제품",
       "수량",
       "배송지",
       "주문일자"
      ],
      "rows": [
       [
        "o01",
        "apple",
        "p03",
        10,
        "서울시 마포구",
        "2019-01-01"
       ],
       [
        "o02",
        "melon",
        "p01",
        5,
        "인천시 계양구",
        "2019-01-10"
       ],
       [
        "o03",
        "banana",
        "p06",
        45,
        "경기도 부천시",
        "2019-01-11"
       ],
       [
        "o04",
        "carrot",
        "p02",
        8,
        "부산시 금정구",
        "2019-02-01"
       ],
       [
        "o05",
        "melon",
        "p06",
        36,
        "경기도 용인시",
        "2019-02-20"
       ],
       [
        "o06",
        "banana",
        "p01",
        19,
        "충청북도 보은군",
        "2019-03-02"
       ],
       [
        "o07",
        "apple",
        "p03",
        22,
        "서울시 영등포구",
        "2019-03-15"
       ],
       [
        "o08",
        "pear",
        "p02",
        50,
        "강원도 춘천시",
        "2019-04-10"
       ],
       [
        "o09",
        "banana",
        "p04",
        15,
        "전라남도 목포시",
        "2019-04-11"
       ],
       [
        "o10",
        "carrot",
        "p03",
        20,
        "경기도 안양시",
        "2019-05-22"
       ]
      ]
     }
    ],
    "explanation": "주문고객별 수량 합계는 apple 32, banana 79, carrot 28, melon 41, pear 50이므로 50 이상인 banana와 pear만 출력된다. (p.72)",
    "concept": "S1-21",
    "id": "d684226991"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 제품명, 단가, 제조업체 FROM 제품 WHERE 단가 > ALL (SELECT 단가 FROM 제품 WHERE 제조업체 = '대한식품');",
    "lang": "sql",
    "choices": [
     "제품명 | 단가 | 제조업체\n쿵떡파이 | 2600 | 한빛제과\n맛난초콜릿 | 2500 | 한빛제과\n매운쫄면 | 5500 | 민국푸드\n통통우동 | 1550 | 민국푸드\n달콤비스킷 | 1500 | 한빛제과",
     "제품명 | 단가 | 제조업체\n(0행)",
     "제품명 | 단가 | 제조업체\n매운쫄면 | 5500 | 민국푸드",
     "제품명 | 단가 | 제조업체\n그냥만두 | 4500 | 대한식품\n매운쫄면 | 5500 | 민국푸드"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "제품",
      "headers": [
       "제품번호",
       "제품명",
       "재고량",
       "단가",
       "제조업체"
      ],
      "rows": [
       [
        "p01",
        "그냥만두",
        5000,
        4500,
        "대한식품"
       ],
       [
        "p02",
        "매운쫄면",
        2500,
        5500,
        "민국푸드"
       ],
       [
        "p03",
        "쿵떡파이",
        3600,
        2600,
        "한빛제과"
       ],
       [
        "p04",
        "맛난초콜릿",
        1250,
        2500,
        "한빛제과"
       ],
       [
        "p05",
        "얼큰라면",
        2200,
        1200,
        "대한식품"
       ],
       [
        "p06",
        "통통우동",
        1000,
        1550,
        "민국푸드"
       ],
       [
        "p07",
        "달콤비스킷",
        1650,
        1500,
        "한빛제과"
       ]
      ]
     }
    ],
    "explanation": "> ALL은 대한식품 제품 단가(4500, 1200) 모두보다 커야 하므로 4500보다 비싼 매운쫄면만 검색된다. (p.86)",
    "concept": "S1-25",
    "id": "989b01ac7d"
   },
   {
    "type": "order",
    "prompt": "주문고객별 주문 수와 총수량을 구하되 총수량이 50 이상인 고객만 고객 순으로 출력하는 문장을 배열하세요.",
    "lines": [
     "SELECT 주문고객, COUNT(*) AS 주문수, SUM(수량) AS 총수량",
     "FROM 주문",
     "GROUP BY 주문고객",
     "HAVING SUM(수량) >= 50",
     "ORDER BY 주문고객;"
    ],
    "lang": "sql",
    "explanation": "집계 함수 조건 SUM(수량) >= 50은 WHERE가 아닌 HAVING에 쓰고, ORDER BY는 맨 마지막에 온다. (p.72)",
    "concept": "S1-21",
    "id": "daf4125ea0"
   },
   {
    "type": "code",
    "prompt": "정소화 고객이 주문한 제품의 주문수량을 5개로 수정하세요.",
    "answer": "UPDATE 주문 SET 수량 = 5 WHERE 주문고객 IN (SELECT 고객아이디 FROM 고객 WHERE 고객이름 = '정소화');",
    "setup": "sales",
    "check": "SELECT * FROM 주문;",
    "placeholder": "UPDATE ...",
    "explanation": "부속 질의문으로 정소화의 고객아이디를 구해 수정 대상을 정한다(예제 7-51). (p.99)",
    "concept": "S1-28",
    "id": "782fbc5704"
   },
   {
    "type": "mcq",
    "prompt": "하위 질의문이 여러 행을 반환할 수 있을 때 = 대신 사용해야 하는 연산자는?",
    "choices": [
     "=",
     "IN",
     "<>",
     ">="
    ],
    "answer": 1,
    "explanation": "단일 행 부속 질의문은 비교 연산자, 다중 행 부속 질의문은 IN, EXISTS, ALL, ANY 같은 연산자를 사용한다. (p.81)",
    "concept": "S1-23",
    "id": "a049b0c7fb"
   },
   {
    "type": "code",
    "prompt": "고객 테이블에서 적립금 평균이 1,000원 이상인 등급에 대해 등급별 고객 수와 적립금 평균을 검색하세요.",
    "answer": "SELECT 등급, COUNT(*) AS 고객수, AVG(적립금) AS 평균적립금 FROM 고객 GROUP BY 등급 HAVING AVG(적립금) >= 1000;",
    "setup": "sales",
    "explanation": "평균 조건은 HAVING AVG(적립금) >= 1000으로 쓴다(예제 7-35). (p.72)",
    "concept": "S1-21",
    "id": "e0415012df"
   },
   {
    "type": "predict",
    "prompt": "뷰를 기반으로 또 다른 뷰를 만든 뒤 실행 결과는?",
    "code": "CREATE VIEW 한빛제품 AS SELECT * FROM 제품 WHERE 제조업체 = '한빛제과';\nCREATE VIEW 비싼한빛 AS SELECT 제품명 FROM 한빛제품 WHERE 단가 >= 2000;\n-- 실행 후\nSELECT * FROM 비싼한빛;",
    "lang": "sql",
    "choices": [
     "오류: 뷰를 기반으로 뷰를 만들 수 없음",
     "제품명\n쿵떡파이\n맛난초콜릿",
     "제품명\n쿵떡파이\n맛난초콜릿\n달콤비스킷",
     "제품명\n그냥만두\n매운쫄면\n쿵떡파이\n맛난초콜릿"
    ],
    "answer": 1,
    "tables": [
     {
      "name": "제품",
      "headers": [
       "제품번호",
       "제품명",
       "재고량",
       "단가",
       "제조업체"
      ],
      "rows": [
       [
        "p01",
        "그냥만두",
        5000,
        4500,
        "대한식품"
       ],
       [
        "p02",
        "매운쫄면",
        2500,
        5500,
        "민국푸드"
       ],
       [
        "p03",
        "쿵떡파이",
        3600,
        2600,
        "한빛제과"
       ],
       [
        "p04",
        "맛난초콜릿",
        1250,
        2500,
        "한빛제과"
       ],
       [
        "p05",
        "얼큰라면",
        2200,
        1200,
        "대한식품"
       ],
       [
        "p06",
        "통통우동",
        1000,
        1550,
        "민국푸드"
       ],
       [
        "p07",
        "달콤비스킷",
        1650,
        1500,
        "한빛제과"
       ]
      ]
     }
    ],
    "explanation": "비싼한빛은 한빛제품 뷰를 기반으로 하므로 한빛제과 제품 중 단가 2000 이상인 쿵떡파이, 맛난초콜릿만 남는다. (p.3)",
    "concept": "V-01",
    "id": "7be8b6e286"
   },
   {
    "type": "code",
    "prompt": "등급이 silver인 고객의 고객아이디, 고객이름, 적립금으로 구성된 뷰 실버고객을 만들되, silver가 아닌 고객의 삽입·수정은 거부되도록 하세요. (속성 리스트 생략)",
    "answer": "CREATE VIEW 실버고객 AS SELECT 고객아이디, 고객이름, 적립금 FROM 고객 WHERE 등급 = 'silver' WITH CHECK OPTION;",
    "grading": "text",
    "placeholder": "CREATE VIEW ...",
    "explanation": "뷰 정의 조건을 위반하는 삽입·수정을 막으려면 WITH CHECK OPTION을 붙인다. (p.5)",
    "concept": "V-03",
    "id": "aad5374fb5"
   },
   {
    "type": "mcq",
    "prompt": "주문상세(주문번호, 제품번호, 수량, 제품명)의 기본키가 {주문번호, 제품번호}이고 제품번호 → 제품명이 성립한다. 옳은 설명은?",
    "choices": [
     "1NF를 만족하지 않는다",
     "이미 BCNF를 만족한다",
     "제품명이 기본키 일부에 부분 함수 종속되므로 2NF가 아니다",
     "수량이 부분 함수 종속되므로 2NF가 아니다"
    ],
    "answer": 2,
    "explanation": "기본키가 아닌 제품명이 기본키의 일부(제품번호)에 종속되는 부분 함수 종속이 있으므로 2NF가 아니다. (p.32)",
    "concept": "N-13",
    "id": "3af3704be1"
   },
   {
    "type": "mcq",
    "prompt": "강좌신청(고객아이디, 인터넷강좌, 담당강사번호)이 3NF이지만 BCNF가 아닌 이유는?",
    "choices": [
     "후보키가 아닌 담당강사번호가 인터넷강좌를 결정하기 때문",
     "부분 함수 종속이 있기 때문",
     "고객아이디가 인터넷강좌를 결정하기 때문",
     "속성이 원자 값이 아니기 때문"
    ],
    "answer": 0,
    "tables": [
     {
      "name": "강좌신청 (기본키: 고객아이디+인터넷강좌)",
      "headers": [
       "고객아이디",
       "인터넷강좌",
       "담당강사번호"
      ],
      "rows": [
       [
        "apple",
        "영어회화",
        "P001"
       ],
       [
        "banana",
        "기초토익",
        "P002"
       ],
       [
        "carrot",
        "영어회화",
        "P001"
       ],
       [
        "carrot",
        "기초토익",
        "P004"
       ],
       [
        "orange",
        "영어회화",
        "P003"
       ],
       [
        "orange",
        "기초토익",
        "P004"
       ]
      ]
     }
    ],
    "explanation": "담당강사번호 → 인터넷강좌에서 결정자인 담당강사번호가 후보키가 아니므로 BCNF를 만족하지 않는다. (p.48)",
    "concept": "N-16",
    "id": "8e56e5d08f"
   },
   {
    "type": "mcq",
    "prompt": "트랜잭션 상태 전이로 옳지 않은 것은?",
    "choices": [
     "철회 → 완료",
     "부분 완료 → 실패",
     "활동 → 실패",
     "활동 → 부분 완료"
    ],
    "answer": 0,
    "explanation": "활동 → 부분 완료 → 완료, 활동/부분 완료 → 실패 → 철회 순으로 전이하며 철회된 트랜잭션이 완료로 가지는 않는다. (p.20)",
    "concept": "R-08",
    "id": "6fba452899"
   },
   {
    "type": "essay",
    "prompt": "BCNF와 3NF의 관계를 설명하고, BCNF가 필요한 이유를 쓰세요.",
    "answer": "BCNF는 강한 제3정규형으로 3NF보다 엄격하다. BCNF 릴레이션은 모두 3NF에 속하지만 3NF 릴레이션이 모두 BCNF에 속하는 것은 아니다. 하나의 릴레이션에 여러 후보키가 존재하면 3NF까지 만족해도 이상 현상이 생길 수 있으므로, 모든 결정자가 후보키가 되도록 하는 BCNF가 필요하다.",
    "keywords": [
     "강한 제3정규형|엄격",
     "3NF",
     "후보키",
     "여러"
    ],
    "explanation": "BCNF는 후보키가 여러 개인 릴레이션의 이상 현상을 해결한다. (p.45)",
    "concept": "N-16",
    "id": "685f8b48a3"
   },
   {
    "type": "essay",
    "prompt": "격리성이 지켜지지 않으면 어떤 문제가 생기는지 계좌이체와 계좌입금 예로 설명하세요.",
    "answer": "계좌이체 트랜잭션이 성호 계좌에서 5,000원을 인출만 한 중간 상태(성호 5,000원, 은경 0원)에 계좌입금 트랜잭션이 접근하면, 아직 완료되지 않은 중간 연산 결과를 이용해 작업하게 되어 부정확한 결과가 생길 수 있다. 격리성은 수행 중인 트랜잭션이 완료될 때까지 다른 트랜잭션이 중간 결과에 접근하지 못하게 해 이를 막는다.",
    "keywords": [
     "중간",
     "접근",
     "완료될 때까지|완료"
    ],
    "explanation": "격리성은 중간 연산 결과에 다른 트랜잭션이 접근하지 못하게 한다. (p.13)",
    "concept": "R-04",
    "id": "8d78aa4e3a"
   },
   {
    "type": "predict",
    "prompt": "아래 질의의 실행 결과로 옳은 것은?",
    "code": "SELECT 담당강사번호, COUNT(DISTINCT 인터넷강좌) AS 강좌수 FROM 강좌신청 GROUP BY 담당강사번호;",
    "lang": "sql",
    "choices": [
     "담당강사번호 | 강좌수\nP001 | 6",
     "담당강사번호 | 강좌수\nP001 | 2\nP002 | 1\nP003 | 1\nP004 | 2",
     "담당강사번호 | 강좌수\nP001 | 0\nP002 | 0\nP003 | 0\nP004 | 0",
     "담당강사번호 | 강좌수\nP001 | 1\nP002 | 1\nP003 | 1\nP004 | 1"
    ],
    "answer": 3,
    "tables": [
     {
      "name": "강좌신청 (기본키: 고객아이디+인터넷강좌)",
      "headers": [
       "고객아이디",
       "인터넷강좌",
       "담당강사번호"
      ],
      "rows": [
       [
        "apple",
        "영어회화",
        "P001"
       ],
       [
        "banana",
        "기초토익",
        "P002"
       ],
       [
        "carrot",
        "영어회화",
        "P001"
       ],
       [
        "carrot",
        "기초토익",
        "P004"
       ],
       [
        "orange",
        "영어회화",
        "P003"
       ],
       [
        "orange",
        "기초토익",
        "P004"
       ]
      ]
     }
    ],
    "explanation": "강사마다 강좌가 하나뿐이므로 담당강사번호 → 인터넷강좌가 성립하며, 담당강사번호는 후보키가 아닌 결정자다. (p.47)",
    "concept": "N-16",
    "id": "f7021ac01b"
   },
   {
    "type": "predict",
    "prompt": "지연 갱신 로그에서 6번 기록 직후 장애가 발생했다. 회복 동작은?",
    "choices": [
     "undo(T2), redo(T1)",
     "redo(T1) (T2의 로그는 무시)",
     "redo(T1), redo(T2)",
     "undo(T1), undo(T2)"
    ],
    "answer": 1,
    "tables": [
     {
      "name": "지연 갱신 로그 (초기 A=5000, B=0, C=3000, D=0)",
      "headers": [
       "순서",
       "로그 레코드"
      ],
      "rows": [
       [
        1,
        "<T1, start>"
       ],
       [
        2,
        "<T1, A, 4000>"
       ],
       [
        3,
        "<T1, B, 1000>"
       ],
       [
        4,
        "<T1, commit>"
       ],
       [
        5,
        "<T2, start>"
       ],
       [
        6,
        "<T2, C, 1000>"
       ],
       [
        7,
        "<T2, D, 2000>"
       ],
       [
        8,
        "<T2, commit>"
       ]
      ]
     }
    ],
    "explanation": "T1은 commit이 있어 redo하고, commit이 없는 T2는 로그를 버리기만 하면 된다. (p.43)",
    "concept": "R-17",
    "id": "a4aa0514c1"
   },
   {
    "type": "predict",
    "prompt": "즉시 갱신 로그에서 8번 기록 직후 장애가 발생했다. 회복 동작은?",
    "choices": [
     "redo(T1), undo(T2)",
     "undo(T1), undo(T2)",
     "redo(T1), redo(T2)",
     "아무것도 하지 않음"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "즉시 갱신 로그 (초기 A=5000, B=0, C=3000, D=0)",
      "headers": [
       "순서",
       "로그 레코드"
      ],
      "rows": [
       [
        1,
        "<T1, start>"
       ],
       [
        2,
        "<T1, A, 5000, 4000>"
       ],
       [
        3,
        "<T1, B, 0, 1000>"
       ],
       [
        4,
        "<T1, commit>"
       ],
       [
        5,
        "<T2, start>"
       ],
       [
        6,
        "<T2, C, 3000, 1000>"
       ],
       [
        7,
        "<T2, D, 0, 2000>"
       ],
       [
        8,
        "<T2, commit>"
       ]
      ]
     }
    ],
    "explanation": "T1, T2 모두 start와 commit이 있으므로 둘 다 redo한다. (p.38)",
    "concept": "R-16",
    "id": "9c844d6358"
   },
   {
    "type": "mcq",
    "prompt": "아래 비직렬 스케줄 B(결과 X=4000, Y=1500)에 대한 설명으로 옳은 것은?",
    "choices": [
     "직렬 스케줄이다",
     "T2→T1 직렬 스케줄과 결과가 같아 직렬 가능하다",
     "T1→T2 직렬 스케줄과 결과가 같아 직렬 가능하다",
     "같은 결과를 내는 직렬 스케줄이 없으므로 직렬 가능 스케줄이 아니다"
    ],
    "answer": 3,
    "tables": [
     {
      "name": "비직렬 스케줄 B (초기 X=3000, Y=3000)",
      "headers": [
       "T1",
       "T2"
      ],
      "rows": [
       [
        "read(X); X = X + 1000",
        ""
       ],
       [
        "",
        "read(X); X = X * 0.5; write(X)"
       ],
       [
        "write(X)",
        ""
       ],
       [
        "",
        "read(Y); Y = Y * 0.5"
       ],
       [
        "read(Y); Y = Y + 1000; write(Y)",
        ""
       ],
       [
        "",
        "write(Y)"
       ]
      ]
     }
    ],
    "explanation": "직렬 스케줄 결과는 (2000, 2000) 또는 (2500, 2500)인데 (4000, 1500)은 어느 것과도 같지 않다. (p.62)",
    "concept": "R-25",
    "id": "dd4ebb4249"
   },
   {
    "type": "code",
    "prompt": "역할 role_2를 생성하고, 제품 테이블에 대한 검색과 수정 권한을 role_2에 추가하세요. (두 문장)",
    "answer": "CREATE ROLE role_2; GRANT SELECT, UPDATE ON 제품 TO role_2;",
    "grading": "text",
    "acceptableAnswers": [
     "CREATE ROLE role_2; GRANT UPDATE, SELECT ON 제품 TO role_2;"
    ],
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "역할 생성(CREATE ROLE) 후 GRANT로 권한을 추가한다. (p.24)",
    "concept": "G-11",
    "id": "27e177b4eb"
   },
   {
    "type": "mcq",
    "prompt": "Kim이 Hong에게 GRANT SELECT ON 고객 TO Hong WITH GRANT OPTION; 을, Hong이 Park에게 GRANT SELECT ON 고객 TO Park; 을 실행했다. Kim이 REVOKE SELECT ON 고객 FROM Hong CASCADE; 를 실행한 후 상태는?",
    "choices": [
     "Hong은 권한이 남고 Park만 권한이 없다",
     "Hong과 Park 모두 권한이 남는다",
     "Hong은 권한이 없고 Park은 권한이 남는다",
     "Hong과 Park 모두 고객 검색 권한이 없다"
    ],
    "answer": 3,
    "explanation": "CASCADE이므로 Hong이 Park에게 부여한 검색 권한까지 함께 취소된다(예제 11-7). (p.16)",
    "concept": "G-08",
    "id": "bc8d18d8fb"
   },
   {
    "type": "code",
    "prompt": "제품 테이블의 재고량 속성에 대한 수정 권한을 Park에게 부여하되, Park이 이 권한을 다른 사용자에게도 부여할 수 있게 하세요.",
    "answer": "GRANT UPDATE(재고량) ON 제품 TO Park WITH GRANT OPTION;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "속성 단위 UPDATE 권한과 WITH GRANT OPTION을 함께 쓴다. (p.13)",
    "concept": "G-06",
    "id": "d074f22e03"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB의 \"다양한 기능\"에 포함되지 않는 것은?",
    "choices": [
     "SQL 조인 전용 최적화기",
     "집계 프레임워크",
     "파일 스토리지",
     "인덱싱"
    ],
    "answer": 0,
    "explanation": "몽고DB의 다양한 기능은 인덱싱, 집계, 특수한 컬렉션 유형, 파일 스토리지다. (p.22)",
    "concept": "M-13",
    "id": "37e75af514"
   },
   {
    "type": "predict",
    "prompt": "클러스터 형태 데이터베이스의 샤드 정보가 저장되는 예약 데이터베이스는?",
    "choices": [
     "admin",
     "local",
     "system",
     "config"
    ],
    "answer": 3,
    "explanation": "config는 클러스터 형태 DB의 샤드 정보를 저장한다. (p.33)",
    "concept": "M-17",
    "id": "ee57e33eac"
   },
   {
    "type": "fill",
    "prompt": "갱신 연산자를 채우세요.",
    "answer": "$set",
    "lang": "javascript",
    "ignoreCase": true,
    "code": "> db.movies.updateOne({title : \"Star Wars: Episode 4 - A New Hope\"}, {___ : {reviews: []}})",
    "explanation": "$set으로 필드 값을 설정(추가)한다. (p.10)",
    "concept": "H-08",
    "id": "aa5c67b19a"
   },
   {
    "type": "predict",
    "prompt": "컬렉션에 영화 도큐먼트가 하나만 있었다. 다음을 순서대로 실행했을 때 마지막 명령의 결과는?",
    "choices": [
     "{ \"deletedCount\" : 1 }",
     "삭제 전 도큐먼트가 그대로 출력된다",
     "_id만 남은 도큐먼트가 출력된다",
     "아무 도큐먼트도 출력되지 않는다"
    ],
    "answer": 3,
    "code": "> db.movies.deleteOne({title : \"Star Wars: Episode 4 - A New Hope\"})\n> db.movies.find().pretty()",
    "lang": "javascript",
    "explanation": "deleteOne은 도큐먼트를 영구적으로 삭제하므로 이후 find 결과가 없다. (p.11)",
    "concept": "H-09",
    "id": "fa3b91f18a"
   },
   {
    "type": "tf",
    "prompt": "updateOne 결과의 matchedCount는 조건에 맞은 도큐먼트 수, modifiedCount는 실제로 수정된 도큐먼트 수를 뜻한다.",
    "answer": true,
    "explanation": "교재 예에서 matchedCount 1, modifiedCount 1로 한 도큐먼트가 찾아지고 수정되었다. (p.10)",
    "concept": "H-08",
    "id": "0b08675c42"
   }
  ],
  [
   {
    "type": "tf",
    "prompt": "EXISTS는 부속 질의문의 결과 값이 하나라도 존재하면 조건이 참이 된다.",
    "answer": true,
    "explanation": "EXISTS는 결과가 하나라도 있으면 참, NOT EXISTS는 하나도 없으면 참이다. (p.83)",
    "concept": "S1-25",
    "id": "efcfddf3dc"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 등급, COUNT(*) AS 고객수, AVG(적립금) AS 평균적립금 FROM 고객 GROUP BY 등급 HAVING AVG(적립금) >= 1000;",
    "lang": "sql",
    "choices": [
     "등급 | 고객수 | 평균적립금\ngold | 3 | 10500\nvip | 1 | 2500",
     "등급 | 고객수 | 평균적립금\ngold | 3 | 3500",
     "등급 | 고객수 | 평균적립금\ngold | 3 | 3500\nvip | 1 | 2500",
     "등급 | 고객수 | 평균적립금\ngold | 3 | 3500\nsilver | 3 | 266.67\nvip | 1 | 2500"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "고객",
      "headers": [
       "고객아이디",
       "고객이름",
       "나이",
       "등급",
       "직업",
       "적립금"
      ],
      "rows": [
       [
        "apple",
        "정소화",
        20,
        "gold",
        "학생",
        1000
       ],
       [
        "banana",
        "김선우",
        25,
        "vip",
        "간호사",
        2500
       ],
       [
        "carrot",
        "고명석",
        28,
        "gold",
        "교사",
        4500
       ],
       [
        "orange",
        "김용욱",
        22,
        "silver",
        "학생",
        0
       ],
       [
        "melon",
        "성원용",
        35,
        "gold",
        "회사원",
        5000
       ],
       [
        "peach",
        "오형준",
        null,
        "silver",
        "의사",
        300
       ],
       [
        "pear",
        "채광주",
        31,
        "silver",
        "회사원",
        500
       ]
      ]
     }
    ],
    "explanation": "등급별 평균 적립금은 gold 3500, silver 약 267, vip 2500이므로 HAVING 조건(1000 이상)을 만족하는 gold와 vip만 남는다. (p.72)",
    "concept": "S1-21",
    "id": "c855e646ef"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 고객아이디, 고객이름, 등급 FROM 고객 WHERE 고객아이디 LIKE '_____';",
    "lang": "sql",
    "choices": [
     "고객아이디 | 고객이름 | 등급\nbanana | 김선우 | vip\ncarrot | 고명석 | gold\norange | 김용욱 | silver",
     "고객아이디 | 고객이름 | 등급\napple | 정소화 | gold\nmelon | 성원용 | gold\npeach | 오형준 | silver",
     "고객아이디 | 고객이름 | 등급\napple | 정소화 | gold\nmelon | 성원용 | gold\npeach | 오형준 | silver\npear | 채광주 | silver",
     "고객아이디 | 고객이름 | 등급\napple | 정소화 | gold\nmelon | 성원용 | gold"
    ],
    "answer": 1,
    "tables": [
     {
      "name": "고객",
      "headers": [
       "고객아이디",
       "고객이름",
       "나이",
       "등급",
       "직업",
       "적립금"
      ],
      "rows": [
       [
        "apple",
        "정소화",
        20,
        "gold",
        "학생",
        1000
       ],
       [
        "banana",
        "김선우",
        25,
        "vip",
        "간호사",
        2500
       ],
       [
        "carrot",
        "고명석",
        28,
        "gold",
        "교사",
        4500
       ],
       [
        "orange",
        "김용욱",
        22,
        "silver",
        "학생",
        0
       ],
       [
        "melon",
        "성원용",
        35,
        "gold",
        "회사원",
        5000
       ],
       [
        "peach",
        "오형준",
        null,
        "silver",
        "의사",
        300
       ],
       [
        "pear",
        "채광주",
        31,
        "silver",
        "회사원",
        500
       ]
      ]
     }
    ],
    "explanation": "_는 한 문자를 뜻하므로 _ 다섯 개는 정확히 5자인 고객아이디(apple, melon, peach)를 찾는다. (p.52)",
    "concept": "S1-16",
    "id": "a90ad15324"
   },
   {
    "type": "essay",
    "prompt": "부서(1 인사부, 2 연구부, 3 홍보부)와 이를 참조하는 사원(정소화의 소속부서 = 3)이 있다. 홍보부 투플을 삭제할 때 ON DELETE NO ACTION / CASCADE / SET NULL / SET DEFAULT 각각의 처리 결과를 쓰세요.",
    "answer": "NO ACTION: 홍보부를 참조하는 사원이 있으므로 부서 투플을 삭제하지 못한다. CASCADE: 홍보부가 삭제되면서 정소화 사원 투플도 함께 삭제된다. SET NULL: 홍보부는 삭제되고 정소화의 소속부서가 NULL로 바뀐다. SET DEFAULT: 홍보부는 삭제되고 정소화의 소속부서가 미리 지정한 기본값으로 바뀐다.",
    "keywords": [
     "삭제하지 못|거부",
     "함께 삭제",
     "NULL",
     "기본값"
    ],
    "tables": [
     {
      "name": "부서",
      "headers": [
       "부서번호",
       "부서이름"
      ],
      "rows": [
       [
        1,
        "인사부"
       ],
       [
        2,
        "연구부"
       ],
       [
        3,
        "홍보부"
       ]
      ]
     },
     {
      "name": "사원",
      "headers": [
       "사원번호",
       "사원이름",
       "소속부서"
      ],
      "rows": [
       [
        1001,
        "정소화",
        3
       ],
       [
        1002,
        "김용욱",
        1
       ],
       [
        1003,
        "고명석",
        2
       ]
      ]
     }
    ],
    "explanation": "외래키의 ON DELETE 옵션에 따라 참조하는 투플의 처리 방식이 달라진다. (p.17)",
    "concept": "S1-06",
    "id": "5c6df8629a"
   },
   {
    "type": "code",
    "prompt": "제품을 3개 이상 제조한 제조업체별로 제품의 개수와 가장 비싼 단가를 검색하세요.",
    "answer": "SELECT 제조업체, COUNT(*) AS 제품수, MAX(단가) AS 최고가 FROM 제품 GROUP BY 제조업체 HAVING COUNT(*) >= 3;",
    "setup": "sales",
    "explanation": "그룹 조건 COUNT(*) >= 3은 HAVING 절에 쓴다(예제 7-34). (p.71)",
    "concept": "S1-21",
    "id": "ffa4c2af74"
   },
   {
    "type": "mcq",
    "prompt": "다음 뷰 중 INSERT가 가능한(변경 가능한) 뷰는?",
    "choices": [
     "제품2: SELECT 제품명, 재고량, 제조업체 FROM 제품",
     "업체별제품수: SELECT 제조업체, COUNT(*) FROM 제품 GROUP BY 제조업체",
     "제품1: SELECT 제품번호, 재고량, 제조업체 FROM 제품",
     "SELECT DISTINCT 제조업체 FROM 제품"
    ],
    "answer": 2,
    "explanation": "기본키(제품번호)를 포함하고 집계·DISTINCT·GROUP BY가 없는 제품1만 변경 가능하다. (p.10)",
    "concept": "V-07",
    "id": "984d976f50"
   },
   {
    "type": "fill",
    "prompt": "제조업체별 제품 수로 구성된 뷰를 완성하세요.",
    "answer": "COUNT(*)",
    "lang": "sql",
    "ignoreCase": true,
    "code": "CREATE VIEW 업체별제품수(제조업체, 제품수)\nAS SELECT 제조업체, ___\nFROM 제품\nGROUP BY 제조업체;",
    "acceptableAnswers": [
     "COUNT(제품번호)"
    ],
    "explanation": "제품 수는 집계 함수 COUNT(*)로 계산한다(예제 7-56). (p.8)",
    "concept": "V-04",
    "id": "fdde414e2c"
   },
   {
    "type": "code",
    "prompt": "제조업체별 제품 수로 구성된 뷰 업체별제품수(제조업체, 제품수)를 WITH CHECK OPTION과 함께 만드세요.",
    "answer": "CREATE VIEW 업체별제품수(제조업체, 제품수) AS SELECT 제조업체, COUNT(*) FROM 제품 GROUP BY 제조업체 WITH CHECK OPTION;",
    "grading": "text",
    "placeholder": "CREATE VIEW ...",
    "explanation": "GROUP BY 뒤에 WITH CHECK OPTION을 붙인다(예제 7-56). (p.8)",
    "concept": "V-03",
    "id": "27b5a69671"
   },
   {
    "type": "mcq",
    "prompt": "강좌신청에서 P004 강사가 맡은 강좌를 중급토익으로 바꾸다가 carrot 투플만 수정되었다. 이 현상은?",
    "choices": [
     "삭제 이상",
     "갱신 이상",
     "삽입 이상",
     "BCNF 만족"
    ],
    "answer": 1,
    "tables": [
     {
      "name": "강좌신청 (기본키: 고객아이디+인터넷강좌)",
      "headers": [
       "고객아이디",
       "인터넷강좌",
       "담당강사번호"
      ],
      "rows": [
       [
        "apple",
        "영어회화",
        "P001"
       ],
       [
        "banana",
        "기초토익",
        "P002"
       ],
       [
        "carrot",
        "영어회화",
        "P001"
       ],
       [
        "carrot",
        "기초토익",
        "P004"
       ],
       [
        "orange",
        "영어회화",
        "P003"
       ],
       [
        "orange",
        "기초토익",
        "P004"
       ]
      ]
     }
    ],
    "explanation": "같은 강사 P004의 강좌가 기초토익과 중급토익으로 불일치하므로 갱신 이상이다. (p.48)",
    "concept": "N-03",
    "id": "b833d17f2c"
   },
   {
    "type": "predict",
    "prompt": "3NF로 분해한 두 릴레이션을 자연 조인한 결과는?",
    "code": "SELECT 고객.고객아이디, 고객.등급, 고객등급.할인율 FROM 고객, 고객등급 WHERE 고객.등급 = 고객등급.등급 ORDER BY 고객.고객아이디;",
    "lang": "sql",
    "choices": [
     "고객아이디 | 등급 | 할인율\napple | gold | 10%\nbanana | vip | 20%\ncarrot | gold | 10%\norange | silver | 5%",
     "고객아이디 | 등급 | 할인율\napple | gold | 10%\napple | vip | 20%\napple | silver | 5%\n…(12행)",
     "등급 | 할인율\ngold | 10%\nvip | 20%\nsilver | 5%",
     "고객아이디 | 등급 | 할인율\napple | gold | 10%\nbanana | vip | 20%"
    ],
    "answer": 0,
    "tables": [
     {
      "name": "고객 (기본키: 고객아이디)",
      "headers": [
       "고객아이디",
       "등급"
      ],
      "rows": [
       [
        "apple",
        "gold"
       ],
       [
        "banana",
        "vip"
       ],
       [
        "carrot",
        "gold"
       ],
       [
        "orange",
        "silver"
       ]
      ]
     },
     {
      "name": "고객등급 (기본키: 등급)",
      "headers": [
       "등급",
       "할인율"
      ],
      "rows": [
       [
        "gold",
        "10%"
       ],
       [
        "vip",
        "20%"
       ],
       [
        "silver",
        "5%"
       ]
      ]
     }
    ],
    "explanation": "등급을 기준으로 자연 조인하면 분해 전 고객(고객아이디, 등급, 할인율)이 그대로 복원되므로 무손실 분해다. (p.44)",
    "concept": "N-10",
    "id": "8feaa52c1a"
   },
   {
    "type": "essay",
    "prompt": "강좌신청 릴레이션에서 P004 강사의 강좌를 중급토익으로 바꿀 때 생길 수 있는 갱신 이상을 설명하세요.",
    "answer": "P004 강사의 정보는 carrot과 orange의 두 투플에 중복 저장되어 있다. 이 중 일부 투플만 중급토익으로 수정되면 같은 강사 P004의 강좌가 기초토익과 중급토익으로 불일치하는 갱신 이상이 발생한다.",
    "keywords": [
     "중복",
     "일부",
     "불일치",
     "P004"
    ],
    "tables": [
     {
      "name": "강좌신청 (기본키: 고객아이디+인터넷강좌)",
      "headers": [
       "고객아이디",
       "인터넷강좌",
       "담당강사번호"
      ],
      "rows": [
       [
        "apple",
        "영어회화",
        "P001"
       ],
       [
        "banana",
        "기초토익",
        "P002"
       ],
       [
        "carrot",
        "영어회화",
        "P001"
       ],
       [
        "carrot",
        "기초토익",
        "P004"
       ],
       [
        "orange",
        "영어회화",
        "P003"
       ],
       [
        "orange",
        "기초토익",
        "P004"
       ]
      ]
     }
    ],
    "explanation": "중복 저장된 투플 중 일부만 수정되면 갱신 이상이 생긴다. (p.48)",
    "concept": "N-03",
    "id": "d5b0d482ad"
   },
   {
    "type": "mcq",
    "prompt": "강좌신청 릴레이션의 후보키를 모두 고른 것은?",
    "choices": [
     "{담당강사번호}만",
     "{고객아이디}, {담당강사번호}",
     "{고객아이디, 인터넷강좌}, {고객아이디, 담당강사번호}",
     "{인터넷강좌, 담당강사번호}"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "강좌신청 (기본키: 고객아이디+인터넷강좌)",
      "headers": [
       "고객아이디",
       "인터넷강좌",
       "담당강사번호"
      ],
      "rows": [
       [
        "apple",
        "영어회화",
        "P001"
       ],
       [
        "banana",
        "기초토익",
        "P002"
       ],
       [
        "carrot",
        "영어회화",
        "P001"
       ],
       [
        "carrot",
        "기초토익",
        "P004"
       ],
       [
        "orange",
        "영어회화",
        "P003"
       ],
       [
        "orange",
        "기초토익",
        "P004"
       ]
      ]
     }
    ],
    "explanation": "강좌신청의 후보키는 기본키 {고객아이디, 인터넷강좌}와 {고객아이디, 담당강사번호} 두 개다. (p.46)",
    "concept": "N-16",
    "id": "2fdd3a07ef"
   },
   {
    "type": "order",
    "prompt": "갱신 분실이 일어나는 스케줄(초기 X=3000)이 되도록 연산을 시간 순으로 배열하세요.",
    "lines": [
     "T1: read(X)",
     "T2: read(X)",
     "T1: X = X + 1000; write(X)  → 4000",
     "T2: X = X * 0.5; write(X)  → 1500"
    ],
    "lang": "text",
    "explanation": "두 트랜잭션이 같은 값을 읽은 뒤 나중에 쓴 T2가 T1의 결과를 덮어써 갱신 분실이 일어난다. (p.48)",
    "concept": "R-21",
    "id": "39d6752d8b"
   },
   {
    "type": "mcq",
    "prompt": "즉시 갱신 로그에서 5번(<T2, start>) 기록 직후 장애가 발생했다. 회복 동작은?",
    "choices": [
     "redo(T1), undo(T2)",
     "undo(T1), undo(T2)",
     "redo(T1), redo(T2)",
     "redo(T1)만"
    ],
    "answer": 0,
    "tables": [
     {
      "name": "즉시 갱신 로그 (초기 A=5000, B=0, C=3000, D=0)",
      "headers": [
       "순서",
       "로그 레코드"
      ],
      "rows": [
       [
        1,
        "<T1, start>"
       ],
       [
        2,
        "<T1, A, 5000, 4000>"
       ],
       [
        3,
        "<T1, B, 0, 1000>"
       ],
       [
        4,
        "<T1, commit>"
       ],
       [
        5,
        "<T2, start>"
       ],
       [
        6,
        "<T2, C, 3000, 1000>"
       ],
       [
        7,
        "<T2, D, 0, 2000>"
       ],
       [
        8,
        "<T2, commit>"
       ]
      ]
     }
    ],
    "explanation": "T1은 start와 commit이 모두 있어 redo, T2는 start만 있고 commit이 없어 undo한다. (p.40)",
    "concept": "R-16",
    "id": "6398d36b7a"
   },
   {
    "type": "essay",
    "prompt": "지연 갱신 회복 기법의 아래 로그에서 ① 2번 기록 직후, ② 6번 기록 직후 장애가 발생했을 때 회복 동작을 쓰세요.",
    "answer": "① T1은 commit 전이므로 DB에 반영된 내용이 없어 T1의 로그 기록을 무시하고 버린다. ② T1은 start와 commit이 모두 있으므로 redo(T1)을 실행하고, commit이 없는 T2의 로그는 무시한다.",
    "keywords": [
     "무시|버린",
     "redo(T1)",
     "T2"
    ],
    "tables": [
     {
      "name": "지연 갱신 로그 (초기 A=5000, B=0, C=3000, D=0)",
      "headers": [
       "순서",
       "로그 레코드"
      ],
      "rows": [
       [
        1,
        "<T1, start>"
       ],
       [
        2,
        "<T1, A, 4000>"
       ],
       [
        3,
        "<T1, B, 1000>"
       ],
       [
        4,
        "<T1, commit>"
       ],
       [
        5,
        "<T2, start>"
       ],
       [
        6,
        "<T2, C, 1000>"
       ],
       [
        7,
        "<T2, D, 2000>"
       ],
       [
        8,
        "<T2, commit>"
       ]
      ]
     }
    ],
    "explanation": "지연 갱신은 commit 전 장애 시 로그를 버리고 commit 후 장애 시 redo한다. (p.43)",
    "concept": "R-17",
    "id": "ee7f6d7e7c"
   },
   {
    "type": "tf",
    "prompt": "아래 스케줄에서 T1을 rollback하면 T2도 rollback해야 하지만 T2는 이미 완료되어 rollback할 수 없다.",
    "answer": true,
    "tables": [
     {
      "name": "스케줄 (초기 X=3000, Y=3000)",
      "headers": [
       "T1",
       "T2"
      ],
      "rows": [
       [
        "read(X); X = X + 1000; write(X)",
        ""
       ],
       [
        "",
        "read(X); X = X * 0.5; write(X)  (T2 완료)"
       ],
       [
        "read(Y)  ← 장애 발생",
        ""
       ]
      ]
     }
    ],
    "explanation": "T2가 T1이 변경한 X를 사용했지만 이미 완료된 트랜잭션이라 rollback할 수 없는 연쇄 복귀 문제다. (p.54)",
    "concept": "R-23",
    "id": "35dee6dae4"
   },
   {
    "type": "predict",
    "prompt": "초기 X=2000. T1(X = X + 500)과 T2(X = X * 2)가 아래 순서로 실행되면 최종 X는?",
    "choices": [
     "X = 2500",
     "X = 4500",
     "X = 4000",
     "X = 5000"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "스케줄 (초기 X=2000)",
      "headers": [
       "T1",
       "T2"
      ],
      "rows": [
       [
        "read(X)",
        ""
       ],
       [
        "",
        "read(X)"
       ],
       [
        "X = X + 500; write(X)",
        ""
       ],
       [
        "",
        "X = X * 2; write(X)"
       ]
      ]
     }
    ],
    "explanation": "두 트랜잭션 모두 2000을 읽고, T1이 2500을 쓴 뒤 T2가 4000을 덮어써 T1의 갱신이 분실된다. (p.47)",
    "concept": "R-21",
    "id": "a222feab65"
   },
   {
    "type": "predict",
    "prompt": "아래 문장을 순서대로 실행한 뒤 Hong이 고객 테이블에 대해 가진 권한은?",
    "choices": [
     "권한 없음",
     "UPDATE",
     "SELECT, INSERT, DELETE",
     "SELECT, INSERT, DELETE, UPDATE"
    ],
    "answer": 3,
    "code": "CREATE ROLE role_1;\nGRANT SELECT, INSERT, DELETE ON 고객 TO role_1;\nGRANT role_1 TO Hong;\nGRANT UPDATE ON 고객 TO role_1;",
    "lang": "sql",
    "explanation": "역할에 새 권한(UPDATE)을 추가하면 역할을 부여 받은 Hong에게 변화가 그대로 전달된다. (p.22)",
    "concept": "G-10",
    "id": "ed3c3e8e08"
   },
   {
    "type": "code",
    "prompt": "Lee는 WITH GRANT OPTION으로 받은 고객 검색 권한을 다른 사용자에게 이미 부여했다. Lee의 검색 권한과 Lee가 부여한 권한을 모두 취소하세요.",
    "answer": "REVOKE SELECT ON 고객 FROM Lee CASCADE;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "Lee가 부여한 권한까지 연쇄적으로 취소하려면 CASCADE를 쓴다. (p.15)",
    "concept": "G-08",
    "id": "8912e34d1e"
   },
   {
    "type": "order",
    "prompt": "NoSQL 용어의 변천을 시간 순으로 배열하세요.",
    "lines": [
     "1998년 카를로 스트로찌가 표준 SQL을 쓰지 않는 경량 관계형 DB를 공개하며 처음 사용",
     "2009년 Johan Oskarsson이 대규모 분산 데이터 저장소 논의에서 사용",
     "현재 \"Not only SQL\"의 의미로 사용"
    ],
    "lang": "text",
    "explanation": "NoSQL 용어는 1998년 → 2009년 → 현재 의미 순으로 변했다. (p.4)",
    "concept": "M-01",
    "id": "89234a63f3"
   },
   {
    "type": "mcq",
    "prompt": "관계 데이터베이스와 비교한 NoSQL의 특성으로 옳은 것은?",
    "choices": [
     "정형·비정형(반정형 포함) 데이터를 처리하고 클러스터 환경에 적합하다",
     "트랜잭션으로 일관성 유지를 보장한다",
     "고가의 라이선스가 필요하다",
     "조인 등 복잡한 검색 기능을 제공한다"
    ],
    "answer": 0,
    "explanation": "NoSQL은 정형·비정형 데이터, 대용량 처리, 클러스터 환경에 적합하고 대부분 오픈 소스다. (p.8)",
    "concept": "M-05",
    "id": "a82332c764"
   },
   {
    "type": "mcq",
    "prompt": "BASE의 \"Eventually Consistent\"의 의미는?",
    "choices": [
     "기본적으로 항상 응답 가능하다",
     "모든 시점에 일관성을 보장한다",
     "일관성을 전혀 보장하지 않는다",
     "최종적으로는 일관성을 보장한다"
    ],
    "answer": 3,
    "explanation": "Eventually Consistent는 최종적으로 일관성을 보장한다는 뜻이다(기본적으로 응답 가능은 Basically Available). (p.6)",
    "concept": "M-03",
    "id": "b072bf8df1"
   },
   {
    "type": "mcq",
    "prompt": "deleteOne 실행 결과에서 삭제된 도큐먼트 수를 알려 주는 키는?",
    "choices": [
     "deletedCount",
     "matchedCount",
     "modifiedCount",
     "insertedId"
    ],
    "answer": 0,
    "explanation": "deleteOne 결과는 { \"acknowledged\" : true, \"deletedCount\" : 1 } 형태다. (p.11)",
    "concept": "H-09",
    "id": "c88f5716c8"
   },
   {
    "type": "predict",
    "prompt": "쉘에서 다음을 실행한 결과는?",
    "choices": [
     "Hello, World!",
     "오류",
     "Hello, MongoDB!",
     "MongoDB, World!"
    ],
    "answer": 0,
    "code": "> \"Hello, World!\".replace(\"world\", \"MongoDB\")",
    "lang": "javascript",
    "explanation": "\"world\"(소문자)는 문자열의 \"World\"와 대소문자가 달라 치환되지 않고 원래 문자열이 그대로 출력된다. (p.5)",
    "concept": "H-02",
    "id": "9889baf9e5"
   },
   {
    "type": "order",
    "prompt": "영화 도큐먼트에 reviews 필드를 추가하고 결과를 확인한 뒤 삭제하는 명령을 순서대로 배열하세요.",
    "lines": [
     "db.movies.updateOne({title : \"Star Wars: Episode 4 - A New Hope\"}, {$set : {reviews: []}})",
     "db.movies.find().pretty()",
     "db.movies.deleteOne({title : \"Star Wars: Episode 4 - A New Hope\"})"
    ],
    "lang": "javascript",
    "explanation": "갱신 → 확인 → 삭제 순이다. (p.10)",
    "concept": "H-08",
    "id": "95c028a9a9"
   }
  ]
 ]
};
