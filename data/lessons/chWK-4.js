// 자동 생성: tools/week_gen/build.py — 직접 고치지 말고 tools/week_gen/m*.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "4일차",
 "emoji": "🔥",
 "notes": [
  {
   "title": "4일차 핵심 개념",
   "blocks": [
    {
     "type": "p",
     "text": "오늘 100문제 = 25문제 × 4세트. 개념을 여러 각도에서 묻는 중간 난이도예요."
    },
    {
     "type": "h",
     "text": "7장 SQL 1 (23문제)"
    },
    {
     "type": "list",
     "items": [
      "**부속 질의문 개념과 단일 행 부속 질의(비교 연산자)** (p.80~82)",
      "**집계 함수(COUNT·SUM·AVG·MAX·MIN), 널 제외, COUNT(*)·COUNT(DISTINCT)** (p.58~66)",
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
      "**WITH CHECK OPTION** (p.5~6)",
      "**뷰를 통한 INSERT는 기본 테이블에 반영(나머지 속성 NULL)** (p.10~14)",
      "**집계 함수로 만든 뷰(업체별제품수)** (p.8)",
      "**뷰의 장점 3가지** (p.16)"
     ]
    },
    {
     "type": "h",
     "text": "9장 정규화 (17문제)"
    },
    {
     "type": "list",
     "items": [
      "**삽입 이상** (p.4~7)",
      "**삭제 이상** (p.4~11)",
      "**완전 함수 종속 vs 부분 함수 종속** (p.17~19)",
      "**제3정규형과 분해** (p.41~44)"
     ]
    },
    {
     "type": "h",
     "text": "10장 회복·병행 제어 (19문제)"
    },
    {
     "type": "list",
     "items": [
      "**직렬 스케줄과 비직렬 스케줄** (p.56~62)",
      "**원자성(all-or-nothing)** (p.7~9)",
      "**redo와 undo** (p.32)",
      "**즉시 갱신 회복 기법(형광펜 강조)** (p.36~38)"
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
      "**역할의 개념과 필요성** (p.20~26)",
      "**시스템 권한 부여·취소(객체 지정 불필요)** (p.14~18)"
     ]
    },
    {
     "type": "h",
     "text": "NoSQL과 몽고DB (10문제)"
    },
    {
     "type": "list",
     "items": [
      "**키-값 데이터베이스** (p.11~12)",
      "**도큐먼트의 정의와 키 규칙** (p.25~27)",
      "**관계 데이터베이스 vs NoSQL 비교** (p.8)",
      "**컬럼 기반 데이터베이스** (p.15~16)"
     ]
    },
    {
     "type": "h",
     "text": "몽고DB 쉘 (11문제)"
    },
    {
     "type": "list",
     "items": [
      "**insertOne과 결과(acknowledged·insertedId)** (p.8)",
      "**findOne과 쿼리 도큐먼트** (p.9)",
      "**find().pretty()와 _id 자동 추가** (p.8)",
      "**updateOne의 두 매개변수와 $set** (p.10)"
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
    "type": "tf",
    "prompt": "몽고DB는 데이터형과 대소문자를 구분하므로 {\"count\": 5}와 {\"Count\": 5}는 서로 다른 도큐먼트다.",
    "answer": true,
    "explanation": "몽고DB는 키의 대소문자와 값의 데이터형을 구분한다. (p.26)",
    "concept": "M-14",
    "id": "2c11aeda08"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 조건에 맞는 도큐먼트를 여러 개 한꺼번에 영구 삭제하는 함수는 ___이다.",
    "answer": "deleteMany",
    "lang": "text",
    "ignoreCase": false,
    "explanation": "deleteOne은 하나, deleteMany는 여러 개를 삭제한다. (p.11)",
    "concept": "H-09",
    "id": "5ef463f0d2"
   },
   {
    "type": "fill",
    "prompt": "고객의 나이가 20세 이상이어야 한다는 제약조건 CHK_AGE를 추가하세요.",
    "answer": "CONSTRAINT",
    "lang": "sql",
    "ignoreCase": true,
    "code": "ALTER TABLE 고객 ADD ___ CHK_AGE CHECK(나이 >= 20);",
    "explanation": "새 제약조건은 ALTER TABLE ... ADD CONSTRAINT 이름 내용; 으로 추가한다(예제 7-7). (p.25)",
    "concept": "S1-10",
    "id": "24e7941a7e"
   },
   {
    "type": "mcq",
    "prompt": "DECIMAL(5, 2)로 저장할 수 있는 값으로 옳은 것은?",
    "choices": [
     "12.345",
     "123456",
     "1234.56",
     "123.45"
    ],
    "answer": 3,
    "explanation": "DECIMAL(p, s)에서 p는 소수점을 제외한 전체 자릿수, s는 소수점 이하 자릿수이므로 (5,2)는 정수부 3자리·소수부 2자리다. (p.13)",
    "concept": "S1-04",
    "id": "4eb4a8e932"
   },
   {
    "type": "code",
    "prompt": "고객 테이블에 대한 삽입과 삭제 권한을 모든 사용자에게 부여하세요.",
    "answer": "GRANT INSERT, DELETE ON 고객 TO PUBLIC;",
    "grading": "text",
    "acceptableAnswers": [
     "GRANT DELETE, INSERT ON 고객 TO PUBLIC;"
    ],
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "모든 사용자에게는 PUBLIC으로 부여한다(예제 11-2). (p.12)",
    "concept": "G-05",
    "id": "71ce61113e"
   },
   {
    "type": "mcq",
    "prompt": "우수고객 뷰가 WHERE 등급 = 'vip' WITH CHECK OPTION으로 정의되어 있다. 이 뷰에 대해 실행이 거부되는 작업은?",
    "choices": [
     "뷰에서 나이가 25세 이상인 고객을 검색",
     "뷰를 DROP VIEW로 삭제",
     "등급이 gold인 고객을 뷰를 통해 삽입",
     "뷰의 모든 투플을 SELECT로 검색"
    ],
    "answer": 2,
    "explanation": "WITH CHECK OPTION이 있으면 vip 등급이 아닌 고객 삽입처럼 뷰 정의 조건을 위반하는 삽입·수정은 거부된다. (p.6)",
    "concept": "V-03",
    "id": "0784d9666b"
   },
   {
    "type": "essay",
    "prompt": "몽고DB의 도큐먼트, 컬렉션, 데이터베이스를 각각 설명하세요. (기출 10번)",
    "answer": "도큐먼트는 정렬된 키와 연결된 값의 집합으로 이루어진 모델이다. 컬렉션은 도큐먼트의 모음으로, 도큐먼트를 그룹으로 관리하는 구성 요소이며 관계형 DB의 릴레이션에 대응한다. 데이터베이스는 사용자에게 몽고DB를 서비스하는 단위로, 서비스 단위의 인스턴스 역할을 하며 독립적으로 취급된다.",
    "keywords": [
     "키",
     "값",
     "도큐먼트의 모음|그룹",
     "서비스",
     "독립"
    ],
    "explanation": "도큐먼트 ⊂ 컬렉션 ⊂ 데이터베이스 구조다. (p.25)",
    "concept": "M-14",
    "id": "fe729efd4d"
   },
   {
    "type": "tf",
    "prompt": "몽고DB 쉘에서는 자바스크립트 함수를 정의하고 호출할 수 있다.",
    "answer": true,
    "explanation": "예: function factorial(n) {...}을 정의하고 factorial(5)로 호출한다. (p.5)",
    "concept": "H-02",
    "id": "43ce351e4b"
   },
   {
    "type": "predict",
    "prompt": "성호(X=10,000원)가 은경(Y=0원)에게 5,000원을 이체하는 T1의 로그로 옳은 것은?",
    "choices": [
     "<T1, start> / <T1, X, 5000, 10000> / <T1, Y, 5000, 0> / <T1, commit>",
     "<T1, X, 10000, 5000> / <T1, Y, 0, 5000>",
     "<T1, start> / <T1, X, 10000, 5000> / <T1, Y, 0, 5000> / <T1, commit>",
     "<T1, start> / <T1, X, 10000, 5000> / <T1, commit>"
    ],
    "answer": 2,
    "explanation": "로그는 <Ti, start>, 변경마다 <Ti, X, 이전 값, 이후 값>, 마지막에 <Ti, commit>을 기록한다. (p.34)",
    "concept": "R-14",
    "id": "e526326b1e"
   },
   {
    "type": "predict",
    "prompt": "고객(고객아이디, 등급, 할인율)을 3NF로 분해했을 때 고객등급 릴레이션의 내용은?",
    "choices": [
     "고객아이디 | 등급\napple | gold\nbanana | vip\ncarrot | gold\norange | silver",
     "고객아이디 | 할인율\napple | 10%\nbanana | 20%\ncarrot | 10%\norange | 5%",
     "등급 | 할인율\ngold | 10%\nvip | 20%\ngold | 10%\nsilver | 5%",
     "등급 | 할인율\ngold | 10%\nvip | 20%\nsilver | 5%"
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
    "explanation": "고객등급의 기본키는 등급이므로 등급마다 한 번씩만 할인율을 저장한다. (p.44)",
    "concept": "N-15",
    "id": "6a34c7225e"
   },
   {
    "type": "mcq",
    "prompt": "이벤트참여에서 고객이름과 기본키 {고객아이디, 이벤트번호}의 관계는?",
    "choices": [
     "다치 종속",
     "이행적 함수 종속",
     "부분 함수 종속",
     "완전 함수 종속"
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
    "explanation": "고객이름은 기본키의 일부인 고객아이디만으로 결정되므로 부분 함수 종속이다. (p.18)",
    "concept": "N-08",
    "id": "3fdb9af8b2"
   },
   {
    "type": "mcq",
    "prompt": "DROP ROLE role_1; 을 실행하면?",
    "choices": [
     "role_1을 부여 받은 모든 사용자에게서 role_1에 속한 권한이 모두 취소된다",
     "고객 테이블이 삭제된다",
     "role_1을 부여 받은 사용자 계정이 삭제된다",
     "role_1에 속한 권한만 비워지고 사용자에게는 남는다"
    ],
    "answer": 0,
    "explanation": "역할을 제거하면 그 역할을 부여 받은 모든 사용자에 대해 역할의 권한이 모두 취소된다(예제 11-14). (p.28)",
    "concept": "G-12",
    "id": "35ba5c23dd"
   },
   {
    "type": "essay",
    "prompt": "DELETE FROM 주문; 과 DROP TABLE 주문; 의 차이를 설명하세요.",
    "answer": "DELETE FROM 주문; 은 WHERE 절이 없으므로 주문 테이블의 모든 투플을 삭제하지만 테이블 구조는 남아 빈 테이블이 된다(DML). DROP TABLE 주문; 은 테이블 자체를 데이터베이스에서 삭제한다(DDL).",
    "keywords": [
     "모든 투플|모든 행",
     "빈 테이블",
     "테이블 자체|테이블을 삭제",
     "DML|DDL"
    ],
    "explanation": "DELETE는 데이터만 지우고 빈 테이블을 남기며 DROP TABLE은 테이블을 없앤다. (p.103)",
    "concept": "S1-29",
    "id": "e285f9e8a1"
   },
   {
    "type": "mcq",
    "prompt": "인사·회계 자료처럼 일관성이 중요하고 조인 등 복잡한 질의가 필요한 정형 데이터에 적합한 DBMS는?",
    "choices": [
     "키-값 NoSQL",
     "관계형 데이터베이스",
     "컬럼 기반 NoSQL",
     "그래프 기반 NoSQL"
    ],
    "answer": 1,
    "explanation": "데이터 형태와 처리 목적에 맞게 선택해야 하며, 인사·회계 자료는 관계형 DB가 적합하다. (p.9)",
    "concept": "M-06",
    "id": "25dff29fc1"
   },
   {
    "type": "fill",
    "prompt": "제조업체가 한빛제과만 허용되는 제약조건에 CHK_CPY라는 이름을 붙이세요.",
    "answer": "CONSTRAINT",
    "lang": "sql",
    "ignoreCase": true,
    "code": "___ CHK_CPY CHECK(제조업체 = '한빛제과')",
    "explanation": "제약조건에 이름을 붙일 때는 CONSTRAINT 키워드를 사용한다. (p.18)",
    "concept": "S1-07",
    "id": "40bdfb20f0"
   },
   {
    "type": "tf",
    "prompt": "안정 저장 장치는 비휘발성 저장 장치를 이용해 데이터 복사본을 여러 개 만들어 어떤 장애에도 데이터가 손실되지 않도록 한다.",
    "answer": true,
    "explanation": "안정 저장 장치는 비휘발성 장치에 복사본을 여러 개 두어 영구 저장한다. (p.24)",
    "concept": "R-10",
    "id": "5b34e5618d"
   },
   {
    "type": "order",
    "prompt": "장애에 대비한 회복 과정을 순서대로 배열하세요.",
    "lines": [
     "평상시 덤프와 로그로 데이터 복사본을 만든다",
     "장애가 발생한다",
     "회복 관리자가 장애를 탐지한다",
     "복사본을 이용해 장애 발생 전의 일관된 상태로 복구한다"
    ],
    "lang": "text",
    "explanation": "회복은 사전에 저장해 둔 덤프와 로그를 이용해 장애 전 일관된 상태로 복구하는 것이다. (p.31)",
    "concept": "R-12",
    "id": "c35a43743f"
   },
   {
    "type": "essay",
    "prompt": "2NF 고객(고객아이디, 등급, 할인율)에서 banana 고객을 삭제할 때 생기는 문제를 설명하세요.",
    "answer": "vip 등급의 고객은 banana 한 명뿐이므로 banana 투플을 삭제하면 vip 등급의 할인율이 20%라는 정보도 함께 사라진다. 꼭 필요한 데이터까지 함께 삭제되는 삭제 이상이며, 원인은 등급 → 할인율이라는 이행적 함수 종속이다.",
    "keywords": [
     "vip",
     "20%",
     "삭제 이상",
     "이행적"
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
    "explanation": "등급 정보가 고객 투플에 종속되어 삭제 이상이 생긴다. (p.38)",
    "concept": "N-04",
    "id": "511f01147a"
   },
   {
    "type": "mcq",
    "prompt": "부속 질의문에 대한 설명으로 옳지 않은 것은?",
    "choices": [
     "하위 질의문을 먼저 수행하고 그 결과로 주 질의문을 수행한다",
     "하위 질의문은 괄호로 묶어 작성한다",
     "단일 행과 다중 행 부속 질의문으로 나뉜다",
     "하위 질의문에서 ORDER BY 절로 결과를 정렬할 수 있다"
    ],
    "answer": 3,
    "explanation": "부속 질의문은 괄호로 묶고 ORDER BY 절을 사용할 수 없으며, 하위 질의문이 먼저 수행된다. (p.80)",
    "concept": "S1-23",
    "id": "4f5888dae3"
   },
   {
    "type": "fill",
    "prompt": "Hong이 다른 사용자에게 검색 권한을 부여한 적이 없는 경우에만 취소되도록 빈칸을 채우세요.",
    "answer": "RESTRICT",
    "lang": "sql",
    "ignoreCase": true,
    "code": "REVOKE SELECT ON 고객 FROM Hong ___;",
    "explanation": "RESTRICT는 다른 사용자에게 부여하지 않은 경우에만 취소한다(예제 11-8). (p.17)",
    "concept": "G-08",
    "id": "36fd30140c"
   },
   {
    "type": "mcq",
    "prompt": "정규형의 포함 관계로 옳은 것은?",
    "choices": [
     "BCNF를 만족해도 3NF는 만족하지 않을 수 있다",
     "3NF를 만족하는 릴레이션은 모두 2NF와 1NF도 만족한다",
     "5NF는 1NF를 포함하는 가장 넓은 범위다",
     "1NF를 만족하면 모두 2NF도 만족한다"
    ],
    "answer": 1,
    "explanation": "비정규형 ⊃ 1NF ⊃ 2NF ⊃ 3NF ⊃ BCNF ⊃ 4NF ⊃ 5NF 관계이므로 높은 정규형은 낮은 정규형을 모두 만족한다. (p.24)",
    "concept": "N-11",
    "id": "7feb3f97bc"
   },
   {
    "type": "mcq",
    "prompt": "가장 최근 복사본을 가져온 뒤 로그로 그 이후의 모든 변경 연산을 다시 실행해 장애 직전 상태로 복구하는 연산은?",
    "choices": [
     "dump",
     "rollback",
     "redo(재실행)",
     "undo(취소)"
    ],
    "answer": 2,
    "explanation": "redo는 복사본 이후의 변경 연산을 재실행하며, 데이터베이스가 전반적으로 손상된 경우 주로 사용한다. (p.32)",
    "concept": "R-13",
    "id": "54150ebfa0"
   },
   {
    "type": "code",
    "prompt": "제품 테이블에 있는 모든 제품의 단가를 10% 인상하세요.",
    "answer": "UPDATE 제품 SET 단가 = 단가 * 1.1;",
    "setup": "sales",
    "check": "SELECT * FROM 제품;",
    "placeholder": "UPDATE ...",
    "explanation": "WHERE 절을 생략하면 모든 투플이 수정된다(예제 7-50). (p.98)",
    "concept": "S1-28",
    "id": "2267791cf9"
   },
   {
    "type": "order",
    "prompt": "제품1 뷰에 투플을 삽입했을 때 일어나는 일을 순서대로 배열하세요.",
    "lines": [
     "INSERT INTO 제품1 VALUES ('p08', 1000, '신선식품'); 실행",
     "삽입이 기본 테이블인 제품 테이블에 실제로 수행됨 (제품명·단가는 널)",
     "SELECT * FROM 제품1; 결과에 p08 행이 포함되어 8행이 됨"
    ],
    "lang": "text",
    "explanation": "뷰에 대한 삽입은 기본 테이블에 수행되고, 뷰는 기본 테이블을 기반으로 다시 보여 준다(예제 7-58). (p.13)",
    "concept": "V-06",
    "id": "878ab3ffde"
   },
   {
    "type": "mcq",
    "prompt": "2NF 고객(고객아이디, 등급, 할인율) 릴레이션에 \"bronze 등급의 할인율은 1%\"라는 정보만 추가할 수 없는 현상은?",
    "choices": [
     "삽입 이상",
     "삭제 이상",
     "갱신 이상",
     "조인 이상"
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
    "explanation": "고객아이디(기본키)가 없으면 새 등급 정보를 삽입할 수 없으므로 삽입 이상이다. (p.38)",
    "concept": "N-02",
    "id": "7a1e98e9e3"
   }
  ],
  [
   {
    "type": "fill",
    "prompt": "movies 컬렉션에서 도큐먼트 하나만 읽으세요.",
    "answer": "findOne",
    "lang": "javascript",
    "ignoreCase": false,
    "code": "> db.movies.___()",
    "explanation": "findOne은 단일 도큐먼트를 읽는다. (p.9)",
    "concept": "H-07",
    "id": "d2c310063c"
   },
   {
    "type": "mcq",
    "prompt": "이벤트참여 릴레이션에서 orange가 이벤트 참여를 취소해 E004 투플을 삭제하면 함께 사라지는 정보는?",
    "choices": [
     "사라지는 정보는 없다",
     "고객 orange의 고객이름(김용욱)과 등급(silver)",
     "이벤트 E005의 당첨 정보",
     "apple의 이벤트 참여 정보"
    ],
    "answer": 1,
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
    "explanation": "orange의 투플이 하나뿐이라 이벤트와 관련 없는 고객아이디, 고객이름, 등급까지 손실되는 삭제 이상이 발생한다. (p.11)",
    "concept": "N-04",
    "id": "0ff0153cbc"
   },
   {
    "type": "predict",
    "prompt": "1NF 이벤트참여(8개 투플)를 2NF로 분해하면 각 릴레이션의 투플 수는?",
    "choices": [
     "고객 4개, 이벤트참여 8개",
     "고객 3개, 이벤트참여 8개",
     "고객 8개, 이벤트참여 8개",
     "고객 4개, 이벤트참여 4개"
    ],
    "answer": 0,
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
    "explanation": "고객 릴레이션은 고객아이디가 기본키라 고객마다 1개(4개), 이벤트참여는 원래 참여 기록 8개가 그대로 남는다. (p.34)",
    "concept": "N-13",
    "id": "ae3095e4e5"
   },
   {
    "type": "mcq",
    "prompt": "input(X) 연산의 의미는?",
    "choices": [
     "버퍼 블록의 X를 디스크 블록으로 이동",
     "버퍼 블록의 X를 프로그램 변수로 읽어 옴",
     "디스크 블록에 있는 데이터 X를 메인 메모리 버퍼 블록으로 이동",
     "프로그램 변수 값을 버퍼 블록의 X에 기록"
    ],
    "answer": 2,
    "explanation": "input/output은 디스크와 메인 메모리 사이, read/write는 메인 메모리와 프로그램 변수 사이의 이동이다. (p.27)",
    "concept": "R-11",
    "id": "51c78762d2"
   },
   {
    "type": "fill",
    "prompt": "제품을 3개 이상 납품하는 제조업체만 검색하세요.",
    "answer": "HAVING",
    "lang": "sql",
    "ignoreCase": true,
    "code": "SELECT 제조업체, COUNT(*) AS 제품수, MAX(단가) AS 최고가\nFROM 제품\nGROUP BY 제조업체 ___ COUNT(*) >= 3;",
    "explanation": "그룹에 대한 조건은 HAVING 절에 작성한다(예제 7-34). (p.71)",
    "concept": "S1-21",
    "id": "1cf43d6abd"
   },
   {
    "type": "tf",
    "prompt": "3NF로 분해한 고객(고객아이디, 등급)과 고객등급(등급, 할인율)은 모두 3NF를 만족한다.",
    "answer": true,
    "explanation": "이행적 함수 종속을 제거하도록 분해한 두 릴레이션은 모두 3NF에 속한다. (p.44)",
    "concept": "N-15",
    "id": "687cef903e"
   },
   {
    "type": "predict",
    "prompt": "T1: X = X + 1000, Y = Y + 1000 / T2: X = X * 0.5, Y = Y * 0.5 (초기 X=3000, Y=3000) T2 → T1 직렬 스케줄의 최종 결과는?",
    "choices": [
     "X = 1500, Y = 1500",
     "X = 4000, Y = 1500",
     "X = 2500, Y = 2500",
     "X = 2000, Y = 2000"
    ],
    "answer": 2,
    "explanation": "T2 완료 후 X=1500, Y=1500, 이어서 T1이 1000을 더해 X=2500, Y=2500이 된다. (p.59)",
    "concept": "R-24",
    "id": "cff15e5cc4"
   },
   {
    "type": "mcq",
    "prompt": "관계 데이터베이스의 특성으로 옳은 것은?",
    "choices": [
     "미리 정해진 스키마가 존재하고 트랜잭션을 통해 일관성 유지를 보장한다",
     "스키마가 없거나 변경이 자유롭다",
     "대용량 처리 시에도 성능 저하가 없다",
     "클러스터 환경에 적합하다"
    ],
    "answer": 0,
    "explanation": "관계 DB는 정형 데이터, 고정 스키마, 트랜잭션 일관성, 조인 등 복잡한 검색이 특징이며 대용량 처리 시 성능이 저하된다. (p.8)",
    "concept": "M-05",
    "id": "1ee63612ce"
   },
   {
    "type": "mcq",
    "prompt": "FROM 고객 c, 주문 o 처럼 테이블에 별명을 붙였을 때 조인 조건으로 옳은 것은?",
    "choices": [
     "WHERE c = o",
     "WHERE 고객.c = 주문.o",
     "WHERE c.주문고객 = o.고객아이디",
     "WHERE c.고객아이디 = o.주문고객"
    ],
    "answer": 3,
    "explanation": "테이블 별명을 쓰면 별명.속성 형식으로 속성을 지정한다. 고객의 고객아이디와 주문의 주문고객이 조인 속성이다. (p.78)",
    "concept": "S1-22",
    "id": "2de08180e7"
   },
   {
    "type": "mcq",
    "prompt": "권한 목록에 기록되는 내용으로 옳은 것은?",
    "choices": [
     "어떤 사용자에게 어떤 권한을 부여했는지와 WITH GRANT OPTION 포함 여부",
     "사용자의 비밀번호",
     "테이블의 모든 투플 값",
     "트랜잭션 로그 레코드"
    ],
    "answer": 0,
    "explanation": "권한 목록은 어떤 권한을 부여했는지, WITH GRANT OPTION 포함 여부 등 권한 부여 내용을 기록한다. (p.19)",
    "concept": "G-09",
    "id": "ae9d7fb4dd"
   },
   {
    "type": "mcq",
    "prompt": "insertOne 실행 결과 { \"acknowledged\" : true, \"insertedId\" : ObjectId(\"...\") }에서 insertedId의 의미는?",
    "choices": [
     "컬렉션의 이름",
     "새로 저장된 도큐먼트에 자동으로 붙은 _id 값",
     "삽입된 도큐먼트의 개수",
     "데이터베이스의 버전"
    ],
    "answer": 1,
    "explanation": "insertedId는 저장된 도큐먼트의 _id(ObjectId)다. (p.8)",
    "concept": "H-05",
    "id": "3d633bdc2f"
   },
   {
    "type": "tf",
    "prompt": "검사 시점에는 모든 로그 레코드를 로그 파일에 기록하고 변경 내용을 데이터베이스에 반영한 뒤 <checkpoint L>을 기록하며, L은 현재 실행 중인 트랜잭션 리스트다.",
    "answer": true,
    "explanation": "검사 시점에 <checkpoint L>을 기록하며 L은 실행 중인 트랜잭션 리스트다. (p.44)",
    "concept": "R-18",
    "id": "9564aa1468"
   },
   {
    "type": "code",
    "prompt": "Hong에게 부여된 테이블 생성 시스템 권한을 취소하세요.",
    "answer": "REVOKE CREATE TABLE FROM Hong;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "시스템 권한 취소는 객체를 지정하지 않는다(예제 11-9). (p.18)",
    "concept": "G-07",
    "id": "03c6416ed0"
   },
   {
    "type": "mcq",
    "prompt": "JSON이 지원하지 않지만 몽고DB(BSON)가 추가로 지원하는 데이터형은?",
    "choices": [
     "날짜형",
     "배열",
     "불리언",
     "숫자"
    ],
    "answer": 0,
    "explanation": "JSON은 null, 불리언, 숫자, 문자, 배열, 객체만 지원하고, 몽고DB는 날짜형, 함수, 정규형 등을 추가 지원한다. (p.12)",
    "concept": "H-10",
    "id": "3614d0a9de"
   },
   {
    "type": "predict",
    "prompt": "아래 문장을 모두 실행한 뒤 권한 목록에서 Hong의 권한은?",
    "choices": [
     "INSERT, DELETE, UPDATE(등급, 적립금)",
     "INSERT, DELETE, SELECT(WITH GRANT OPTION)",
     "INSERT, DELETE, SELECT",
     "SELECT"
    ],
    "answer": 2,
    "code": "GRANT SELECT ON 고객 TO Hong;\nGRANT INSERT, DELETE ON 고객 TO PUBLIC;\nGRANT UPDATE(등급, 적립금) ON 고객 TO Park;\nGRANT SELECT ON 고객 TO Lee WITH GRANT OPTION;",
    "lang": "sql",
    "tables": [
     {
      "name": "권한 목록 (고객 테이블)",
      "headers": [
       "사용자",
       "권한"
      ],
      "rows": [
       [
        "Kim",
        "소유자"
       ],
       [
        "Hong",
        "?"
       ],
       [
        "Park",
        "?"
       ],
       [
        "Lee",
        "?"
       ]
      ]
     }
    ],
    "explanation": "Hong은 예제 11-1의 SELECT와 PUBLIC에게 부여된 INSERT, DELETE를 가진다(표 11-1). (p.19)",
    "concept": "G-09",
    "id": "290a69c39b"
   },
   {
    "type": "order",
    "prompt": "주문 테이블을 생성하는 문장(예제 7-3)을 배열하세요.",
    "lines": [
     "CREATE TABLE 주문 (",
     "주문번호 CHAR(3) NOT NULL, 주문고객 VARCHAR(20), 주문제품 CHAR(3), 수량 INT, 배송지 VARCHAR(30), 주문일자 DATE,",
     "PRIMARY KEY(주문번호),",
     "FOREIGN KEY(주문고객) REFERENCES 고객(고객아이디), FOREIGN KEY(주문제품) REFERENCES 제품(제품번호)",
     ");"
    ],
    "lang": "sql",
    "explanation": "속성 정의 뒤에 기본키, 외래키 제약조건을 쓰고 괄호와 세미콜론으로 닫는다. (p.21)",
    "concept": "S1-08",
    "id": "87a64ff3be"
   },
   {
    "type": "essay",
    "prompt": "뷰의 장점 세 가지를 쓰세요.",
    "answer": "① 질의문을 좀 더 쉽게 작성할 수 있다(GROUP BY, 집계 함수, 조인 등을 뷰로 미리 만들어 두면 SELECT, FROM 절만으로 검색). ② 데이터의 보안 유지에 도움이 된다(사용자에게 제공된 뷰를 통해서만 데이터에 접근하도록 권한 설정). ③ 데이터를 좀 더 편리하게 관리할 수 있다(제공된 뷰와 관련 없는 내용에 신경 쓸 필요 없음).",
    "keywords": [
     "질의|쉽게",
     "보안",
     "관리|편리"
    ],
    "explanation": "뷰는 질의 작성 용이, 보안, 편리한 관리라는 장점이 있다. (p.16)",
    "concept": "V-08",
    "id": "fbf2bd910e"
   },
   {
    "type": "order",
    "prompt": "즉시 갱신 회복 기법에서 변경 연산 하나가 처리되는 순서를 배열하세요.",
    "lines": [
     "변경 연산 실행",
     "로그 레코드를 로그 파일에 먼저 기록",
     "변경 결과를 데이터베이스에 즉시 반영"
    ],
    "lang": "text",
    "explanation": "즉시 갱신은 로그 레코드를 먼저 기록한 다음 데이터베이스에 반영한다. (p.37)",
    "concept": "R-15",
    "id": "d097e3dbba"
   },
   {
    "type": "mcq",
    "prompt": "병행 수행에서 직렬 가능성을 확보하는 일반적인 방법은?",
    "choices": [
     "스케줄마다 직렬 가능 여부를 일일이 판단한다",
     "직렬 가능성을 보장하는 병행 제어 기법(예: 로킹)을 사용한다",
     "모든 트랜잭션을 직렬로만 실행한다",
     "덤프를 자주 만든다"
    ],
    "answer": 1,
    "explanation": "직렬 가능 여부 판단은 간단하지 않으므로 직렬 가능성을 보장하는 병행 제어 기법을 사용하는 것이 일반적이다. (p.63)",
    "concept": "R-25",
    "id": "7771afd974"
   },
   {
    "type": "mcq",
    "prompt": "서브 컬렉션 blog.post와 blog.authors에 대한 설명으로 옳은 것은?",
    "choices": [
     "마침표로 구분한 이름으로 체계적으로 관리할 뿐 부모 자식 관계는 아니다",
     "blog를 삭제하면 자동으로 함께 삭제된다",
     "같은 도큐먼트를 공유한다",
     "blog 컬렉션의 자식 컬렉션으로 상속 관계를 가진다"
    ],
    "answer": 0,
    "explanation": "서브 컬렉션은 네임스페이스와 마침표로 구분하며 부모 자식 관계가 아니라 체계적 관리를 위해 쓴다. (p.31)",
    "concept": "M-16",
    "id": "6dbcff5741"
   },
   {
    "type": "mcq",
    "prompt": "주문 테이블에서 (주문고객, 주문제품) 두 속성을 묶어 기본키로 지정하는 올바른 문장은?",
    "choices": [
     "PRIMARY KEY 주문고객 AND 주문제품",
     "PRIMARY KEY(주문고객), PRIMARY KEY(주문제품)",
     "UNIQUE KEY(주문고객 + 주문제품)",
     "PRIMARY KEY(주문고객, 주문제품)"
    ],
    "answer": 3,
    "explanation": "여러 속성으로 구성된 기본키는 PRIMARY KEY 괄호 안에 속성들을 쉼표로 나열한다. (p.14)",
    "concept": "S1-05",
    "id": "3b3e29a337"
   },
   {
    "type": "code",
    "prompt": "제품 테이블에서 제조업체의 수를 중복 없이 세어 검색하세요.",
    "answer": "SELECT COUNT(DISTINCT 제조업체) AS \"제조업체 수\" FROM 제품;",
    "setup": "sales",
    "explanation": "COUNT(DISTINCT 속성)은 서로 다른 값의 개수만 센다(예제 7-31). (p.66)",
    "concept": "S1-19",
    "id": "81262d38aa"
   },
   {
    "type": "order",
    "prompt": "분해가 무손실 분해인지 확인하는 과정을 순서대로 배열하세요.",
    "lines": [
     "릴레이션을 함수 종속에 따라 분해한다",
     "분해된 릴레이션들을 공통 속성으로 자연 조인한다",
     "조인 결과가 분해 전 릴레이션과 같은지 비교한다"
    ],
    "lang": "text",
    "explanation": "분해된 릴레이션들을 자연 조인해 분해 전 릴레이션으로 복원되면 무손실 분해다. (p.21)",
    "concept": "N-10",
    "id": "0a305fd664"
   },
   {
    "type": "tf",
    "prompt": "제품1(제품번호, 재고량, 제조업체) 뷰에 ('p08', 1000, '신선식품')을 삽입하면 제품 테이블의 p08 투플에서 제품명과 단가는 널 값이 된다.",
    "answer": true,
    "explanation": "뷰에 없는 속성(제품명, 단가)은 기본 테이블에서 널 값으로 채워진다. (p.14)",
    "concept": "V-06",
    "id": "83b9ba51e2"
   },
   {
    "type": "code",
    "prompt": "고객아이디가 정확히 5자인 고객의 고객아이디, 고객이름, 등급을 검색하세요.",
    "answer": "SELECT 고객아이디, 고객이름, 등급 FROM 고객 WHERE 고객아이디 LIKE '_____';",
    "setup": "sales",
    "explanation": "_는 한 문자를 뜻하므로 _를 5개 쓴다(예제 7-23). (p.52)",
    "concept": "S1-16",
    "id": "b2d0f84ab9"
   }
  ],
  [
   {
    "type": "code",
    "prompt": "이미 여러 사용자에게 부여된 role_1에 고객 테이블의 수정 권한을 추가해, 모든 사용자에게 한 번에 전달되도록 하세요.",
    "answer": "GRANT UPDATE ON 고객 TO role_1;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "역할에 권한을 추가하면 역할을 부여 받은 모든 사용자에게 변화가 전달된다. (p.22)",
    "concept": "G-10",
    "id": "6044e8edc8"
   },
   {
    "type": "tf",
    "prompt": "교재 기준으로 ORDER BY ... ASC로 정렬하면 널 값은 맨 마지막에, DESC로 정렬하면 맨 먼저 출력된다.",
    "answer": true,
    "explanation": "오름차순 정렬에서 널 값은 맨 마지막에, 내림차순에서는 맨 먼저 출력된다(DBMS마다 다를 수 있음). (p.55)",
    "concept": "S1-18",
    "id": "2806026a63"
   },
   {
    "type": "mcq",
    "prompt": "아래 스케줄에서 발생한 병행 수행의 문제는? (기출 6번)",
    "choices": [
     "갱신 분실",
     "교착 상태",
     "연쇄 복귀",
     "모순성"
    ],
    "answer": 0,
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
    "explanation": "T1이 쓴 4000을 T2가 1500으로 덮어써 T1의 변경 결과가 무효화되었으므로 갱신 분실이다. (p.48)",
    "concept": "R-21",
    "id": "589b498041"
   },
   {
    "type": "essay",
    "prompt": "트랜잭션의 네 가지 특성(ACID)을 각각 설명하세요. (기출 5번)",
    "answer": "원자성: 트랜잭션의 연산들이 모두 정상 실행되거나 하나도 실행되지 않아야 한다(all-or-nothing). 일관성: 트랜잭션이 성공적으로 수행된 후에도 데이터베이스가 일관된 상태를 유지해야 한다. 격리성: 수행 중인 트랜잭션이 완료될 때까지 다른 트랜잭션이 중간 연산 결과에 접근할 수 없다. 지속성: 성공적으로 완료된 트랜잭션의 결과는 영구적이어야 한다.",
    "keywords": [
     "원자성|all-or-nothing",
     "일관성|일관된 상태",
     "격리성|중간",
     "지속성|영구"
    ],
    "explanation": "ACID는 원자성·일관성·격리성·지속성이다. (p.7)",
    "concept": "R-02",
    "id": "b47e8bb7cf"
   },
   {
    "type": "code",
    "prompt": "고객 테이블에서 등급이 vip인 고객의 고객아이디, 고객이름, 나이로 구성된 뷰 우수고객을, 뷰 정의 조건을 위반하는 삽입·수정이 거부되도록 만드세요. (속성 리스트 포함)",
    "answer": "CREATE VIEW 우수고객(고객아이디, 고객이름, 나이) AS SELECT 고객아이디, 고객이름, 나이 FROM 고객 WHERE 등급 = 'vip' WITH CHECK OPTION;",
    "grading": "text",
    "acceptableAnswers": [
     "CREATE VIEW 우수고객 AS SELECT 고객아이디, 고객이름, 나이 FROM 고객 WHERE 등급 = 'vip' WITH CHECK OPTION;"
    ],
    "placeholder": "CREATE VIEW ...",
    "explanation": "WITH CHECK OPTION을 붙이면 vip가 아닌 고객 삽입 등 조건 위반 연산이 거부된다(예제 7-55). (p.6)",
    "concept": "V-03",
    "id": "14c92cfd53"
   },
   {
    "type": "mcq",
    "prompt": "제품 테이블의 CHECK(재고량 >= 0 AND 재고량 <= 10000) 제약이 있을 때 거부되는 문장은?",
    "choices": [
     "UPDATE 제품 SET 재고량 = 12000 WHERE 제품번호 = 'p01';",
     "UPDATE 제품 SET 재고량 = 10000 WHERE 제품번호 = 'p01';",
     "UPDATE 제품 SET 단가 = 12000 WHERE 제품번호 = 'p01';",
     "UPDATE 제품 SET 재고량 = 0 WHERE 제품번호 = 'p01';"
    ],
    "answer": 0,
    "explanation": "CHECK는 재고량이 0 이상 10000 이하일 때만 허용하므로 12000은 제약 위반이다. (p.20)",
    "concept": "S1-07",
    "id": "209567c32f"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB의 \"확장 가능한 설계\"에서 사용하는 확장 방식은?",
    "choices": [
     "확장 불가",
     "Scale-Out (여러 대의 장비로 확장)",
     "Scale-Up (한 대의 장비 성능만 높임)",
     "테이프 백업 확장"
    ],
    "answer": 1,
    "explanation": "몽고DB는 도큐먼트를 자동 재분배하고 요청을 올바른 장비에 라우팅하는 Scale-Out 방식으로 확장한다. (p.21)",
    "concept": "M-13",
    "id": "2434381428"
   },
   {
    "type": "code",
    "prompt": "apple 고객이 15개 이상 주문한 주문제품, 수량, 주문일자를 검색하세요.",
    "answer": "SELECT 주문제품, 수량, 주문일자 FROM 주문 WHERE 주문고객 = 'apple' AND 수량 >= 15;",
    "setup": "sales",
    "explanation": "두 조건을 모두 만족해야 하므로 AND로 연결한다(예제 7-19). (p.46)",
    "concept": "S1-15",
    "id": "388e6f22e9"
   },
   {
    "type": "order",
    "prompt": "정소화 고객이 주문한 제품의 주문 수량을 5개로 수정하는 문장을 배열하세요.",
    "lines": [
     "UPDATE 주문",
     "SET 수량 = 5",
     "WHERE 주문고객 IN (",
     "SELECT 고객아이디 FROM 고객",
     "WHERE 고객이름 = '정소화');"
    ],
    "lang": "sql",
    "explanation": "UPDATE ... SET ... WHERE 절에 부속 질의문을 써서 수정 대상을 고른다(예제 7-51). (p.99)",
    "concept": "S1-28",
    "id": "83bfb03d8f"
   },
   {
    "type": "tf",
    "prompt": "계좌이체 트랜잭션의 인출만 끝난 중간 상태(성호 5,000원, 은경 0원)를 계좌입금 트랜잭션이 읽는 것은 격리성 위반이다.",
    "answer": true,
    "explanation": "수행 중인 트랜잭션의 중간 결과에 다른 트랜잭션이 접근하면 격리성 위반이다. (p.13)",
    "concept": "R-04",
    "id": "99147b1a9d"
   },
   {
    "type": "mcq",
    "prompt": "무손실 분해(nonloss decomposition)의 의미로 옳은 것은?",
    "choices": [
     "중복 데이터를 하나도 남기지 않는 분해",
     "분해 후 속성 수가 같은 분해",
     "분해 후 투플 수가 줄어들지 않는 분해",
     "분해된 릴레이션들을 자연 조인하면 분해 전 릴레이션으로 복원할 수 있는 분해"
    ],
    "answer": 3,
    "explanation": "정규화는 정보 손실 없이 의미상 동등하게 분해해야 하며, 분해된 릴레이션을 자연 조인하면 원래 릴레이션으로 복원되어야 한다. (p.21)",
    "concept": "N-10",
    "id": "c2378591bf"
   },
   {
    "type": "predict",
    "prompt": "다음 도큐먼트에서 x의 데이터형은?",
    "choices": [
     "코드",
     "배열",
     "정규 표현식",
     "문자열"
    ],
    "answer": 2,
    "code": "{\"x\" : /foobar/i}",
    "lang": "javascript",
    "explanation": "/foobar/i는 자바스크립트 정규 표현식이다. (p.13)",
    "concept": "H-12",
    "id": "d739c85753"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 키-값 데이터베이스는 ___ 관리나 세션 관리에 최적이다.",
    "answer": "캐싱",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "캐시",
     "caching"
    ],
    "explanation": "키-값 DB는 캐싱·세션 관리에 최적이다. (p.12)",
    "concept": "M-08",
    "id": "79c609e7fb"
   },
   {
    "type": "mcq",
    "prompt": "이벤트참여 릴레이션에서 apple의 등급을 gold → vip로 바꾸다가 E001, E005 투플만 수정되고 E010은 gold로 남았다. 이 현상은?",
    "choices": [
     "삭제 이상",
     "갱신 이상",
     "무손실 분해",
     "삽입 이상"
    ],
    "answer": 1,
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
    "explanation": "같은 고객의 등급이 서로 다르게 저장되어 데이터 불일치가 생겼으므로 갱신 이상이다. (p.9)",
    "concept": "N-03",
    "id": "2ff2e5c25e"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 고객이름은 {고객아이디, 이벤트번호}에 ___ 함수 종속되어 있다.",
    "answer": "부분",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "고객이름은 기본키 일부인 고객아이디에만 종속되므로 부분 함수 종속이다. (p.19)",
    "concept": "N-08",
    "id": "606aad4ba6"
   },
   {
    "type": "fill",
    "prompt": "한빛제과 제품을 한빛제품 테이블에 한꺼번에 삽입하도록 빈칸을 채우세요.",
    "answer": "SELECT",
    "lang": "sql",
    "ignoreCase": true,
    "code": "INSERT INTO 한빛제품(제품명, 재고량, 단가)\n___ 제품명, 재고량, 단가\nFROM 제품\nWHERE 제조업체 = '한빛제과';",
    "explanation": "INSERT INTO 테이블 SELECT 문; 형식으로 부속 질의문 결과를 삽입한다. (p.95)",
    "concept": "S1-27",
    "id": "ba49df46ef"
   },
   {
    "type": "predict",
    "prompt": "다음 도큐먼트에서 x의 데이터형은?",
    "choices": [
     "숫자 (64비트 부동소수점)",
     "정규 표현식",
     "이진 데이터",
     "문자열"
    ],
    "answer": 0,
    "code": "{\"x\" : 3.14}",
    "lang": "javascript",
    "explanation": "3.14는 64비트 부동소수점 기반 숫자형이다. (p.12)",
    "concept": "H-11",
    "id": "b0e9b681a6"
   },
   {
    "type": "mcq",
    "prompt": "find와 findOne의 차이로 옳은 것은?",
    "choices": [
     "findOne은 조건을 전달할 수 없다",
     "findOne은 컬렉션에서 단일 도큐먼트만 읽는다",
     "findOne은 모든 도큐먼트를 읽는다",
     "find는 도큐먼트를 삭제한다"
    ],
    "answer": 1,
    "explanation": "find와 findOne 모두 읽기 함수이며 findOne은 단일 도큐먼트를 읽는다. (p.9)",
    "concept": "H-07",
    "id": "321ef8be9a"
   },
   {
    "type": "predict",
    "prompt": "제품1(제품번호, 재고량, 제조업체) 뷰에 삽입한 뒤 실행 결과는?",
    "code": "INSERT INTO 제품1 VALUES ('p08', 1000, '신선식품');\n-- 실행 후\nSELECT * FROM 제품 WHERE 제품번호 = 'p08';",
    "lang": "sql",
    "choices": [
     "제품번호 | 제품명 | 재고량 | 단가 | 제조업체\np08 | 신선식품 | 1000 | 0 | 신선식품",
     "제품번호 | 제품명 | 재고량 | 단가 | 제조업체\np08 | NULL | 1000 | NULL | 신선식품",
     "제품번호 | 제품명 | 재고량 | 단가 | 제조업체\n(0행)",
     "제품번호 | 제품명 | 재고량 | 단가 | 제조업체\np08 | 0 | 1000 | 0 | 신선식품"
    ],
    "answer": 1,
    "explanation": "뷰에 대한 삽입은 제품 테이블에 수행되고, 뷰에 없는 제품명·단가는 널이 된다(예제 7-58). (p.14)",
    "concept": "V-06",
    "id": "587ca3cb9a"
   },
   {
    "type": "code",
    "prompt": "제품 테이블에서 제조업체별로 제조한 제품의 개수와 가장 비싼 단가를 검색하세요.",
    "answer": "SELECT 제조업체, COUNT(*) AS 제품수, MAX(단가) AS 최고가 FROM 제품 GROUP BY 제조업체;",
    "setup": "sales",
    "explanation": "GROUP BY 제조업체로 그룹을 나누고 COUNT와 MAX를 함께 쓴다(예제 7-33). (p.70)",
    "concept": "S1-20",
    "id": "69cd44af7d"
   },
   {
    "type": "mcq",
    "prompt": "즉시 갱신 회복 기법에서 로그에 <Ti, start>는 있지만 <Ti, commit>이 없는 트랜잭션은 어떻게 처리하는가?",
    "choices": [
     "undo(Ti)",
     "로그를 무시하고 버린다",
     "redo(Ti)",
     "아무것도 하지 않는다"
    ],
    "answer": 0,
    "explanation": "즉시 갱신에서 완료되기 전에 장애가 난 트랜잭션은 이미 DB에 반영된 변경을 undo로 취소한다. (p.38)",
    "concept": "R-15",
    "id": "6ae0888335"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 2단계 로킹 규약에서 lock만 실행할 수 있는 단계를 ___ 단계라고 한다.",
    "answer": "확장",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "확장 단계는 lock만, 축소 단계는 unlock만 가능하다. (p.70)",
    "concept": "R-28",
    "id": "814fc3e8ea"
   },
   {
    "type": "essay",
    "prompt": "REVOKE 문의 CASCADE와 RESTRICT의 차이를 설명하세요.",
    "answer": "A가 B에게, B가 C에게 같은 권한을 부여했을 때, A가 B의 권한을 CASCADE로 취소하면 B뿐 아니라 C가 부여 받은 권한도 연쇄적으로 함께 취소된다. RESTRICT로 취소하면 B가 다른 사용자에게 권한을 부여하지 않은 경우에만 취소되고, 부여한 경우에는 취소가 거부된다.",
    "keywords": [
     "연쇄",
     "함께 취소",
     "부여하지 않은",
     "거부"
    ],
    "explanation": "CASCADE는 연쇄 취소, RESTRICT는 조건부 취소다. (p.15)",
    "concept": "G-08",
    "id": "6c7f941dd6"
   },
   {
    "type": "order",
    "prompt": "이벤트참여 릴레이션의 삽입 이상 상황을 순서대로 배열하세요.",
    "lines": [
     "이벤트에 참여하지 않은 신규 고객 melon의 정보를 저장하려 한다",
     "기본키의 일부인 이벤트번호에 넣을 값이 없다",
     "널 값을 넣을 수 없어 삽입이 거부된다",
     "삽입하려면 참여하지 않은 임시 이벤트번호까지 넣어야 한다"
    ],
    "lang": "text",
    "explanation": "기본키 일부가 비어 있으면 삽입할 수 없어 불필요한 데이터를 함께 넣어야 하는 삽입 이상이 생긴다. (p.7)",
    "concept": "N-02",
    "id": "0be4e187df"
   },
   {
    "type": "tf",
    "prompt": "시스템 권한을 취소할 때도 ON 절로 대상 객체를 반드시 지정해야 한다.",
    "answer": false,
    "explanation": "시스템 권한은 특정 객체에 대한 권한이 아니므로 취소할 때 객체를 지정하지 않는다(예제 11-9). (p.18)",
    "concept": "G-07",
    "id": "393709e19e"
   }
  ],
  [
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "DELETE FROM 주문;\n-- 실행 후\nSELECT COUNT(*) FROM 주문;",
    "lang": "sql",
    "choices": [
     "COUNT(*)\n0",
     "오류: no such table: 주문",
     "COUNT(*)\n10",
     "COUNT(*)\n1"
    ],
    "answer": 0,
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
    "explanation": "WHERE 없는 DELETE는 모든 투플을 삭제하지만 테이블은 남으므로 COUNT(*)는 0이다. (p.103)",
    "concept": "S1-29",
    "id": "8293ea9a7f"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "INSERT INTO 고객(고객아이디, 고객이름, 나이, 등급, 적립금) VALUES ('tomato', '정은심', 36, 'gold', 4000);\n-- 실행 후\nSELECT 고객이름, 직업, 적립금 FROM 고객 WHERE 고객아이디 = 'tomato';",
    "lang": "sql",
    "choices": [
     "오류: 직업 값이 없어 삽입 실패",
     "고객이름 | 직업 | 적립금\n정은심 | NULL | 4000",
     "고객이름 | 직업 | 적립금\n정은심 | 0 | 4000",
     "고객이름 | 직업 | 적립금\n정은심 | gold | 4000"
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
    "explanation": "속성 리스트에 없는 직업에는 널 값이 들어간다(직업은 NOT NULL이 아님). (p.94)",
    "concept": "S1-26",
    "id": "567ed3523a"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: X → Y, Y → Z이면 Z는 X에 ___ 함수 종속되었다고 한다.",
    "answer": "이행적",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "이행"
    ],
    "explanation": "X → Y, Y → Z이면 X → Z가 성립하며 Z는 X에 이행적으로 함수 종속된다. (p.40)",
    "concept": "N-14",
    "id": "20253c61f3"
   },
   {
    "type": "code",
    "prompt": "고객 테이블에 대한 검색, 삽입, 삭제 권한을 role_1 역할에 추가하세요.",
    "answer": "GRANT SELECT, INSERT, DELETE ON 고객 TO role_1;",
    "grading": "text",
    "acceptableAnswers": [
     "GRANT SELECT, DELETE, INSERT ON 고객 TO role_1;",
     "GRANT INSERT, SELECT, DELETE ON 고객 TO role_1;",
     "GRANT INSERT, DELETE, SELECT ON 고객 TO role_1;",
     "GRANT DELETE, SELECT, INSERT ON 고객 TO role_1;",
     "GRANT DELETE, INSERT, SELECT ON 고객 TO role_1;"
    ],
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "역할에 권한 추가는 GRANT 권한 ON 객체 TO 롤이름; 이다(예제 11-11). (p.24)",
    "concept": "G-11",
    "id": "107d8b8f79"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "DROP VIEW 우수고객;\n-- 실행 후\nSELECT COUNT(*) FROM 고객;",
    "lang": "sql",
    "choices": [
     "오류: no such table: 고객",
     "COUNT(*)\n0",
     "COUNT(*)\n1",
     "COUNT(*)\n7"
    ],
    "answer": 3,
    "explanation": "뷰를 삭제해도 기본 테이블은 영향을 받지 않으므로 고객 테이블의 7개 투플은 그대로다(예제 7-59). (p.17)",
    "concept": "V-09",
    "id": "78e3151c0a"
   },
   {
    "type": "essay",
    "prompt": "비정규형에서 BCNF까지 각 정규화 단계에서 무엇을 제거하는지 설명하세요.",
    "answer": "비정규형에서 도메인이 원자 값만 되도록 분해하면 1NF, 1NF에서 부분 함수 종속을 제거하면 2NF, 2NF에서 이행적 함수 종속을 제거하면 3NF, 3NF에서 후보키가 아닌 결정자를 제거하면 BCNF가 된다.",
    "keywords": [
     "원자",
     "부분 함수 종속",
     "이행적",
     "후보키가 아닌 결정자"
    ],
    "explanation": "정규화 단계마다 제거하는 종속이 다르다. (p.52)",
    "concept": "N-18",
    "id": "23244788cc"
   },
   {
    "type": "essay",
    "prompt": "직렬 스케줄, 비직렬 스케줄, 직렬 가능 스케줄을 각각 설명하세요.",
    "answer": "직렬 스케줄은 인터리빙을 이용하지 않고 각 트랜잭션별로 연산들을 순차적으로 실행하는 스케줄로 항상 정확한 결과를 낸다. 비직렬 스케줄은 인터리빙을 이용해 트랜잭션들을 병행 수행하는 스케줄로 갱신 분실 등의 문제가 생길 수 있다. 직렬 가능 스케줄은 직렬 스케줄과 같이 정확한 결과를 생성하는 비직렬 스케줄이다.",
    "keywords": [
     "순차",
     "인터리빙",
     "병행",
     "정확한 결과|같은 결과"
    ],
    "explanation": "스케줄은 직렬·비직렬·직렬 가능으로 나뉜다. (p.56)",
    "concept": "R-24",
    "id": "e9acd108bf"
   },
   {
    "type": "mcq",
    "prompt": "역할에 객체와 관련된 권한을 추가하는 작업을 담당하는 사람은?",
    "choices": [
     "데이터베이스 관리자만",
     "역할을 부여 받은 사용자",
     "PUBLIC",
     "객체의 소유자"
    ],
    "answer": 3,
    "explanation": "역할 생성·부여·취소·제거는 DB 관리자가, 역할에 객체 권한을 추가하는 것은 객체 소유자가 담당한다. (p.24)",
    "concept": "G-11",
    "id": "2cfbf4af6f"
   },
   {
    "type": "mcq",
    "prompt": "정규화를 수행하는 방법으로 옳은 것은?",
    "choices": [
     "릴레이션들을 조인해 하나로 합친다",
     "중복 투플에 같은 값을 다시 입력한다",
     "속성들 간의 함수 종속성을 판단해 릴레이션을 분해한다",
     "모든 속성에 인덱스를 추가한다"
    ],
    "answer": 2,
    "explanation": "정규화는 이상 현상이 생기지 않도록 함수적 종속성을 판단해 릴레이션을 분해(decomposition)하는 과정이다. (p.12)",
    "concept": "N-01",
    "id": "7376120c00"
   },
   {
    "type": "mcq",
    "prompt": "지연 갱신 회복 기법의 로그 레코드 형식으로 옳은 것은?",
    "choices": [
     "<T1, X, old_value>",
     "<T1, X, new_value> (변경 이후 값만)",
     "<T1, X, old_value, new_value>",
     "<T1, X>"
    ],
    "answer": 1,
    "explanation": "지연 갱신은 undo를 하지 않으므로 변경 이후 값만 기록한다(예: <T1, A, 4000>). (p.41)",
    "concept": "R-17",
    "id": "4f579f818a"
   },
   {
    "type": "mcq",
    "prompt": "집계 함수에 대한 설명으로 옳지 않은 것은?",
    "choices": [
     "WHERE 절에서 조건으로 자유롭게 사용할 수 있다",
     "열 함수(column function)라고도 한다",
     "SELECT 절이나 HAVING 절에서 사용할 수 있다",
     "널인 속성 값은 제외하고 계산한다"
    ],
    "answer": 0,
    "explanation": "집계 함수는 WHERE 절에서는 사용할 수 없고 SELECT 절이나 HAVING 절에서만 사용한다. (p.58)",
    "concept": "S1-19",
    "id": "219da5b37b"
   },
   {
    "type": "mcq",
    "prompt": "updateOne의 두 매개변수에 대한 설명으로 옳은 것은?",
    "choices": [
     "첫 번째는 새 도큐먼트, 두 번째는 컬렉션 이름",
     "첫 번째는 갱신 작업, 두 번째는 찾는 기준",
     "두 매개변수 모두 컬렉션 이름",
     "첫 번째는 수정 대상 도큐먼트를 찾는 기준, 두 번째는 갱신 작업을 설명하는 도큐먼트"
    ],
    "answer": 3,
    "explanation": "updateOne(필터, 갱신 작업) 형식이다. (p.10)",
    "concept": "H-08",
    "id": "1682167fd3"
   },
   {
    "type": "order",
    "prompt": "몽고DB의 구성 요소를 큰 단위부터 작은 단위로 배열하세요.",
    "lines": [
     "데이터베이스",
     "컬렉션",
     "도큐먼트",
     "키와 값"
    ],
    "lang": "text",
    "explanation": "데이터베이스 안에 컬렉션이, 컬렉션 안에 도큐먼트가, 도큐먼트는 키와 값의 집합이다. (p.32)",
    "concept": "M-17",
    "id": "a6c0118045"
   },
   {
    "type": "mcq",
    "prompt": "IoT 센서 데이터 분석 시스템에 가장 적합한 NoSQL 유형은?",
    "choices": [
     "키-값 데이터베이스",
     "문서 기반 데이터베이스",
     "컬럼 기반 데이터베이스",
     "그래프 기반 데이터베이스"
    ],
    "answer": 2,
    "explanation": "컬럼 기반 DB는 IoT 센서 데이터 분석 시스템에 최적이다. (p.16)",
    "concept": "M-10",
    "id": "5dcb66e0f1"
   },
   {
    "type": "order",
    "prompt": "달콤비스킷과 같은 제조업체의 제품명과 단가를 검색하는 문장을 배열하세요.",
    "lines": [
     "SELECT 제품명, 단가",
     "FROM 제품",
     "WHERE 제조업체 = (",
     "SELECT 제조업체 FROM 제품",
     "WHERE 제품명 = '달콤비스킷');"
    ],
    "lang": "sql",
    "explanation": "하위 질의문은 괄호로 묶어 WHERE 절의 비교 대상 자리에 쓴다(예제 7-40). (p.82)",
    "concept": "S1-23",
    "id": "8c8c0982e0"
   },
   {
    "type": "mcq",
    "prompt": "캐싱이나 세션 관리에 가장 적합한 NoSQL 유형은?",
    "choices": [
     "그래프 기반 데이터베이스",
     "문서 기반 데이터베이스",
     "컬럼 기반 데이터베이스",
     "키-값 데이터베이스"
    ],
    "answer": 3,
    "explanation": "키-값 DB는 가장 단순하고 질의 처리 속도가 빨라 캐싱·세션 관리에 최적이다. (p.12)",
    "concept": "M-08",
    "id": "5551249a05"
   },
   {
    "type": "mcq",
    "prompt": "업체별제품수(제조업체, 제품수) 뷰에서 \"제품수\"라는 이름을 따로 정의해야 했던 이유는?",
    "choices": [
     "제품수 속성에 널 값이 있기 때문",
     "WITH CHECK OPTION을 쓰려면 반드시 이름을 바꿔야 하기 때문",
     "제품 테이블의 기본키이기 때문",
     "기본 테이블에 없던 속성으로 집계 함수 COUNT(*)로 계산되기 때문"
    ],
    "answer": 3,
    "explanation": "제품수는 기본 테이블에 원래 있던 속성이 아니라 집계 함수로 계산된 값이므로 뷰에서 새 이름을 정의한다. (p.8)",
    "concept": "V-04",
    "id": "63c0754566"
   },
   {
    "type": "predict",
    "prompt": "아래 비직렬 스케줄 A의 최종 결과는?",
    "choices": [
     "X = 2500, Y = 2500",
     "X = 2000, Y = 2500",
     "X = 2000, Y = 2000",
     "X = 4000, Y = 1500"
    ],
    "answer": 2,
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
    "explanation": "X와 Y 모두 T1이 먼저 1000을 더하고 T2가 0.5배 하므로 T1→T2 직렬 결과와 같다. (p.61)",
    "concept": "R-24",
    "id": "73fc3870aa"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 가장 최근 복사본 이후의 변경 연산을 로그로 다시 실행하는 회복 연산은 ___(재실행)이다.",
    "answer": "redo",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "redo는 복사본 이후의 모든 변경 연산을 재실행한다. (p.32)",
    "concept": "R-13",
    "id": "99e3bde443"
   },
   {
    "type": "mcq",
    "prompt": "성호(10,000원) → 은경(0원) 5,000원 계좌이체 중 인출 UPDATE만 실행된 뒤 장애가 났다. 원자성을 지키려면?",
    "choices": [
     "입금만 따로 다시 실행해 은경을 5,000원으로 만든다",
     "인출 작업을 취소해 성호 10,000원, 은경 0원 상태로 되돌린다",
     "성호 5,000원, 은경 0원 상태로 그대로 둔다",
     "두 계좌를 모두 0원으로 만든다"
    ],
    "answer": 1,
    "explanation": "장애가 나면 수행한 연산을 모두 취소해 이체 전 상태로 되돌려야 원자성이 지켜진다. (p.9)",
    "concept": "R-02",
    "id": "8de2c9b740"
   },
   {
    "type": "predict",
    "prompt": "test DB에서 다음을 실행한 결과로 옳은 것은?",
    "choices": [
     "test.movies",
     "{ \"acknowledged\" : true, \"matchedCount\" : 1, \"modifiedCount\" : 1 }",
     "{ \"acknowledged\" : true, \"insertedId\" : ObjectId(\"61a51613065f36387bf557b8\") }",
     "{ \"acknowledged\" : true, \"deletedCount\" : 1 }"
    ],
    "answer": 2,
    "code": "movie = {\"title\" : \"Star Wars: Episode 4 - A New Hope\",\n         \"director\" : \"George Lucas\", \"year\" : 1977}\n> db.movies.insertOne(movie)",
    "lang": "javascript",
    "explanation": "insertOne은 acknowledged와 새 도큐먼트의 insertedId를 반환한다. (p.8)",
    "concept": "H-05",
    "id": "441574a669"
   },
   {
    "type": "code",
    "prompt": "제품 테이블에서 제조업체별 제품 수로 구성된 뷰를 업체별제품수(제조업체, 제품수)라는 이름으로 만드세요. (브라우저 DB는 WITH CHECK OPTION을 지원하지 않으므로 생략하고 작성하세요)",
    "answer": "CREATE VIEW 업체별제품수(제조업체, 제품수) AS SELECT 제조업체, COUNT(*) FROM 제품 GROUP BY 제조업체;",
    "setup": "sales",
    "check": "SELECT * FROM 업체별제품수;",
    "placeholder": "CREATE VIEW ...",
    "explanation": "집계 함수로 계산한 속성은 뷰에서 새 이름을 정의한다(예제 7-56). (p.8)",
    "concept": "V-04",
    "id": "b9684aa879"
   },
   {
    "type": "mcq",
    "prompt": "정규화에서 고려할 필요가 없는 함수 종속은?",
    "choices": [
     "담당강사번호 → 인터넷강좌",
     "고객아이디 → 고객이름",
     "등급 → 할인율",
     "{고객아이디, 이벤트번호} → 이벤트번호"
    ],
    "answer": 3,
    "explanation": "결정자와 종속자가 같거나 결정자가 종속자를 포함하는 당연한 함수 종속은 고려하지 않는다. (p.20)",
    "concept": "N-09",
    "id": "895eadc0e7"
   },
   {
    "type": "order",
    "prompt": "insertOne으로 저장한 도큐먼트를 확인하기까지의 과정을 순서대로 배열하세요.",
    "lines": [
     "movie 변수에 도큐먼트를 만든다",
     "insertOne으로 movies 컬렉션에 저장한다",
     "몽고DB가 _id에 ObjectId를 자동으로 추가한다",
     "find().pretty()로 _id가 포함된 도큐먼트를 확인한다"
    ],
    "lang": "text",
    "explanation": "저장 시 _id가 자동 추가되고 find로 확인할 수 있다. (p.8)",
    "concept": "H-06",
    "id": "6903f93ee5"
   },
   {
    "type": "code",
    "prompt": "달콤비스킷을 생산한 제조업체가 만든 제품들의 제품명과 단가를 부속 질의문으로 검색하세요.",
    "answer": "SELECT 제품명, 단가 FROM 제품 WHERE 제조업체 = (SELECT 제조업체 FROM 제품 WHERE 제품명 = '달콤비스킷');",
    "setup": "sales",
    "explanation": "하위 질의 결과가 한 행이므로 = 비교 연산자를 쓴다(예제 7-40). (p.82)",
    "concept": "S1-23",
    "id": "97f3afa444"
   }
  ]
 ]
};
