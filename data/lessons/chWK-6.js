// 자동 생성: tools/week_gen/build.py — 직접 고치지 말고 tools/week_gen/m*.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "6일차",
 "emoji": "🔥",
 "notes": [
  {
   "title": "6일차 핵심 개념",
   "blocks": [
    {
     "type": "p",
     "text": "오늘 100문제 = 25문제 × 4세트. 서술형·SQL 작성이 늘어난 어려운 문제예요."
    },
    {
     "type": "h",
     "text": "7장 SQL 1 (23문제)"
    },
    {
     "type": "list",
     "items": [
      "**조인 검색(조인 속성·조인 조건·테이블 별명)** (p.74~79)",
      "**FOREIGN KEY와 ON DELETE/ON UPDATE 옵션(NO ACTION·CASCADE·SET NULL·SET DEFAULT)** (p.15~17)",
      "**GROUP BY 그룹별 검색과 SELECT 절 제한** (p.67~73)",
      "**부속 질의문 개념과 단일 행 부속 질의(비교 연산자)** (p.80~82)"
     ]
    },
    {
     "type": "h",
     "text": "7장 SQL 2 · 뷰 (9문제)"
    },
    {
     "type": "list",
     "items": [
      "**뷰의 개념: 기본 테이블 기반 가상 테이블** (p.3~4)",
      "**변경 불가능한 뷰의 특징(기본키 미포함·집계·DISTINCT·GROUP BY·조인)** (p.10~15)",
      "**WITH CHECK OPTION** (p.5~6)",
      "**뷰 검색은 기본 테이블 검색으로 변환되어 수행** (p.9)"
     ]
    },
    {
     "type": "h",
     "text": "9장 정규화 (17문제)"
    },
    {
     "type": "list",
     "items": [
      "**제2정규형과 부분 함수 종속 제거 분해** (p.28~36)",
      "**삽입 이상** (p.4~7)",
      "**함수 종속 X→Y(결정자·종속자)** (p.13~14)",
      "**이행적 함수 종속** (p.37~40)"
     ]
    },
    {
     "type": "h",
     "text": "10장 회복·병행 제어 (19문제)"
    },
    {
     "type": "list",
     "items": [
      "**트랜잭션의 5가지 상태** (p.20~22)",
      "**2단계 로킹 규약(확장·축소 단계)** (p.70~71)",
      "**지연 갱신 회복 기법(형광펜 강조)** (p.41~43)",
      "**갱신 분실** (p.47~49)"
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
      "**GRANT 객체 권한 구문과 주요 권한(REFERENCES 포함)** (p.10~12)"
     ]
    },
    {
     "type": "h",
     "text": "NoSQL과 몽고DB (10문제)"
    },
    {
     "type": "list",
     "items": [
      "**그래프 기반 데이터베이스** (p.17~18)",
      "**컬렉션의 정의·필요 이유·이름 규칙** (p.28~30)",
      "**NoSQL 정의와 BASE** (p.6)",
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
      "**문자열·날짜·정규 표현식·배열·내장 도큐먼트** (p.13)",
      "**객체 ID(12바이트)·이진 데이터·코드** (p.14)",
      "**db 명령과 use 명령** (p.6)"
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
    "type": "mcq",
    "prompt": "이벤트참여(고객아이디, 이벤트번호, 당첨여부, 고객이름)에서 성립하지 않는 함수 종속은?",
    "choices": [
     "{고객아이디, 이벤트번호} → 고객이름",
     "고객아이디 → 고객이름",
     "이벤트번호 → 당첨여부",
     "{고객아이디, 이벤트번호} → 당첨여부"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "이벤트참여 (기본키: 고객아이디+이벤트번호)",
      "headers": [
       "고객아이디",
       "이벤트번호",
       "당첨여부",
       "고객이름",
       "등급"
      ],
      "rows": [
       [
        "apple",
        "E001",
        "Y",
        "정소화",
        "gold"
       ],
       [
        "apple",
        "E005",
        "N",
        "정소화",
        "gold"
       ],
       [
        "apple",
        "E010",
        "Y",
        "정소화",
        "gold"
       ],
       [
        "banana",
        "E002",
        "N",
        "김선우",
        "vip"
       ],
       [
        "banana",
        "E005",
        "Y",
        "김선우",
        "vip"
       ],
       [
        "carrot",
        "E003",
        "Y",
        "고명석",
        "gold"
       ],
       [
        "carrot",
        "E007",
        "Y",
        "고명석",
        "gold"
       ],
       [
        "orange",
        "E004",
        "N",
        "김용욱",
        "silver"
       ]
      ]
     }
    ],
    "explanation": "같은 이벤트(E005)에 apple은 N, banana는 Y이므로 이벤트번호만으로 당첨여부가 결정되지 않는다. (p.17)",
    "concept": "N-05",
    "id": "0308884af9"
   },
   {
    "type": "tf",
    "prompt": "조인 속성은 이름이 같아야 하지만 도메인은 달라도 된다.",
    "answer": false,
    "explanation": "조인 속성의 이름은 달라도 되지만 도메인은 반드시 같아야 하며, 일반적으로 외래키를 조인 속성으로 사용한다. (p.74)",
    "concept": "S1-22",
    "id": "cf6aa179a8"
   },
   {
    "type": "code",
    "prompt": "2019년 3월 15일에 제품을 주문한 고객의 고객이름을 EXISTS로 검색하세요.",
    "answer": "SELECT 고객이름 FROM 고객 WHERE EXISTS (SELECT * FROM 주문 WHERE 주문일자 = '2019-03-15' AND 주문.주문고객 = 고객.고객아이디);",
    "setup": "sales",
    "explanation": "EXISTS는 하위 질의 결과가 존재하면 참이다(예제 7-45). (p.87)",
    "concept": "S1-25",
    "id": "68f3f6bed6"
   },
   {
    "type": "mcq",
    "prompt": "뷰에 INSERT 문을 실행하면 실제로 어떤 일이 일어나는가?",
    "choices": [
     "뷰에는 어떤 경우에도 삽입할 수 없다",
     "기본 테이블에 삽입이 수행되어 기본 테이블이 변경된다",
     "새 기본 테이블이 자동 생성된다",
     "뷰에만 데이터가 추가되고 기본 테이블은 그대로다"
    ],
    "answer": 1,
    "explanation": "뷰에 대한 삽입·수정·삭제는 실제로 기본 테이블에 수행되므로 결과적으로 기본 테이블이 변경된다. (p.10)",
    "concept": "V-06",
    "id": "c40d197a1d"
   },
   {
    "type": "predict",
    "prompt": "즉시 갱신 로그에서 2번 기록 직후 장애가 나 undo(T1)을 수행하면 A의 값은?",
    "choices": [
     "A = 4000",
     "A = 0",
     "A = 5000",
     "A = 1000"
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
    "explanation": "undo는 로그의 이전 값(old_value)으로 되돌리므로 <T1, A, 5000, 4000>에서 A는 5000이 된다. (p.40)",
    "concept": "R-16",
    "id": "85d0ec00fa"
   },
   {
    "type": "predict",
    "prompt": "아래 질의는 고객아이디마다 서로 다른 고객이름의 수를 센다. 실행 결과와 그 의미로 옳은 것은?",
    "code": "SELECT 고객아이디, COUNT(DISTINCT 고객이름) AS 이름수 FROM 이벤트참여 GROUP BY 고객아이디;",
    "lang": "sql",
    "choices": [
     "고객아이디 | 이름수\napple | 8",
     "고객아이디 | 이름수\napple | 0\nbanana | 0\ncarrot | 0\norange | 0",
     "고객아이디 | 이름수\napple | 3\nbanana | 2\ncarrot | 2\norange | 1",
     "고객아이디 | 이름수\napple | 1\nbanana | 1\ncarrot | 1\norange | 1"
    ],
    "answer": 3,
    "tables": [
     {
      "name": "이벤트참여 (기본키: 고객아이디+이벤트번호)",
      "headers": [
       "고객아이디",
       "이벤트번호",
       "당첨여부",
       "고객이름",
       "등급"
      ],
      "rows": [
       [
        "apple",
        "E001",
        "Y",
        "정소화",
        "gold"
       ],
       [
        "apple",
        "E005",
        "N",
        "정소화",
        "gold"
       ],
       [
        "apple",
        "E010",
        "Y",
        "정소화",
        "gold"
       ],
       [
        "banana",
        "E002",
        "N",
        "김선우",
        "vip"
       ],
       [
        "banana",
        "E005",
        "Y",
        "김선우",
        "vip"
       ],
       [
        "carrot",
        "E003",
        "Y",
        "고명석",
        "gold"
       ],
       [
        "carrot",
        "E007",
        "Y",
        "고명석",
        "gold"
       ],
       [
        "orange",
        "E004",
        "N",
        "김용욱",
        "silver"
       ]
      ]
     }
    ],
    "explanation": "고객아이디 하나에 고객이름이 항상 하나이므로 고객아이디 → 고객이름이 성립함을 보여 준다(단, 판단은 속성 의미 기준). (p.14)",
    "concept": "N-05",
    "id": "eaa49469a3"
   },
   {
    "type": "order",
    "prompt": "사용자가 뷰를 검색할 때의 처리 과정을 순서대로 배열하세요.",
    "lines": [
     "사용자가 뷰에 대한 SELECT 문을 실행한다",
     "DBMS가 뷰 정의를 이용해 기본 테이블에 대한 SELECT 문으로 변환한다",
     "기본 테이블에서 검색이 수행된다",
     "검색 결과가 테이블 형태로 반환된다"
    ],
    "lang": "text",
    "explanation": "뷰에 대한 SELECT 문은 내부적으로 기본 테이블에 대한 SELECT 문으로 변환되어 수행된다. (p.9)",
    "concept": "V-05",
    "id": "fe8b5ce9f5"
   },
   {
    "type": "mcq",
    "prompt": "계좌이체 트랜잭션이 commit된 직후 시스템 장애가 발생했다. 재시작 후에도 이체 결과가 남아 있어야 한다는 특성은?",
    "choices": [
     "지속성",
     "원자성",
     "일관성",
     "격리성"
    ],
    "answer": 0,
    "explanation": "완료된 트랜잭션의 결과가 장애 후에도 영구적으로 유지되어야 하는 것은 지속성이다. (p.15)",
    "concept": "R-05",
    "id": "d80f337a04"
   },
   {
    "type": "code",
    "prompt": "주문 테이블에서 각 주문고객이 주문한 제품의 총주문수량을 주문제품별로 검색하세요. (주문제품, 주문고객, 총주문수량)",
    "answer": "SELECT 주문제품, 주문고객, SUM(수량) AS 총주문수량 FROM 주문 GROUP BY 주문제품, 주문고객;",
    "setup": "sales",
    "explanation": "SELECT 절의 집계 함수 외 속성은 모두 GROUP BY 절에 있어야 한다(예제 7-36). (p.73)",
    "concept": "S1-20",
    "id": "5fea14ef07"
   },
   {
    "type": "order",
    "prompt": "나이가 30세 이상인 고객이 주문한 제품의 주문제품과 주문일자를 별명을 써서 검색하는 문장을 배열하세요.",
    "lines": [
     "SELECT o.주문제품, o.주문일자",
     "FROM 고객 c, 주문 o",
     "WHERE c.나이 >= 30 AND o.주문고객 = c.고객아이디;"
    ],
    "lang": "sql",
    "explanation": "FROM 절에서 테이블 별명을 정하고 WHERE 절에 검색 조건과 조인 조건을 함께 쓴다. (p.78)",
    "concept": "S1-22",
    "id": "7b7e2e829e"
   },
   {
    "type": "mcq",
    "prompt": "컬럼 기반 데이터베이스의 컬럼 패밀리에 대한 설명으로 옳은 것은?",
    "choices": [
     "키 하나에 값 하나만 저장하는 쌍이다",
     "JSON 형태의 계층적 문서다",
     "노드 사이의 관계를 표현하는 간선이다",
     "관련 있는 컬럼 값들을 모아 구성하며 관계 모델의 테이블과 유사하지만 스키마가 없다"
    ],
    "answer": 3,
    "explanation": "컬럼 패밀리는 관련 컬럼 값들의 모음으로 테이블과 유사하지만 스키마가 없어 다양한 형태를 저장한다. (p.15)",
    "concept": "M-10",
    "id": "6a9067a420"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: {\"x\" : function() { /* ... */ }}처럼 자바스크립트 코드를 포함하는 데이터형은 ___이다.",
    "answer": "코드",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "code"
    ],
    "explanation": "코드형은 도큐먼트에 자바스크립트 코드를 포함한다. (p.14)",
    "concept": "H-13",
    "id": "b38b4f13c8"
   },
   {
    "type": "essay",
    "prompt": "완전 함수 종속과 부분 함수 종속의 차이를 이벤트참여 릴레이션의 예로 설명하세요.",
    "answer": "완전 함수 종속은 Y가 X 전체에 종속되고 X의 일부분에는 종속되지 않는 경우로, 당첨여부는 {고객아이디, 이벤트번호} 전체에 의해서만 결정된다. 부분 함수 종속은 Y가 X의 일부분에도 종속되는 경우로, 고객이름은 {고객아이디, 이벤트번호}의 일부인 고객아이디만으로 결정된다.",
    "keywords": [
     "전체",
     "일부",
     "당첨여부",
     "고객이름"
    ],
    "explanation": "완전 함수 종속은 결정자 전체에, 부분 함수 종속은 결정자 일부에 종속된다. (p.19)",
    "concept": "N-08",
    "id": "ffba6320df"
   },
   {
    "type": "tf",
    "prompt": "3NF를 만족하는 릴레이션은 모두 BCNF를 만족한다.",
    "answer": false,
    "explanation": "BCNF 릴레이션은 모두 3NF지만, 3NF 릴레이션이 모두 BCNF인 것은 아니다(예: 강좌신청). (p.45)",
    "concept": "N-16",
    "id": "cf09899f74"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 제품명 FROM 제품 WHERE 제품번호 NOT IN (SELECT 주문제품 FROM 주문);",
    "lang": "sql",
    "choices": [
     "제품명\n(0행)",
     "제품명\n얼큰라면\n달콤비스킷",
     "제품명\n얼큰라면\n달콤비스킷\n맛난초콜릿",
     "제품명\n그냥만두\n통통우동"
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
    "explanation": "하위 질의문 결과(p01, p02, p03, p04, p06)에 없는 제품번호는 p05, p07이므로 얼큰라면, 달콤비스킷이 검색된다. (p.85)",
    "concept": "S1-24",
    "id": "e5bc5d563b"
   },
   {
    "type": "mcq",
    "prompt": "장애로 수행이 중단된 트랜잭션이 rollback 연산을 완료한 상태는?",
    "choices": [
     "철회(aborted)",
     "실패(failed)",
     "완료(committed)",
     "부분 완료(partially committed)"
    ],
    "answer": 0,
    "explanation": "실패는 장애로 수행이 중단된 상태, 철회는 rollback을 완료해 수행 전 상태로 되돌리고 종료한 상태다. (p.22)",
    "concept": "R-08",
    "id": "ff1de22810"
   },
   {
    "type": "tf",
    "prompt": "이진 데이터형은 임의의 바이트 문자열이며 쉘에서 조작할 수 없다.",
    "answer": true,
    "explanation": "이진 데이터는 임의의 바이트 문자열이며 조작이 불가능하다. (p.14)",
    "concept": "H-13",
    "id": "eb9828f705"
   },
   {
    "type": "code",
    "prompt": "고객 테이블의 등급과 적립금 속성에 대한 수정 권한을 Park에게 부여하세요.",
    "answer": "GRANT UPDATE(등급, 적립금) ON 고객 TO Park;",
    "grading": "text",
    "acceptableAnswers": [
     "GRANT UPDATE(적립금, 등급) ON 고객 TO Park;"
    ],
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "일부 속성에 대한 UPDATE 권한이다(예제 11-3). (p.13)",
    "concept": "G-06",
    "id": "b55e02aeb0"
   },
   {
    "type": "tf",
    "prompt": "NoSQL이라는 용어는 1998년 카를로 스트로찌가 표준 SQL을 사용하지 않는 경량 관계형 DB를 공개하며 처음 사용했다.",
    "answer": true,
    "explanation": "1998년 처음 사용되었고, 2009년 Johan Oskarsson이 대규모 분산 데이터 저장소 논의에서 현재 의미로 사용했다. (p.4)",
    "concept": "M-01",
    "id": "f601916bea"
   },
   {
    "type": "mcq",
    "prompt": "Kim이 고객 테이블의 검색·삽입·삭제 권한을 Hong, Park, Lee에게 모두 부여하려 한다. 역할 없이 GRANT 문을 권한별·사용자별로 하나씩 쓰면 몇 개가 필요한가?",
    "choices": [
     "3개",
     "9개",
     "1개",
     "6개"
    ],
    "answer": 1,
    "explanation": "권한 3개 × 사용자 3명 = 9개의 GRANT 문이 필요해 번거로우므로 역할을 이용한다. (p.21)",
    "concept": "G-10",
    "id": "e396556c16"
   },
   {
    "type": "essay",
    "prompt": "관계 데이터베이스와 NoSQL을 처리 데이터, 스키마, 일관성, 검색 기능 측면에서 비교하세요.",
    "answer": "관계 DB는 정형 데이터를 처리하고 미리 정해진 스키마가 있으며 트랜잭션으로 일관성 유지를 보장하고 조인 등 복잡한 검색 기능을 제공한다. NoSQL은 정형·비정형(반정형 포함) 데이터를 처리하고 스키마가 없거나 변경이 자유로우며 트랜잭션을 지원하지 않아 일관성 유지 보장이 어렵고 단순한 검색 기능을 제공한다.",
    "keywords": [
     "정형",
     "비정형",
     "스키마",
     "일관성|트랜잭션",
     "조인|복잡한"
    ],
    "explanation": "두 DB는 데이터·스키마·일관성·검색 기능이 다르다. (p.8)",
    "concept": "M-05",
    "id": "c0b35c5ab7"
   },
   {
    "type": "order",
    "prompt": "1NF 이벤트참여(고객아이디, 이벤트번호, 당첨여부, 등급, 할인율)를 2NF로 정규화하는 과정을 순서대로 배열하세요.",
    "lines": [
     "기본키 {고객아이디, 이벤트번호}와 함수 종속을 확인한다",
     "기본키 일부인 고객아이디에 종속된 등급·할인율(부분 함수 종속)을 찾는다",
     "고객(고객아이디, 등급, 할인율)과 이벤트참여(고객아이디, 이벤트번호, 당첨여부)로 분해한다",
     "두 릴레이션을 자연 조인하면 원래 릴레이션이 복원되는지 확인한다"
    ],
    "lang": "text",
    "explanation": "부분 함수 종속을 찾아 별도 릴레이션으로 분리하고, 무손실 분해인지 확인한다. (p.34)",
    "concept": "N-13",
    "id": "200994ee84"
   },
   {
    "type": "predict",
    "prompt": "Kim: GRANT SELECT ON 고객 TO Hong WITH GRANT OPTION; → Hong: GRANT SELECT ON 고객 TO Park; 이후 Kim이 아래 문장을 실행한 결과는?",
    "choices": [
     "취소가 거부된다",
     "Park의 권한만 취소된다",
     "Hong의 권한만 취소된다",
     "Hong과 Park의 검색 권한이 모두 취소된다"
    ],
    "answer": 3,
    "code": "REVOKE SELECT ON 고객 FROM Hong CASCADE;",
    "lang": "sql",
    "explanation": "CASCADE는 Hong이 다른 사용자에게 부여한 검색 권한도 함께 취소한다(예제 11-7). (p.17)",
    "concept": "G-08",
    "id": "724c1ade47"
   },
   {
    "type": "mcq",
    "prompt": "나이가 아직 입력되지 않은 고객을 찾는 올바른 조건은?",
    "choices": [
     "WHERE 나이 = NULL",
     "WHERE 나이 = ''",
     "WHERE 나이 IS NULL",
     "WHERE 나이 = 0"
    ],
    "answer": 2,
    "explanation": "널 값은 IS NULL로 비교한다. = NULL처럼 다른 값과 크기를 비교하면 결과가 모두 거짓이 된다. (p.53)",
    "concept": "S1-17",
    "id": "e61a5353ef"
   },
   {
    "type": "order",
    "prompt": "성호 계좌(X)에서 은경 계좌(Y)로 5,000원을 이체하는 트랜잭션의 연산을 순서대로 배열하세요.",
    "lines": [
     "read(X)",
     "X = X - 5000",
     "write(X)",
     "read(Y)",
     "Y = Y + 5000",
     "write(Y)"
    ],
    "lang": "text",
    "explanation": "변수로 읽고(read), 계산하고, 버퍼에 기록(write)하는 순서다(그림 10-19). (p.29)",
    "concept": "R-11",
    "id": "cd6854064d"
   }
  ],
  [
   {
    "type": "code",
    "prompt": "정소화 고객이 주문한 내역을 주문 테이블에서 삭제하세요.",
    "answer": "DELETE FROM 주문 WHERE 주문고객 IN (SELECT 고객아이디 FROM 고객 WHERE 고객이름 = '정소화');",
    "setup": "sales",
    "check": "SELECT * FROM 주문;",
    "placeholder": "DELETE ...",
    "explanation": "부속 질의문으로 삭제 대상을 정한다(예제 7-53). (p.102)",
    "concept": "S1-29",
    "id": "0bf025908b"
   },
   {
    "type": "mcq",
    "prompt": "판매 DB의 주문 테이블(예제 7-3)에서 외래키로 정의된 속성 쌍은?",
    "choices": [
     "주문번호 → 고객(고객아이디), 주문제품 → 제품(제품번호)",
     "주문고객 → 제품(제품번호), 주문제품 → 고객(고객아이디)",
     "배송지 → 고객(고객아이디)",
     "주문고객 → 고객(고객아이디), 주문제품 → 제품(제품번호)"
    ],
    "answer": 3,
    "explanation": "주문 테이블은 주문고객이 고객의 고객아이디를, 주문제품이 제품의 제품번호를 참조한다. (p.21)",
    "concept": "S1-08",
    "id": "bcc0e94c94"
   },
   {
    "type": "fill",
    "prompt": "부서 투플이 삭제되면 그 부서 소속 사원 투플도 함께 삭제되도록 빈칸을 채우세요.",
    "answer": "CASCADE",
    "lang": "sql",
    "ignoreCase": true,
    "code": "FOREIGN KEY(소속부서) REFERENCES 부서(부서번호)\n  ON DELETE ___",
    "explanation": "CASCADE는 참조되는 투플이 삭제되면 관련 투플도 함께 삭제한다. (p.16)",
    "concept": "S1-06",
    "id": "d46d4d23d2"
   },
   {
    "type": "tf",
    "prompt": "철회된 트랜잭션은 상황에 따라 다시 수행되거나 폐기된다.",
    "answer": true,
    "explanation": "철회된 트랜잭션은 상황에 따라 재수행되거나 폐기된다. (p.22)",
    "concept": "R-08",
    "id": "d1b7769f0e"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 1NF 릴레이션에서 ___ 함수 종속을 제거하면 2NF가 된다.",
    "answer": "부분",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "1NF → 2NF는 부분 함수 종속을 제거해 모든 속성이 기본키에 완전 함수 종속되도록 하는 단계다. (p.32)",
    "concept": "N-13",
    "id": "cc29b57360"
   },
   {
    "type": "order",
    "prompt": "포함 범위가 넓은 것부터 좁은 것 순으로 배열하세요.",
    "lines": [
     "비정규형",
     "1NF",
     "2NF",
     "3NF",
     "BCNF",
     "4NF",
     "5NF"
    ],
    "lang": "text",
    "explanation": "비정규형 ⊃ 1NF ⊃ 2NF ⊃ 3NF ⊃ BCNF ⊃ 4NF ⊃ 5NF의 포함 관계다. (p.24)",
    "concept": "N-11",
    "id": "77fd7b187e"
   },
   {
    "type": "code",
    "prompt": "수량이 10개 이상인 주문의 주문고객, 주문제품, 수량, 주문일자를 검색하세요. 주문제품 기준 오름차순, 주문제품이 같으면 수량 기준 내림차순으로 정렬합니다.",
    "answer": "SELECT 주문고객, 주문제품, 수량, 주문일자 FROM 주문 WHERE 수량 >= 10 ORDER BY 주문제품 ASC, 수량 DESC;",
    "setup": "sales",
    "explanation": "여러 정렬 기준은 ORDER BY에 차례대로 쓴다(예제 7-27). 행 순서까지 비교한다. (p.57)",
    "concept": "S1-18",
    "id": "26a4f27014"
   },
   {
    "type": "tf",
    "prompt": "deleteOne과 deleteMany는 필터 도큐먼트로 삭제 조건을 지정한다.",
    "answer": true,
    "explanation": "필터 도큐먼트로 삭제할 도큐먼트의 조건을 지정한다. (p.11)",
    "concept": "H-09",
    "id": "e1398fad1e"
   },
   {
    "type": "mcq",
    "prompt": "SELECT * FROM 우수고객 WHERE 나이 >= 25; 를 실행할 때 일어나는 일로 옳은 것은?",
    "choices": [
     "고객 테이블에 대해 등급 = 'vip'이고 나이 >= 25인 투플을 찾는 SELECT로 변환되어 수행된다",
     "우수고객 뷰에 저장된 데이터 사본만 검색한다",
     "고객 테이블에 새 투플이 삽입된다",
     "뷰는 WHERE 절을 쓸 수 없어 오류가 난다"
    ],
    "answer": 0,
    "explanation": "뷰에 대한 검색은 기본 테이블에 대한 검색으로 변환되어 수행된다(예제 7-57). (p.9)",
    "concept": "V-05",
    "id": "d75fc86002"
   },
   {
    "type": "tf",
    "prompt": "지연 갱신 회복 기법에서는 undo 연산이 필요 없고 redo 연산만 사용한다.",
    "answer": true,
    "explanation": "수행 중 장애 시 로그만 버리면 DB가 원래 상태이므로 undo가 필요 없다. (p.41)",
    "concept": "R-17",
    "id": "ea9110ffeb"
   },
   {
    "type": "order",
    "prompt": "고명석 고객이 주문한 제품의 제품명을 검색하는 3개 테이블 조인 문장을 배열하세요.",
    "lines": [
     "SELECT 제품.제품명",
     "FROM 고객, 제품, 주문",
     "WHERE 고객.고객이름 = '고명석'",
     "AND 고객.고객아이디 = 주문.주문고객 AND 제품.제품번호 = 주문.주문제품;"
    ],
    "lang": "sql",
    "explanation": "세 테이블을 FROM에 모두 쓰고 WHERE에 검색 조건과 조인 조건 두 개를 AND로 연결한다(예제 7-39). (p.79)",
    "concept": "S1-22",
    "id": "04714c4e83"
   },
   {
    "type": "mcq",
    "prompt": "LIKE '__한%' 가 찾는 문자열은?",
    "choices": [
     "'한'으로 끝나는 3자 문자열",
     "'한'이 두 번 들어간 문자열",
     "'한'으로 시작하는 문자열",
     "세 번째 글자가 '한'인 문자열"
    ],
    "answer": 3,
    "explanation": "_는 한 개의 문자, %는 0개 이상의 문자를 뜻하므로 앞의 두 글자 뒤 세 번째가 한인 문자열이다. (p.50)",
    "concept": "S1-16",
    "id": "df7bfca35e"
   },
   {
    "type": "tf",
    "prompt": "몽고DB는 스키마가 없으므로 컬렉션으로 도큐먼트를 그룹 관리할 필요가 전혀 없다.",
    "answer": false,
    "explanation": "다른 역할의 도큐먼트를 구분하고 컬렉션별 조회가 더 빠르기 때문에 컬렉션 그룹 관리가 필요하다. (p.29)",
    "concept": "M-15",
    "id": "76065bd3d3"
   },
   {
    "type": "mcq",
    "prompt": "1NF 이벤트참여(고객아이디, 이벤트번호, 당첨여부, 등급, 할인율)에서 이상 현상이 생기는 근본 원인은? (FD: 고객아이디 → 등급, 고객아이디 → 할인율, 등급 → 할인율, {고객아이디, 이벤트번호} → 당첨여부)",
    "choices": [
     "모든 결정자가 후보키이기 때문",
     "당첨여부가 기본키에 완전 함수 종속되기 때문",
     "속성 값이 원자 값이 아니기 때문",
     "등급과 할인율이 기본키의 일부인 고객아이디에 부분 함수 종속되기 때문"
    ],
    "answer": 3,
    "tables": [
     {
      "name": "이벤트참여 (1NF, 기본키: 고객아이디+이벤트번호)",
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
        "E001",
        "Y",
        "gold",
        "10%"
       ],
       [
        "apple",
        "E005",
        "N",
        "gold",
        "10%"
       ],
       [
        "apple",
        "E010",
        "Y",
        "gold",
        "10%"
       ],
       [
        "banana",
        "E002",
        "N",
        "vip",
        "20%"
       ],
       [
        "banana",
        "E005",
        "Y",
        "vip",
        "20%"
       ],
       [
        "carrot",
        "E003",
        "Y",
        "gold",
        "10%"
       ],
       [
        "carrot",
        "E007",
        "Y",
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
    "explanation": "기본키 {고객아이디, 이벤트번호}에 완전 함수 종속되지 못한 등급·할인율 때문에 이상 현상이 생긴다. (p.31)",
    "concept": "N-13",
    "id": "83f55344c8"
   },
   {
    "type": "predict",
    "prompt": "아래 2단계 로킹 스케줄 실행 후 X, Y 값은?",
    "choices": [
     "X = 2000, Y = 2500",
     "X = 2000, Y = 2000",
     "X = 2500, Y = 2500",
     "X = 4000, Y = 1500"
    ],
    "answer": 1,
    "tables": [
     {
      "name": "2단계 로킹 스케줄 (초기 X=3000, Y=3000)",
      "headers": [
       "T1",
       "T2"
      ],
      "rows": [
       [
        "lock(X); read(X); X = X + 1000; write(X); lock(Y); unlock(X)",
        ""
       ],
       [
        "",
        "lock(X); read(X); X = X * 0.5; write(X)"
       ],
       [
        "read(Y); Y = Y + 1000; write(Y); unlock(Y)",
        ""
       ],
       [
        "",
        "lock(Y); unlock(X); read(Y); Y = Y * 0.5; write(Y); unlock(Y)"
       ]
      ]
     }
    ],
    "explanation": "2단계 로킹 규약을 지키면 T1→T2 직렬 스케줄과 같은 결과(X=2000, Y=2000)가 보장된다. (p.71)",
    "concept": "R-28",
    "id": "166038c0c9"
   },
   {
    "type": "predict",
    "prompt": "쉘에서 다음을 실행한 결과는?",
    "choices": [
     "120",
     "24",
     "5",
     "720"
    ],
    "answer": 0,
    "code": "> function factorial(n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n  }\n> factorial(5);",
    "lang": "javascript",
    "explanation": "5 × 4 × 3 × 2 × 1 = 120이다. (p.5)",
    "concept": "H-02",
    "id": "fd6e793d46"
   },
   {
    "type": "essay",
    "prompt": "제품1(제품번호, 재고량, 제조업체) 뷰에는 삽입이 성공하지만 제품2(제품명, 재고량, 제조업체) 뷰에는 삽입이 실패한다. 그 이유를 설명하세요.",
    "answer": "뷰에 대한 삽입은 실제로 기본 테이블인 제품 테이블에 수행된다. 제품1은 기본키인 제품번호를 포함하므로 제품명·단가만 널로 채워져 삽입된다. 제품2는 기본키인 제품번호를 포함하지 않아 새 투플의 제품번호가 널이 되므로 기본키 제약을 위반해 삽입이 실패한다.",
    "keywords": [
     "기본 테이블",
     "기본키",
     "제품번호",
     "널|NULL"
    ],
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
    "explanation": "기본키를 포함하지 않은 뷰는 삽입 시 기본키가 널이 되어 실패한다. (p.15)",
    "concept": "V-07",
    "id": "adfeaf2e92"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB의 예약된 데이터베이스 중 사용자 접근 제어에 사용되는 것은?",
    "choices": [
     "admin",
     "local",
     "config",
     "test"
    ],
    "answer": 0,
    "explanation": "admin은 사용자 접근 제어, local은 단일 서버 시스템 데이터, config는 클러스터의 샤드 정보 저장에 쓰인다. (p.33)",
    "concept": "M-17",
    "id": "d9a3c377a3"
   },
   {
    "type": "code",
    "prompt": "주문 테이블에 대한 삭제 권한을 Hong에게 부여하되, Hong이 다른 사용자에게도 부여할 수 있게 하세요.",
    "answer": "GRANT DELETE ON 주문 TO Hong WITH GRANT OPTION;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "WITH GRANT OPTION을 붙인다. (p.11)",
    "concept": "G-05",
    "id": "71a1823ba2"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB 쉘에서 숫자형은 기본적으로 어떤 형식을 기반으로 하는가?",
    "choices": [
     "고정 소수점 10진수",
     "64비트 부동소수점 수",
     "32비트 정수",
     "문자열"
    ],
    "answer": 1,
    "explanation": "몽고DB 숫자형은 64비트 부동소수점 수를 기반으로 한다. (p.12)",
    "concept": "H-11",
    "id": "a4a5212feb"
   },
   {
    "type": "mcq",
    "prompt": "2NF 고객(고객아이디, 등급, 할인율)에 존재하는 이행적 함수 종속은?",
    "choices": [
     "등급 → 고객아이디 → 할인율",
     "할인율 → 등급 → 고객아이디",
     "고객아이디 → 할인율 → 등급",
     "고객아이디 → 등급 → 할인율"
    ],
    "answer": 3,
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
     }
    ],
    "explanation": "고객아이디가 등급을 결정하고 등급이 할인율을 결정하므로 할인율은 고객아이디에 이행적으로 종속된다. (p.42)",
    "concept": "N-14",
    "id": "da9fb1e574"
   },
   {
    "type": "mcq",
    "prompt": "A가 B에게, B가 C에게 같은 권한을 부여한 상태에서 A가 B의 권한을 CASCADE로 취소하면?",
    "choices": [
     "B의 권한만 취소되고 C는 유지된다",
     "B와 C가 받은 권한이 연쇄적으로 함께 취소된다",
     "A의 권한도 함께 취소된다",
     "B가 C에게 부여했으므로 취소가 거부된다"
    ],
    "answer": 1,
    "explanation": "CASCADE는 B뿐 아니라 B가 C에게 부여한 권한도 연쇄적으로 취소한다. (p.15)",
    "concept": "G-08",
    "id": "a5608dbf93"
   },
   {
    "type": "tf",
    "prompt": "즉시 갱신 회복 기법에서는 undo 연산이 필요 없다.",
    "answer": false,
    "explanation": "즉시 갱신은 완료 전 장애 시 undo, 완료 후 장애 시 redo를 실행한다. (p.38)",
    "concept": "R-15",
    "id": "da9a2fe752"
   },
   {
    "type": "essay",
    "prompt": "역할(role)을 사용하는 이유를 설명하세요. (기출 9번)",
    "answer": "여러 사용자에게 동일한 권한들을 부여하고 취소하는 작업을 편리하게 하기 위해서다. 여러 권한을 역할에 미리 넣어 두고 역할을 부여하면 한 번에 여러 권한이 부여되고, 역할을 취소하면 한 번에 취소된다. 또 역할에 새 권한을 추가하거나 취소하면 그 역할을 부여 받은 모든 사용자에게 변화가 그대로 전달되므로 권한 관리가 쉬워진다.",
    "keywords": [
     "편리|편의",
     "한 번에",
     "관리",
     "전달|모든 사용자"
    ],
    "explanation": "역할은 권한 부여·취소의 편의성과 관리 용이성 때문에 사용한다. (p.22)",
    "concept": "G-10",
    "id": "db5b7efb60"
   },
   {
    "type": "essay",
    "prompt": "연쇄 복귀 문제를 아래 스케줄을 예로 설명하세요.",
    "answer": "T1이 X를 4000으로 변경한 뒤, 완료되지 않은 상태에서 T2가 그 X를 읽어 2000으로 변경하고 완료했다. 이후 T1이 Y를 읽다가 장애로 rollback하면 T1이 변경한 X를 사용한 T2도 연쇄적으로 rollback해야 하지만, T2는 이미 완료된 트랜잭션이므로 rollback할 수 없는 문제가 생긴다.",
    "keywords": [
     "rollback",
     "연쇄",
     "이미 완료|완료된",
     "T2"
    ],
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
    "explanation": "연쇄 복귀는 rollback한 트랜잭션의 데이터를 사용한 트랜잭션까지 rollback해야 하는 문제다. (p.54)",
    "concept": "R-23",
    "id": "41154ca5ec"
   }
  ],
  [
   {
    "type": "predict",
    "prompt": "다음을 실행했을 때 첫 줄(use video)의 출력은?",
    "choices": [
     "video",
     "switched to db video",
     "test",
     "OK"
    ],
    "answer": 1,
    "code": "> use video",
    "lang": "javascript",
    "explanation": "use video를 실행하면 switched to db video가 출력된다. (p.6)",
    "concept": "H-03",
    "id": "49e6b1cea6"
   },
   {
    "type": "predict",
    "prompt": "제품1 뷰에 삽입한 뒤 실행 결과는?",
    "code": "INSERT INTO 제품1 VALUES ('p08', 1000, '신선식품');\n-- 실행 후\nSELECT COUNT(*) FROM 제품1;",
    "lang": "sql",
    "choices": [
     "COUNT(*)\n1",
     "COUNT(*)\n8",
     "오류: 뷰는 검색만 가능",
     "COUNT(*)\n7"
    ],
    "answer": 1,
    "explanation": "뷰를 통한 삽입은 기본 테이블에 반영되고 뷰는 기본 테이블을 기반으로 하므로 제품1의 행이 8개가 된다. (p.13)",
    "concept": "V-06",
    "id": "ac0b1be746"
   },
   {
    "type": "predict",
    "prompt": "지연 갱신 로그에서 4번 기록 직후 장애가 발생했다. 회복 후 데이터베이스 값은?",
    "choices": [
     "A = 4000, B = 1000, C = 3000, D = 0",
     "A = 5000, B = 0, C = 3000, D = 0",
     "A = 4000, B = 1000, C = 1000, D = 2000",
     "A = 4000, B = 0, C = 3000, D = 0"
    ],
    "answer": 0,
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
    "explanation": "commit된 T1만 redo되어 A=4000, B=1000이 되고 T2는 시작 전이므로 C, D는 그대로다. (p.42)",
    "concept": "R-17",
    "id": "4ce9460245"
   },
   {
    "type": "mcq",
    "prompt": "DROP TABLE 고객; 이 실행되지 않는 이유로 가장 적절한 것은?",
    "choices": [
     "주문 테이블이 고객 테이블을 외래키로 참조하고 있기 때문",
     "고객 테이블에 널 값이 있기 때문",
     "고객 테이블에 기본키가 있기 때문",
     "DROP TABLE은 DML이라 권한이 없기 때문"
    ],
    "answer": 0,
    "explanation": "삭제할 테이블을 참조하는 테이블이 있으면 삭제되지 않으므로 관련 외래키 제약조건을 먼저 삭제해야 한다. (p.27)",
    "concept": "S1-11",
    "id": "c68fba194a"
   },
   {
    "type": "mcq",
    "prompt": "접근이 허락된 사용자가 권한 내에서 데이터베이스를 사용하는 동안 무결성을 유지하도록 제약조건을 정의하고 통제하는 보안은?",
    "choices": [
     "물리적 환경에 대한 보안",
     "암호화를 통한 보안",
     "권한 관리를 통한 보안",
     "운영 관리를 통한 보안"
    ],
    "answer": 3,
    "explanation": "운영 관리를 통한 보안은 권한이 있는 사용자로부터 데이터 무결성을 보호한다. (p.4)",
    "concept": "G-01",
    "id": "b0202e98a1"
   },
   {
    "type": "mcq",
    "prompt": "트랜잭션의 마지막 연산이 실행을 끝낸 직후의 상태는?",
    "choices": [
     "부분 완료(partially committed)",
     "철회(aborted)",
     "완료(committed)",
     "활동(active)"
    ],
    "answer": 0,
    "explanation": "부분 완료는 마지막 연산이 실행을 끝낸 직후로, 아직 commit 전이다. (p.21)",
    "concept": "R-08",
    "id": "badac7c9aa"
   },
   {
    "type": "mcq",
    "prompt": "이벤트참여 릴레이션에 이벤트에 참여하지 않은 신규 고객 melon(성원용, gold)을 삽입할 수 없는 이유는?",
    "choices": [
     "당첨여부가 기본키이기 때문",
     "고객이름 성원용이 이미 존재하기 때문",
     "이벤트번호가 기본키의 일부라 널 값을 넣을 수 없기 때문",
     "등급 gold가 이미 존재하기 때문"
    ],
    "answer": 2,
    "tables": [
     {
      "name": "이벤트참여 (기본키: 고객아이디+이벤트번호)",
      "headers": [
       "고객아이디",
       "이벤트번호",
       "당첨여부",
       "고객이름",
       "등급"
      ],
      "rows": [
       [
        "apple",
        "E001",
        "Y",
        "정소화",
        "gold"
       ],
       [
        "apple",
        "E005",
        "N",
        "정소화",
        "gold"
       ],
       [
        "apple",
        "E010",
        "Y",
        "정소화",
        "gold"
       ],
       [
        "banana",
        "E002",
        "N",
        "김선우",
        "vip"
       ],
       [
        "banana",
        "E005",
        "Y",
        "김선우",
        "vip"
       ],
       [
        "carrot",
        "E003",
        "Y",
        "고명석",
        "gold"
       ],
       [
        "carrot",
        "E007",
        "Y",
        "고명석",
        "gold"
       ],
       [
        "orange",
        "E004",
        "N",
        "김용욱",
        "silver"
       ]
      ]
     }
    ],
    "explanation": "기본키 {고객아이디, 이벤트번호}의 일부인 이벤트번호에 널 값을 넣을 수 없어 삽입 이상이 발생한다. (p.7)",
    "concept": "N-02",
    "id": "c2d7c3cf64"
   },
   {
    "type": "code",
    "prompt": "주문 테이블의 배송지 속성을 삭제하세요. (기출 3번 유형)",
    "answer": "ALTER TABLE 주문 DROP COLUMN 배송지;",
    "setup": "sales",
    "check": "SELECT * FROM 주문;",
    "placeholder": "ALTER TABLE ...",
    "explanation": "속성 삭제는 ALTER TABLE ... DROP COLUMN 속성; 이다(예제 7-6). (p.24)",
    "concept": "S1-09",
    "id": "05421ebf15"
   },
   {
    "type": "mcq",
    "prompt": "2단계 로킹 규약을 도입한 목적은?",
    "choices": [
     "교착 상태를 완전히 없애기 위해",
     "로그 크기를 줄이기 위해",
     "기본 로킹 규약만으로는 보장되지 않는 직렬 가능성을 보장하기 위해",
     "로킹 단위를 키우기 위해"
    ],
    "answer": 2,
    "explanation": "2단계 로킹 규약은 lock과 unlock 수행 시점에 규약을 추가해 직렬 가능성을 보장한다. (p.70)",
    "concept": "R-28",
    "id": "f642f0640c"
   },
   {
    "type": "order",
    "prompt": "2019년 3월 15일에 주문한 고객의 이름을 EXISTS로 검색하는 문장을 배열하세요.",
    "lines": [
     "SELECT 고객이름",
     "FROM 고객",
     "WHERE EXISTS (",
     "SELECT * FROM 주문",
     "WHERE 주문일자 = '2019-03-15' AND 주문.주문고객 = 고객.고객아이디);"
    ],
    "lang": "sql",
    "explanation": "EXISTS의 하위 질의문은 주 질의문의 고객 테이블과 연결 조건을 포함한다(예제 7-45). (p.87)",
    "concept": "S1-25",
    "id": "ba0d5369fa"
   },
   {
    "type": "predict",
    "prompt": "다음 컬렉션 이름 중 사용할 수 없는 것은?",
    "choices": [
     "blog.authors",
     "blog.post",
     "system.logs",
     "reviews"
    ],
    "answer": 2,
    "explanation": "system.으로 시작하는 컬렉션 이름은 시스템 컬렉션에서 사용하므로 쓸 수 없다. (p.30)",
    "concept": "M-15",
    "id": "e329418eb5"
   },
   {
    "type": "mcq",
    "prompt": "updateOne에서 reviews 필드를 빈 배열로 추가할 때 사용하는 갱신 연산자는?",
    "choices": [
     "$add",
     "$push",
     "$insert",
     "$set"
    ],
    "answer": 3,
    "explanation": "교재 예: {$set : {reviews: []}}로 reviews 필드를 추가한다. (p.10)",
    "concept": "H-08",
    "id": "a43a1a9076"
   },
   {
    "type": "code",
    "prompt": "제조업체가 한빛제과인 제품의 모든 속성으로 뷰 한빛제품을 만들고, 한빛제품 뷰를 기반으로 단가가 2000 이상인 제품의 제품명만 보여 주는 뷰 비싼한빛을 만드세요.",
    "answer": "CREATE VIEW 한빛제품 AS SELECT * FROM 제품 WHERE 제조업체 = '한빛제과'; CREATE VIEW 비싼한빛 AS SELECT 제품명 FROM 한빛제품 WHERE 단가 >= 2000;",
    "setup": "sales",
    "check": "SELECT * FROM 비싼한빛;",
    "placeholder": "CREATE VIEW ...; CREATE VIEW ...;",
    "explanation": "다른 뷰를 기반으로 새 뷰를 만들 수 있다. SELECT * FROM 비싼한빛 결과로 채점한다. (p.3)",
    "concept": "V-01",
    "id": "91dce19951"
   },
   {
    "type": "code",
    "prompt": "Kim에게서 WITH GRANT OPTION으로 고객 검색 권한을 받은 Hong이 Park에게 고객 테이블 검색 권한을 부여하는 문장을 쓰세요.",
    "answer": "GRANT SELECT ON 고객 TO Park;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "WITH GRANT OPTION으로 받은 권한은 다른 사용자에게 부여할 수 있다(그림 11-5). (p.16)",
    "concept": "G-05",
    "id": "5940cf97a2"
   },
   {
    "type": "predict",
    "prompt": "updateOne으로 {$set : {reviews: []}}를 적용한 뒤 find().pretty()에 새로 나타나는 내용은?",
    "choices": [
     "\"$set\" : { }",
     "\"reviews\" : [ ]",
     "변화 없음",
     "\"reviews\" : null"
    ],
    "answer": 1,
    "code": "> db.movies.updateOne({title : \"Star Wars: Episode 4 - A New Hope\"}, {$set : {reviews: []}})\n> db.movies.find().pretty()",
    "lang": "javascript",
    "explanation": "$set으로 reviews 필드가 빈 배열로 추가된다. (p.10)",
    "concept": "H-08",
    "id": "86f78c6a6a"
   },
   {
    "type": "code",
    "prompt": "나이가 30세 이상인 고객이 주문한 제품의 주문제품과 주문일자를 검색하세요.",
    "answer": "SELECT 주문.주문제품, 주문.주문일자 FROM 고객, 주문 WHERE 고객.나이 >= 30 AND 고객.고객아이디 = 주문.주문고객;",
    "setup": "sales",
    "explanation": "고객아이디와 주문고객을 조인 조건으로 쓰고 나이 조건을 AND로 연결한다(예제 7-38). (p.77)",
    "concept": "S1-22",
    "id": "2c15fe4df8"
   },
   {
    "type": "predict",
    "prompt": "아래 비직렬 스케줄 B의 최종 결과는?",
    "choices": [
     "X = 2500, Y = 2500",
     "X = 1500, Y = 4000",
     "X = 4000, Y = 1500",
     "X = 2000, Y = 2000"
    ],
    "answer": 2,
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
    "explanation": "T1이 3000+1000=4000을 X에 덮어쓰고, Y는 T1이 4000을 쓴 뒤 T2가 3000×0.5=1500을 덮어쓴다. (p.62)",
    "concept": "R-24",
    "id": "525325b921"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT COUNT(*) FROM 주문 WHERE 주문고객 = 'apple' OR 수량 >= 15;",
    "lang": "sql",
    "choices": [
     "COUNT(*)\n10",
     "COUNT(*)\n6",
     "COUNT(*)\n8",
     "COUNT(*)\n1"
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
    "explanation": "OR는 하나만 만족해도 되므로 apple 주문 2건과 수량 15 이상인 주문을 합쳐 8건이다. (p.47)",
    "concept": "S1-15",
    "id": "f02a9a647c"
   },
   {
    "type": "essay",
    "prompt": "고객(고객아이디, 등급, 할인율)이 2NF이지만 이상 현상이 생기는 이유를 설명하고 3NF로 분해하세요.",
    "answer": "고객아이디 → 등급, 등급 → 할인율이 성립하여 할인율이 고객아이디에 이행적으로 함수 종속되기 때문에 갱신·삭제·삽입 이상이 생긴다(예: apple의 할인율만 15%로 바꾸면 gold 할인율 불일치). 이행적 함수 종속을 제거하기 위해 고객(고객아이디, 등급)과 고객등급(등급, 할인율)으로 분해하면 둘 다 3NF가 된다.",
    "keywords": [
     "이행적",
     "등급 → 할인율|등급→할인율",
     "고객(고객아이디, 등급)|고객아이디, 등급",
     "고객등급"
    ],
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
     }
    ],
    "explanation": "이행적 함수 종속을 제거하면 3NF가 된다. (p.43)",
    "concept": "N-15",
    "id": "4e2270648c"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT COUNT(고객아이디), COUNT(나이), COUNT(*) FROM 고객;",
    "lang": "sql",
    "choices": [
     "COUNT(고객아이디) | COUNT(나이) | COUNT(*)\n7 | 7 | 7",
     "COUNT(고객아이디) | COUNT(나이) | COUNT(*)\n6 | 6 | 7",
     "COUNT(고객아이디) | COUNT(나이) | COUNT(*)\n7 | 6 | 7",
     "COUNT(고객아이디) | COUNT(나이) | COUNT(*)\n7 | 6 | 6"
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
    "explanation": "집계 함수는 널 값을 제외하므로 나이가 NULL인 오형준을 뺀 COUNT(나이)만 6이다. (p.63)",
    "concept": "S1-19",
    "id": "d89895a319"
   },
   {
    "type": "tf",
    "prompt": "2NF로 분해한 뒤 이벤트참여(고객아이디, 이벤트번호, 당첨여부) 릴레이션은 함수 종속성을 하나만 포함하므로 이상 현상이 발생하지 않는다.",
    "answer": true,
    "explanation": "이벤트참여는 함수 종속성 하나만 포함해 이상이 없고, 고객 릴레이션은 여러 함수 종속성을 포함해 이상이 생길 수 있다. (p.36)",
    "concept": "N-13",
    "id": "b571e2f86f"
   },
   {
    "type": "code",
    "prompt": "Hong에게 부여한 고객 테이블의 검색 권한을 취소하되, Hong이 다른 사용자에게 부여한 검색 권한도 함께 취소하세요.",
    "answer": "REVOKE SELECT ON 고객 FROM Hong CASCADE;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "연쇄 취소는 CASCADE다(예제 11-7). (p.17)",
    "concept": "G-08",
    "id": "88f4cb04f5"
   },
   {
    "type": "tf",
    "prompt": "그래프 기반 데이터베이스는 다른 NoSQL과 달리 트랜잭션을 통해 ACID를 지원한다.",
    "answer": true,
    "explanation": "그래프 기반 DB는 트랜잭션을 통해 ACID를 지원한다. (p.17)",
    "concept": "M-11",
    "id": "8c32600bb2"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 무손실 분해란 분해된 릴레이션들을 ___ 하면 분해 전 릴레이션으로 복원할 수 있는 분해다.",
    "answer": "자연 조인",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "natural join"
    ],
    "explanation": "분해된 릴레이션을 자연 조인해 원래 릴레이션을 복원할 수 있어야 한다. (p.21)",
    "concept": "N-10",
    "id": "eeb2b33d90"
   },
   {
    "type": "essay",
    "prompt": "아래 스케줄에서 발생하는 모순성 문제를 설명하세요.",
    "answer": "T1은 X를 T2가 실행되기 전 상태(3000)에서 가져와 4000으로 바꾸고, Y는 T2가 실행된 후 상태(1500)에서 가져와 2500으로 바꾼다. 일관성 없는 상태의 데이터베이스에서 데이터를 가져와 연산했기 때문에 결과가 X=2000, Y=2500으로 어떤 직렬 수행 결과와도 같지 않은 모순된 결과가 나온다.",
    "keywords": [
     "일관성 없는",
     "T2 실행 전|실행 전",
     "T2 실행 후|실행 후",
     "2500"
    ],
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
    "explanation": "모순성은 일관성 없는 데이터로 연산해 생긴다. (p.51)",
    "concept": "R-22",
    "id": "7a69bdd950"
   }
  ],
  [
   {
    "type": "code",
    "prompt": "제품 테이블의 제품번호, 재고량, 제조업체로 구성된 뷰 제품1을 속성 리스트 없이, WITH CHECK OPTION과 함께 만드세요.",
    "answer": "CREATE VIEW 제품1 AS SELECT 제품번호, 재고량, 제조업체 FROM 제품 WITH CHECK OPTION;",
    "grading": "text",
    "placeholder": "CREATE VIEW ...",
    "explanation": "교재 p.11의 제품1 뷰 정의다. (p.11)",
    "concept": "V-03",
    "id": "dec247a9d2"
   },
   {
    "type": "mcq",
    "prompt": "홍보부(부서번호 3) 삭제를 시도했더니 삭제 자체가 거부되었다. 사원 테이블 외래키의 옵션은?",
    "choices": [
     "ON UPDATE CASCADE",
     "ON DELETE NO ACTION",
     "ON DELETE CASCADE",
     "ON DELETE SET NULL"
    ],
    "answer": 1,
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
    "explanation": "NO ACTION은 참조하는 투플이 있으면 부서 투플을 삭제하지 못하게 한다. (p.17)",
    "concept": "S1-06",
    "id": "be3a702384"
   },
   {
    "type": "fill",
    "prompt": "영화 도큐먼트에 reviews 필드를 빈 배열로 추가하세요.",
    "answer": "updateOne",
    "lang": "javascript",
    "ignoreCase": false,
    "code": "> db.movies.___({title : \"Star Wars: Episode 4 - A New Hope\"}, {$set : {reviews: []}})",
    "explanation": "갱신은 updateOne(찾는 기준, 갱신 작업)으로 한다. (p.10)",
    "concept": "H-08",
    "id": "fbfd2ae71f"
   },
   {
    "type": "essay",
    "prompt": "아래 스케줄에서 발생한 문제를 설명하세요. (기출 6번)",
    "answer": "T1과 T2가 모두 X=3000을 읽은 뒤, T1이 X에 4000을 기록하고 이어서 T2가 자신이 계산한 1500을 기록해 T1의 변경 결과를 덮어썼다. 그 결과 T1의 변경 연산이 무효화되는 갱신 분실이 발생했다. 순차 수행했다면 X는 2000이어야 한다.",
    "keywords": [
     "갱신 분실",
     "덮어",
     "T1",
     "1500",
     "2000|순차"
    ],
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
    "explanation": "나중에 쓴 트랜잭션이 앞선 변경을 덮어쓰면 갱신 분실이다. (p.48)",
    "concept": "R-21",
    "id": "4fe6aa16a3"
   },
   {
    "type": "order",
    "prompt": "다음 데이터형을 교재(p.12~14)에 소개된 순서대로 배열하세요.",
    "lines": [
     "null",
     "불리언",
     "숫자",
     "문자열",
     "날짜",
     "정규 표현식",
     "배열",
     "내장 도큐먼트",
     "객체 ID"
    ],
    "lang": "text",
    "explanation": "교재는 null, 불리언, 숫자(p.12), 문자열, 날짜, 정규 표현식, 배열, 내장 도큐먼트(p.13), 객체 ID, 이진 데이터, 코드(p.14) 순으로 소개한다. (p.13)",
    "concept": "H-12",
    "id": "7f6dcf0227"
   },
   {
    "type": "code",
    "prompt": "단가가 가장 높은 제품을 주문한 주문의 주문번호와 주문일자를 검색하세요. (기출 1번 유형)",
    "answer": "SELECT 주문번호, 주문일자 FROM 주문 WHERE 주문제품 = (SELECT 제품번호 FROM 제품 WHERE 단가 = (SELECT MAX(단가) FROM 제품));",
    "setup": "sales",
    "explanation": "가장 안쪽 MAX 질의 → 최고가 제품번호 → 해당 주문 순으로 중첩 부속 질의문을 작성한다. (p.81)",
    "concept": "S1-23",
    "id": "5082b39b48"
   },
   {
    "type": "predict",
    "prompt": "2NF 고객 릴레이션에서 apple의 할인율만 수정한 뒤 실행 결과는?",
    "code": "UPDATE 고객 SET 할인율 = '15%' WHERE 고객아이디 = 'apple';\n-- 실행 후\nSELECT DISTINCT 할인율 FROM 고객 WHERE 등급 = 'gold' ORDER BY 할인율;",
    "lang": "sql",
    "choices": [
     "할인율\n10%\n15%",
     "할인율\n10%",
     "할인율\n(0행)",
     "할인율\n15%"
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
     }
    ],
    "explanation": "등급 → 할인율이라는 이행적 함수 종속 때문에 같은 gold 등급인데 할인율이 10%, 15%로 불일치하는 갱신 이상이 생긴다. (p.38)",
    "concept": "N-14",
    "id": "11de3fd5e8"
   },
   {
    "type": "order",
    "prompt": "BASE의 구성 요소를 약어 순서대로 배열하세요.",
    "lines": [
     "Basically Available (기본적으로 응답 가능)",
     "Soft State (일시적 불일치 허용)",
     "Eventually Consistent (최종적으로 일관성 보장)"
    ],
    "lang": "text",
    "explanation": "BASE = BA + S + E다. (p.6)",
    "concept": "M-03",
    "id": "5b51d9bc46"
   },
   {
    "type": "mcq",
    "prompt": "뷰와 관련해 \"기본 테이블\"의 의미로 옳은 것은?",
    "choices": [
     "뷰 정의를 저장하는 시스템 카탈로그",
     "모든 사용자에게 공개된 테이블",
     "뷰를 만드는 데 기반이 되는 물리적인 테이블",
     "뷰 검색 결과를 임시로 저장하는 테이블"
    ],
    "answer": 2,
    "explanation": "기본 테이블은 뷰를 만드는 데 기반이 되는 물리적인 테이블이다. (p.3)",
    "concept": "V-01",
    "id": "9e01114892"
   },
   {
    "type": "predict",
    "prompt": "아래 기본 로킹 스케줄 실행 후 X, Y 값은?",
    "choices": [
     "X = 2500, Y = 2500",
     "X = 2000, Y = 2500",
     "X = 4000, Y = 1500",
     "X = 2000, Y = 2000"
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
    "explanation": "T1이 X를 일찍 unlock해 T2가 X=2000, Y=1500으로 만들고, T1이 Y에 1000을 더해 2500이 된다. 같은 결과의 직렬 스케줄이 없다. (p.69)",
    "concept": "R-26",
    "id": "a10a96274f"
   },
   {
    "type": "code",
    "prompt": "Choi가 고객 테이블을 참조하는 외래키 제약조건을 정의할 수 있도록 권한을 부여하세요.",
    "answer": "GRANT REFERENCES ON 고객 TO Choi;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "REFERENCES는 외래키 제약조건을 정의할 수 있는 권한이다. (p.10)",
    "concept": "G-04",
    "id": "f48ab0ad77"
   },
   {
    "type": "fill",
    "prompt": "banana가 주문한 제품의 제품명을 조인으로 검색하세요.",
    "answer": "주문.주문제품",
    "lang": "sql",
    "ignoreCase": true,
    "code": "SELECT 제품.제품명 FROM 제품, 주문\nWHERE 주문.주문고객 = 'banana' AND 제품.제품번호 = ___;",
    "acceptableAnswers": [
     "주문제품"
    ],
    "explanation": "제품 테이블의 제품번호와 주문 테이블의 주문제품이 조인 속성이다(예제 7-37). (p.76)",
    "concept": "S1-22",
    "id": "6f55cf9aba"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB의 \"손쉬운 사용\" 특징으로 옳은 것은?",
    "choices": [
     "고정된 스키마가 없어 필요할 때 필드를 추가·제거할 수 있다",
     "관계형 DB의 튜플만 사용한다",
     "분산 확장이 불가능하다",
     "모든 키와 값을 미리 정의해야 한다"
    ],
    "answer": 0,
    "explanation": "몽고DB는 키와 값을 미리 정의하지 않고 고정된 스키마가 없어 필드를 자유롭게 추가·제거할 수 있다. (p.20)",
    "concept": "M-13",
    "id": "436d9f8a9c"
   },
   {
    "type": "fill",
    "prompt": "Lee가 받은 검색 권한을 다른 사용자에게도 부여할 수 있도록 빈칸을 채우세요.",
    "answer": "GRANT",
    "lang": "sql",
    "ignoreCase": true,
    "code": "GRANT SELECT ON 고객 TO Lee WITH ___ OPTION;",
    "explanation": "WITH GRANT OPTION을 붙이면 받은 권한을 다시 부여할 수 있다(예제 11-4). (p.13)",
    "concept": "G-05",
    "id": "f7f650f0d3"
   },
   {
    "type": "tf",
    "prompt": "이벤트참여 릴레이션에 신규 고객을 삽입하려면 실제로 참여하지 않은 임시 이벤트번호를 함께 삽입해야 한다.",
    "answer": true,
    "tables": [
     {
      "name": "이벤트참여 (기본키: 고객아이디+이벤트번호)",
      "headers": [
       "고객아이디",
       "이벤트번호",
       "당첨여부",
       "고객이름",
       "등급"
      ],
      "rows": [
       [
        "apple",
        "E001",
        "Y",
        "정소화",
        "gold"
       ],
       [
        "apple",
        "E005",
        "N",
        "정소화",
        "gold"
       ],
       [
        "apple",
        "E010",
        "Y",
        "정소화",
        "gold"
       ],
       [
        "banana",
        "E002",
        "N",
        "김선우",
        "vip"
       ],
       [
        "banana",
        "E005",
        "Y",
        "김선우",
        "vip"
       ],
       [
        "carrot",
        "E003",
        "Y",
        "고명석",
        "gold"
       ],
       [
        "carrot",
        "E007",
        "Y",
        "고명석",
        "gold"
       ],
       [
        "orange",
        "E004",
        "N",
        "김용욱",
        "silver"
       ]
      ]
     }
    ],
    "explanation": "신규 고객을 넣으려면 참여하지 않은 임시 이벤트번호까지 삽입해야 하므로 삽입 이상이다. (p.7)",
    "concept": "N-02",
    "id": "ba65ace3bd"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 제조업체, COUNT(*) AS 제품수, MAX(단가) AS 최고가 FROM 제품 GROUP BY 제조업체;",
    "lang": "sql",
    "choices": [
     "제조업체 | 제품수 | 최고가\n한빛제과 | 7 | 5500",
     "제조업체 | 제품수 | 최고가\n대한식품 | 2 | 1200\n민국푸드 | 2 | 1550\n한빛제과 | 3 | 1500",
     "제조업체 | 제품수 | 최고가\n대한식품 | 2 | 4500\n민국푸드 | 2 | 5500",
     "제조업체 | 제품수 | 최고가\n대한식품 | 2 | 4500\n민국푸드 | 2 | 5500\n한빛제과 | 3 | 2600"
    ],
    "answer": 3,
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
    "explanation": "제조업체별로 그룹을 나눠 그룹마다 제품 수와 최고 단가를 계산한다. (p.70)",
    "concept": "S1-20",
    "id": "e263c5d036"
   },
   {
    "type": "mcq",
    "prompt": "고객(고객아이디, 등급, 할인율)이 3NF가 아닌 이유는?",
    "choices": [
     "고객아이디가 등급을 통해 할인율을 결정하는 이행적 함수 종속이 있기 때문",
     "할인율이 원자 값이 아니기 때문",
     "기본키가 두 개이기 때문",
     "부분 함수 종속이 있기 때문"
    ],
    "answer": 0,
    "explanation": "고객아이디 → 등급 → 할인율의 이행적 함수 종속 때문에 3NF가 아니다. (p.42)",
    "concept": "N-15",
    "id": "ff5b2d6a71"
   },
   {
    "type": "mcq",
    "prompt": "{\"x\" : {\"foo\" : \"bar\"}}처럼 값으로 도큐먼트를 포함하는 데이터형은?",
    "choices": [
     "배열",
     "객체 ID",
     "정규 표현식",
     "내장 도큐먼트"
    ],
    "answer": 3,
    "explanation": "값으로 도큐먼트를 포함하면 내장 도큐먼트다. (p.13)",
    "concept": "H-12",
    "id": "e4b9882da1"
   },
   {
    "type": "tf",
    "prompt": "갱신 분실은 한 트랜잭션이 수행한 데이터 변경 결과를 다른 트랜잭션이 덮어써서 변경 연산이 무효화되는 것이다.",
    "answer": true,
    "explanation": "갱신 분실은 변경 결과가 다른 트랜잭션에 의해 덮어써져 무효화되는 문제다. (p.47)",
    "concept": "R-21",
    "id": "c9e684f8c6"
   },
   {
    "type": "essay",
    "prompt": "단일 행 부속 질의문과 다중 행 부속 질의문의 차이를 설명하고, 각각 사용할 수 있는 연산자를 쓰세요.",
    "answer": "단일 행 부속 질의문은 하위 질의문이 하나의 행을 결과로 반환하므로 =, <>, >, >=, <, <= 같은 비교 연산자를 사용할 수 있다. 다중 행 부속 질의문은 하나 이상의 행을 반환하므로 비교 연산자를 쓸 수 없고 IN, NOT IN, EXISTS, NOT EXISTS, ALL, ANY(SOME)를 사용한다.",
    "keywords": [
     "하나의 행|한 행|단일 행",
     "여러 행|하나 이상",
     "비교 연산자",
     "IN",
     "EXISTS",
     "ALL|ANY"
    ],
    "explanation": "하위 질의 결과가 한 행이면 비교 연산자, 여러 행이면 IN·EXISTS·ALL·ANY 등을 사용한다. (p.81)",
    "concept": "S1-23",
    "id": "2e77d30b75"
   },
   {
    "type": "essay",
    "prompt": "함수 종속이 {고객아이디, 이벤트번호} → 당첨여부, 고객아이디 → 고객이름인 릴레이션 이벤트참여(고객아이디, 이벤트번호, 당첨여부, 고객이름)에서 부분 함수 종속을 설명하고, 2NF로 분해하세요. (기출 4번)",
    "answer": "기본키는 {고객아이디, 이벤트번호}다. 고객이름은 기본키 전체가 아니라 일부분인 고객아이디에만 함수 종속되므로 부분 함수 종속이다. 부분 함수 종속을 제거하기 위해 이벤트참여(고객아이디, 이벤트번호, 당첨여부)와 고객(고객아이디, 고객이름)으로 분해하면 모든 속성이 기본키에 완전 함수 종속되어 2NF를 만족한다.",
    "keywords": [
     "기본키",
     "일부|부분",
     "고객아이디",
     "완전 함수 종속",
     "분해"
    ],
    "explanation": "부분 함수 종속을 별도 릴레이션으로 분리하면 2NF가 된다. (p.33)",
    "concept": "N-13",
    "id": "2dac7a491e"
   },
   {
    "type": "mcq",
    "prompt": "소셜 네트워크 친구 찾기처럼 연결 관계가 핵심인 서비스에 가장 적합한 NoSQL 유형은?",
    "choices": [
     "문서 기반 데이터베이스",
     "컬럼 기반 데이터베이스",
     "그래프 기반 데이터베이스",
     "키-값 데이터베이스"
    ],
    "answer": 2,
    "explanation": "그래프 기반 DB는 노드와 간선으로 관계를 표현해 연결 관계가 핵심인 서비스에 최적이다. (p.18)",
    "concept": "M-11",
    "id": "955e29f25f"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 기본키 속성을 포함하지 않은 뷰에 투플을 삽입하면 기본 테이블에서 기본키 값이 ___이(가) 되어 삽입이 실패한다.",
    "answer": "널",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "NULL",
     "널 값",
     "null값",
     "널값"
    ],
    "explanation": "제품2처럼 기본키가 없는 뷰에 삽입하면 기본키가 널이 되어 실패한다. (p.15)",
    "concept": "V-07",
    "id": "a1b792f312"
   },
   {
    "type": "order",
    "prompt": "2단계 로킹 규약을 지키는 T1의 연산 순서를 배열하세요.",
    "lines": [
     "lock(X)",
     "read(X); X = X + 1000; write(X)",
     "lock(Y)",
     "unlock(X)",
     "read(Y); Y = Y + 1000; write(Y)",
     "unlock(Y)"
    ],
    "lang": "text",
    "explanation": "필요한 lock(X), lock(Y)를 첫 unlock 전에 모두 실행해야 한다(그림 10-42의 T1). (p.71)",
    "concept": "R-28",
    "id": "0677b1aeff"
   },
   {
    "type": "tf",
    "prompt": "원자성을 보장하려면 트랜잭션 수행 도중 장애가 발생했을 때 이미 실행한 연산까지 모두 취소하는 회복 기능이 필요하다.",
    "answer": true,
    "explanation": "원자성 보장을 위해 장애 발생 시 실행된 연산 처리를 모두 취소하고 이전 상태로 되돌리는 회복 기능이 필요하다. (p.7)",
    "concept": "R-02",
    "id": "e2f47286ad"
   }
  ]
 ]
};
