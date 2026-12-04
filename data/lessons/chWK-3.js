// 자동 생성: tools/week_gen/build.py — 직접 고치지 말고 tools/week_gen/m*.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "3일차",
 "emoji": "🔥",
 "notes": [
  {
   "title": "3일차 핵심 개념",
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
      "**FOREIGN KEY와 ON DELETE/ON UPDATE 옵션(NO ACTION·CASCADE·SET NULL·SET DEFAULT)** (p.15~17)",
      "**집계 함수(COUNT·SUM·AVG·MAX·MIN), 널 제외, COUNT(*)·COUNT(DISTINCT)** (p.58~66)",
      "**GROUP BY 그룹별 검색과 SELECT 절 제한** (p.67~73)",
      "**HAVING(집계 조건은 WHERE 불가)** (p.71~72)"
     ]
    },
    {
     "type": "h",
     "text": "7장 SQL 2 · 뷰 (9문제)"
    },
    {
     "type": "list",
     "items": [
      "**변경 불가능한 뷰의 특징(기본키 미포함·집계·DISTINCT·GROUP BY·조인)** (p.10~15)",
      "**WITH CHECK OPTION** (p.5~6)",
      "**뷰의 개념: 기본 테이블 기반 가상 테이블** (p.3~4)",
      "**CREATE VIEW 구문, 속성 리스트 생략, ORDER BY 사용 불가** (p.5~7)"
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
      "**갱신 이상** (p.4~9)",
      "**함수 종속 X→Y(결정자·종속자)** (p.13~14)",
      "**완전 함수 종속 vs 부분 함수 종속** (p.17~19)"
     ]
    },
    {
     "type": "h",
     "text": "10장 회복·병행 제어 (19문제)"
    },
    {
     "type": "list",
     "items": [
      "**redo와 undo** (p.32)",
      "**즉시 갱신 회복 기법(형광펜 강조)** (p.36~38)",
      "**지연 갱신 회복 기법(형광펜 강조)** (p.41~43)",
      "**일관성** (p.10~11)"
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
      "**역할 부여·취소·제거(DROP ROLE)와 담당자** (p.25~28)"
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
      "**NoSQL 특징 4가지** (p.7)",
      "**키-값 데이터베이스** (p.11~12)"
     ]
    },
    {
     "type": "h",
     "text": "몽고DB 쉘 (11문제)"
    },
    {
     "type": "list",
     "items": [
      "**find().pretty()와 _id 자동 추가** (p.8)",
      "**객체 ID(12바이트)·이진 데이터·코드** (p.14)",
      "**db 명령과 use 명령** (p.6)",
      "**insertOne과 결과(acknowledged·insertedId)** (p.8)"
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
    "type": "code",
    "prompt": "Hong에게 부여한 role_1 역할을 취소하세요.",
    "answer": "REVOKE role_1 FROM Hong;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "역할 취소는 REVOKE 롤이름 FROM 사용자; 이다(예제 11-13). (p.27)",
    "concept": "G-12",
    "id": "849914dc54"
   },
   {
    "type": "mcq",
    "prompt": "\"X가 Y를 함수적으로 결정한다\"의 의미로 옳은 것은?",
    "choices": [
     "하나의 Y 값에 대한 X 값이 항상 하나다",
     "릴레이션의 모든 투플에서 하나의 X 값에 대한 Y 값이 항상 하나다",
     "X 값이 정해지면 Y 값이 여러 개 존재한다",
     "X와 Y의 값이 항상 같다"
    ],
    "answer": 1,
    "explanation": "모든 투플에서 X 값 하나에 대응하는 Y 값이 항상 하나이면 X가 Y를 함수적으로 결정한다. (p.13)",
    "concept": "N-05",
    "id": "8c5204b365"
   },
   {
    "type": "mcq",
    "prompt": "아래 릴레이션이 1NF를 만족하지 못하는 이유는?",
    "choices": [
     "기본키가 없기 때문",
     "등급 → 할인율 종속이 있기 때문",
     "할인율이 % 기호를 포함하기 때문",
     "이벤트번호·당첨여부 속성이 여러 값을 가지는 다중 값 속성이기 때문"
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
    "explanation": "한 투플의 이벤트번호와 당첨여부에 여러 값이 들어 있어 원자 값 조건을 위반한다. (p.26)",
    "concept": "N-12",
    "id": "4bfaaf9e4f"
   },
   {
    "type": "order",
    "prompt": "검사 시점에서 수행하는 작업을 순서대로 배열하세요.",
    "lines": [
     "메인 메모리의 모든 로그 레코드를 로그 파일에 기록",
     "데이터 변경 내용을 데이터베이스에 반영",
     "<checkpoint L> 로그 레코드 기록"
    ],
    "lang": "text",
    "explanation": "로그 레코드 기록 → DB 반영 → <checkpoint L> 기록 순이다. (p.44)",
    "concept": "R-18",
    "id": "811eda6e89"
   },
   {
    "type": "essay",
    "prompt": "이행적 함수 종속의 정의를 쓰고, 고객(고객아이디, 등급, 할인율)에서 예를 들어 설명하세요.",
    "answer": "X → Y와 Y → Z가 존재하면 논리적으로 X → Z가 성립하는데, 이때 Z가 X에 이행적으로 함수 종속되었다고 한다. 고객 릴레이션에서 고객아이디 → 등급, 등급 → 할인율이 성립하므로 할인율은 고객아이디에 이행적으로 함수 종속된다.",
    "keywords": [
     "X → Y|X→Y",
     "Y → Z|Y→Z",
     "고객아이디",
     "등급",
     "할인율"
    ],
    "explanation": "이행적 함수 종속은 X → Y → Z 관계에서 생긴다. (p.40)",
    "concept": "N-14",
    "id": "096d6f64e0"
   },
   {
    "type": "code",
    "prompt": "업체번호(CHAR(3), 기본키), 업체명(VARCHAR(20)), 주소(VARCHAR(100)), 전화번호(VARCHAR(20))로 구성된 배송업체 테이블을 생성하세요.",
    "answer": "CREATE TABLE 배송업체 (업체번호 CHAR(3) NOT NULL, 업체명 VARCHAR(20), 주소 VARCHAR(100), 전화번호 VARCHAR(20), PRIMARY KEY(업체번호));",
    "setup": "sales",
    "check": "SELECT name, pk FROM pragma_table_info('배송업체');",
    "placeholder": "CREATE TABLE 배송업체 (...);",
    "explanation": "CREATE TABLE 문에 속성 이름과 데이터 타입, 기본키를 정의한다(예제 7-4). 채점은 생성된 속성 이름 목록으로 한다. (p.22)",
    "concept": "S1-04",
    "id": "b751f66394"
   },
   {
    "type": "essay",
    "prompt": "NoSQL과 관계형 데이터베이스의 관계, 그리고 DBMS 선택 시 고려할 점을 예를 들어 설명하세요.",
    "answer": "NoSQL은 관계형 DB의 경쟁자가 아니라 상호 보완적 관계로, 관계형 DB가 부적합한 새로운 환경에서 선택의 폭을 넓히는 대안이다. 데이터 형태와 처리 목적에 맞는 DBMS를 선택해야 한다. 예를 들어 일관성이 중요하고 복잡한 질의가 필요한 인사·회계 자료는 관계형 DB, 빠르게 대량으로 생성되고 삽입 위주인 SNS 이미지·CCTV 영상·센싱 데이터는 NoSQL이 적합하다.",
    "keywords": [
     "상호 보완|보완",
     "대안",
     "인사|회계",
     "SNS|CCTV|센싱"
    ],
    "explanation": "NoSQL과 관계형 DB는 상호 보완적이다. (p.9)",
    "concept": "M-06",
    "id": "df5f08b263"
   },
   {
    "type": "predict",
    "prompt": "쉘에서 다음을 실행한 결과는?",
    "choices": [
     "Hello, World!",
     "MongoDB, World!",
     "Hello, MongoDB!",
     "Hello, MongoDB, World!"
    ],
    "answer": 2,
    "code": "> \"Hello, World!\".replace(\"World\", \"MongoDB\")",
    "lang": "javascript",
    "explanation": "\"World\"가 대소문자까지 일치하므로 MongoDB로 치환된다. (p.5)",
    "concept": "H-02",
    "id": "3816eb0178"
   },
   {
    "type": "mcq",
    "prompt": "3NF에서 BCNF로 정규화할 때 제거하는 것은?",
    "choices": [
     "후보키가 아닌 결정자",
     "다치 종속",
     "부분 함수 종속",
     "이행적 함수 종속"
    ],
    "answer": 0,
    "explanation": "3NF → BCNF는 후보키가 아닌 결정자를 제거하는 단계다. (p.52)",
    "concept": "N-18",
    "id": "82d16e1b58"
   },
   {
    "type": "mcq",
    "prompt": "REVOKE ... RESTRICT; 에서 권한 취소가 수행되는 경우는?",
    "choices": [
     "항상 수행된다",
     "권한이 취소되는 사용자가 다른 사용자에게 권한을 부여한 경우",
     "권한이 취소되는 사용자가 다른 사용자에게 그 권한을 부여하지 않은 경우",
     "모든 사용자의 권한이 동시에 취소되는 경우"
    ],
    "answer": 2,
    "explanation": "RESTRICT는 취소 대상 사용자가 다른 사용자에게 권한을 부여하지 않았을 때만 취소한다. (p.15)",
    "concept": "G-08",
    "id": "23e41b4065"
   },
   {
    "type": "tf",
    "prompt": "지속성을 보장하려면 트랜잭션 완료 후에 발생하는 장애에 대비한 회복 기능이 필요하다.",
    "answer": true,
    "explanation": "지속성은 완료 후 발생하는 장애에 대한 회복 기능으로 보장된다. (p.15)",
    "concept": "R-05",
    "id": "34a8948572"
   },
   {
    "type": "mcq",
    "prompt": "\"고정 길이\" 문자열을 저장하는 데이터 타입은?",
    "choices": [
     "VARCHAR(n)",
     "NUMERIC(p, s)",
     "DATE",
     "CHAR(n)"
    ],
    "answer": 3,
    "explanation": "CHAR(n)은 길이가 n인 고정 길이 문자열, VARCHAR(n)은 최대 n인 가변 길이 문자열이다. (p.13)",
    "concept": "S1-04",
    "id": "f28851f1e7"
   },
   {
    "type": "mcq",
    "prompt": "문서 기반 데이터베이스의 설명으로 옳은 것은?",
    "choices": [
     "값의 내용을 이용한 질의가 전혀 불가능하다",
     "키와 문서의 쌍으로 저장하며, 문서는 JSON·XML 같은 계층적 반정형 구조다",
     "노드와 간선으로 데이터와 관계를 표현한다",
     "관련 있는 컬럼 값들을 컬럼 패밀리로 묶는다"
    ],
    "answer": 1,
    "explanation": "문서 기반은 키-값 모델이 확장된 형태로, 트리 형태 계층 구조의 문서를 저장하며 문서는 객체지향의 객체와 유사하다. (p.13)",
    "concept": "M-09",
    "id": "1438285d8e"
   },
   {
    "type": "essay",
    "prompt": "WHERE 절과 HAVING 절의 차이를 집계 함수와 관련지어 설명하세요.",
    "answer": "WHERE 절은 개별 투플에 대한 검색 조건을 지정하며 집계 함수를 사용할 수 없다. HAVING 절은 GROUP BY로 나눈 그룹에 대한 조건을 지정하며, 집계 함수를 이용한 조건(예: COUNT(*) >= 3)은 HAVING 절에 작성한다.",
    "keywords": [
     "투플|행",
     "그룹",
     "GROUP BY",
     "집계 함수",
     "HAVING"
    ],
    "explanation": "집계 함수는 WHERE 절에서 쓸 수 없고 그룹 조건은 HAVING에 작성한다. (p.71)",
    "concept": "S1-21",
    "id": "4cf4f761d0"
   },
   {
    "type": "mcq",
    "prompt": "movie 도큐먼트를 movies 컬렉션에 저장하는 명령은?",
    "choices": [
     "db.movies.save.one(movie)",
     "db.movies.find(movie)",
     "insert movie into movies",
     "db.movies.insertOne(movie)"
    ],
    "answer": 3,
    "explanation": "insertOne 함수로 도큐먼트 하나를 컬렉션에 저장한다. (p.8)",
    "concept": "H-05",
    "id": "fb07752e75"
   },
   {
    "type": "tf",
    "prompt": "redo는 데이터베이스 내용이 전반적으로 손상된 경우에, undo는 변경 중이었거나 이미 변경된 내용만 신뢰성을 잃은 경우에 주로 사용한다.",
    "answer": true,
    "explanation": "redo는 전반적 손상, undo는 변경된 내용만 신뢰성을 잃은 경우에 주로 쓴다. (p.32)",
    "concept": "R-13",
    "id": "0a0efe1dc0"
   },
   {
    "type": "fill",
    "prompt": "banana가 주문한 제품의 제품명과 제조업체를 검색하세요. (하위 질의 결과가 여러 행)",
    "answer": "IN",
    "lang": "sql",
    "ignoreCase": true,
    "code": "SELECT 제품명, 제조업체 FROM 제품\nWHERE 제품번호 ___ (SELECT 주문제품 FROM 주문 WHERE 주문고객 = 'banana');",
    "explanation": "다중 행 부속 질의문에는 = 대신 IN을 사용한다(예제 7-42). (p.84)",
    "concept": "S1-24",
    "id": "069bda9474"
   },
   {
    "type": "order",
    "prompt": "삭제하려는 뷰를 참조하는 제약조건이 있다. 뷰를 삭제하는 과정을 순서대로 배열하세요.",
    "lines": [
     "삭제할 뷰를 참조하는 제약조건이 있는지 확인한다",
     "관련된 제약조건을 먼저 삭제한다",
     "DROP VIEW 우수고객; 을 실행한다"
    ],
    "lang": "text",
    "explanation": "삭제할 뷰를 참조하는 제약조건이 존재하면 뷰 삭제가 수행되지 않으므로 제약조건을 먼저 삭제한다. (p.17)",
    "concept": "V-09",
    "id": "3244d8467a"
   },
   {
    "type": "mcq",
    "prompt": "키-값 데이터베이스의 예는?",
    "choices": [
     "BigTable, HBase",
     "몽고DB, 카우치DB",
     "다이나모DB, 레디스",
     "Neo4J, OrientDB"
    ],
    "answer": 2,
    "explanation": "키-값: 다이나모DB·레디스, 문서: 몽고DB·카우치DB, 컬럼: BigTable·HBase·Cassandra, 그래프: Neo4J·OrientDB. (p.12)",
    "concept": "M-08",
    "id": "a66bb4b652"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 릴레이션의 모든 결정자가 ___이면 BCNF다.",
    "answer": "후보키",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "BCNF는 모든 결정자가 후보키인 정규형이다. (p.45)",
    "concept": "N-16",
    "id": "29e5465af8"
   },
   {
    "type": "mcq",
    "prompt": "ORDER BY 절에서 정렬 방식을 생략하면?",
    "choices": [
     "오류가 발생한다",
     "오름차순(ASC)으로 정렬된다",
     "입력 순서대로 출력된다",
     "내림차순(DESC)으로 정렬된다"
    ],
    "answer": 1,
    "explanation": "오름차순은 ASC, 내림차순은 DESC이며 생략하면 기본은 오름차순이다. (p.55)",
    "concept": "S1-18",
    "id": "b99c348f4d"
   },
   {
    "type": "tf",
    "prompt": "DISTINCT 키워드를 포함하여 정의한 뷰는 변경 불가능한 뷰에 해당한다.",
    "answer": true,
    "explanation": "DISTINCT를 포함하는 뷰는 변경할 수 없다. (p.10)",
    "concept": "V-07",
    "id": "ce914d4a9e"
   },
   {
    "type": "fill",
    "prompt": "고객아이디에 널 값이 들어가지 않도록 빈칸을 채우세요.",
    "answer": "NOT NULL",
    "lang": "sql",
    "ignoreCase": true,
    "code": "CREATE TABLE 고객 (\n  고객아이디 VARCHAR(20) ___,\n  고객이름 VARCHAR(10) NOT NULL,\n  ...\n);",
    "explanation": "널 값을 허용하지 않을 때는 NOT NULL을 지정한다. (p.19)",
    "concept": "S1-03",
    "id": "f9d43b7a80"
   },
   {
    "type": "predict",
    "prompt": "아래 문장을 순서대로 실행한 뒤 Hong과 Park의 고객 테이블 권한은?",
    "choices": [
     "Hong, Park 모두 SELECT·INSERT·DELETE 권한이 남는다",
     "Hong만 권한이 남는다",
     "Park만 권한이 남는다",
     "Hong, Park 모두 SELECT·INSERT·DELETE 권한이 없다"
    ],
    "answer": 3,
    "code": "CREATE ROLE role_1;\nGRANT SELECT, INSERT, DELETE ON 고객 TO role_1;\nGRANT role_1 TO Hong;\nGRANT role_1 TO Park;\nDROP ROLE role_1;",
    "lang": "sql",
    "explanation": "역할을 제거하면 역할을 부여 받은 모든 사용자에게서 역할의 권한이 모두 취소된다. (p.28)",
    "concept": "G-12",
    "id": "1b889ac502"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 메인 메모리 버퍼 블록의 데이터 X를 디스크 블록으로 옮기는 연산은 ___(X)이다.",
    "answer": "output",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "output(X)는 버퍼 블록에서 디스크 블록으로 X를 옮긴다. (p.27)",
    "concept": "R-11",
    "id": "ea8528d2c2"
   }
  ],
  [
   {
    "type": "essay",
    "prompt": "WITH CHECK OPTION의 의미를 우수고객(WHERE 등급 = 'vip') 뷰를 예로 들어 설명하세요.",
    "answer": "WITH CHECK OPTION은 뷰에 삽입이나 수정 연산을 할 때 뷰를 정의한 SELECT 문의 조건을 만족해야만 적용되도록 하는 제약조건이다. 우수고객 뷰에 vip 등급이 아닌 고객을 삽입하거나, 등급을 vip가 아닌 값으로 수정하는 등 뷰 정의 조건을 위반하면 실행이 거부된다.",
    "keywords": [
     "삽입|수정",
     "조건",
     "거부",
     "vip"
    ],
    "explanation": "WITH CHECK OPTION은 뷰 정의 조건을 위반하는 삽입·수정을 거부한다. (p.6)",
    "concept": "V-03",
    "id": "53400bd5b0"
   },
   {
    "type": "tf",
    "prompt": "NoSQL은 트랜잭션을 지원하지 않아 일관성 유지를 보장하기 어렵다.",
    "answer": true,
    "explanation": "교재의 비교표에서 NoSQL은 트랜잭션을 지원하지 않아 일관성 유지 보장이 어렵다고 정리한다. (p.8)",
    "concept": "M-05",
    "id": "056c1b2eba"
   },
   {
    "type": "mcq",
    "prompt": "SQL의 특징으로 옳은 것은?",
    "choices": [
     "오라클에서만 쓰는 전용 언어이다",
     "데이터를 어떻게 찾을지 처리 순서를 모두 기술해야 하는 절차적 언어이다",
     "사용자는 무엇을 원하는지만 기술하는 비절차적 언어이다",
     "삽입 SQL 방식으로만 사용할 수 있다"
    ],
    "answer": 2,
    "explanation": "SQL은 사용자가 원하는 것만 명시하는 비절차적 언어로, ANSI/ISO 표준이며 대화식 SQL과 삽입 SQL 형태로 쓸 수 있다. (p.3)",
    "concept": "S1-01",
    "id": "e67f139f70"
   },
   {
    "type": "mcq",
    "prompt": "db.movies.find().pretty()에서 pretty 함수의 역할은?",
    "choices": [
     "출력 결과를 보기 좋게 정렬해 보여 준다",
     "첫 번째 도큐먼트만 보여 준다",
     "중복 도큐먼트를 제거한다",
     "도큐먼트를 정렬해 저장한다"
    ],
    "answer": 0,
    "explanation": "find로 내용을 확인하고 pretty로 보기 좋게 정렬해 출력한다. (p.8)",
    "concept": "H-06",
    "id": "171e1f3951"
   },
   {
    "type": "order",
    "prompt": "20세 이상 고객을 등급별로 묶어 2명 이상인 등급만 등급 순으로 검색하는 문장을 배열하세요.",
    "lines": [
     "SELECT 등급, COUNT(*) AS 고객수",
     "FROM 고객",
     "WHERE 나이 >= 20",
     "GROUP BY 등급",
     "HAVING COUNT(*) >= 2",
     "ORDER BY 등급;"
    ],
    "lang": "sql",
    "explanation": "SELECT 문의 절 순서는 SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY다. (p.67)",
    "concept": "S1-20",
    "id": "4c9f77ede7"
   },
   {
    "type": "tf",
    "prompt": "이미 만든 뷰를 기반으로 또 다른 뷰를 만들 수 있다.",
    "answer": true,
    "explanation": "다른 뷰를 기반으로 새로운 뷰를 만드는 것도 가능하다. (p.3)",
    "concept": "V-01",
    "id": "e517eda053"
   },
   {
    "type": "mcq",
    "prompt": "2NF 고객(고객아이디, 등급, 할인율)에서 apple의 할인율만 15%로 수정했다. 어떤 문제가 생기는가?",
    "choices": [
     "gold 등급의 할인율이 10%와 15%로 불일치하는 갱신 이상",
     "아무 문제도 생기지 않는다",
     "banana의 정보가 사라지는 삭제 이상",
     "새 등급을 추가할 수 없는 삽입 이상"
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
    "explanation": "등급 → 할인율 종속 때문에 같은 gold 등급의 할인율이 서로 달라지는 갱신 이상이 생긴다. (p.38)",
    "concept": "N-03",
    "id": "090b4cca02"
   },
   {
    "type": "fill",
    "prompt": "모든 사용자에게 고객 테이블의 삽입·삭제 권한을 부여하세요.",
    "answer": "PUBLIC",
    "lang": "sql",
    "ignoreCase": true,
    "code": "GRANT INSERT, DELETE ON 고객 TO ___;",
    "explanation": "모든 사용자에게 부여할 때는 PUBLIC을 쓴다(예제 11-2). (p.12)",
    "concept": "G-05",
    "id": "f39bf7797f"
   },
   {
    "type": "mcq",
    "prompt": "NoSQL이 ACID 대신 제공하는 BASE 중 \"S\"의 의미는?",
    "choices": [
     "Soft State: 데이터 상태에 대한 일시적 불일치를 허용",
     "Serializable: 직렬 가능성 보장",
     "Strong Consistency: 항상 즉시 일관성 보장",
     "Schema: 고정된 스키마 사용"
    ],
    "answer": 0,
    "explanation": "BASE는 Basically Available, Soft State, Eventually Consistent다. (p.6)",
    "concept": "M-03",
    "id": "22cb2e256c"
   },
   {
    "type": "mcq",
    "prompt": "함수 종속을 판단할 때 유의할 점으로 옳은 것은?",
    "choices": [
     "현재 릴레이션에 저장된 값만 보고 판단한다",
     "현재 저장된 값만이 아니라 속성 자체의 특성과 의미를 기반으로 판단한다",
     "결정자는 반드시 기본키여야 한다",
     "기본키는 다른 속성을 결정할 수 없다"
    ],
    "answer": 1,
    "explanation": "속성 값은 계속 변할 수 있으므로 현재 값만 보지 말고 속성의 특성과 의미를 기반으로 판단해야 한다. (p.16)",
    "concept": "N-07",
    "id": "269b61a5cd"
   },
   {
    "type": "predict",
    "prompt": "계좌이체(성호 → 은경 5,000원)가 완료된 뒤 계좌입금(은경 +1,000원)이 수행되었다. 초기 성호 10,000원, 은경 0원일 때 최종 잔액은?",
    "choices": [
     "성호 4,000원, 은경 6,000원",
     "성호 5,000원, 은경 6,000원",
     "성호 5,000원, 은경 5,000원",
     "성호 10,000원, 은경 1,000원"
    ],
    "answer": 1,
    "explanation": "격리성이 지켜져 계좌이체 완료 후 계좌입금이 수행되면 은경은 5,000 + 1,000 = 6,000원이다. (p.14)",
    "concept": "R-03",
    "id": "c260e28958"
   },
   {
    "type": "code",
    "prompt": "고객아이디 strawberry, 고객이름 최유경, 나이 30, 등급 vip, 직업 공무원, 적립금 100인 고객을 삽입하세요.",
    "answer": "INSERT INTO 고객(고객아이디, 고객이름, 나이, 등급, 직업, 적립금) VALUES ('strawberry', '최유경', 30, 'vip', '공무원', 100);",
    "setup": "sales",
    "check": "SELECT * FROM 고객;",
    "placeholder": "INSERT INTO ...",
    "explanation": "INSERT INTO 테이블(속성들) VALUES (값들); 형식이며 속성 리스트는 생략할 수 있다(예제 7-47). (p.91)",
    "concept": "S1-26",
    "id": "96ac8d070f"
   },
   {
    "type": "mcq",
    "prompt": "WITH GRANT OPTION의 의미는?",
    "choices": [
     "부여 받은 권한을 다른 사용자에게도 부여할 수 있게 한다",
     "권한을 일정 기간 후 자동 취소한다",
     "권한을 모든 사용자에게 부여한다",
     "권한 취소 시 연쇄적으로 취소한다"
    ],
    "answer": 0,
    "explanation": "WITH GRANT OPTION으로 받은 사용자는 그 권한을 다른 사용자에게 다시 부여할 수 있다. (p.11)",
    "concept": "G-05",
    "id": "07ba0faa42"
   },
   {
    "type": "order",
    "prompt": "이벤트참여 릴레이션의 삭제 이상 상황을 순서대로 배열하세요.",
    "lines": [
     "orange가 E004 이벤트 참여를 취소한다",
     "orange의 이벤트참여 투플을 삭제한다",
     "이벤트와 관련 없는 고객이름·등급 정보까지 함께 사라진다"
    ],
    "lang": "text",
    "explanation": "투플 삭제로 꼭 필요한 고객 정보까지 사라지는 연쇄 삭제가 삭제 이상이다. (p.11)",
    "concept": "N-04",
    "id": "e83dd149ea"
   },
   {
    "type": "tf",
    "prompt": "CHECK 제약조건에는 CONSTRAINT 키워드로 고유한 이름을 붙일 수 있다.",
    "answer": true,
    "explanation": "CONSTRAINT CHK_CPY CHECK(제조업체 = '한빛제과')처럼 제약조건에 이름을 부여할 수 있다. (p.18)",
    "concept": "S1-07",
    "id": "aab3a6eec7"
   },
   {
    "type": "order",
    "prompt": "지연 갱신 회복 기법에서 트랜잭션이 처리되는 순서를 배열하세요.",
    "lines": [
     "트랜잭션 수행 중 변경 결과를 로그에만 기록",
     "트랜잭션이 부분 완료됨",
     "로그 내용을 이용해 데이터베이스에 한 번에 반영"
    ],
    "lang": "text",
    "explanation": "지연 갱신은 로그에만 기록했다가 부분 완료 후 DB에 한 번에 반영한다. (p.41)",
    "concept": "R-17",
    "id": "35b606d213"
   },
   {
    "type": "mcq",
    "prompt": "로킹 단위에 대한 설명으로 옳은 것은?",
    "choices": [
     "로킹 단위는 투플만 가능하다",
     "로킹 단위가 작아질수록 제어가 쉬워진다",
     "로킹 단위가 커질수록 병행성은 낮아지지만 제어가 쉬워진다",
     "로킹 단위가 커질수록 병행성이 높아진다"
    ],
    "answer": 2,
    "explanation": "로킹 단위는 DB 전체부터 속성까지 가능하며, 클수록 병행성↓·제어 쉬움, 작을수록 병행성↑·제어 어려움이다. (p.68)",
    "concept": "R-27",
    "id": "3d4421c0ab"
   },
   {
    "type": "code",
    "prompt": "Song에게 테이블을 생성할 수 있는 시스템 권한을 부여하세요.",
    "answer": "GRANT CREATE TABLE TO Song;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "시스템 권한은 객체를 지정하지 않는다(예제 11-5). (p.14)",
    "concept": "G-07",
    "id": "abd7e3a1bf"
   },
   {
    "type": "predict",
    "prompt": "이벤트참여(기본키: 고객아이디+이벤트번호)에 다음 문장을 실행한 결과는?",
    "choices": [
     "삽입 거부: 기본키의 일부인 이벤트번호가 널 값",
     "삽입 성공: 고객이름만 저장됨",
     "삽입 성공: 이벤트번호에 E000이 자동 부여됨",
     "삽입 성공: 9번째 투플로 추가됨"
    ],
    "answer": 0,
    "code": "INSERT INTO 이벤트참여 VALUES ('melon', NULL, NULL, '성원용', 'gold');",
    "lang": "sql",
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
    "explanation": "기본키를 구성하는 이벤트번호에 널 값을 넣을 수 없어 이벤트에 참여하지 않은 신규 고객은 삽입할 수 없다(삽입 이상). (p.7)",
    "concept": "N-02",
    "id": "237ec79dfb"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB 객체 ID(ObjectId)의 크기는?",
    "choices": [
     "8바이트",
     "12바이트",
     "16바이트",
     "4바이트"
    ],
    "answer": 1,
    "explanation": "객체 ID는 도큐먼트용 12바이트 ID다. (p.14)",
    "concept": "H-13",
    "id": "2d9a58f87b"
   },
   {
    "type": "mcq",
    "prompt": "지연 갱신 회복 기법의 설명으로 옳은 것은?",
    "choices": [
     "변경 결과를 데이터베이스에 즉시 반영한다",
     "undo와 redo를 모두 반드시 사용한다",
     "로그 레코드에 변경 이전 값만 기록한다",
     "수행 중 변경 결과를 로그에만 기록했다가 부분 완료 후 로그를 이용해 데이터베이스에 한 번에 반영한다"
    ],
    "answer": 3,
    "explanation": "지연 갱신은 변경 결과를 로그에만 기록하고 부분 완료 후 DB에 반영하므로 undo가 필요 없고 redo만 사용한다. (p.41)",
    "concept": "R-17",
    "id": "2172c4a75f"
   },
   {
    "type": "fill",
    "prompt": "조건에 맞는 영화 도큐먼트 하나를 삭제하세요.",
    "answer": "deleteOne",
    "lang": "javascript",
    "ignoreCase": false,
    "code": "> db.movies.___({title : \"Star Wars: Episode 4 - A New Hope\"})",
    "explanation": "deleteOne은 필터에 맞는 도큐먼트 하나를 영구 삭제한다. (p.11)",
    "concept": "H-09",
    "id": "48aceaf8c9"
   },
   {
    "type": "code",
    "prompt": "제품 테이블에서 제품명과, 단가에 500원을 더한 \"조정 단가\"를 검색하세요.",
    "answer": "SELECT 제품명, 단가 + 500 AS \"조정 단가\" FROM 제품;",
    "setup": "sales",
    "explanation": "산술식은 결과 테이블에서만 계산되며 실제 단가는 바뀌지 않는다(예제 7-17). (p.42)",
    "concept": "S1-14",
    "id": "084f32af4b"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 고객아이디 FROM 고객 WHERE 고객아이디 LIKE '%e';",
    "lang": "sql",
    "choices": [
     "고객아이디\n(0행)",
     "고객아이디\napple\norange",
     "고객아이디\napple\norange\npeach\npear",
     "고객아이디\napple"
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
    "explanation": "'%e'는 e로 끝나는 문자열이므로 apple과 orange가 검색된다. (p.50)",
    "concept": "S1-16",
    "id": "0d4180f934"
   },
   {
    "type": "tf",
    "prompt": "T1→T2 직렬 스케줄과 T2→T1 직렬 스케줄의 최종 결과가 다르면 둘 중 하나는 잘못된 결과다.",
    "answer": false,
    "explanation": "직렬 스케줄은 여러 가지가 가능하고 최종 결과가 다를 수 있지만 모두 정확한 결과로 인정된다. (p.57)",
    "concept": "R-24",
    "id": "21773b90b1"
   }
  ],
  [
   {
    "type": "tf",
    "prompt": "NoSQL은 스키마가 없는 데이터 모델을 사용해 데이터 구조를 유연하게 변경할 수 있다.",
    "answer": true,
    "explanation": "스키마가 없어 구조를 유연하게 변경할 수 있다. (p.7)",
    "concept": "M-04",
    "id": "fcaf071a32"
   },
   {
    "type": "code",
    "prompt": "banana 고객이 주문하지 않은 제품의 제품명과 제조업체를 검색하세요.",
    "answer": "SELECT 제품명, 제조업체 FROM 제품 WHERE 제품번호 NOT IN (SELECT 주문제품 FROM 주문 WHERE 주문고객 = 'banana');",
    "setup": "sales",
    "explanation": "NOT IN은 하위 질의 결과에 없을 때 참이다(예제 7-43). (p.85)",
    "concept": "S1-24",
    "id": "0e9396cda8"
   },
   {
    "type": "fill",
    "prompt": "뷰를 통한 삽입·수정이 뷰 정의 조건(등급 = vip)을 만족할 때만 적용되도록 빈칸을 채우세요.",
    "answer": "CHECK",
    "lang": "sql",
    "ignoreCase": true,
    "code": "CREATE VIEW 우수고객(고객아이디, 고객이름, 나이)\nAS SELECT 고객아이디, 고객이름, 나이 FROM 고객\nWHERE 등급 = 'vip'\nWITH ___ OPTION;",
    "explanation": "WITH CHECK OPTION이 뷰 정의 조건 위반 삽입·수정을 거부한다. (p.5)",
    "concept": "V-03",
    "id": "446260e9fc"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: NoSQL은 ACID 대신 ___를 제공한다. (Basically Available, Soft State, Eventually Consistent)",
    "answer": "BASE",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "NoSQL은 ACID 대신 BASE를 제공한다. (p.6)",
    "concept": "M-03",
    "id": "4df4c79023"
   },
   {
    "type": "essay",
    "prompt": "PUBLIC과 WITH GRANT OPTION의 의미를 각각 설명하세요.",
    "answer": "PUBLIC은 특정 사용자 대신 사용해 모든 사용자에게 똑같은 권한을 부여할 때 쓴다. WITH GRANT OPTION은 권한을 부여 받은 사용자가 그 권한을 다른 사용자에게도 다시 부여할 수 있도록 하는 옵션이다.",
    "keywords": [
     "모든 사용자",
     "다른 사용자",
     "부여"
    ],
    "explanation": "PUBLIC은 모든 사용자, WITH GRANT OPTION은 재부여 허용이다. (p.11)",
    "concept": "G-05",
    "id": "4e94e032fa"
   },
   {
    "type": "tf",
    "prompt": "완료(committed) 상태는 commit 연산을 실행한 이후로, 트랜잭션의 최종 결과를 데이터베이스 저장소에 반영하고 새로운 일관된 상태가 되면서 종료한다.",
    "answer": true,
    "explanation": "완료 상태에서는 최종 결과를 저장소에 반영하고 새로운 일관된 상태로 종료한다. (p.21)",
    "concept": "R-08",
    "id": "57f94d4e21"
   },
   {
    "type": "tf",
    "prompt": "원자성과 지속성은 DBMS의 회복 기능으로 보장된다.",
    "answer": true,
    "explanation": "원자성·지속성은 회복 기능, 일관성·격리성은 병행 제어 기능이 보장한다. (p.16)",
    "concept": "R-06",
    "id": "1941cafac3"
   },
   {
    "type": "tf",
    "prompt": "일반적으로 \"함수 종속\"이라고 하면 완전 함수 종속을 의미한다.",
    "answer": true,
    "explanation": "일반적으로 함수 종속은 완전 함수 종속을 의미한다. (p.19)",
    "concept": "N-08",
    "id": "fe4316db0d"
   },
   {
    "type": "mcq",
    "prompt": "함수 종속 X → Y에서 X와 Y를 부르는 이름으로 옳은 것은?",
    "choices": [
     "X: 후보키, Y: 대체키",
     "X: 기본키, Y: 외래키",
     "X: 결정자, Y: 종속자",
     "X: 종속자, Y: 결정자"
    ],
    "answer": 2,
    "explanation": "X → Y에서 X는 결정자, Y는 종속자이며 \"Y가 X에 함수적으로 종속되어 있다\"고 한다. (p.13)",
    "concept": "N-05",
    "id": "c07f143a94"
   },
   {
    "type": "code",
    "prompt": "banana 고객이 주문한 제품의 제품명과 제조업체를 IN을 이용해 검색하세요.",
    "answer": "SELECT 제품명, 제조업체 FROM 제품 WHERE 제품번호 IN (SELECT 주문제품 FROM 주문 WHERE 주문고객 = 'banana');",
    "setup": "sales",
    "explanation": "하위 질의 결과가 여러 행이므로 IN을 사용한다(예제 7-42). (p.84)",
    "concept": "S1-24",
    "id": "1cc7fc4c2a"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 즉시 갱신 회복 기법은 변경 연산이 실행되면 ___ 레코드를 먼저 기록한 다음 데이터베이스에 반영한다.",
    "answer": "로그",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "log"
    ],
    "explanation": "즉시 갱신은 로그 레코드를 먼저 기록하고 DB에 반영한다. (p.36)",
    "concept": "R-15",
    "id": "8c57135b26"
   },
   {
    "type": "tf",
    "prompt": "INSERT, UPDATE, DELETE는 데이터 정의어(DDL)에 속한다.",
    "answer": false,
    "explanation": "INSERT·UPDATE·DELETE는 SELECT와 함께 데이터 조작어(DML)다. (p.5)",
    "concept": "S1-02",
    "id": "8ea1f3e34c"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 당첨여부는 {고객아이디, 이벤트번호}에 ___ 함수 종속되어 있다.",
    "answer": "완전",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "완전함수종속"
    ],
    "explanation": "당첨여부는 기본키 전체에만 종속되므로 완전 함수 종속이다. (p.19)",
    "concept": "N-08",
    "id": "444556beae"
   },
   {
    "type": "tf",
    "prompt": "몽고DB 쉘에서는 세미콜론(;)으로 여러 명령어를 구분해 한 줄에 입력할 수 있다.",
    "answer": true,
    "explanation": "예: x = 200; x / 5 처럼 세미콜론으로 명령을 구분한다. (p.4)",
    "concept": "H-01",
    "id": "ae00035f5f"
   },
   {
    "type": "fill",
    "prompt": "movies 컬렉션의 내용을 보기 좋게 정렬해 출력하세요.",
    "answer": "pretty",
    "lang": "javascript",
    "ignoreCase": false,
    "code": "> db.movies.find().___()",
    "explanation": "find()로 읽고 pretty()로 정렬해 출력한다. (p.8)",
    "concept": "H-06",
    "id": "629b0b7f47"
   },
   {
    "type": "predict",
    "prompt": "다음 도큐먼트에서 x의 데이터형은?",
    "choices": [
     "이진 데이터",
     "날짜",
     "내장 도큐먼트",
     "객체 ID (12바이트)"
    ],
    "answer": 3,
    "code": "{\"x\" : ObjectId()}",
    "lang": "javascript",
    "explanation": "ObjectId()는 도큐먼트용 12바이트 객체 ID다. (p.14)",
    "concept": "H-13",
    "id": "68c529a8ef"
   },
   {
    "type": "order",
    "prompt": "정규화 단계를 순서대로 배열하세요.",
    "lines": [
     "비정규형",
     "제1정규형(1NF)",
     "제2정규형(2NF)",
     "제3정규형(3NF)",
     "보이스/코드 정규형(BCNF)"
    ],
    "lang": "text",
    "explanation": "정규화는 비정규형 → 1NF → 2NF → 3NF → BCNF 순으로 진행한다. (p.52)",
    "concept": "N-18",
    "id": "620505c3eb"
   },
   {
    "type": "order",
    "prompt": "재고량이 0~10000이어야 하는 제품 테이블 생성 문장(예제 7-2)을 배열하세요.",
    "lines": [
     "CREATE TABLE 제품 (",
     "제품번호 CHAR(3) NOT NULL, 제품명 VARCHAR(20), 재고량 INT, 단가 INT, 제조업체 VARCHAR(20),",
     "PRIMARY KEY(제품번호),",
     "CHECK (재고량 >= 0 AND 재고량 <= 10000)",
     ");"
    ],
    "lang": "sql",
    "explanation": "CHECK 제약조건도 테이블 정의 안에서 속성 정의 뒤에 작성한다. (p.20)",
    "concept": "S1-07",
    "id": "5c8b7f01a1"
   },
   {
    "type": "code",
    "prompt": "제품 테이블의 제품번호, 재고량, 제조업체로 구성된 뷰 제품1을 속성 리스트 없이 만드세요. (브라우저 DB는 WITH CHECK OPTION을 지원하지 않으므로 생략하고 작성하세요)",
    "answer": "CREATE VIEW 제품1 AS SELECT 제품번호, 재고량, 제조업체 FROM 제품;",
    "setup": "sales",
    "check": "SELECT * FROM 제품1;",
    "placeholder": "CREATE VIEW ...",
    "explanation": "속성 리스트를 생략하면 SELECT 절의 속성 이름을 사용한다. (p.11)",
    "concept": "V-02",
    "id": "eb814a5edb"
   },
   {
    "type": "tf",
    "prompt": "SELECT 제품명, 단가 + 500 FROM 제품; 을 실행하면 제품 테이블의 단가 값이 500씩 증가한다.",
    "answer": false,
    "explanation": "산술식은 결과 테이블에서만 계산되어 출력될 뿐 실제 속성 값은 변경되지 않는다. (p.41)",
    "concept": "S1-14",
    "id": "c3e7e986aa"
   },
   {
    "type": "tf",
    "prompt": "2단계 로킹 규약에서 트랜잭션은 첫 번째 unlock을 실행한 뒤에도 필요한 lock을 추가로 실행할 수 있다.",
    "answer": false,
    "explanation": "첫 번째 unlock을 실행하기 전에 필요한 모든 lock을 실행해야 하며, unlock 이후는 축소 단계라 lock할 수 없다. (p.70)",
    "concept": "R-28",
    "id": "08aa47a051"
   },
   {
    "type": "tf",
    "prompt": "데이터베이스의 모든 객체는 기본적으로 그 객체를 생성한 사용자만 사용 권한을 가진다.",
    "answer": true,
    "explanation": "객체를 생성한 소유자만 권한을 가지며 SQL 문으로 다른 사용자에게 권한을 부여·취소할 수 있다. (p.6)",
    "concept": "G-02",
    "id": "c6939aac02"
   },
   {
    "type": "essay",
    "prompt": "검사 시점 회복 기법의 동작과 장점을 설명하세요.",
    "answer": "로그를 이용하되 일정 시간 간격으로 검사 시점을 만들어, 검사 시점이 되면 모든 로그 레코드를 로그 파일에 기록하고 변경 내용을 데이터베이스에 반영한 뒤 <checkpoint L>을 기록한다. 장애가 발생하면 가장 최근 검사 시점 이후의 트랜잭션만 대상으로 회복하므로, 로그 전체를 대상으로 할 때의 비효율을 줄이고 회복 시간을 단축할 수 있다.",
    "keywords": [
     "검사 시점|checkpoint",
     "이후",
     "시간 단축|단축",
     "로그"
    ],
    "explanation": "검사 시점 이후만 회복하면 되어 효율적이다. (p.44)",
    "concept": "R-18",
    "id": "85aa943d7f"
   },
   {
    "type": "fill",
    "prompt": "주문일자가 2019-05-22인 주문을 삭제하세요.",
    "answer": "FROM",
    "lang": "sql",
    "ignoreCase": true,
    "code": "DELETE ___ 주문 WHERE 주문일자 = '2019-05-22';",
    "explanation": "DELETE FROM 테이블 WHERE 조건; 형식이다(예제 7-52). (p.101)",
    "concept": "S1-29",
    "id": "cda7715dfb"
   },
   {
    "type": "code",
    "prompt": "비밀번호가 db1234인 새 사용자 Kang의 계정을 생성하세요.",
    "answer": "CREATE USER Kang IDENTIFIED BY db1234;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "CREATE USER 사용자명 IDENTIFIED BY 비밀번호; 형식이다. (p.9)",
    "concept": "G-03",
    "id": "e7b1b199a2"
   }
  ],
  [
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT COUNT(DISTINCT 제조업체) AS \"제조업체 수\" FROM 제품;",
    "lang": "sql",
    "choices": [
     "제조업체 수\n1",
     "제조업체 수\n7",
     "제조업체 수\n2",
     "제조업체 수\n3"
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
    "explanation": "DISTINCT로 중복을 없앤 뒤 서로 다른 제조업체의 개수만 세므로 3이다. (p.66)",
    "concept": "S1-19",
    "id": "e3719a1653"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 몽고DB 날짜형은 1970년 1월 1일부터 1/___초 단위로 시간을 저장한다.",
    "answer": "1000",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "날짜형은 1/1000초(밀리초) 단위다. (p.13)",
    "concept": "H-12",
    "id": "a08ec0d672"
   },
   {
    "type": "predict",
    "prompt": "아래 스케줄 실행이 끝난 뒤 X의 값은? (기출 6번)",
    "choices": [
     "X = 4000",
     "X = 1500",
     "X = 3000",
     "X = 2000"
    ],
    "answer": 1,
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
    "explanation": "T2가 마지막에 write(X)로 1500을 기록해 T1의 4000을 덮어쓴다(갱신 분실). (p.48)",
    "concept": "R-21",
    "id": "848e48a200"
   },
   {
    "type": "mcq",
    "prompt": "프로그램 변수의 값을 메인 메모리 버퍼 블록의 X에 기록하는 연산은?",
    "choices": [
     "input(X)",
     "output(X)",
     "write(X)",
     "read(X)"
    ],
    "answer": 2,
    "explanation": "write(X)는 변수 값을 버퍼 블록에, output(X)는 버퍼 블록의 값을 디스크에 기록한다. (p.28)",
    "concept": "R-11",
    "id": "0fef0d3823"
   },
   {
    "type": "code",
    "prompt": "role_1이라는 이름의 역할을 생성하세요.",
    "answer": "CREATE ROLE role_1;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "예제 11-10이다. (p.23)",
    "concept": "G-11",
    "id": "e0b8459c1b"
   },
   {
    "type": "predict",
    "prompt": "제품2(제품명, 재고량, 제조업체) 뷰에 다음 문장을 실행한 결과는?",
    "choices": [
     "삽입 성공: 제품번호는 자동으로 p08이 부여됨",
     "삽입 성공: 제품번호에 기본값 0이 저장됨",
     "삽입 성공: 제품2 뷰에만 투플이 추가됨",
     "삽입 실패: 제품 테이블의 기본키(제품번호)가 널이 됨"
    ],
    "answer": 3,
    "code": "INSERT INTO 제품2 VALUES ('시원냉면', 1000, '신선식품');",
    "lang": "sql",
    "explanation": "제품2는 기본키 제품번호를 포함하지 않아 새 투플의 제품번호가 널이 되므로 삽입이 실패한다. (p.15)",
    "concept": "V-07",
    "id": "57f9f33831"
   },
   {
    "type": "essay",
    "prompt": "redo와 undo 연산을 비교해 설명하세요.",
    "answer": "redo(재실행)는 가장 최근에 저장한 복사본을 가져온 뒤 로그를 이용해 복사본 이후 실행된 모든 변경 연산을 재실행하여 장애 직전 상태로 복구하며, 데이터베이스가 전반적으로 손상된 경우 주로 사용한다. undo(취소)는 로그를 이용해 지금까지 실행된 모든 변경 연산을 취소하여 원래 상태로 복구하며, 변경 중이었거나 이미 변경된 내용만 신뢰성을 잃은 경우 주로 사용한다.",
    "keywords": [
     "복사본",
     "재실행",
     "취소",
     "전반적|신뢰성"
    ],
    "explanation": "redo는 재실행으로 장애 직전 상태, undo는 취소로 원래 상태로 복구한다. (p.32)",
    "concept": "R-13",
    "id": "7ade741d61"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 직렬 스케줄과 같은 정확한 결과를 생성하는 비직렬 스케줄을 ___ 스케줄이라고 한다.",
    "answer": "직렬 가능",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "직렬가능"
    ],
    "explanation": "직렬 가능 스케줄(serializable schedule)의 정의다. (p.63)",
    "concept": "R-25",
    "id": "d52455d10c"
   },
   {
    "type": "tf",
    "prompt": "2NF를 만족하는 고객(고객아이디, 등급, 할인율) 릴레이션에서도 이행적 함수 종속 때문에 이상 현상이 발생할 수 있다.",
    "answer": true,
    "explanation": "2NF여도 고객아이디 → 등급 → 할인율의 이행적 함수 종속 때문에 이상 현상이 생긴다. (p.37)",
    "concept": "N-14",
    "id": "16bd6ef1d5"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "DELETE FROM 주문 WHERE 주문일자 = '2019-05-22';\n-- 실행 후\nSELECT COUNT(*) FROM 주문;",
    "lang": "sql",
    "choices": [
     "COUNT(*)\n10",
     "COUNT(*)\n0",
     "COUNT(*)\n9",
     "COUNT(*)\n8"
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
    "explanation": "2019-05-22 주문(o10) 1건만 삭제되어 9건이 남는다. (p.101)",
    "concept": "S1-29",
    "id": "f2a75f62c8"
   },
   {
    "type": "tf",
    "prompt": "UNIQUE로 지정한 대체키는 값이 유일해야 하지만 널 값은 허용된다.",
    "answer": true,
    "explanation": "UNIQUE 키워드로 지정하는 대체키는 기본키와 달리 널 값을 가질 수 있다. (p.14)",
    "concept": "S1-05",
    "id": "fd05c6c987"
   },
   {
    "type": "essay",
    "prompt": "이벤트참여(고객아이디, 이벤트번호, 당첨여부, 고객이름, 등급) 릴레이션에서 발생하는 삽입 이상을 예를 들어 설명하세요.",
    "answer": "이벤트에 참여하지 않은 신규 고객 melon(성원용, gold)의 정보를 삽입하려 해도, 기본키 {고객아이디, 이벤트번호}의 일부인 이벤트번호가 없어 널 값이 되므로 삽입할 수 없다. 삽입하려면 실제로 참여하지 않은 임시 이벤트번호까지 함께 넣어야 하므로 삽입 이상이다.",
    "keywords": [
     "신규 고객|참여하지 않은",
     "이벤트번호",
     "기본키",
     "널|NULL",
     "임시"
    ],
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
    "explanation": "기본키 일부가 없으면 데이터를 삽입할 수 없다. (p.7)",
    "concept": "N-02",
    "id": "05caad4277"
   },
   {
    "type": "order",
    "prompt": "쉘에서 factorial 함수를 정의하는 코드를 순서대로 배열하세요.",
    "lines": [
     "function factorial(n) {",
     "if (n <= 1) return 1;",
     "return n * factorial(n - 1);",
     "}",
     "factorial(5);"
    ],
    "lang": "javascript",
    "explanation": "함수 선언 → 종료 조건 → 재귀 호출 → 닫는 중괄호 → 호출 순이다. (p.5)",
    "concept": "H-02",
    "id": "5c90262056"
   },
   {
    "type": "tf",
    "prompt": "관계 데이터베이스는 단순한 검색 기능만 제공하고, NoSQL은 조인 등 복잡한 검색 기능을 제공한다.",
    "answer": false,
    "explanation": "반대다. 관계 DB가 조인 등 복잡한 검색 기능을 제공하고 NoSQL은 단순한 검색 기능을 제공한다. (p.8)",
    "concept": "M-05",
    "id": "e5c2bf7a47"
   },
   {
    "type": "tf",
    "prompt": "역할에 새 권한을 추가하면, 그 역할을 부여 받은 모든 사용자에게 변화가 그대로 전달된다.",
    "answer": true,
    "explanation": "역할에 생긴 변화는 역할을 부여 받은 모든 사용자에게 그대로 전달되어 권한 관리가 쉬워진다. (p.22)",
    "concept": "G-10",
    "id": "0f9bb9ba33"
   },
   {
    "type": "code",
    "prompt": "성이 김 씨인 고객의 고객이름, 나이, 등급, 적립금을 검색하세요.",
    "answer": "SELECT 고객이름, 나이, 등급, 적립금 FROM 고객 WHERE 고객이름 LIKE '김%';",
    "setup": "sales",
    "explanation": "'김%'는 김으로 시작하는 문자열을 뜻한다(예제 7-22). (p.51)",
    "concept": "S1-16",
    "id": "ae8f774c95"
   },
   {
    "type": "code",
    "prompt": "제품1 뷰에 제품번호 p08, 재고량 1000, 제조업체 신선식품인 투플을 삽입하세요. (속성 리스트 생략)",
    "answer": "INSERT INTO 제품1 VALUES ('p08', 1000, '신선식품');",
    "grading": "text",
    "acceptableAnswers": [
     "INSERT INTO 제품1(제품번호, 재고량, 제조업체) VALUES ('p08', 1000, '신선식품');"
    ],
    "placeholder": "INSERT INTO ...",
    "explanation": "뷰에 대한 삽입은 실제로 제품 테이블에 수행된다(예제 7-58). 브라우저 DB는 뷰 삽입을 지원하지 않아 문장으로 채점한다. (p.13)",
    "concept": "V-06",
    "id": "10c7ca5b67"
   },
   {
    "type": "mcq",
    "prompt": "즉시 갱신 회복 기법의 설명으로 옳은 것은?",
    "choices": [
     "로그 없이 덤프만 이용한다",
     "undo 연산이 필요 없다",
     "수행 중 변경 연산 결과를 데이터베이스에 즉시 반영하며, 로그 레코드를 먼저 기록한 다음 데이터베이스에 반영한다",
     "변경 결과를 로그에만 기록했다가 부분 완료 후 한 번에 반영한다"
    ],
    "answer": 2,
    "explanation": "즉시 갱신은 변경 결과를 DB에 즉시 반영하고, 장애에 대비해 로그 레코드를 먼저 기록한 뒤 DB에 반영한다. (p.36)",
    "concept": "R-15",
    "id": "089d5e4af9"
   },
   {
    "type": "mcq",
    "prompt": "1NF 이벤트참여를 2NF로 분해한 결과로 옳은 것은?",
    "choices": [
     "고객(고객아이디, 등급, 할인율) + 이벤트참여(고객아이디, 이벤트번호, 당첨여부)",
     "고객(고객아이디, 등급) + 고객등급(등급, 할인율)",
     "이벤트참여(고객아이디, 이벤트번호) + 할인(할인율)",
     "이벤트(이벤트번호, 당첨여부) + 고객(고객아이디, 등급, 할인율)"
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
    "explanation": "부분 함수 종속(고객아이디 → 등급, 할인율)을 제거하도록 고객 릴레이션을 분리한다. (p.34)",
    "concept": "N-13",
    "id": "1600eac1a2"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB에서 도큐먼트의 정의는?",
    "choices": [
     "정렬된 키와 연결된 값의 집합으로 이루어진 모델",
     "노드와 간선의 집합",
     "사용자에게 서비스하는 독립적인 단위",
     "도큐먼트들을 그룹으로 관리하는 구성 요소"
    ],
    "answer": 0,
    "explanation": "도큐먼트는 정렬된 키와 연결된 값의 집합이며 맵, 해시, 딕셔너리 같은 자료형으로 표현된다. (p.25)",
    "concept": "M-14",
    "id": "abab9e99bf"
   },
   {
    "type": "order",
    "prompt": "교재에 소개된 NoSQL의 4가지 종류를 순서대로 배열하세요.",
    "lines": [
     "키-값 데이터베이스",
     "문서 기반 데이터베이스",
     "컬럼 기반 데이터베이스",
     "그래프 기반 데이터베이스"
    ],
    "lang": "text",
    "explanation": "NoSQL은 ①키-값 ②문서 기반 ③컬럼 기반 ④그래프 기반으로 분류된다. (p.10)",
    "concept": "M-07",
    "id": "63c23474ae"
   },
   {
    "type": "predict",
    "prompt": "이벤트참여 릴레이션에서 apple의 등급 변경이 일부 투플에만 반영된 뒤 실행 결과는?",
    "code": "UPDATE 이벤트참여 SET 등급 = 'vip' WHERE 고객아이디 = 'apple' AND 이벤트번호 IN ('E001', 'E005');\n-- 실행 후\nSELECT DISTINCT 등급 FROM 이벤트참여 WHERE 고객아이디 = 'apple' ORDER BY 등급;",
    "lang": "sql",
    "choices": [
     "등급\ngold",
     "등급\n(0행)",
     "등급\nvip",
     "등급\ngold\nvip"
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
    "explanation": "일부 투플만 수정되어 apple의 등급이 gold와 vip로 불일치하는 갱신 이상이 나타난다. (p.9)",
    "concept": "N-03",
    "id": "286fba4f0b"
   },
   {
    "type": "order",
    "prompt": "부서가 삭제되면 소속부서를 NULL로 바꾸는 사원 테이블 생성 문장을 배열하세요.",
    "lines": [
     "CREATE TABLE 사원 (",
     "사원번호 INT NOT NULL, 사원이름 VARCHAR(10), 소속부서 INT,",
     "PRIMARY KEY(사원번호),",
     "FOREIGN KEY(소속부서) REFERENCES 부서(부서번호)",
     "ON DELETE SET NULL",
     ");"
    ],
    "lang": "sql",
    "explanation": "ON DELETE 옵션은 FOREIGN KEY ... REFERENCES 바로 뒤에 쓴다. (p.16)",
    "concept": "S1-06",
    "id": "6f4e492a98"
   },
   {
    "type": "mcq",
    "prompt": "video 데이터베이스를 선택하는 명령은?",
    "choices": [
     "db video",
     "use video",
     "open video",
     "select video"
    ],
    "answer": 1,
    "explanation": "use 명령어로 데이터베이스를 선택한다. (p.6)",
    "concept": "H-03",
    "id": "f3dd4e6706"
   },
   {
    "type": "mcq",
    "prompt": "다음 중 변경 불가능한 뷰의 특징이 아닌 것은?",
    "choices": [
     "기본 테이블의 기본키를 포함하고 한 테이블의 속성만 선택한 뷰",
     "GROUP BY 절을 포함하여 정의한 뷰",
     "기본키를 구성하는 속성이 포함되지 않은 뷰",
     "DISTINCT 키워드를 포함하여 정의한 뷰"
    ],
    "answer": 0,
    "explanation": "기본키 미포함, 집계 함수, DISTINCT, GROUP BY를 포함한 뷰는 변경 불가능하며 여러 테이블 조인 뷰도 변경 불가능한 경우가 많다. (p.10)",
    "concept": "V-07",
    "id": "04caa0ea60"
   }
  ]
 ]
};
