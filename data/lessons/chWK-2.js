// 자동 생성: tools/week_gen/build.py — 직접 고치지 말고 tools/week_gen/m*.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "2일차",
 "emoji": "🔥",
 "notes": [
  {
   "title": "2일차 핵심 개념",
   "blocks": [
    {
     "type": "p",
     "text": "오늘 100문제 = 25문제 × 4세트. 오늘은 기본 개념 위주로 쉬운 문제부터 풀어요."
    },
    {
     "type": "h",
     "text": "7장 SQL 1 (23문제)"
    },
    {
     "type": "list",
     "items": [
      "**집계 함수(COUNT·SUM·AVG·MAX·MIN), 널 제외, COUNT(*)·COUNT(DISTINCT)** (p.58~66)",
      "**ALTER TABLE ADD / DROP COLUMN** (p.23~24)",
      "**WHERE 조건 검색: 비교·논리 연산자, 문자·날짜 비교** (p.43~48)",
      "**GROUP BY 그룹별 검색과 SELECT 절 제한** (p.67~73)"
     ]
    },
    {
     "type": "h",
     "text": "7장 SQL 2 · 뷰 (9문제)"
    },
    {
     "type": "list",
     "items": [
      "**CREATE VIEW 구문, 속성 리스트 생략, ORDER BY 사용 불가** (p.5~7)",
      "**뷰의 개념: 기본 테이블 기반 가상 테이블** (p.3~4)",
      "**WITH CHECK OPTION** (p.5~6)",
      "**DROP VIEW와 기본 테이블 영향 없음, 참조 제약** (p.17~18)"
     ]
    },
    {
     "type": "h",
     "text": "9장 정규화 (17문제)"
    },
    {
     "type": "list",
     "items": [
      "**갱신 이상** (p.4~9)",
      "**이행적 함수 종속** (p.37~40)",
      "**삭제 이상** (p.4~11)",
      "**함수 종속 X→Y(결정자·종속자)** (p.13~14)"
     ]
    },
    {
     "type": "h",
     "text": "10장 회복·병행 제어 (19문제)"
    },
    {
     "type": "list",
     "items": [
      "**원자성(all-or-nothing)** (p.7~9)",
      "**격리성** (p.12~14)",
      "**지속성** (p.15)",
      "**트랜잭션의 5가지 상태** (p.20~22)"
     ]
    },
    {
     "type": "h",
     "text": "11장 보안·권한 (11문제)"
    },
    {
     "type": "list",
     "items": [
      "**PUBLIC과 WITH GRANT OPTION** (p.11~13)",
      "**REVOKE의 CASCADE / RESTRICT** (p.15~17)",
      "**역할의 개념과 필요성** (p.20~26)",
      "**데이터베이스 보안의 목표와 3가지 유형** (p.3~4)"
     ]
    },
    {
     "type": "h",
     "text": "NoSQL과 몽고DB (10문제)"
    },
    {
     "type": "list",
     "items": [
      "**NoSQL 정의와 BASE** (p.6)",
      "**관계 데이터베이스 vs NoSQL 비교** (p.8)",
      "**컬럼 기반 데이터베이스** (p.15~16)",
      "**컬렉션의 정의·필요 이유·이름 규칙** (p.28~30)"
     ]
    },
    {
     "type": "h",
     "text": "몽고DB 쉘 (11문제)"
    },
    {
     "type": "list",
     "items": [
      "**db 명령과 use 명령** (p.6)",
      "**insertOne과 결과(acknowledged·insertedId)** (p.8)",
      "**updateOne의 두 매개변수와 $set** (p.10)",
      "**null·불리언·숫자(64비트 부동소수점)** (p.12)"
     ]
    },
    {
     "type": "tip",
     "text": "틀린 문제는 오답노트에 쌓여요. 해설의 쪽 번호로 교재를 바로 찾아보세요."
    }
   ]
  }
 ],
 "sets": [
  [
   {
    "type": "order",
    "prompt": "vip 고객으로 구성된 우수고객 뷰를 WITH CHECK OPTION과 함께 만드는 문장을 배열하세요.",
    "lines": [
     "CREATE VIEW 우수고객(고객아이디, 고객이름, 나이)",
     "AS SELECT 고객아이디, 고객이름, 나이",
     "FROM 고객",
     "WHERE 등급 = 'vip'",
     "WITH CHECK OPTION;"
    ],
    "lang": "sql",
    "explanation": "CREATE VIEW → AS SELECT → FROM → WHERE → WITH CHECK OPTION 순서다(예제 7-55). (p.6)",
    "concept": "V-03",
    "id": "bf182226fe"
   },
   {
    "type": "fill",
    "prompt": "현재 선택된 데이터베이스를 확인하세요.",
    "answer": "db",
    "lang": "javascript",
    "ignoreCase": true,
    "code": "> ___",
    "explanation": "db 명령어로 현재 DB를 확인한다. (p.6)",
    "concept": "H-03",
    "id": "168ff88928"
   },
   {
    "type": "order",
    "prompt": "제품을 3개 이상 납품하는 제조업체와 제품 수를 검색하는 문장을 배열하세요.",
    "lines": [
     "SELECT 제조업체, COUNT(*) AS 제품수",
     "FROM 제품",
     "GROUP BY 제조업체",
     "HAVING COUNT(*) >= 3;"
    ],
    "lang": "sql",
    "explanation": "HAVING은 GROUP BY 바로 뒤에서 그룹 조건을 지정한다(예제 7-34). (p.71)",
    "concept": "S1-21",
    "id": "3286ada73d"
   },
   {
    "type": "tf",
    "prompt": "WHERE 절에서 문자나 날짜 값은 작은따옴표로 묶어 표현하며, '2019-12-01' < '2019-12-02' 같은 비교도 가능하다.",
    "answer": true,
    "explanation": "숫자뿐 아니라 문자·날짜 값도 비교할 수 있고 작은따옴표로 묶어 표현한다. (p.43)",
    "concept": "S1-15",
    "id": "34bcb357c4"
   },
   {
    "type": "predict",
    "prompt": "같은 두 트랜잭션(T1: X = X + 1000, T2: X = X * 0.5)을 T1 → T2 순서로 직렬 수행하면 최종 X는? (초기 X=3000)",
    "choices": [
     "X = 1500",
     "X = 4000",
     "X = 2500",
     "X = 2000"
    ],
    "answer": 3,
    "explanation": "순차 수행하면 3000 + 1000 = 4000, 4000 × 0.5 = 2000이 되어 갱신 분실이 없다. (p.49)",
    "concept": "R-21",
    "id": "23c29426ec"
   },
   {
    "type": "mcq",
    "prompt": "교재(v5.0.4)에서 cmd 클라이언트로 몽고DB 쉘을 실행할 때 입력하는 명령어는?",
    "choices": [
     "mongod --shell",
     "sqlplus",
     "mongo",
     "use shell"
    ],
    "answer": 2,
    "explanation": "cmd 클라이언트에서 mongo 명령어를 입력해 쉘을 실행한다. (p.4)",
    "concept": "H-01",
    "id": "6d7a0be771"
   },
   {
    "type": "mcq",
    "prompt": "CREATE VIEW 문의 SELECT 문에서 사용할 수 없는 것은?",
    "choices": [
     "ORDER BY",
     "GROUP BY",
     "WHERE",
     "집계 함수"
    ],
    "answer": 0,
    "explanation": "뷰 정의의 SELECT 문에는 ORDER BY를 사용할 수 없다. (p.5)",
    "concept": "V-02",
    "id": "3bf6d6daa9"
   },
   {
    "type": "mcq",
    "prompt": "UPDATE 문에서 WHERE 절을 생략하면?",
    "choices": [
     "테이블의 모든 투플의 속성 값이 수정된다",
     "첫 번째 투플만 수정된다",
     "오류가 발생한다",
     "아무 투플도 수정되지 않는다"
    ],
    "answer": 0,
    "explanation": "WHERE 절을 생략하면 테이블에 있는 모든 투플을 대상으로 수정한다. (p.96)",
    "concept": "S1-28",
    "id": "fdcffdc218"
   },
   {
    "type": "code",
    "prompt": "고객 테이블에서 나이가 입력된 고객이 몇 명인지 집계 함수 COUNT로 검색하세요.",
    "answer": "SELECT COUNT(나이) FROM 고객;",
    "setup": "sales",
    "explanation": "집계 함수는 널 값을 제외하므로 COUNT(나이)는 나이가 있는 고객 수(6)를 센다(예제 7-30). (p.63)",
    "concept": "S1-19",
    "id": "d326434140"
   },
   {
    "type": "fill",
    "prompt": "적립금을 입력하지 않으면 0이 저장되도록 빈칸을 채우세요.",
    "answer": "DEFAULT",
    "lang": "sql",
    "ignoreCase": true,
    "code": "CREATE TABLE 고객 (\n  고객아이디 VARCHAR(20) NOT NULL,\n  ...\n  적립금 INT ___ 0,\n  PRIMARY KEY(고객아이디)\n);",
    "explanation": "기본값은 DEFAULT 키워드로 지정한다(예제 7-1). (p.19)",
    "concept": "S1-03",
    "id": "8a6ee9447f"
   },
   {
    "type": "tf",
    "prompt": "역할을 사용자에게 부여하는 작업은 데이터베이스 관리자가 담당한다.",
    "answer": true,
    "explanation": "역할 부여는 DB 관리자가 GRANT 롤이름 TO 사용자; 로 수행한다. (p.25)",
    "concept": "G-12",
    "id": "67005db9cb"
   },
   {
    "type": "mcq",
    "prompt": "이행적 함수 종속의 정의로 옳은 것은?",
    "choices": [
     "하나의 X 값에 여러 Y 값이 대응하는 것",
     "X와 Y가 같은 속성인 것",
     "Y가 X의 일부분에 종속되는 것",
     "X → Y, Y → Z가 성립할 때 논리적으로 X → Z가 성립하여 Z가 X에 이행적으로 종속되는 것"
    ],
    "answer": 3,
    "explanation": "X → Y와 Y → Z가 존재하면 X → Z가 성립하며, 이때 Z가 X에 이행적으로 함수 종속되었다고 한다. (p.40)",
    "concept": "N-14",
    "id": "5cd70c0df9"
   },
   {
    "type": "code",
    "prompt": "사용자 Kang의 계정을 삭제하세요.",
    "answer": "DROP USER Kang;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "계정 삭제는 DROP USER 사용자명이다. (p.9)",
    "concept": "G-03",
    "id": "bc1abc85ac"
   },
   {
    "type": "essay",
    "prompt": "제1정규형의 정의를 쓰고, 아래 릴레이션이 1NF가 아닌 이유를 설명하세요.",
    "answer": "릴레이션에 속한 모든 속성의 도메인이 더는 분해되지 않는 원자 값으로만 구성되어 있으면 1NF다. 아래 릴레이션은 apple의 이벤트번호 {E001, E005, E010}처럼 하나의 속성에 여러 값이 들어 있는 다중 값 속성이 있으므로 1NF가 아니다.",
    "keywords": [
     "원자 값|원자값",
     "도메인",
     "다중 값|여러 값"
    ],
    "tables": [
     {
      "name": "이벤트참여 (비정규형)",
      "headers": [
       "고객아이디",
       "이벤트번호",
       "당첨여부",
       "등급",
       "할인율"
      ],
      "rows": [
       [
        "apple",
        "{E001, E005, E010}",
        "{Y, N, Y}",
        "gold",
        "10%"
       ],
       [
        "banana",
        "{E002, E005}",
        "{N, Y}",
        "vip",
        "20%"
       ],
       [
        "carrot",
        "{E003, E007}",
        "{Y, Y}",
        "gold",
        "10%"
       ],
       [
        "orange",
        "E004",
        "N",
        "silver",
        "5%"
       ]
      ]
     }
    ],
    "explanation": "1NF는 모든 속성이 원자 값을 가져야 한다. (p.26)",
    "concept": "N-12",
    "id": "f5258bad69"
   },
   {
    "type": "tf",
    "prompt": "갱신 이상은 중복 저장된 데이터 중 일부만 수정될 때 발생한다.",
    "answer": true,
    "explanation": "중복 투플 중 일부만 변경하면 데이터 불일치가 생기는 갱신 이상이 발생한다. (p.8)",
    "concept": "N-03",
    "id": "53896ec00b"
   },
   {
    "type": "essay",
    "prompt": "NoSQL의 정의를 쓰고 BASE의 세 가지 의미를 설명하세요.",
    "answer": "NoSQL은 빠르게 생성되는 대량의 비정형 데이터를 저장·처리하기 위해 ACID 트랜잭션 기능을 제공하지 않는 대신 저렴한 비용으로 여러 대의 컴퓨터에 데이터를 분산·저장·처리할 수 있는 데이터베이스다. BASE는 Basically Available(기본적으로 응답 가능), Soft State(데이터 상태의 일시적 불일치 허용), Eventually Consistent(최종적으로 일관성 보장)이다.",
    "keywords": [
     "비정형",
     "분산",
     "ACID",
     "Basically Available|응답",
     "Soft State|불일치",
     "Eventually|최종"
    ],
    "explanation": "NoSQL은 ACID 대신 BASE를 제공한다. (p.6)",
    "concept": "M-03",
    "id": "315e44b1f1"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB에 대한 설명으로 옳은 것은?",
    "choices": [
     "키-값 데이터베이스의 대표 제품이다",
     "오라클 사가 개발한 관계형 DBMS다",
     "XML 구조로만 데이터를 관리한다",
     "10gen 사가 2007년 개발한 도큐먼트 지향 DBMS로, 이름은 HUMONGOUS에서 유래했다"
    ],
    "answer": 3,
    "explanation": "몽고DB는 10gen 사가 2007년 개발한 도큐먼트 지향 DBMS이며 2009년 오픈소스로 공개되었다. (p.19)",
    "concept": "M-12",
    "id": "708524a7a7"
   },
   {
    "type": "tf",
    "prompt": "기본 로킹 규약에서 이미 다른 트랜잭션이 lock한 데이터에 다시 lock을 실행할 수 없다.",
    "answer": true,
    "explanation": "기본 로킹 규약에서는 이미 lock된 데이터에 중복 lock을 실행할 수 없다. (p.67)",
    "concept": "R-26",
    "id": "790d078dfe"
   },
   {
    "type": "tf",
    "prompt": "1NF를 만족해야 관계 데이터베이스의 릴레이션이 될 자격이 있다.",
    "answer": true,
    "explanation": "1NF를 만족해야 관계 데이터베이스의 릴레이션이 될 자격이 있다. (p.25)",
    "concept": "N-12",
    "id": "98584696f3"
   },
   {
    "type": "tf",
    "prompt": "NoSQL은 관계형 데이터베이스를 완전히 대체하는 경쟁자다.",
    "answer": false,
    "explanation": "NoSQL은 경쟁자가 아니라 상호 보완적 관계이며 선택의 폭을 넓히는 대안이다. (p.9)",
    "concept": "M-06",
    "id": "646735558d"
   },
   {
    "type": "mcq",
    "prompt": "트랜잭션의 원자성(atomicity)을 가장 잘 설명한 것은?",
    "choices": [
     "트랜잭션의 연산들이 모두 정상 실행되거나 하나도 실행되지 않아야 한다(all-or-nothing)",
     "트랜잭션 수행 후에도 데이터베이스가 일관된 상태를 유지한다",
     "완료된 트랜잭션의 결과는 영구적이어야 한다",
     "수행 중인 트랜잭션의 중간 결과에 다른 트랜잭션이 접근할 수 없다"
    ],
    "answer": 0,
    "explanation": "원자성은 all-or-nothing 방식으로, 장애가 나면 실행한 연산을 모두 취소하고 작업 전 상태로 되돌려야 한다. (p.7)",
    "concept": "R-02",
    "id": "8f75a21495"
   },
   {
    "type": "predict",
    "prompt": "2NF로 분해한 두 릴레이션을 고객아이디로 조인한 결과의 투플 수는?",
    "code": "SELECT COUNT(*) FROM 고객, 이벤트참여 WHERE 고객.고객아이디 = 이벤트참여.고객아이디;",
    "lang": "sql",
    "choices": [
     "COUNT(*)\n8",
     "COUNT(*)\n32",
     "COUNT(*)\n4",
     "COUNT(*)\n12"
    ],
    "answer": 0,
    "tables": [
     {
      "name": "고객 (2NF, 기본키: 고객아이디)",
      "headers": [
       "고객아이디",
       "등급",
       "할인율"
      ],
      "rows": [
       [
        "apple",
        "gold",
        "10%"
       ],
       [
        "banana",
        "vip",
        "20%"
       ],
       [
        "carrot",
        "gold",
        "10%"
       ],
       [
        "orange",
        "silver",
        "5%"
       ]
      ]
     },
     {
      "name": "이벤트참여 (2NF, 기본키: 고객아이디+이벤트번호)",
      "headers": [
       "고객아이디",
       "이벤트번호",
       "당첨여부"
      ],
      "rows": [
       [
        "apple",
        "E001",
        "Y"
       ],
       [
        "apple",
        "E005",
        "N"
       ],
       [
        "apple",
        "E010",
        "Y"
       ],
       [
        "banana",
        "E002",
        "N"
       ],
       [
        "banana",
        "E005",
        "Y"
       ],
       [
        "carrot",
        "E003",
        "Y"
       ],
       [
        "carrot",
        "E007",
        "Y"
       ],
       [
        "orange",
        "E004",
        "N"
       ]
      ]
     }
    ],
    "explanation": "고객(4행)과 이벤트참여(8행)를 자연 조인하면 분해 전 1NF 릴레이션의 8개 투플이 복원된다. (p.36)",
    "concept": "N-10",
    "id": "20dce02d9d"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 고객이름, 나이, 등급, 적립금 FROM 고객 WHERE 고객이름 LIKE '김%';",
    "lang": "sql",
    "choices": [
     "고객이름 | 나이 | 등급 | 적립금\n정소화 | 20 | gold | 1000\n김선우 | 25 | vip | 2500",
     "고객이름 | 나이 | 등급 | 적립금\n(0행)",
     "고객이름 | 나이 | 등급 | 적립금\n김선우 | 25 | vip | 2500\n김용욱 | 22 | silver | 0",
     "고객이름 | 나이 | 등급 | 적립금\n김선우 | 25 | vip | 2500"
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
    "explanation": "'김%'는 김으로 시작하는 문자열이므로 김선우와 김용욱이 검색된다. (p.51)",
    "concept": "S1-16",
    "id": "31790afcec"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 트랜잭션의 일관성과 격리성은 DBMS의 ___ 제어 기능으로 보장한다.",
    "answer": "병행",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "동시성"
    ],
    "explanation": "일관성·격리성은 병행 제어 기능, 원자성·지속성은 회복 기능으로 보장한다. (p.16)",
    "concept": "R-06",
    "id": "8b6af24557"
   },
   {
    "type": "mcq",
    "prompt": "데이터베이스 보안의 세 가지 유형에 속하지 않는 것은?",
    "choices": [
     "물리적 환경에 대한 보안",
     "네트워크 속도 향상을 통한 보안",
     "운영 관리를 통한 보안",
     "권한 관리를 통한 보안"
    ],
    "answer": 1,
    "explanation": "데이터베이스 보안은 물리적 환경, 권한 관리, 운영 관리를 통한 보안으로 나뉜다. (p.3)",
    "concept": "G-01",
    "id": "73f8bef095"
   }
  ],
  [
   {
    "type": "essay",
    "prompt": "뷰에 INSERT, UPDATE, DELETE 문을 실행하면 실제로 무엇이 변경되는지, 그리고 왜 제한적으로만 수행되는지 설명하세요.",
    "answer": "뷰에 대한 삽입·수정·삭제 연산은 실제로 기본 테이블에 수행되므로 결과적으로 기본 테이블이 변경된다. 뷰는 데이터를 저장하지 않는 가상 테이블이므로 기본 테이블에 정확히 반영할 수 있는 경우에만 가능하며, 그래서 변경 가능한 뷰와 변경 불가능한 뷰로 나뉜다.",
    "keywords": [
     "기본 테이블",
     "변경 가능|변경 불가능",
     "가상"
    ],
    "explanation": "뷰 변경 연산은 기본 테이블에 수행되므로 제한적으로만 가능하다. (p.10)",
    "concept": "V-06",
    "id": "2473880cbd"
   },
   {
    "type": "tf",
    "prompt": "불리언 데이터형은 참(true) 또는 거짓(false) 값을 가진다.",
    "answer": true,
    "explanation": "예: {\"x\" : true} (p.12)",
    "concept": "H-11",
    "id": "878a98ddc3"
   },
   {
    "type": "code",
    "prompt": "Shin에게 뷰를 생성할 수 있는 시스템 권한을 부여하세요.",
    "answer": "GRANT CREATE VIEW TO Shin;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "예제 11-6이다. (p.14)",
    "concept": "G-07",
    "id": "7adcb5d333"
   },
   {
    "type": "tf",
    "prompt": "계좌이체 트랜잭션에서 인출 UPDATE와 입금 UPDATE는 모두 정상 실행되어야 하며, 두 연산의 처리 순서는 중요하지 않다.",
    "answer": true,
    "explanation": "계좌이체의 두 UPDATE 문은 모두 정상 실행되어야 하지만 처리 순서는 중요하지 않다. (p.4)",
    "concept": "R-01",
    "id": "f0ac5c9e2b"
   },
   {
    "type": "fill",
    "prompt": "고객 테이블에 가입날짜 속성을 추가하세요.",
    "answer": "ADD",
    "lang": "sql",
    "ignoreCase": true,
    "code": "ALTER TABLE 고객 ___ 가입날짜 DATE;",
    "explanation": "새 속성 추가는 ALTER TABLE ... ADD 속성 타입; 이다(예제 7-5). (p.23)",
    "concept": "S1-09",
    "id": "77ea2bd006"
   },
   {
    "type": "fill",
    "prompt": "새 사용자 Kang의 계정을 비밀번호 db1234로 생성하세요.",
    "answer": "IDENTIFIED",
    "lang": "sql",
    "ignoreCase": true,
    "code": "CREATE USER Kang ___ BY db1234;",
    "explanation": "CREATE USER 사용자명 IDENTIFIED BY 비밀번호; 형식이다. (p.9)",
    "concept": "G-03",
    "id": "b0a6006bea"
   },
   {
    "type": "tf",
    "prompt": "모든 릴레이션은 반드시 5NF까지 분해해야 바람직하다.",
    "answer": false,
    "explanation": "모든 릴레이션이 5NF여야 바람직한 것은 아니며 일반적으로 3NF나 BCNF까지 분해하는 경우가 많다. (p.51)",
    "concept": "N-17",
    "id": "7b6cb62854"
   },
   {
    "type": "order",
    "prompt": "디스크에 있는 데이터 A를 프로그램에서 수정해 다시 디스크에 저장하는 데이터 이동 연산을 순서대로 배열하세요.",
    "lines": [
     "input(A)",
     "read(A)",
     "write(A)",
     "output(A)"
    ],
    "lang": "text",
    "explanation": "디스크 → 메모리(input) → 변수(read) → 메모리(write) → 디스크(output) 순서다. (p.25)",
    "concept": "R-11",
    "id": "20c6b19c24"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 4NF는 BCNF를 만족하면서 함수 종속이 아닌 ___ 종속을 제거한 정규형이다.",
    "answer": "다치",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "MVD",
     "다중값"
    ],
    "explanation": "4NF는 다치 종속(MVD)을 제거한다. (p.51)",
    "concept": "N-17",
    "id": "d9ee00f65a"
   },
   {
    "type": "predict",
    "prompt": "다음을 실행한 결과로 옳은 것은?",
    "choices": [
     "{ \"acknowledged\" : true, \"deletedCount\" : 1 }",
     "{ \"acknowledged\" : true, \"insertedId\" : ObjectId(\"...\") }",
     "{ \"acknowledged\" : true, \"matchedCount\" : 0, \"modifiedCount\" : 0 }",
     "{ \"acknowledged\" : true, \"matchedCount\" : 1, \"modifiedCount\" : 1 }"
    ],
    "answer": 3,
    "code": "> db.movies.updateOne({title : \"Star Wars: Episode 4 - A New Hope\"},\n                     {$set : {reviews: []}})",
    "lang": "javascript",
    "explanation": "조건에 맞는 도큐먼트 1개가 찾아지고 수정되었다. (p.10)",
    "concept": "H-08",
    "id": "2960484dc7"
   },
   {
    "type": "mcq",
    "prompt": "제1정규형(1NF)의 조건은?",
    "choices": [
     "모든 결정자가 후보키다",
     "이행적 함수 종속이 없다",
     "기본키가 아닌 모든 속성이 기본키에 완전 함수 종속된다",
     "모든 속성의 도메인이 원자 값(atomic value)으로만 구성된다"
    ],
    "answer": 3,
    "explanation": "릴레이션의 모든 속성이 더는 분해되지 않는 원자 값만 가지면 1NF다. (p.25)",
    "concept": "N-12",
    "id": "f1a12621db"
   },
   {
    "type": "tf",
    "prompt": "관계형 데이터베이스는 저장할 데이터의 형태와 크기를 미리 정의하고 테이블 단위로 구분해 저장한다.",
    "answer": true,
    "explanation": "관계형 DB는 정형화된 데이터를 미리 정의한 구조로 테이블에 저장한다. (p.5)",
    "concept": "M-02",
    "id": "58b77d0e2c"
   },
   {
    "type": "tf",
    "prompt": "DELETE FROM 주문; 을 실행하면 주문 테이블이 데이터베이스에서 완전히 사라진다.",
    "answer": false,
    "explanation": "WHERE 없는 DELETE는 모든 투플을 삭제해 빈 테이블만 남긴다. 테이블 자체를 없애는 것은 DROP TABLE이다. (p.103)",
    "concept": "S1-29",
    "id": "b1fee2772b"
   },
   {
    "type": "mcq",
    "prompt": "접근 제어(access control)에 대한 설명으로 옳은 것은?",
    "choices": [
     "모든 사용자가 자유롭게 접근하되 기록만 남긴다",
     "물리적 재해로부터 데이터를 보호한다",
     "계정이 발급된 사용자가 로그인에 성공했을 때만 데이터베이스 접근을 허용한다",
     "로그인에 성공하면 모든 테이블을 제한 없이 사용할 수 있다"
    ],
    "answer": 2,
    "explanation": "접근 제어는 로그인에 성공한 사용자만 접근을 허용하고, 로그인 후에도 허용된 권한 내에서만 사용하게 한다. (p.6)",
    "concept": "G-02",
    "id": "ba09bebe04"
   },
   {
    "type": "tf",
    "prompt": "JSON은 날짜형과 함수형 데이터를 기본으로 지원한다.",
    "answer": false,
    "explanation": "JSON은 null, 불리언, 숫자, 문자, 배열, 객체만 지원한다. (p.12)",
    "concept": "H-10",
    "id": "4cd2a81fcf"
   },
   {
    "type": "essay",
    "prompt": "고객 테이블에서 COUNT(나이)는 6, COUNT(*)는 7이 나왔다. 두 결과가 다른 이유를 설명하세요.",
    "answer": "집계 함수는 널인 속성 값을 제외하고 계산한다. 오형준 고객의 나이가 NULL이므로 COUNT(나이)는 6이 되고, COUNT(*)는 투플 수를 세므로 7이 된다. 정확한 개수를 셀 때는 기본키나 *를 사용한다.",
    "keywords": [
     "널|NULL",
     "제외",
     "투플|행",
     "기본키|*"
    ],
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
    "explanation": "집계 함수는 널 값을 제외하고 계산하므로 널이 있는 속성의 COUNT는 투플 수보다 작을 수 있다. (p.64)",
    "concept": "S1-19",
    "id": "413a5bc93a"
   },
   {
    "type": "mcq",
    "prompt": "제2정규형(2NF)의 조건은?",
    "choices": [
     "모든 결정자가 후보키다",
     "2NF이고 이행적 함수 종속이 없다",
     "모든 속성이 원자 값을 가진다",
     "1NF이고, 기본키가 아닌 모든 속성이 기본키에 완전 함수 종속된다"
    ],
    "answer": 3,
    "explanation": "1NF에 속하고 기본키가 아닌 모든 속성이 기본키에 완전 함수 종속되면 2NF다. (p.32)",
    "concept": "N-13",
    "id": "7fbf25e095"
   },
   {
    "type": "tf",
    "prompt": "INSERT 문에서 속성 리스트를 생략하면 테이블을 정의할 때 지정한 속성 순서대로 값이 삽입된다.",
    "answer": true,
    "explanation": "INTO 절의 속성 리스트를 생략하면 테이블 정의 순서대로 VALUES의 값이 대응된다. (p.90)",
    "concept": "S1-26",
    "id": "dec7f775e4"
   },
   {
    "type": "fill",
    "prompt": "나이가 입력되지 않은 고객의 고객이름을 검색하세요.",
    "answer": "IS NULL",
    "lang": "sql",
    "ignoreCase": true,
    "code": "SELECT 고객이름 FROM 고객 WHERE 나이 ___;",
    "explanation": "널 값 비교는 = NULL이 아니라 IS NULL을 사용한다(예제 7-24). (p.53)",
    "concept": "S1-17",
    "id": "c858516cf0"
   },
   {
    "type": "mcq",
    "prompt": "장애가 발생하면 저장된 데이터가 손실되는 휘발성 저장 장치의 예는?",
    "choices": [
     "자기 테이프",
     "CD/DVD",
     "메인 메모리",
     "디스크"
    ],
    "answer": 2,
    "explanation": "메인 메모리는 휘발성, 디스크·자기 테이프·CD/DVD는 비휘발성 저장 장치다. (p.24)",
    "concept": "R-10",
    "id": "61cc79d4d8"
   },
   {
    "type": "mcq",
    "prompt": "데이터 모델에 따른 NoSQL의 종류가 아닌 것은?",
    "choices": [
     "그래프 기반",
     "관계 기반",
     "문서 기반",
     "키-값"
    ],
    "answer": 1,
    "explanation": "NoSQL은 키-값, 문서 기반, 컬럼 기반, 그래프 기반으로 나뉜다. (p.10)",
    "concept": "M-07",
    "id": "df4432b7bd"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 장애가 발생해 트랜잭션 수행이 중단된 상태를 ___ 상태라고 한다.",
    "answer": "실패",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "failed"
    ],
    "explanation": "장애로 수행이 중단된 상태는 실패(failed)이며, rollback이 끝나면 철회 상태가 된다. (p.22)",
    "concept": "R-08",
    "id": "6fd649e52d"
   },
   {
    "type": "mcq",
    "prompt": "데이터베이스 전체를 다른 저장 장치에 주기적으로 복사하는 것은?",
    "choices": [
     "검사 시점(checkpoint)",
     "덤프(dump)",
     "로그(log)",
     "로킹(locking)"
    ],
    "answer": 1,
    "explanation": "덤프는 DB 전체의 주기적 복사본이고, 로그는 변경 연산마다 변경 이전·이후 값을 기록한 것이다. (p.31)",
    "concept": "R-12",
    "id": "d69f4c9c33"
   },
   {
    "type": "code",
    "prompt": "제품 테이블의 모든 속성을 검색하세요.",
    "answer": "SELECT * FROM 제품;",
    "setup": "sales",
    "explanation": "모든 속성은 *로 검색할 수 있다(예제 7-12). (p.35)",
    "concept": "S1-12",
    "id": "fbc9a14f3d"
   },
   {
    "type": "tf",
    "prompt": "DROP VIEW 우수고객; 을 실행하면 기본 테이블인 고객 테이블도 함께 삭제된다.",
    "answer": false,
    "explanation": "뷰를 삭제해도 기본 테이블은 영향을 받지 않는다. (p.17)",
    "concept": "V-09",
    "id": "ae17f3ad26"
   }
  ],
  [
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT SUM(재고량) AS \"재고량 합계\" FROM 제품 WHERE 제조업체 = '한빛제과';",
    "lang": "sql",
    "choices": [
     "재고량 합계\n3",
     "재고량 합계\n17200",
     "재고량 합계\n6500",
     "재고량 합계\n6600"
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
    "explanation": "한빛제과 제품의 재고량 3600 + 1250 + 1650 = 6500이다. (p.62)",
    "concept": "S1-19",
    "id": "7da4340ecc"
   },
   {
    "type": "code",
    "prompt": "나이가 아직 입력되지 않은 고객의 고객이름을 검색하세요.",
    "answer": "SELECT 고객이름 FROM 고객 WHERE 나이 IS NULL;",
    "setup": "sales",
    "explanation": "널 값 검색은 IS NULL을 사용한다(예제 7-24). (p.53)",
    "concept": "S1-17",
    "id": "9fbd87d86a"
   },
   {
    "type": "fill",
    "prompt": "video 데이터베이스를 선택하세요.",
    "answer": "use",
    "lang": "javascript",
    "ignoreCase": true,
    "code": "> ___ video",
    "explanation": "use 명령어로 DB를 선택한다. (p.6)",
    "concept": "H-03",
    "id": "c432e70d5c"
   },
   {
    "type": "order",
    "prompt": "이벤트참여 릴레이션의 갱신 이상 상황을 순서대로 배열하세요.",
    "lines": [
     "apple의 등급을 gold에서 vip로 바꾸려 한다",
     "apple의 투플 3개 중 2개만 vip로 수정된다",
     "apple의 등급이 vip와 gold로 불일치하는 모순이 생긴다"
    ],
    "lang": "text",
    "explanation": "중복 투플 중 일부만 수정되어 데이터 불일치가 생기는 것이 갱신 이상이다. (p.9)",
    "concept": "N-03",
    "id": "ba8db5fdae"
   },
   {
    "type": "fill",
    "prompt": "빈칸에 알맞은 키워드를 쓰세요.",
    "answer": "AS",
    "lang": "sql",
    "ignoreCase": true,
    "code": "CREATE VIEW 우수고객(고객아이디, 고객이름, 나이)\n___ SELECT 고객아이디, 고객이름, 나이 FROM 고객\nWHERE 등급 = 'vip';",
    "explanation": "CREATE VIEW 다음에 AS 키워드와 함께 뷰를 정의하는 SELECT 문을 쓴다. (p.5)",
    "concept": "V-02",
    "id": "b1e58f876a"
   },
   {
    "type": "mcq",
    "prompt": "갱신 이상에 대한 설명으로 옳은 것은?",
    "choices": [
     "중복 투플 중 일부만 변경하여 데이터가 불일치하는 모순이 생기는 문제",
     "새 데이터를 삽입하려면 불필요한 데이터도 함께 삽입해야 하는 문제",
     "갱신 권한이 없는 사용자가 수정하는 문제",
     "투플 삭제 시 꼭 필요한 데이터까지 삭제되는 문제"
    ],
    "answer": 0,
    "explanation": "갱신 이상은 중복된 투플 중 일부만 변경해 데이터가 불일치하게 되는 모순의 문제다. (p.4)",
    "concept": "N-03",
    "id": "606f83d5a0"
   },
   {
    "type": "tf",
    "prompt": "예제 7-1의 고객 테이블에서 적립금 속성은 INT DEFAULT 0으로 정의되어 값을 입력하지 않으면 0이 저장된다.",
    "answer": true,
    "explanation": "고객 테이블은 적립금 INT DEFAULT 0으로 정의되어 기본값이 0이다. (p.19)",
    "concept": "S1-08",
    "id": "b635ea7889"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 일정 시간 간격으로 검사 시점을 두고 <___ L>을 기록하는 회복 기법을 검사 시점 회복 기법이라 한다.",
    "answer": "checkpoint",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "검사 시점에 <checkpoint L>을 로그에 기록한다. (p.44)",
    "concept": "R-18",
    "id": "6ed6cd5b8f"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 함수 종속 X → Y에서 X를 ___(이)라고 한다.",
    "answer": "결정자",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "X → Y에서 X는 결정자, Y는 종속자다. (p.13)",
    "concept": "N-05",
    "id": "c550590bd0"
   },
   {
    "type": "code",
    "prompt": "제품 테이블에서 제품명과 단가를 검색하되, 단가를 \"가격\"이라는 이름으로 출력하세요.",
    "answer": "SELECT 제품명, 단가 AS 가격 FROM 제품;",
    "setup": "sales",
    "explanation": "AS로 결과 테이블의 속성 이름을 바꾼다(예제 7-16). 채점은 결과 값으로 하므로 별칭 이름은 비교하지 않는다. (p.40)",
    "concept": "S1-14",
    "id": "7cc150a19b"
   },
   {
    "type": "mcq",
    "prompt": "역할(role)의 정의로 옳은 것은?",
    "choices": [
     "데이터베이스 사용자 계정",
     "여러 권한을 그룹으로 묶어 놓은 것(권한 바구니)",
     "테이블의 일부 속성으로 만든 뷰",
     "외래키 제약조건의 이름"
    ],
    "answer": 1,
    "explanation": "역할은 여러 권한을 그룹으로 묶어 놓은 권한 바구니다. (p.20)",
    "concept": "G-10",
    "id": "623a8af475"
   },
   {
    "type": "mcq",
    "prompt": "GRANT와 REVOKE가 속하는 SQL 분류는?",
    "choices": [
     "데이터 정의어(DDL)",
     "삽입 SQL",
     "데이터 제어어(DCL)",
     "데이터 조작어(DML)"
    ],
    "answer": 2,
    "explanation": "접근 권한을 부여·취소하는 GRANT, REVOKE는 데이터 제어어다. (p.5)",
    "concept": "S1-02",
    "id": "8e32cfacec"
   },
   {
    "type": "code",
    "prompt": "고객 테이블에서 등급이 vip인 고객의 고객아이디, 고객이름, 나이로 구성된 뷰를 우수고객이라는 이름으로 만드세요. (브라우저 DB는 WITH CHECK OPTION을 지원하지 않으므로 생략하고 작성하세요)",
    "answer": "CREATE VIEW 우수고객(고객아이디, 고객이름, 나이) AS SELECT 고객아이디, 고객이름, 나이 FROM 고객 WHERE 등급 = 'vip';",
    "setup": "sales",
    "check": "SELECT * FROM 우수고객;",
    "placeholder": "CREATE VIEW ...",
    "explanation": "뷰 정의 후 SELECT * FROM 우수고객 결과로 채점한다(예제 7-55). (p.6)",
    "concept": "V-02",
    "id": "9fdbd32359"
   },
   {
    "type": "code",
    "prompt": "role_1 역할을 제거하세요.",
    "answer": "DROP ROLE role_1;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "역할을 제거하면 부여 받은 모든 사용자의 해당 권한이 취소된다(예제 11-14). (p.28)",
    "concept": "G-12",
    "id": "7e4b831978"
   },
   {
    "type": "order",
    "prompt": "디스크 장애가 발생했을 때 미디어 회복 순서를 배열하세요.",
    "lines": [
     "가장 최근의 덤프를 가져온다",
     "덤프로 장애 이전 상태로 복구한다",
     "필요에 따라 로그로 redo를 실행한다"
    ],
    "lang": "text",
    "explanation": "미디어 회복은 가장 최근 덤프로 복구한 뒤 필요하면 redo한다. (p.45)",
    "concept": "R-19",
    "id": "1dffc4d9aa"
   },
   {
    "type": "mcq",
    "prompt": "디스크 헤드 손상으로 데이터베이스 일부가 손상되는 장애는?",
    "choices": [
     "트랜잭션 장애",
     "시스템 장애",
     "미디어 장애",
     "논리적 오류"
    ],
    "answer": 2,
    "explanation": "미디어 장애는 디스크 장치의 결함으로 데이터베이스 일부 또는 전체가 손상되는 것이다. (p.23)",
    "concept": "R-09",
    "id": "c2245f07fc"
   },
   {
    "type": "fill",
    "prompt": "Hong에게 부여한 검색 권한을 연쇄적으로 취소하세요.",
    "answer": "FROM",
    "lang": "sql",
    "ignoreCase": true,
    "code": "REVOKE SELECT ON 고객 ___ Hong CASCADE;",
    "explanation": "REVOKE 권한 ON 객체 FROM 사용자 CASCADE | RESTRICT; 형식이다(예제 11-7). (p.17)",
    "concept": "G-08",
    "id": "68d4fda3cd"
   },
   {
    "type": "mcq",
    "prompt": "트랜잭션의 격리성(isolation)에 대한 설명으로 옳은 것은?",
    "choices": [
     "수행 중인 트랜잭션이 완료될 때까지 다른 트랜잭션이 그 중간 연산 결과에 접근할 수 없다",
     "완료된 결과는 장애가 나도 유지되어야 한다",
     "연산이 모두 실행되거나 전혀 실행되지 않아야 한다",
     "데이터베이스를 여러 디스크에 복사해 둔다"
    ],
    "answer": 0,
    "explanation": "격리성은 여러 트랜잭션이 동시에 수행되어도 순서대로 하나씩 수행되는 것처럼 정확한 결과를 얻도록 하는 특성이다. (p.12)",
    "concept": "R-04",
    "id": "be5291e3f5"
   },
   {
    "type": "mcq",
    "prompt": "인터리빙을 이용하지 않고 각 트랜잭션별로 연산들을 순차적으로 실행하는 스케줄은?",
    "choices": [
     "2단계 로킹 스케줄",
     "직렬 스케줄",
     "직렬 가능 스케줄",
     "비직렬 스케줄"
    ],
    "answer": 1,
    "explanation": "직렬 스케줄은 트랜잭션별로 순차 실행하고, 비직렬 스케줄은 인터리빙으로 병행 수행한다. (p.56)",
    "concept": "R-24",
    "id": "c6fc5d3245"
   },
   {
    "type": "tf",
    "prompt": "현재 릴레이션에 들어 있는 값들에서 우연히 성립하는 관계라면 함수 종속으로 판단해도 된다.",
    "answer": false,
    "explanation": "함수 종속은 현재 값이 아니라 속성의 특성과 의미를 기반으로 판단해야 한다. (p.16)",
    "concept": "N-07",
    "id": "a5f242d7c8"
   },
   {
    "type": "predict",
    "prompt": "쉘에서 다음을 순서대로 실행했을 때 마지막 db의 결과는?",
    "choices": [
     "db",
     "test",
     "video",
     "switched to db video"
    ],
    "answer": 2,
    "code": "> use video\n> db",
    "lang": "javascript",
    "explanation": "use video로 DB를 선택하면 switched to db video가 출력되고, 이후 db는 video를 출력한다. (p.6)",
    "concept": "H-03",
    "id": "14e9450591"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 몽고DB에서 도큐먼트의 모음을 ___(이)라고 한다.",
    "answer": "컬렉션",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "collection"
    ],
    "explanation": "컬렉션은 도큐먼트의 모음이다. (p.28)",
    "concept": "M-15",
    "id": "f473aa0b8b"
   },
   {
    "type": "mcq",
    "prompt": "NoSQL의 정의로 옳은 것은?",
    "choices": [
     "ACID 트랜잭션을 엄격히 보장하는 단일 서버용 DB",
     "ACID 트랜잭션 대신 저렴한 비용으로 여러 컴퓨터에 대량의 비정형 데이터를 분산·저장·처리할 수 있는 DB",
     "정형 데이터만 저장하는 관계형 DB",
     "SQL을 확장한 객체지향 DB"
    ],
    "answer": 1,
    "explanation": "NoSQL은 ACID 트랜잭션 기능을 제공하지 않는 대신 여러 대의 컴퓨터에 대량의 비정형 데이터를 분산·저장·처리한다. (p.6)",
    "concept": "M-03",
    "id": "95eee4c00c"
   },
   {
    "type": "tf",
    "prompt": "movie = {\"title\" : ..., \"year\" : 1977} 처럼 쉘의 자바스크립트 변수에 도큐먼트를 저장할 수 있다.",
    "answer": true,
    "explanation": "도큐먼트를 movie 변수에 저장한 뒤 insertOne으로 컬렉션에 저장한다. (p.7)",
    "concept": "H-04",
    "id": "4c02a370d2"
   },
   {
    "type": "order",
    "prompt": "나이에 제약조건 CHK_AGE가 걸린 상태에서 결국 나이 속성까지 없애려 한다. 실행 순서대로 배열하세요.",
    "lines": [
     "ALTER TABLE 고객 ADD CONSTRAINT CHK_AGE CHECK(나이 >= 20);",
     "ALTER TABLE 고객 DROP CONSTRAINT CHK_AGE;",
     "ALTER TABLE 고객 DROP COLUMN 나이;"
    ],
    "lang": "sql",
    "explanation": "관련 제약조건이 있으면 속성이 삭제되지 않으므로 제약조건을 먼저 삭제한 뒤 속성을 삭제한다. (p.24)",
    "concept": "S1-09",
    "id": "22903dc5ba"
   }
  ],
  [
   {
    "type": "mcq",
    "prompt": "기본 정규형에 속하지 않는 것은?",
    "choices": [
     "제4정규형(4NF)",
     "제3정규형(3NF)",
     "제1정규형(1NF)",
     "보이스/코드 정규형(BCNF)"
    ],
    "answer": 0,
    "explanation": "기본 정규형은 1NF, 2NF, 3NF, BCNF이고 4NF, 5NF는 고급 정규형이다. (p.23)",
    "concept": "N-11",
    "id": "b2ad1d8b52"
   },
   {
    "type": "fill",
    "prompt": "제조업체를 중복 없이 한 번씩만 검색하세요.",
    "answer": "DISTINCT",
    "lang": "sql",
    "ignoreCase": true,
    "code": "SELECT ___ 제조업체 FROM 제품;",
    "explanation": "DISTINCT는 결과 테이블에서 중복을 제거한다(예제 7-15). (p.38)",
    "concept": "S1-13",
    "id": "bde72f45c2"
   },
   {
    "type": "order",
    "prompt": "고객 테이블에 나이 20세 이상 제약조건 CHK_AGE를 추가하는 문장을 배열하세요.",
    "lines": [
     "ALTER TABLE 고객",
     "ADD CONSTRAINT CHK_AGE",
     "CHECK(나이 >= 20);"
    ],
    "lang": "sql",
    "explanation": "ALTER TABLE 테이블 ADD CONSTRAINT 이름 내용; 형식이다(예제 7-7). (p.25)",
    "concept": "S1-10",
    "id": "ca8a4488b8"
   },
   {
    "type": "tf",
    "prompt": "몽고DB 쉘에서는 표준 자바스크립트 라이브러리의 기능(예: Math.sin)을 그대로 사용할 수 있다.",
    "answer": true,
    "explanation": "쉘은 표준 자바스크립트 라이브러리의 모든 기능을 활용할 수 있다. (p.5)",
    "concept": "H-02",
    "id": "e71ef8b0ba"
   },
   {
    "type": "code",
    "prompt": "우수고객 뷰가 만들어져 있다. 우수고객 뷰에서 나이가 25세 이상인 고객의 정보를 검색하세요.",
    "answer": "SELECT * FROM 우수고객 WHERE 나이 >= 25;",
    "setup": "sales_view",
    "explanation": "뷰는 일반 테이블과 같은 방법으로 검색하며 내부적으로 기본 테이블 검색으로 변환된다(예제 7-57). (p.9)",
    "concept": "V-05",
    "id": "e4336855f7"
   },
   {
    "type": "mcq",
    "prompt": "NoSQL 제품으로 짝지어진 것은?",
    "choices": [
     "카산드라, 몽고DB, H베이스",
     "MS SQL 서버, 카산드라, Oracle",
     "Oracle, MySQL, MS SQL 서버",
     "Oracle, 몽고DB, MySQL"
    ],
    "answer": 0,
    "explanation": "관계 DB는 Oracle, MySQL, MS SQL 서버, NoSQL은 카산드라, 몽고DB, H베이스 등이다. (p.8)",
    "concept": "M-05",
    "id": "8c63b174e7"
   },
   {
    "type": "code",
    "prompt": "주문 테이블에서 주문일자가 2019년 5월 22일인 주문 내역을 삭제하세요.",
    "answer": "DELETE FROM 주문 WHERE 주문일자 = '2019-05-22';",
    "setup": "sales",
    "check": "SELECT * FROM 주문;",
    "placeholder": "DELETE ...",
    "explanation": "DELETE FROM 테이블 WHERE 조건; 형식이다(예제 7-52). (p.101)",
    "concept": "S1-29",
    "id": "7ea2156ab6"
   },
   {
    "type": "tf",
    "prompt": "GROUP BY 절은 특정 속성의 값이 같은 투플을 모아 그룹을 만들고, 그룹 기준 속성은 SELECT 절에도 쓰는 것이 좋다.",
    "answer": true,
    "explanation": "GROUP BY로 그룹을 나누며, 그룹별 결과를 알아보기 쉽도록 기준 속성을 SELECT 절에도 작성한다. (p.67)",
    "concept": "S1-20",
    "id": "a63b4ad375"
   },
   {
    "type": "predict",
    "prompt": "아래 비정규형 릴레이션을 1NF로 바꾸면 투플은 몇 개가 되는가?",
    "choices": [
     "11개",
     "4개",
     "6개",
     "8개"
    ],
    "answer": 3,
    "tables": [
     {
      "name": "이벤트참여 (비정규형)",
      "headers": [
       "고객아이디",
       "이벤트번호",
       "당첨여부",
       "등급",
       "할인율"
      ],
      "rows": [
       [
        "apple",
        "{E001, E005, E010}",
        "{Y, N, Y}",
        "gold",
        "10%"
       ],
       [
        "banana",
        "{E002, E005}",
        "{N, Y}",
        "vip",
        "20%"
       ],
       [
        "carrot",
        "{E003, E007}",
        "{Y, Y}",
        "gold",
        "10%"
       ],
       [
        "orange",
        "E004",
        "N",
        "silver",
        "5%"
       ]
      ]
     }
    ],
    "explanation": "다중 값을 각각 하나의 투플로 분리하면 apple 3 + banana 2 + carrot 2 + orange 1 = 8개 투플이 된다. (p.27)",
    "concept": "N-12",
    "id": "9b36c61fb2"
   },
   {
    "type": "fill",
    "prompt": "우수고객 뷰를 삭제하세요.",
    "answer": "DROP",
    "lang": "sql",
    "ignoreCase": true,
    "code": "___ VIEW 우수고객;",
    "explanation": "뷰 삭제는 DROP VIEW 뷰_이름; 이다(예제 7-59). (p.18)",
    "concept": "V-09",
    "id": "f268f7aedf"
   },
   {
    "type": "tf",
    "prompt": "LIKE 키워드는 숫자 조건에도 자유롭게 사용할 수 있다.",
    "answer": false,
    "explanation": "LIKE는 문자열을 이용하는 조건에만 사용할 수 있다. (p.49)",
    "concept": "S1-16",
    "id": "c63e4d09af"
   },
   {
    "type": "mcq",
    "prompt": "모든 사용자에게 똑같이 권한을 부여할 때 사용자 이름 대신 쓰는 키워드는?",
    "choices": [
     "PUBLIC",
     "EVERYONE",
     "ALL",
     "DBA"
    ],
    "answer": 0,
    "explanation": "특정 사용자 대신 PUBLIC을 쓰면 모든 사용자에게 권한이 부여된다(예제 11-2). (p.11)",
    "concept": "G-05",
    "id": "098cc08497"
   },
   {
    "type": "mcq",
    "prompt": "컬럼 기반 데이터베이스의 예는?",
    "choices": [
     "Neo4J, OrientDB",
     "구글 BigTable, HBase, Cassandra",
     "다이나모DB, 레디스",
     "몽고DB, 카우치DB"
    ],
    "answer": 1,
    "explanation": "컬럼 기반 DB의 예는 BigTable, HBase, Cassandra다. (p.16)",
    "concept": "M-10",
    "id": "63f49ed561"
   },
   {
    "type": "essay",
    "prompt": "데이터베이스 보안의 세 가지 유형을 각각 무엇으로부터 보호하는지와 함께 설명하세요.",
    "answer": "물리적 환경에 대한 보안은 자연 재해처럼 물리적 손실을 발생시키는 위험으로부터 데이터베이스를 보호한다. 권한 관리를 통한 보안은 권한이 없는 사용자로부터 보호하며, 접근이 허락된 사용자만 권한 내에서 사용하게 한다. 운영 관리를 통한 보안은 권한이 있는 사용자로부터 보호하며, 무결성을 유지하도록 제약조건을 정의하고 통제한다.",
    "keywords": [
     "물리적|자연 재해",
     "권한 관리|권한이 없는",
     "운영 관리|무결성"
    ],
    "explanation": "보안은 물리적 환경·권한 관리·운영 관리 보안으로 나뉜다. (p.3)",
    "concept": "G-01",
    "id": "cba322f8af"
   },
   {
    "type": "mcq",
    "prompt": "여러 트랜잭션의 연산을 차례로 번갈아 수행하는 방식은?",
    "choices": [
     "로킹(locking)",
     "덤프(dump)",
     "인터리빙(interleaving)",
     "체크포인트(checkpoint)"
    ],
    "answer": 2,
    "explanation": "병행 수행은 여러 트랜잭션을 차례로 번갈아 수행하는 인터리빙 방식으로 진행된다. (p.46)",
    "concept": "R-20",
    "id": "680030eac6"
   },
   {
    "type": "mcq",
    "prompt": "트랜잭션이 성공적으로 수행되었음을 선언하는 연산은?",
    "choices": [
     "undo",
     "commit",
     "abort",
     "rollback"
    ],
    "answer": 1,
    "explanation": "commit은 작업 완료(성공), rollback은 작업 취소(실패)를 선언하는 연산이다. (p.17)",
    "concept": "R-07",
    "id": "a8e8a21a8c"
   },
   {
    "type": "essay",
    "prompt": "즉시 갱신 회복 기법과 지연 갱신 회복 기법의 차이를 설명하세요.",
    "answer": "즉시 갱신은 트랜잭션 수행 중에 변경 결과를 데이터베이스에 즉시 반영하며, 로그 레코드를 먼저 기록한 뒤 DB에 반영한다. 장애 시점에 따라 undo(완료 전)나 redo(완료 후)를 실행한다. 지연 갱신은 수행 중 변경 결과를 로그에만 기록하고 부분 완료 후 DB에 한 번에 반영하므로, 완료 전 장애 시 로그를 버리기만 하면 되어 undo가 필요 없고 redo만 사용한다.",
    "keywords": [
     "즉시 반영|즉시",
     "로그에만",
     "부분 완료",
     "undo",
     "redo"
    ],
    "explanation": "즉시 갱신은 undo·redo, 지연 갱신은 redo만 사용한다. (p.36)",
    "concept": "R-15",
    "id": "6c56422260"
   },
   {
    "type": "mcq",
    "prompt": "트랜잭션의 지속성(durability)에 대한 설명으로 옳은 것은?",
    "choices": [
     "중간 결과에 다른 트랜잭션이 접근할 수 없다",
     "성공적으로 완료된 트랜잭션이 데이터베이스에 반영한 결과는 영구적이어야 한다",
     "트랜잭션은 항상 짧게 끝나야 한다",
     "연산이 모두 실행되거나 하나도 실행되지 않아야 한다"
    ],
    "answer": 1,
    "explanation": "지속성은 완료된 트랜잭션의 결과가 영구적이어야 한다는 특성이다. (p.15)",
    "concept": "R-05",
    "id": "4916ed4e63"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 로그를 이용해 실행된 변경 연산을 취소하는 회복 연산은 ___(취소)이다.",
    "answer": "undo",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "undo는 로그로 변경 연산을 취소해 원래 상태로 복구한다. (p.32)",
    "concept": "R-13",
    "id": "87dc7aabad"
   },
   {
    "type": "order",
    "prompt": "고객(고객아이디, 등급, 할인율)의 이행적 함수 종속을 결정하는 쪽부터 순서대로 배열하세요.",
    "lines": [
     "고객아이디",
     "등급",
     "할인율"
    ],
    "lang": "text",
    "explanation": "고객아이디 → 등급, 등급 → 할인율이므로 고객아이디 → 등급 → 할인율이다. (p.42)",
    "concept": "N-14",
    "id": "2fb452f8fe"
   },
   {
    "type": "tf",
    "prompt": "삭제 이상은 필요 없는 정보를 지우다가 필요한 정보까지 함께 지워지는 연쇄 삭제 현상이다.",
    "answer": true,
    "explanation": "투플 삭제 시 꼭 필요한 데이터까지 함께 삭제되는 연쇄 삭제 문제다. (p.11)",
    "concept": "N-04",
    "id": "59532e6f02"
   },
   {
    "type": "mcq",
    "prompt": "뷰(view)에 대한 설명으로 옳은 것은?",
    "choices": [
     "하나의 데이터베이스에 하나만 만들 수 있다",
     "기본 테이블과 달리 SELECT 문으로 검색할 수 없다",
     "데이터를 디스크에 별도로 복사해 저장하는 물리적 테이블이다",
     "기본 테이블을 기반으로 만들어진 가상 테이블이다"
    ],
    "answer": 3,
    "explanation": "뷰는 기본 테이블을 기반으로 만든 가상 테이블로, 데이터를 실제로 저장하지 않지만 일반 테이블처럼 사용한다. (p.3)",
    "concept": "V-01",
    "id": "488cc0dc85"
   },
   {
    "type": "order",
    "prompt": "몽고DB의 역사를 시간 순으로 배열하세요.",
    "lines": [
     "10gen 사가 도큐먼트 지향 DBMS로 개발 (2007년)",
     "오픈소스로 공개 (2009년)"
    ],
    "lang": "text",
    "explanation": "몽고DB는 2007년 개발되어 2009년 오픈소스로 공개되었다. (p.19)",
    "concept": "M-12",
    "id": "33cad76167"
   },
   {
    "type": "order",
    "prompt": "쉘의 CRUD 작업을 교재 순서대로 배열하세요.",
    "lines": [
     "생성 (insertOne)",
     "읽기 (find / findOne)",
     "갱신 (updateOne)",
     "삭제 (deleteOne / deleteMany)"
    ],
    "lang": "text",
    "explanation": "CRUD는 생성(Create), 읽기(Read), 갱신(Update), 삭제(Delete)다. (p.7)",
    "concept": "H-04",
    "id": "a8ece70a75"
   },
   {
    "type": "predict",
    "prompt": "test DB에서 다음을 실행한 결과는?",
    "choices": [
     "movies",
     "db.movies",
     "test",
     "test.movies"
    ],
    "answer": 3,
    "code": "> db.movies",
    "lang": "javascript",
    "explanation": "db.movies는 현재 DB의 movies 컬렉션이므로 test.movies가 출력된다. (p.8)",
    "concept": "H-05",
    "id": "ed069b6b7b"
   }
  ]
 ]
};
