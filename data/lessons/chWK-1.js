// 자동 생성: tools/week_gen/build.py — 직접 고치지 말고 tools/week_gen/m*.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "1일차",
 "emoji": "🔥",
 "notes": [
  {
   "title": "1일차 핵심 개념",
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
      "**WHERE 조건 검색: 비교·논리 연산자, 문자·날짜 비교** (p.43~48)",
      "**집계 함수(COUNT·SUM·AVG·MAX·MIN), 널 제외, COUNT(*)·COUNT(DISTINCT)** (p.58~66)",
      "**FOREIGN KEY와 ON DELETE/ON UPDATE 옵션(NO ACTION·CASCADE·SET NULL·SET DEFAULT)** (p.15~17)",
      "**ALTER TABLE ADD / DROP COLUMN** (p.23~24)"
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
      "**뷰 검색은 기본 테이블 검색으로 변환되어 수행** (p.9)",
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
      "**삭제 이상** (p.4~11)",
      "**함수 종속 X→Y(결정자·종속자)** (p.13~14)",
      "**삽입 이상** (p.4~7)",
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
      "**일관성** (p.10~11)",
      "**트랜잭션의 5가지 상태** (p.20~22)",
      "**원자성(all-or-nothing)** (p.7~9)",
      "**직렬 스케줄과 비직렬 스케줄** (p.56~62)"
     ]
    },
    {
     "type": "h",
     "text": "11장 보안·권한 (11문제)"
    },
    {
     "type": "list",
     "items": [
      "**GRANT 객체 권한 구문과 주요 권한(REFERENCES 포함)** (p.10~12)",
      "**PUBLIC과 WITH GRANT OPTION** (p.11~13)",
      "**접근 제어와 객체 소유자의 권한** (p.6~7)",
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
      "**NoSQL 특징 4가지** (p.7)",
      "**컬렉션의 정의·필요 이유·이름 규칙** (p.28~30)",
      "**몽고DB 소개(10gen, HUMONGOUS, BSON)** (p.19)",
      "**NoSQL 4가지 종류** (p.10)"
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
      "**null·불리언·숫자(64비트 부동소수점)** (p.12)",
      "**insertOne과 결과(acknowledged·insertedId)** (p.8)",
      "**문자열·날짜·정규 표현식·배열·내장 도큐먼트** (p.13)"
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
    "prompt": "CREATE VIEW에서 속성 리스트를 생략하면 SELECT 절에 나열된 속성 이름을 뷰의 속성 이름으로 그대로 사용한다.",
    "answer": true,
    "explanation": "속성 리스트를 생략하면 SELECT 절의 속성 이름이 그대로 뷰의 속성 이름이 된다(p.7의 두 정의는 동일). (p.5)",
    "concept": "V-02",
    "id": "2faede70e0"
   },
   {
    "type": "code",
    "prompt": "고객 테이블에서 고객아이디, 고객이름, 등급 속성을 검색하세요.",
    "answer": "SELECT 고객아이디, 고객이름, 등급 FROM 고객;",
    "setup": "sales",
    "explanation": "검색할 속성을 SELECT 절에, 테이블을 FROM 절에 쓴다(예제 7-10). (p.33)",
    "concept": "S1-12",
    "id": "65d66b8b24"
   },
   {
    "type": "order",
    "prompt": "제품번호, 재고량, 제조업체로 구성된 제품1 뷰를 만드는 문장을 배열하세요.",
    "lines": [
     "CREATE VIEW 제품1",
     "AS SELECT 제품번호, 재고량, 제조업체",
     "FROM 제품",
     "WITH CHECK OPTION;"
    ],
    "lang": "sql",
    "explanation": "속성 리스트를 생략하면 SELECT 절의 속성 이름이 뷰의 속성 이름이 된다. (p.11)",
    "concept": "V-02",
    "id": "1672ce956e"
   },
   {
    "type": "essay",
    "prompt": "NoSQL의 특징 네 가지를 쓰세요.",
    "answer": "① 스키마가 없는 데이터 모델로 구조를 유연하게 변경할 수 있다. ② 수평적 확장성: 대량의 데이터를 분산된 여러 서버에 걸쳐 저장·처리할 수 있다. ③ 키-값, 문서, 컬럼 패밀리, 그래프 등 다양한 데이터 모델을 지원한다. ④ 높은 성능과 가용성을 가진다.",
    "keywords": [
     "스키마",
     "수평적 확장|확장성",
     "다양한 데이터 모델|데이터 모델",
     "성능|가용성"
    ],
    "explanation": "NoSQL의 특징은 스키마 없음·수평 확장·다양한 모델·고성능이다. (p.7)",
    "concept": "M-04",
    "id": "11f2cc9b33"
   },
   {
    "type": "tf",
    "prompt": "데이터베이스 보안의 목표는 조직에서 허가한 사용자만 데이터베이스에 접근할 수 있도록 통제하는 것이다.",
    "answer": true,
    "explanation": "보안의 목표는 허가한 사용자만 접근하도록 통제해 보안을 유지하는 것이다. (p.3)",
    "concept": "G-01",
    "id": "4c6856e5a9"
   },
   {
    "type": "fill",
    "prompt": "제품번호가 p03인 제품의 제품명을 통큰파이로 수정하세요.",
    "answer": "SET",
    "lang": "sql",
    "ignoreCase": true,
    "code": "UPDATE 제품 ___ 제품명 = '통큰파이' WHERE 제품번호 = 'p03';",
    "explanation": "UPDATE 테이블 SET 속성 = 값 WHERE 조건; 형식이다(예제 7-49). (p.97)",
    "concept": "S1-28",
    "id": "39f63ecbb7"
   },
   {
    "type": "tf",
    "prompt": "기존 테이블에 새 속성을 추가하는 문장은 ALTER TABLE 테이블_이름 ADD 속성_이름 데이터_타입; 이다.",
    "answer": true,
    "explanation": "예제 7-5 ALTER TABLE 고객 ADD 가입날짜 DATE; 처럼 ADD로 속성을 추가한다. (p.23)",
    "concept": "S1-09",
    "id": "24e05dff60"
   },
   {
    "type": "mcq",
    "prompt": "{\"x\" : null}에서 null 데이터형의 의미는?",
    "choices": [
     "0을 뜻한다",
     "빈 문자열을 뜻한다",
     "존재하지 않는 필드를 표현한다",
     "거짓(false)을 뜻한다"
    ],
    "answer": 2,
    "explanation": "null은 존재하지 않는 필드를 표현한다. (p.12)",
    "concept": "H-11",
    "id": "067175d7d9"
   },
   {
    "type": "tf",
    "prompt": "계좌이체 전 두 계좌 잔액 합계가 10,000원이었다면 이체 후에도 합계가 10,000원이어야 일관성이 유지된다.",
    "answer": true,
    "explanation": "이체 전후 잔액 합계가 같아야 일관된 상태다. (p.10)",
    "concept": "R-03",
    "id": "001fa174aa"
   },
   {
    "type": "essay",
    "prompt": "이상 현상의 세 가지 종류(삽입·갱신·삭제 이상)를 각각 설명하세요.",
    "answer": "삽입 이상: 새 데이터를 삽입하려면 불필요한 데이터도 함께 삽입해야 하는 문제. 갱신 이상: 중복 투플 중 일부만 변경하여 데이터가 불일치하게 되는 모순의 문제. 삭제 이상: 투플을 삭제하면 꼭 필요한 데이터까지 함께 삭제되는 데이터 손실의 문제.",
    "keywords": [
     "삽입",
     "불필요한",
     "불일치|모순",
     "손실|함께 삭제"
    ],
    "explanation": "이상 현상은 데이터 중복 때문에 생기며 삽입·갱신·삭제 이상이 있다. (p.4)",
    "concept": "N-01",
    "id": "69a7dc10b4"
   },
   {
    "type": "mcq",
    "prompt": "삭제 이상에 대한 설명으로 옳은 것은?",
    "choices": [
     "중복 투플 중 일부만 변경되는 문제",
     "삭제 명령이 거부되는 문제",
     "투플을 삭제하면 꼭 필요한 데이터까지 함께 삭제되는 데이터 손실 문제",
     "삭제한 데이터를 복구할 수 없는 문제"
    ],
    "answer": 2,
    "explanation": "삭제 이상은 투플 삭제 시 꼭 필요한 데이터까지 함께 삭제되는 데이터 손실의 문제다. (p.4)",
    "concept": "N-04",
    "id": "03f41800dd"
   },
   {
    "type": "mcq",
    "prompt": "이상(anomaly) 현상의 정의로 옳은 것은?",
    "choices": [
     "권한이 없는 사용자가 데이터에 접근하는 현상",
     "불필요한 데이터 중복으로 인해 삽입·수정·삭제 연산 시 발생하는 부작용",
     "동시에 여러 트랜잭션이 실행되어 생기는 교착 상태",
     "디스크 고장으로 데이터가 손실되는 현상"
    ],
    "answer": 1,
    "explanation": "이상 현상은 불필요한 데이터 중복 때문에 릴레이션에 대한 삽입·수정·삭제 연산을 할 때 발생할 수 있는 부작용이다. (p.3)",
    "concept": "N-01",
    "id": "20f934b2b3"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 트랜잭션 수행에 실패했음을 선언하고 작업을 취소하는 연산은 ___이다.",
    "answer": "rollback",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "롤백"
    ],
    "explanation": "rollback은 실패를 선언하고 작업을 취소한다. (p.17)",
    "concept": "R-07",
    "id": "80ed7c5694"
   },
   {
    "type": "tf",
    "prompt": "몽고DB는 2009년에 오픈소스로 공개되었다.",
    "answer": true,
    "explanation": "몽고DB는 2009년 오픈소스로 공개되었다. (p.19)",
    "concept": "M-12",
    "id": "3c117aca6b"
   },
   {
    "type": "mcq",
    "prompt": "로그 레코드 <T1, X, 10000, 5000>의 의미는?",
    "choices": [
     "T1이 X를 5000에서 10000으로 변경했다",
     "T1이 데이터 X를 10000에서 5000으로 변경했다",
     "T1이 10000원을 5000번 처리했다",
     "T1이 X를 10000번째 블록에 기록했다"
    ],
    "answer": 1,
    "explanation": "<Ti, X, old_value, new_value>는 Ti가 X를 이전 값에서 새로운 값으로 변경했음을 뜻한다. (p.33)",
    "concept": "R-14",
    "id": "6bd12d00bd"
   },
   {
    "type": "mcq",
    "prompt": "보이스/코드 정규형(BCNF)의 조건은?",
    "choices": [
     "릴레이션의 함수 종속 관계에서 모든 결정자가 후보키다",
     "이행적 함수 종속이 없다",
     "다치 종속이 없다",
     "기본키가 아닌 모든 속성이 기본키에 완전 함수 종속된다"
    ],
    "answer": 0,
    "explanation": "모든 결정자가 후보키이면 BCNF다. (p.45)",
    "concept": "N-16",
    "id": "21f852aa43"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 트랜잭션 Ti가 성공적으로 완료되었음을 뜻하는 로그 레코드는 <Ti, ___>이다.",
    "answer": "commit",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "<Ti, commit>은 Ti가 성공적으로 완료되었음을 의미한다. (p.33)",
    "concept": "R-14",
    "id": "2b85530be2"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 존재하지 않는 필드를 표현할 때 사용하는 데이터형은 ___이다.",
    "answer": "null",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "널"
    ],
    "explanation": "null은 존재하지 않는 필드를 표현한다. (p.12)",
    "concept": "H-11",
    "id": "235fcc5bfb"
   },
   {
    "type": "order",
    "prompt": "수량이 10개 이상인 주문을 주문제품 오름차순, 같으면 수량 내림차순으로 검색하는 문장을 순서대로 배열하세요.",
    "lines": [
     "SELECT 주문고객, 주문제품, 수량, 주문일자",
     "FROM 주문",
     "WHERE 수량 >= 10",
     "ORDER BY 주문제품 ASC, 수량 DESC;"
    ],
    "lang": "sql",
    "explanation": "SELECT → FROM → WHERE → ORDER BY 순서로 작성하며, 여러 정렬 기준은 차례대로 나열한다(예제 7-27). (p.57)",
    "concept": "S1-18",
    "id": "c5b28d569b"
   },
   {
    "type": "code",
    "prompt": "고객 테이블에 대한 검색 권한을 Hong에게 부여하세요.",
    "answer": "GRANT SELECT ON 고객 TO Hong;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "예제 11-1이다. (p.12)",
    "concept": "G-04",
    "id": "2ed58cb4fe"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 릴레이션의 모든 속성이 더는 분해되지 않는 ___ 값만 가지면 1NF를 만족한다.",
    "answer": "원자",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "atomic"
    ],
    "explanation": "1NF는 모든 속성의 도메인이 원자 값으로만 구성된 상태다. (p.25)",
    "concept": "N-12",
    "id": "0a2cfe3868"
   },
   {
    "type": "fill",
    "prompt": "주문고객이 고객 테이블의 고객아이디를 참조하도록 빈칸을 채우세요.",
    "answer": "REFERENCES",
    "lang": "sql",
    "ignoreCase": true,
    "code": "FOREIGN KEY(주문고객) ___ 고객(고객아이디)",
    "explanation": "외래키는 FOREIGN KEY(속성) REFERENCES 기본테이블(속성) 형식으로 지정한다. (p.21)",
    "concept": "S1-06",
    "id": "76ce661ebd"
   },
   {
    "type": "tf",
    "prompt": "UPDATE와 SELECT 권한은 테이블의 일부 속성에 대해서만 부여할 수도 있다.",
    "answer": true,
    "explanation": "예: GRANT UPDATE(등급, 적립금) ON 고객 TO Park; (p.10)",
    "concept": "G-06",
    "id": "42fa6222b8"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB 쉘 설치 후 명령 프롬프트에서 버전을 확인하는 명령은?",
    "choices": [
     "mongo start",
     "mongosh --version",
     "db.version",
     "show dbs"
    ],
    "answer": 1,
    "explanation": "설치 확인은 cmd에서 mongosh --version으로 한다. (p.39)",
    "concept": "M-18",
    "id": "23160833ed"
   },
   {
    "type": "mcq",
    "prompt": "CREATE TABLE 문에 대한 설명으로 옳지 않은 것은?",
    "choices": [
     "SQL 키워드는 대소문자를 구분하므로 반드시 대문자로 써야 한다",
     "SQL 문은 세미콜론(;)으로 문장의 끝을 표시한다",
     "속성마다 데이터 타입, NOT NULL, DEFAULT를 지정할 수 있다",
     "[ ]로 표시한 항목은 생략할 수 있다"
    ],
    "answer": 0,
    "explanation": "SQL 문은 대소문자를 구분하지 않으며, [ ] 항목은 생략 가능하고 ;로 끝을 표시한다. (p.10)",
    "concept": "S1-03",
    "id": "519b8eae83"
   }
  ],
  [
   {
    "type": "tf",
    "prompt": "정규화 과정의 릴레이션 분해는 정보 손실이 없는 무손실 분해여야 한다.",
    "answer": true,
    "explanation": "정규화는 무손실 분해 원칙을 지켜야 한다. (p.21)",
    "concept": "N-10",
    "id": "3491e2985e"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 제품명, 단가 + 500 AS \"조정 단가\" FROM 제품 WHERE 제조업체 = '한빛제과';",
    "lang": "sql",
    "choices": [
     "제품명 | 조정 단가\n쿵떡파이 | 3100\n맛난초콜릿 | 3000",
     "제품명 | 조정 단가\n쿵떡파이 | 3100\n맛난초콜릿 | 3000\n달콤비스킷 | 2000",
     "제품명 | 단가\n쿵떡파이 | 2100\n맛난초콜릿 | 2000\n달콤비스킷 | 1000",
     "제품명 | 조정 단가\n쿵떡파이 | 2600\n맛난초콜릿 | 2500\n달콤비스킷 | 1500"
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
    "explanation": "산술식 단가 + 500은 결과 테이블에서 계산되어 \"조정 단가\"라는 이름으로 출력된다. (p.42)",
    "concept": "S1-14",
    "id": "05d38833c4"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 원자성은 트랜잭션의 연산이 모두 실행되거나 전혀 실행되지 않아야 한다는 all-or-___ 방식이다.",
    "answer": "nothing",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "원자성은 all-or-nothing 방식이다. (p.7)",
    "concept": "R-02",
    "id": "18d2b25b51"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 주문제품, 수량, 주문일자 FROM 주문 WHERE 주문고객 = 'apple' AND 수량 >= 15;",
    "lang": "sql",
    "choices": [
     "주문제품 | 수량 | 주문일자\np03 | 10 | 2019-01-01\np03 | 22 | 2019-03-15",
     "주문제품 | 수량 | 주문일자\np03 | 10 | 2019-01-01",
     "주문제품 | 수량 | 주문일자\n(0행)",
     "주문제품 | 수량 | 주문일자\np03 | 22 | 2019-03-15"
    ],
    "answer": 3,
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
    "explanation": "AND는 두 조건을 모두 만족해야 하므로 apple의 주문 중 수량이 15 이상인 o07만 검색된다. (p.46)",
    "concept": "S1-15",
    "id": "660759dec1"
   },
   {
    "type": "mcq",
    "prompt": "디스크 장애에 대비한 미디어 회복 기법에서 사용하는 것은?",
    "choices": [
     "undo 연산만",
     "로킹 규약",
     "검사 시점 이후 로그만",
     "가장 최근의 덤프(복사본)와 필요 시 redo"
    ],
    "answer": 3,
    "explanation": "미디어 회복은 전체 DB를 주기적으로 복사한 덤프로 장애 이전 상태로 복구하고 필요에 따라 redo한다. (p.45)",
    "concept": "R-19",
    "id": "541cc7b038"
   },
   {
    "type": "mcq",
    "prompt": "조건을 \"하나만 만족해도\" 검색하는 논리 연산자는?",
    "choices": [
     "NOT",
     "OR",
     "AND",
     "<>"
    ],
    "answer": 1,
    "explanation": "AND는 모든 조건을 만족, OR는 하나만 만족해도, NOT은 조건을 만족하지 않는 데이터를 검색한다. (p.44)",
    "concept": "S1-15",
    "id": "30f9574136"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 이상 현상은 불필요한 데이터 ___(으)로 인해 삽입·수정·삭제 시 발생하는 부작용이다.",
    "answer": "중복",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "이상 현상의 원인은 불필요한 데이터 중복이다. (p.3)",
    "concept": "N-01",
    "id": "9d02ac48ad"
   },
   {
    "type": "tf",
    "prompt": "병행 제어(동시성 제어)는 병행 수행되는 트랜잭션들이 같은 데이터에 접근해도 정확한 결과를 얻도록 제어하는 것이다.",
    "answer": true,
    "explanation": "병행 제어는 같은 데이터에 접근하는 병행 트랜잭션들이 정확한 결과를 얻도록 제어한다. (p.46)",
    "concept": "R-20",
    "id": "1b945cf4f4"
   },
   {
    "type": "code",
    "prompt": "제품 테이블에 대한 검색 권한을 모든 사용자에게 부여하세요.",
    "answer": "GRANT SELECT ON 제품 TO PUBLIC;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "모든 사용자에게는 PUBLIC을 사용한다. (p.11)",
    "concept": "G-05",
    "id": "3d4b406f5d"
   },
   {
    "type": "tf",
    "prompt": "정규형의 차수가 높아질수록 만족시켜야 하는 제약조건이 많아지고 엄격해진다.",
    "answer": true,
    "explanation": "정규형은 차수가 높아질수록 제약조건이 많아지고 엄격해진다. (p.22)",
    "concept": "N-11",
    "id": "7f55f31070"
   },
   {
    "type": "essay",
    "prompt": "SQL의 세 가지 분류(DDL, DML, DCL)를 각각의 역할과 대표 명령어로 설명하세요.",
    "answer": "데이터 정의어(DDL)는 테이블을 생성·변경·삭제하는 기능으로 CREATE TABLE, ALTER TABLE, DROP TABLE이 있다. 데이터 조작어(DML)는 데이터를 검색·삽입·수정·삭제하는 기능으로 SELECT, INSERT, UPDATE, DELETE가 있다. 데이터 제어어(DCL)는 보안을 위해 접근 권한을 부여·취소하는 기능으로 GRANT, REVOKE가 있다.",
    "keywords": [
     "CREATE",
     "SELECT|INSERT",
     "GRANT|REVOKE",
     "권한"
    ],
    "explanation": "SQL은 정의어, 조작어, 제어어로 나뉜다. (p.4)",
    "concept": "S1-02",
    "id": "f555c569c6"
   },
   {
    "type": "predict",
    "prompt": "쉘에서 다음을 실행한 결과는?",
    "choices": [
     "200",
     "오류",
     "1000",
     "40"
    ],
    "answer": 3,
    "code": "> x = 200; x / 5",
    "lang": "javascript",
    "explanation": "x에 200을 저장한 뒤 x / 5를 계산하므로 40이다. (p.4)",
    "concept": "H-01",
    "id": "b77e4c8f9f"
   },
   {
    "type": "tf",
    "prompt": "뷰에 대한 SELECT 문은 내부적으로 기본 테이블에 대한 SELECT 문으로 변환되어 수행된다.",
    "answer": true,
    "explanation": "뷰를 검색하면 DBMS가 기본 테이블에 대한 SELECT 문으로 바꿔 수행한다. (p.9)",
    "concept": "V-05",
    "id": "995aa13ecd"
   },
   {
    "type": "mcq",
    "prompt": "NoSQL이 등장한 배경으로 옳은 것은?",
    "choices": [
     "웹의 성장으로 이미지·동영상·SNS 텍스트 등 비정형 데이터가 대량으로 생산되었기 때문",
     "관계형 DB가 정형 데이터를 저장하지 못했기 때문",
     "데이터 양이 크게 줄었기 때문",
     "SQL 표준이 폐지되었기 때문"
    ],
    "answer": 0,
    "explanation": "다양한 비정형 데이터가 대량 생산되고 대규모 처리·빠른 확장이 필요해 관계형 DB의 대안으로 NoSQL이 등장했다. (p.5)",
    "concept": "M-02",
    "id": "1c24e4aa91"
   },
   {
    "type": "order",
    "prompt": "트랜잭션이 성공적으로 끝날 때의 상태 변화를 순서대로 배열하세요.",
    "lines": [
     "수행 시작",
     "활동(active)",
     "부분 완료(partially committed)",
     "완료(committed)"
    ],
    "lang": "text",
    "explanation": "수행 시작 → 활동 → 부분 완료 → (commit) → 완료 순서다. (p.20)",
    "concept": "R-08",
    "id": "054138dba8"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB의 컬렉션에 대응하는 관계형 데이터베이스의 개념은?",
    "choices": [
     "릴레이션(테이블)",
     "투플",
     "도메인",
     "속성"
    ],
    "answer": 0,
    "explanation": "컬렉션은 도큐먼트의 모음으로 관계형 DB의 릴레이션에 대응한다. (p.28)",
    "concept": "M-15",
    "id": "3082370971"
   },
   {
    "type": "mcq",
    "prompt": "다음 중 데이터 정의어(DDL)에 속하는 명령은?",
    "choices": [
     "UPDATE",
     "GRANT",
     "ALTER TABLE",
     "SELECT"
    ],
    "answer": 2,
    "explanation": "DDL은 테이블 생성·변경·삭제(CREATE/ALTER/DROP TABLE), DML은 SELECT·INSERT·UPDATE·DELETE, DCL은 GRANT·REVOKE다. (p.4)",
    "concept": "S1-02",
    "id": "20eac4ddd7"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB 쉘에서 현재 선택된 데이터베이스를 확인하는 명령은?",
    "choices": [
     "show",
     "use",
     "db",
     "select db"
    ],
    "answer": 2,
    "explanation": "db 명령어로 현재 선택된 DB를 확인한다(처음에는 test). (p.6)",
    "concept": "H-03",
    "id": "0eb62694a6"
   },
   {
    "type": "code",
    "prompt": "제품 테이블에서 제조업체를 중복 없이 검색하세요.",
    "answer": "SELECT DISTINCT 제조업체 FROM 제품;",
    "setup": "sales",
    "explanation": "DISTINCT로 결과의 중복을 제거한다(예제 7-15). (p.38)",
    "concept": "S1-13",
    "id": "2f079f9c03"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB 쉘에 대한 설명으로 옳은 것은?",
    "choices": [
     "그래픽 화면에서만 사용할 수 있다",
     "SQL 문만 실행할 수 있다",
     "완전한 자바스크립트 해석기로, 인터프리터 형태로 명령을 실행한다",
     "명령을 컴파일한 뒤 한꺼번에 실행한다"
    ],
    "answer": 2,
    "explanation": "몽고DB 쉘은 완전한 자바스크립트 해석기이며 인터프리터 형태로 실행된다. (p.4)",
    "concept": "H-01",
    "id": "023fa89691"
   },
   {
    "type": "mcq",
    "prompt": "함수 종속 다이어그램이란?",
    "choices": [
     "권한 부여 과정을 나타낸 그래프",
     "트랜잭션 상태 변화를 나타낸 그림",
     "릴레이션 속성들 사이의 함수 종속 관계를 화살표로 도식화한 그림",
     "테이블 사이의 외래키 참조를 나타낸 E-R 그림"
    ],
    "answer": 2,
    "explanation": "함수 종속 다이어그램은 함수 종속 관계를 도식화하여 표현한 것이다. (p.15)",
    "concept": "N-06",
    "id": "2f5b961b4b"
   },
   {
    "type": "mcq",
    "prompt": "트랜잭션의 일관성(consistency)에 대한 설명으로 옳은 것은?",
    "choices": [
     "트랜잭션이 성공적으로 수행된 후에도 데이터베이스가 일관된 상태를 유지해야 한다",
     "연산이 모두 실행되거나 하나도 실행되지 않아야 한다",
     "여러 트랜잭션이 항상 순서대로 하나씩 실행되어야 한다",
     "완료된 결과가 영구적이어야 한다"
    ],
    "answer": 0,
    "explanation": "일관성은 트랜잭션 수행 전과 후 모두 데이터베이스가 일관된 상태여야 한다는 특성이다. (p.10)",
    "concept": "R-03",
    "id": "41c8fa27f5"
   },
   {
    "type": "essay",
    "prompt": "뷰(view)의 개념을 기본 테이블과 비교하여 설명하세요.",
    "answer": "뷰는 다른 테이블(기본 테이블)을 기반으로 만들어진 가상 테이블이다. 기본 테이블은 데이터를 실제로 저장하는 물리적 테이블이지만, 뷰는 데이터를 실제로 저장하지 않고 논리적으로만 존재하면서 일반 테이블과 동일한 방법으로 사용한다.",
    "keywords": [
     "가상",
     "기본 테이블",
     "저장하지 않|실제로 저장",
     "논리적"
    ],
    "explanation": "뷰는 기본 테이블을 기반으로 만든 가상 테이블이다. (p.3)",
    "concept": "V-01",
    "id": "8e074b843a"
   },
   {
    "type": "fill",
    "prompt": "role_1이라는 역할을 생성하세요.",
    "answer": "ROLE",
    "lang": "sql",
    "ignoreCase": true,
    "code": "CREATE ___ role_1;",
    "explanation": "역할 생성은 CREATE ROLE 롤이름; 이다(예제 11-10). (p.23)",
    "concept": "G-11",
    "id": "9e3667491c"
   },
   {
    "type": "mcq",
    "prompt": "GRANT 문으로 부여할 수 있는 주요 객체 권한이 아닌 것은?",
    "choices": [
     "REFERENCES",
     "SELECT",
     "CREATE TABLE",
     "INSERT"
    ],
    "answer": 2,
    "explanation": "주요 객체 권한은 INSERT, DELETE, UPDATE, SELECT, REFERENCES이고 CREATE TABLE은 시스템 권한이다. (p.10)",
    "concept": "G-04",
    "id": "603db96afa"
   }
  ],
  [
   {
    "type": "predict",
    "prompt": "쉘에서 다음을 실행한 결과는?",
    "choices": [
     "0",
     "0.5",
     "1",
     "NaN"
    ],
    "answer": 2,
    "code": "> Math.sin(Math.PI / 2)",
    "lang": "javascript",
    "explanation": "sin(π/2) = 1이다. (p.5)",
    "concept": "H-02",
    "id": "7a3f72d138"
   },
   {
    "type": "tf",
    "prompt": "rollback이 실행되면 지금까지 실행한 연산 결과가 취소되고 데이터베이스가 트랜잭션 수행 전의 일관된 상태로 되돌아간다.",
    "answer": true,
    "explanation": "rollback은 실패를 선언하고 연산 결과를 취소해 수행 전 상태로 되돌린다. (p.19)",
    "concept": "R-07",
    "id": "5fc9e55a82"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 몽고DB는 JSON과 유사한 ___ 구조로 데이터를 관리한다.",
    "answer": "BSON",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "몽고DB는 BSON 구조를 사용한다. (p.19)",
    "concept": "M-12",
    "id": "b8085eb06c"
   },
   {
    "type": "code",
    "prompt": "등급이 gold인 고객의 고객이름과 적립금으로 구성된 뷰 골드고객을 만드세요.",
    "answer": "CREATE VIEW 골드고객 AS SELECT 고객이름, 적립금 FROM 고객 WHERE 등급 = 'gold';",
    "setup": "sales",
    "check": "SELECT * FROM 골드고객;",
    "placeholder": "CREATE VIEW ...",
    "explanation": "CREATE VIEW 뷰_이름 AS SELECT 문; 형식으로 만든다. (p.5)",
    "concept": "V-02",
    "id": "65d8f35a3b"
   },
   {
    "type": "mcq",
    "prompt": "새로운 사용자 계정을 생성하는 SQL 문의 형식은?",
    "choices": [
     "CREATE USER 사용자명 IDENTIFIED BY 비밀번호;",
     "GRANT USER 사용자명 TO DBA;",
     "CREATE ROLE 사용자명;",
     "INSERT USER 사용자명 VALUES (비밀번호);"
    ],
    "answer": 0,
    "explanation": "CREATE USER ... IDENTIFIED BY로 계정을 만들고 DROP USER로 삭제한다. (p.9)",
    "concept": "G-03",
    "id": "befa00b2f8"
   },
   {
    "type": "predict",
    "prompt": "아래 뷰를 만든 뒤 실행 결과는?",
    "code": "CREATE VIEW 우수고객(고객아이디, 고객이름, 나이) AS SELECT 고객아이디, 고객이름, 나이 FROM 고객 WHERE 등급 = 'vip'\nWITH CHECK OPTION;\n-- 실행 후\nSELECT * FROM 우수고객;",
    "lang": "sql",
    "choices": [
     "고객아이디 | 고객이름 | 나이\napple | 정소화 | 20\ncarrot | 고명석 | 28\nmelon | 성원용 | 35",
     "고객아이디 | 고객이름 | 나이\n(0행)",
     "고객아이디 | 고객이름 | 나이 | 등급\nbanana | 김선우 | 25 | vip",
     "고객아이디 | 고객이름 | 나이\nbanana | 김선우 | 25"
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
     }
    ],
    "explanation": "고객 테이블에서 등급이 vip인 고객은 김선우 한 명이다(예제 7-55). (p.6)",
    "concept": "V-02",
    "id": "68cfb9417a"
   },
   {
    "type": "code",
    "prompt": "role_1 역할을 Hong에게 부여하세요.",
    "answer": "GRANT role_1 TO Hong;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "역할 부여는 GRANT 롤이름 TO 사용자; 이다(예제 11-12). (p.25)",
    "concept": "G-12",
    "id": "4fd210e079"
   },
   {
    "type": "order",
    "prompt": "한빛제과 제품의 재고량 합계를 검색하는 문장을 배열하세요.",
    "lines": [
     "SELECT SUM(재고량) AS \"재고량 합계\"",
     "FROM 제품",
     "WHERE 제조업체 = '한빛제과';"
    ],
    "lang": "sql",
    "explanation": "집계 함수는 SELECT 절에 쓰고, 대상 투플은 WHERE 절로 고른다(예제 7-29). (p.62)",
    "concept": "S1-19",
    "id": "6716e678b3"
   },
   {
    "type": "code",
    "prompt": "한빛제과가 제조한 제품의 제품명, 재고량, 단가를 검색하세요.",
    "answer": "SELECT 제품명, 재고량, 단가 FROM 제품 WHERE 제조업체 = '한빛제과';",
    "setup": "sales",
    "explanation": "문자 값은 작은따옴표로 묶어 WHERE 절에 조건으로 쓴다(예제 7-18). (p.45)",
    "concept": "S1-15",
    "id": "237b40d0dd"
   },
   {
    "type": "fill",
    "prompt": "고객 테이블에 대한 검색 권한을 Hong에게 부여하세요.",
    "answer": "ON",
    "lang": "sql",
    "ignoreCase": true,
    "code": "GRANT SELECT ___ 고객 TO Hong;",
    "explanation": "GRANT 권한 ON 객체 TO 사용자; 형식이다(예제 11-1). (p.12)",
    "concept": "G-04",
    "id": "9f9160651c"
   },
   {
    "type": "tf",
    "prompt": "테이블의 모든 속성을 검색할 때 속성 이름을 나열하는 대신 * 기호를 사용할 수 있다.",
    "answer": true,
    "explanation": "SELECT * FROM 고객; 은 모든 속성을 나열한 것과 같은 결과를 낸다. (p.34)",
    "concept": "S1-12",
    "id": "0efe66f91c"
   },
   {
    "type": "code",
    "prompt": "제품 테이블에서 제품번호가 p03인 제품의 제품명을 통큰파이로 수정하세요.",
    "answer": "UPDATE 제품 SET 제품명 = '통큰파이' WHERE 제품번호 = 'p03';",
    "setup": "sales",
    "check": "SELECT * FROM 제품;",
    "placeholder": "UPDATE ...",
    "explanation": "UPDATE 테이블 SET 속성 = 값 WHERE 조건; 형식이다(예제 7-49). (p.97)",
    "concept": "S1-28",
    "id": "219fb4938d"
   },
   {
    "type": "tf",
    "prompt": "SQL은 IBM의 SYSTEM R 프로젝트에서 만든 SEQUEL에서 유래했다.",
    "answer": true,
    "explanation": "SQL은 IBM 연구소의 관계 DBMS인 SYSTEM R을 위한 언어 SEQUEL에서 출발했다. (p.3)",
    "concept": "S1-01",
    "id": "2fbc796abe"
   },
   {
    "type": "order",
    "prompt": "계좌이체 T1(성호 X 10,000 → 은경 Y 0, 5,000원)의 로그 레코드를 기록 순서대로 배열하세요.",
    "lines": [
     "<T1, start>",
     "<T1, X, 10000, 5000>",
     "<T1, Y, 0, 5000>",
     "<T1, commit>"
    ],
    "lang": "text",
    "explanation": "시작 → 변경 기록(이전 값, 이후 값) → 완료 순으로 로그를 기록한다. (p.34)",
    "concept": "R-14",
    "id": "00cf8fc16d"
   },
   {
    "type": "tf",
    "prompt": "X → Y는 \"Y가 X에 함수적으로 종속되어 있다\"라고도 표현한다.",
    "answer": true,
    "explanation": "X가 Y를 결정하면 Y는 X에 함수적으로 종속되어 있다. (p.13)",
    "concept": "N-05",
    "id": "25ec19edd0"
   },
   {
    "type": "mcq",
    "prompt": "현재 NoSQL이라는 용어가 뜻하는 것은?",
    "choices": [
     "Network of SQL",
     "No SQL (SQL을 전혀 사용하지 않는다)",
     "New Object SQL",
     "Not only SQL (SQL만 사용하지 않는다)"
    ],
    "answer": 3,
    "explanation": "NoSQL은 현재 SQL만 사용하지 않는다는 사실을 강조하는 \"Not only SQL\"의 의미로 쓰인다. (p.4)",
    "concept": "M-01",
    "id": "14458f7b6b"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 삭제 이상은 필요한 정보까지 함께 지워지므로 ___ 삭제라고도 한다.",
    "answer": "연쇄",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "삭제 이상은 꼭 필요한 데이터까지 함께 삭제되는 연쇄 삭제 문제다. (p.11)",
    "concept": "N-04",
    "id": "b155fb0d93"
   },
   {
    "type": "predict",
    "prompt": "T1: X = X + 1000, Y = Y + 1000 / T2: X = X * 0.5, Y = Y * 0.5 (초기 X=3000, Y=3000) T1 → T2 직렬 스케줄의 최종 결과는?",
    "choices": [
     "X = 4000, Y = 4000",
     "X = 1500, Y = 1500",
     "X = 2500, Y = 2500",
     "X = 2000, Y = 2000"
    ],
    "answer": 3,
    "explanation": "T1 완료 후 X=4000, Y=4000, 이어서 T2가 0.5배 해 X=2000, Y=2000이 된다. (p.58)",
    "concept": "R-24",
    "id": "04380cf0ad"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT DISTINCT 제조업체 FROM 제품;",
    "lang": "sql",
    "choices": [
     "제조업체\n대한식품\n민국푸드\n한빛제과",
     "제조업체\n3",
     "제조업체\n대한식품\n민국푸드\n한빛제과\n한빛제과\n대한식품\n민국푸드\n한빛제과",
     "제조업체\n한빛제과"
    ],
    "answer": 0,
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
    "explanation": "DISTINCT는 중복을 제거하므로 서로 다른 제조업체 3개만 출력된다. (p.38)",
    "concept": "S1-13",
    "id": "527c703643"
   },
   {
    "type": "order",
    "prompt": "정규형을 덜 엄격한 것부터 순서대로 배열하세요.",
    "lines": [
     "3NF",
     "BCNF",
     "4NF (다치 종속 제거)",
     "5NF (조인 종속 제거)"
    ],
    "lang": "text",
    "explanation": "BCNF에서 다치 종속을 제거하면 4NF, 4NF에서 후보키를 통하지 않는 조인 종속을 제거하면 5NF다. (p.51)",
    "concept": "N-17",
    "id": "273ae8257d"
   },
   {
    "type": "mcq",
    "prompt": "쉘의 데이터 관리 작업 CRUD에 해당하지 않는 것은?",
    "choices": [
     "권한 부여(Grant)",
     "읽기(Read)",
     "생성(Create)",
     "삭제(Delete)"
    ],
    "answer": 0,
    "explanation": "CRUD는 생성, 읽기, 갱신, 삭제 네 가지 작업이다. (p.7)",
    "concept": "H-04",
    "id": "4b77ea2c63"
   },
   {
    "type": "mcq",
    "prompt": "교착 상태(deadlock)에 대한 설명으로 옳은 것은?",
    "choices": [
     "모든 트랜잭션이 commit된 상태",
     "로그 파일이 가득 찬 상태",
     "한 트랜잭션의 갱신을 다른 트랜잭션이 덮어쓴 상태",
     "트랜잭션들이 서로 상대가 독점한 데이터의 unlock을 기다리며 수행을 중단한 상태"
    ],
    "answer": 3,
    "explanation": "교착 상태는 서로 상대가 독점한 데이터의 unlock을 기다리는 상태로, 예방하거나 빨리 탐지해 조치해야 한다. (p.72)",
    "concept": "R-29",
    "id": "2e8ed8d64f"
   },
   {
    "type": "predict",
    "prompt": "쉘을 처음 실행한 직후 다음을 입력한 결과는?",
    "choices": [
     "admin",
     "test",
     "null",
     "video"
    ],
    "answer": 1,
    "code": "> db",
    "lang": "javascript",
    "explanation": "처음 선택된 DB는 test다. (p.6)",
    "concept": "H-03",
    "id": "15982cd008"
   },
   {
    "type": "mcq",
    "prompt": "삽입 이상에 대한 설명으로 옳은 것은?",
    "choices": [
     "새 데이터를 삽입하려면 불필요한 데이터도 함께 삽입해야 하는 문제",
     "투플 삭제 시 필요한 데이터까지 함께 삭제되는 문제",
     "같은 데이터를 두 번 삽입하면 오류가 나는 문제",
     "중복 투플 중 일부만 변경해 데이터가 불일치하는 문제"
    ],
    "answer": 0,
    "explanation": "삽입 이상은 새 데이터를 삽입하기 위해 불필요한 데이터도 함께 삽입해야 하는 문제다. (p.4)",
    "concept": "N-02",
    "id": "4fc3a44e67"
   },
   {
    "type": "tf",
    "prompt": "잘못된 데이터 입력이나 처리 대상 데이터 부재로 트랜잭션을 계속할 수 없는 것은 트랜잭션 장애다.",
    "answer": true,
    "explanation": "트랜잭션 장애의 원인은 논리적 오류, 잘못된 데이터 입력, 시스템 자원 과다 사용 요구, 처리 대상 데이터 부재 등이다. (p.23)",
    "concept": "R-09",
    "id": "29a9be34a1"
   }
  ],
  [
   {
    "type": "mcq",
    "prompt": "트랜잭션(transaction)의 정의로 옳은 것은?",
    "choices": [
     "사용자에게 부여된 권한의 묶음",
     "하나의 작업을 수행하는 데 필요한 데이터베이스 연산들을 모아 놓은 논리적인 작업 단위",
     "디스크와 메인 메모리 사이에서 데이터를 옮기는 단위",
     "데이터베이스 전체를 주기적으로 복사한 것"
    ],
    "answer": 1,
    "explanation": "트랜잭션은 하나의 작업 수행에 필요한 데이터베이스 연산들의 모임으로, 장애 복구와 병행 제어의 중요한 단위다. (p.3)",
    "concept": "R-01",
    "id": "9c49ad9598"
   },
   {
    "type": "order",
    "prompt": "윈도우에서 몽고DB를 설치하고 확인하는 순서를 배열하세요.",
    "lines": [
     "mongodb.com에서 서버 설치 파일을 내려받아 실행",
     "쉘(mongosh)을 설치",
     "필요하면 Path 환경변수에 bin 경로를 추가",
     "cmd에서 mongosh --version으로 설치 확인"
    ],
    "lang": "text",
    "explanation": "서버 설치 → 쉘 설치 → 환경변수 설정 → 버전 확인 순이다. (p.39)",
    "concept": "M-18",
    "id": "1aff8892cd"
   },
   {
    "type": "code",
    "prompt": "제품 테이블에서 모든 제품의 단가 평균을 검색하세요.",
    "answer": "SELECT AVG(단가) FROM 제품;",
    "setup": "sales",
    "explanation": "AVG 집계 함수로 평균을 구한다(예제 7-28). (p.61)",
    "concept": "S1-19",
    "id": "6d407ee1fb"
   },
   {
    "type": "tf",
    "prompt": "뷰는 데이터를 실제로 저장하고 있으므로 기본 테이블이 삭제되어도 내용이 남는다.",
    "answer": false,
    "explanation": "뷰는 데이터를 실제로 저장하지 않고 논리적으로만 존재하는 가상 테이블이다. (p.3)",
    "concept": "V-01",
    "id": "0a7150fa66"
   },
   {
    "type": "order",
    "prompt": "쉘을 실행해 video DB로 전환하고 확인하는 순서를 배열하세요.",
    "lines": [
     "cmd에서 mongo 입력 (쉘 실행)",
     "db  → test",
     "use video  → switched to db video",
     "db  → video"
    ],
    "lang": "text",
    "explanation": "쉘 실행 직후 db는 test이고, use video 후 db는 video다. (p.6)",
    "concept": "H-03",
    "id": "7649bead2c"
   },
   {
    "type": "tf",
    "prompt": "회복 관리자는 장애 발생을 탐지하고, 탐지되면 데이터베이스 복구 기능을 제공한다.",
    "answer": true,
    "explanation": "회복 관리자가 장애 탐지와 복구 기능을 담당한다. (p.30)",
    "concept": "R-12",
    "id": "d404a4dc82"
   },
   {
    "type": "tf",
    "prompt": "NoSQL은 데이터 모델에 따라 키-값, 문서 기반, 컬럼 기반, 그래프 기반 4가지로 나눌 수 있다.",
    "answer": true,
    "explanation": "NoSQL의 4가지 종류다. (p.10)",
    "concept": "M-07",
    "id": "165a6c4510"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB 문자열 데이터형에 대한 설명으로 옳은 것은?",
    "choices": [
     "ASCII 문자만 저장할 수 있다",
     "숫자로 자동 변환된다",
     "다양한 유니코드 문자열을 표현한다",
     "최대 8글자까지 저장한다"
    ],
    "answer": 2,
    "explanation": "문자열형은 다양한 유니코드 문자열을 표현한다(예: {\"x\" : \"foobar\"}). (p.13)",
    "concept": "H-12",
    "id": "694b16ebd9"
   },
   {
    "type": "tf",
    "prompt": "DROP TABLE 배송업체; 는 배송업체 테이블의 투플만 지우고 빈 테이블 구조는 남긴다.",
    "answer": false,
    "explanation": "DROP TABLE은 테이블 자체를 삭제한다. 투플만 지우고 빈 테이블을 남기는 것은 DELETE FROM이다. (p.27)",
    "concept": "S1-11",
    "id": "6528fd97e6"
   },
   {
    "type": "mcq",
    "prompt": "제4정규형(4NF)에서 제거하는 것은?",
    "choices": [
     "후보키를 통하지 않는 조인 종속",
     "이행적 함수 종속",
     "부분 함수 종속",
     "함수 종속이 아닌 다치 종속(MVD)"
    ],
    "answer": 3,
    "explanation": "4NF는 BCNF를 만족하면서 다치 종속을 제거한 것이고, 5NF는 후보키를 통하지 않는 조인 종속을 제거한 것이다. (p.51)",
    "concept": "N-17",
    "id": "1b6c315a4e"
   },
   {
    "type": "essay",
    "prompt": "권한 관리에서 접근 제어의 개념을 설명하세요.",
    "answer": "접근 제어는 계정이 발급된 사용자가 로그인에 성공했을 경우에만 데이터베이스에 접근할 수 있도록 허용하는 것이다. 로그인에 성공하더라도 각 사용자는 허용된 권한 내에서만 데이터베이스를 사용할 수 있으며, 사용자 계정 관리는 데이터베이스 관리자가 담당한다.",
    "keywords": [
     "계정",
     "로그인",
     "권한 내|허용된 권한",
     "관리자"
    ],
    "explanation": "접근 제어는 로그인과 권한 확인으로 이루어진다. (p.6)",
    "concept": "G-02",
    "id": "27cc7d4de9"
   },
   {
    "type": "mcq",
    "prompt": "제3정규형(3NF)의 조건은?",
    "choices": [
     "1NF이고 부분 함수 종속이 없다",
     "모든 결정자가 후보키다",
     "다치 종속이 없다",
     "2NF이고, 기본키가 아닌 모든 속성이 기본키에 이행적 함수 종속되지 않는다"
    ],
    "answer": 3,
    "explanation": "2NF에 속하고 기본키가 아닌 모든 속성이 기본키에 이행적 함수 종속되지 않으면 3NF다. (p.41)",
    "concept": "N-15",
    "id": "4230c224ab"
   },
   {
    "type": "order",
    "prompt": "직업 없이 tomato 고객을 삽입하는 문장을 배열하세요.",
    "lines": [
     "INSERT INTO 고객",
     "(고객아이디, 고객이름, 나이, 등급, 적립금)",
     "VALUES ('tomato', '정은심', 36, 'gold', 4000);"
    ],
    "lang": "sql",
    "explanation": "INSERT INTO 테이블(속성 리스트) VALUES (값 리스트); 순서이며 속성과 값은 일대일 대응한다(예제 7-48). (p.93)",
    "concept": "S1-26",
    "id": "7d25fe56d4"
   },
   {
    "type": "code",
    "prompt": "우수고객 뷰를 삭제하세요.",
    "answer": "DROP VIEW 우수고객;",
    "setup": "sales_view",
    "check": "SELECT (SELECT COUNT(*) FROM sqlite_master WHERE type = 'view' AND name = '우수고객') AS 남은뷰, (SELECT COUNT(*) FROM 고객) AS 고객수;",
    "placeholder": "DROP VIEW ...",
    "explanation": "뷰 삭제는 DROP VIEW이며 기본 테이블은 영향을 받지 않는다(예제 7-59). (p.18)",
    "concept": "V-09",
    "id": "ba768b575b"
   },
   {
    "type": "mcq",
    "prompt": "NoSQL의 특징이 아닌 것은?",
    "choices": [
     "반드시 미리 정의된 고정 스키마를 사용한다",
     "수평적 확장성",
     "스키마가 없는 데이터 모델",
     "높은 성능과 가용성"
    ],
    "answer": 0,
    "explanation": "NoSQL 특징은 스키마가 없는 데이터 모델, 수평적 확장성, 다양한 데이터 모델, 높은 성능과 가용성이다. (p.7)",
    "concept": "M-04",
    "id": "65267efeff"
   },
   {
    "type": "mcq",
    "prompt": "SELECT 제조업체 FROM 제품; 과 결과가 같은 문장은?",
    "choices": [
     "SELECT UNIQUE 제조업체 FROM 제품;",
     "SELECT ALL 제조업체 FROM 제품;",
     "SELECT COUNT(제조업체) FROM 제품;",
     "SELECT DISTINCT 제조업체 FROM 제품;"
    ],
    "answer": 1,
    "explanation": "ALL은 중복을 허용하는 기본값이라 생략해도 같고, DISTINCT는 중복을 제거한다. (p.37)",
    "concept": "S1-13",
    "id": "1a1da9356f"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 함수 종속 X → Y에서 Y를 ___(이)라고 한다.",
    "answer": "종속자",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "X → Y에서 Y는 X에 함수적으로 종속된 종속자다. (p.13)",
    "concept": "N-05",
    "id": "1683ef46ad"
   },
   {
    "type": "mcq",
    "prompt": "로킹 기법의 기본 원리는?",
    "choices": [
     "데이터베이스를 주기적으로 복사하는 것",
     "먼저 접근한 트랜잭션이 연산을 끝낼 때까지 다른 트랜잭션이 그 데이터에 접근하지 못하게 하는 상호 배제",
     "모든 트랜잭션의 연산을 번갈아 실행하는 것",
     "로그에 변경 이후 값만 기록하는 것"
    ],
    "answer": 1,
    "explanation": "로킹은 상호 배제를 이용하며 lock은 독점권 요청, unlock은 독점권 반환이다. (p.66)",
    "concept": "R-26",
    "id": "59703cb6d2"
   },
   {
    "type": "fill",
    "prompt": "나이를 기준으로 내림차순 정렬하세요.",
    "answer": "DESC",
    "lang": "sql",
    "ignoreCase": true,
    "code": "SELECT 고객이름, 등급, 나이 FROM 고객 ORDER BY 나이 ___;",
    "explanation": "내림차순은 DESC, 오름차순은 ASC다(예제 7-26). (p.56)",
    "concept": "S1-18",
    "id": "19666e171e"
   },
   {
    "type": "fill",
    "prompt": "movie 도큐먼트를 movies 컬렉션에 저장하세요.",
    "answer": "insertOne",
    "lang": "javascript",
    "ignoreCase": false,
    "code": "> db.movies.___(movie)",
    "explanation": "insertOne으로 도큐먼트 하나를 저장한다. (p.8)",
    "concept": "H-05",
    "id": "00dfa7cf60"
   },
   {
    "type": "order",
    "prompt": "비정규형 이벤트참여를 1NF로 바꾸는 과정을 순서대로 배열하세요.",
    "lines": [
     "이벤트번호·당첨여부 같은 다중 값 속성을 찾는다",
     "다중 값을 하나씩 분리해 각각 별도의 투플로 만든다",
     "모든 속성이 원자 값만 가지는지 확인한다"
    ],
    "lang": "text",
    "explanation": "도메인이 원자 값만 되도록 다중 값 속성을 분해하면 1NF가 된다. (p.27)",
    "concept": "N-12",
    "id": "194ea059c7"
   },
   {
    "type": "tf",
    "prompt": "사용자 계정 관리는 데이터베이스 관리자가 담당한다.",
    "answer": true,
    "explanation": "사용자 계정 관리는 데이터베이스 관리자의 역할이다. (p.6)",
    "concept": "G-02",
    "id": "6f8174f8b6"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 2단계 로킹 규약에서 unlock을 실행하기 시작하면 ___ 단계가 되어 lock을 실행할 수 없다.",
    "answer": "축소",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "unlock을 실행하면 축소 단계가 되어 unlock만 가능하다. (p.70)",
    "concept": "R-28",
    "id": "117f7657be"
   },
   {
    "type": "fill",
    "prompt": "등급이 vip인 고객으로 구성된 뷰를 만드는 문장의 빈칸을 채우세요.",
    "answer": "VIEW",
    "lang": "sql",
    "ignoreCase": true,
    "code": "CREATE ___ 우수고객(고객아이디, 고객이름, 나이)\nAS SELECT 고객아이디, 고객이름, 나이 FROM 고객\nWHERE 등급 = 'vip';",
    "explanation": "뷰 생성은 CREATE VIEW 뷰_이름 AS SELECT 문; 이다. (p.5)",
    "concept": "V-02",
    "id": "386ef40aed"
   },
   {
    "type": "essay",
    "prompt": "트랜잭션의 다섯 가지 상태를 설명하세요.",
    "answer": "활동: 트랜잭션이 수행을 시작해 현재 수행 중인 상태. 부분 완료: 마지막 연산이 실행을 끝낸 직후의 상태. 완료: 성공적으로 완료되어 commit 연산을 실행한 이후의 상태. 실패: 장애가 발생해 수행이 중단된 상태. 철회: 수행 실패로 rollback 연산을 실행해 수행 전 상태로 되돌린 상태.",
    "keywords": [
     "활동",
     "부분 완료",
     "완료",
     "실패",
     "철회"
    ],
    "explanation": "트랜잭션은 활동·부분 완료·완료·실패·철회 상태를 가진다. (p.21)",
    "concept": "R-08",
    "id": "30fc366288"
   }
  ]
 ]
};
