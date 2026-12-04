// 자동 생성: tools/week_gen/build.py — 직접 고치지 말고 tools/week_gen/m*.py를 고친 뒤 다시 빌드하세요.
export default {
 "title": "5일차",
 "emoji": "🔥",
 "notes": [
  {
   "title": "5일차 핵심 개념",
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
      "**ALTER TABLE ADD / DROP COLUMN** (p.23~24)",
      "**WHERE 조건 검색: 비교·논리 연산자, 문자·날짜 비교** (p.43~48)",
      "**집계 함수(COUNT·SUM·AVG·MAX·MIN), 널 제외, COUNT(*)·COUNT(DISTINCT)** (p.58~66)",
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
      "**WITH CHECK OPTION** (p.5~6)",
      "**집계 함수로 만든 뷰(업체별제품수)** (p.8)",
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
      "**제3정규형과 분해** (p.41~44)",
      "**삭제 이상** (p.4~11)",
      "**완전 함수 종속 vs 부분 함수 종속** (p.17~19)",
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
      "**2단계 로킹 규약(확장·축소 단계)** (p.70~71)",
      "**지연 갱신 회복 기법(형광펜 강조)** (p.41~43)",
      "**일관성** (p.10~11)",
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
      "**GRANT 객체 권한 구문과 주요 권한(REFERENCES 포함)** (p.10~12)",
      "**PUBLIC과 WITH GRANT OPTION** (p.11~13)",
      "**REVOKE의 CASCADE / RESTRICT** (p.15~17)",
      "**속성 단위 UPDATE·SELECT 권한** (p.10~13)"
     ]
    },
    {
     "type": "h",
     "text": "NoSQL과 몽고DB (10문제)"
    },
    {
     "type": "list",
     "items": [
      "**도큐먼트의 정의와 키 규칙** (p.25~27)",
      "**NoSQL 정의와 BASE** (p.6)",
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
      "**insertOne과 결과(acknowledged·insertedId)** (p.8)",
      "**deleteOne·deleteMany와 deletedCount** (p.11)",
      "**문자열·날짜·정규 표현식·배열·내장 도큐먼트** (p.13)",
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
    "type": "predict",
    "prompt": "아래 문장을 모두 실행한 뒤 권한 목록에서 Park의 권한은?",
    "choices": [
     "INSERT, DELETE, UPDATE(등급, 적립금)",
     "UPDATE(등급, 적립금)",
     "INSERT, DELETE, UPDATE(등급, 적립금)(WITH GRANT OPTION)",
     "INSERT, DELETE, SELECT"
    ],
    "answer": 0,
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
    "explanation": "Park은 PUBLIC의 INSERT, DELETE와 등급·적립금에 대한 UPDATE 권한을 가진다(표 11-1). (p.19)",
    "concept": "G-09",
    "id": "671fdcc6eb"
   },
   {
    "type": "tf",
    "prompt": "WITH CHECK OPTION으로 정의된 우수고객(vip) 뷰를 통해 김선우의 등급을 gold로 바꾸는 수정은 실행이 거부된다.",
    "answer": true,
    "explanation": "수정 결과가 뷰 정의 조건(등급 = vip)을 위반하므로 WITH CHECK OPTION에 의해 거부된다. (p.6)",
    "concept": "V-03",
    "id": "4b5adca6bd"
   },
   {
    "type": "mcq",
    "prompt": "이벤트참여(고객아이디, 이벤트번호, 당첨여부, 고객이름)에서 당첨여부와 기본키 {고객아이디, 이벤트번호}의 관계는?",
    "choices": [
     "완전 함수 종속",
     "함수 종속이 아니다",
     "이행적 함수 종속",
     "부분 함수 종속"
    ],
    "answer": 0,
    "explanation": "당첨여부는 기본키 전체에 종속되고 일부분에는 종속되지 않으므로 완전 함수 종속이다. (p.19)",
    "concept": "N-08",
    "id": "4df401e60c"
   },
   {
    "type": "mcq",
    "prompt": "이체 후 성호 5,000원, 은경 0원이 되어 잔액 합계가 5,000원이 되었다. 위반된 트랜잭션 특성은?",
    "choices": [
     "격리성",
     "로킹 단위",
     "지속성",
     "일관성"
    ],
    "answer": 3,
    "explanation": "이체 전 합계 10,000원이 5,000원으로 바뀌어 모순된 데이터가 존재하므로 일관성 위반이다. (p.11)",
    "concept": "R-03",
    "id": "8f4a91b27b"
   },
   {
    "type": "mcq",
    "prompt": "시스템 권한에 대한 설명으로 옳은 것은?",
    "choices": [
     "객체의 소유자가 부여하며 ON 절로 객체를 지정한다",
     "데이터베이스 관리자가 부여하며 CREATE TABLE처럼 객체를 지정하지 않고 부여한다",
     "REVOKE로 취소할 수 없다",
     "SELECT, INSERT 같은 데이터 조작 권한이다"
    ],
    "answer": 1,
    "explanation": "시스템 권한은 DB 관리자가 부여하는 DDL 관련 권한으로 객체 지정이 필요 없다(예제 11-5). (p.14)",
    "concept": "G-07",
    "id": "47b51f3da3"
   },
   {
    "type": "code",
    "prompt": "Hong에게 부여한 고객 테이블의 검색 권한을, Hong이 다른 사용자에게 부여한 적이 없는 경우에만 취소하세요.",
    "answer": "REVOKE SELECT ON 고객 FROM Hong RESTRICT;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "조건부 취소는 RESTRICT다(예제 11-8). (p.17)",
    "concept": "G-08",
    "id": "872cf04321"
   },
   {
    "type": "essay",
    "prompt": "함수 종속 관계를 판단할 때 유의해야 할 사항을 설명하세요.",
    "answer": "현재 릴레이션에 포함된 속성 값만으로 판단하면 안 되고, 속성 자체의 특성과 의미를 기반으로 판단해야 한다. 속성 값은 계속 변할 수 있기 때문이다. 일반적으로 기본키와 후보키는 다른 모든 속성을 함수적으로 결정하며, 기본키나 후보키가 아니어도 다른 속성 값을 유일하게 결정하는 속성은 결정자가 될 수 있다.",
    "keywords": [
     "의미|특성",
     "현재|변할",
     "기본키|후보키",
     "결정자"
    ],
    "explanation": "함수 종속은 속성 값이 아니라 속성의 의미로 판단한다. (p.16)",
    "concept": "N-07",
    "id": "6fbe09d024"
   },
   {
    "type": "essay",
    "prompt": "NoSQL의 4가지 종류를 쓰고, 각각 어떤 서비스에 최적인지 설명하세요.",
    "answer": "키-값 DB는 키와 값의 쌍으로 저장하며 캐싱·세션 관리에 최적이다. 문서 기반 DB는 키와 문서(JSON·XML)의 쌍으로 저장하며 다양한 속성의 콘텐츠 저장에 최적이다. 컬럼 기반 DB는 컬럼 패밀리와 키의 쌍으로 저장하며 IoT 센서 데이터 분석 시스템에 최적이다. 그래프 기반 DB는 노드와 간선으로 데이터와 관계를 표현하며 연결 관계가 핵심인 서비스에 최적이다.",
    "keywords": [
     "키-값|캐싱",
     "문서|콘텐츠",
     "컬럼|IoT",
     "그래프|연결"
    ],
    "explanation": "NoSQL 유형마다 최적의 용도가 다르다. (p.12)",
    "concept": "M-07",
    "id": "671a6a4579"
   },
   {
    "type": "tf",
    "prompt": "NoSQL은 ACID 트랜잭션 기능을 제공하지 않는 대신 BASE 특성을 제공한다.",
    "answer": true,
    "explanation": "NoSQL은 ACID 대신 BASE(Basically Available, Soft State, Eventually Consistent)를 제공한다. (p.6)",
    "concept": "M-03",
    "id": "41cd67f920"
   },
   {
    "type": "mcq",
    "prompt": "부분 함수 종속의 정의로 옳은 것은?",
    "choices": [
     "X → Y, Y → Z이면 Z가 X에 종속되는 것",
     "속성 집합 Y가 X 전체가 아닌 일부분에 대해서도 함수적으로 종속되는 것",
     "X와 Y가 서로를 결정하는 것",
     "Y가 X 전체에만 종속되는 것"
    ],
    "answer": 1,
    "explanation": "부분 함수 종속은 Y가 X의 일부분에 대해 함수적으로 종속되는 경우이고, 완전 함수 종속은 X 전체에만 종속되는 경우다. (p.19)",
    "concept": "N-08",
    "id": "54dbcb8688"
   },
   {
    "type": "order",
    "prompt": "업체별제품수 뷰를 만드는 문장(예제 7-56)을 배열하세요.",
    "lines": [
     "CREATE VIEW 업체별제품수(제조업체, 제품수)",
     "AS SELECT 제조업체, COUNT(*)",
     "FROM 제품",
     "GROUP BY 제조업체",
     "WITH CHECK OPTION;"
    ],
    "lang": "sql",
    "explanation": "GROUP BY 절 다음에 WITH CHECK OPTION이 마지막으로 온다. (p.8)",
    "concept": "V-04",
    "id": "b27cb49b64"
   },
   {
    "type": "code",
    "prompt": "단가가 2,000원 이상이면서 3,000원 이하인 제품의 제품명, 단가, 제조업체를 검색하세요.",
    "answer": "SELECT 제품명, 단가, 제조업체 FROM 제품 WHERE 단가 >= 2000 AND 단가 <= 3000;",
    "setup": "sales",
    "explanation": "범위 조건은 두 비교식을 AND로 연결한다(예제 7-21). (p.48)",
    "concept": "S1-15",
    "id": "80e40fd57f"
   },
   {
    "type": "tf",
    "prompt": "BCNF를 만족하는 릴레이션은 모두 3NF를 만족한다.",
    "answer": true,
    "explanation": "BCNF는 3NF보다 엄격한 강한 제3정규형이라 BCNF 릴레이션은 모두 3NF다. (p.45)",
    "concept": "N-16",
    "id": "79f91e2225"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "UPDATE 제품 SET 단가 = 단가 * 1.1;\n-- 실행 후\nSELECT 제품명, 단가 FROM 제품 WHERE 제조업체 = '대한식품';",
    "lang": "sql",
    "choices": [
     "제품명 | 단가\n그냥만두 | 4510\n얼큰라면 | 1210",
     "제품명 | 단가\n그냥만두 | 4950",
     "제품명 | 단가\n그냥만두 | 4950\n얼큰라면 | 1320",
     "제품명 | 단가\n그냥만두 | 4500\n얼큰라면 | 1200"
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
    "explanation": "WHERE 절이 없으므로 모든 제품의 단가가 10% 인상되어 4500 → 4950, 1200 → 1320이 된다. (p.98)",
    "concept": "S1-28",
    "id": "a5d72fafde"
   },
   {
    "type": "essay",
    "prompt": "PRIMARY KEY와 UNIQUE의 공통점과 차이점을 쓰세요.",
    "answer": "두 키워드 모두 속성 값이 테이블에서 유일해야 함을 지정한다. PRIMARY KEY는 기본키로 널 값을 허용하지 않지만, UNIQUE는 대체키를 지정하며 널 값을 허용한다.",
    "keywords": [
     "유일",
     "기본키",
     "대체키",
     "널|NULL"
    ],
    "explanation": "UNIQUE는 대체키를 지정하며 기본키와 달리 널 값을 허용한다. (p.14)",
    "concept": "S1-05",
    "id": "e745cb3ce5"
   },
   {
    "type": "order",
    "prompt": "2단계 로킹 규약에서 트랜잭션이 거치는 단계를 순서대로 배열하세요.",
    "lines": [
     "확장 단계 (lock만 실행)",
     "첫 번째 unlock 실행",
     "축소 단계 (unlock만 실행)"
    ],
    "lang": "text",
    "explanation": "처음엔 확장 단계에서 lock만 하고, unlock을 실행하면 축소 단계로 넘어간다. (p.70)",
    "concept": "R-28",
    "id": "09257c7c7c"
   },
   {
    "type": "mcq",
    "prompt": "결과 테이블의 속성 이름에 공백이 있는 \"조정 단가\"를 쓰려 할 때 옳은 설명은?",
    "choices": [
     "공백이 있는 이름은 따옴표로 묶어야 한다(오라클은 큰따옴표)",
     "공백 대신 반드시 밑줄(_)로 바꿔 저장된다",
     "AS 키워드를 반드시 두 번 써야 한다",
     "속성 이름에는 공백을 절대 쓸 수 없다"
    ],
    "answer": 0,
    "explanation": "AS로 바꿀 이름에 공백이 있으면 큰따옴표(오라클)나 작은따옴표(MS SQL)로 묶으며, AS는 생략할 수 있다. (p.39)",
    "concept": "S1-14",
    "id": "b09ef05a10"
   },
   {
    "type": "mcq",
    "prompt": "올바른 도큐먼트가 아닌 것은?",
    "choices": [
     "{\"greeting\" : \"Hello, world!\", \"greeting\" : \"Hello, MongoDB!\"}",
     "{\"greeting\" : \"Hello, world!\", \"views\" : 3}",
     "{\"greeting\" : \"Hello, world!\"}",
     "{\"count\" : \"5\"}"
    ],
    "answer": 0,
    "explanation": "한 도큐먼트 안에서 키는 중복될 수 없다. (p.27)",
    "concept": "M-14",
    "id": "817ef82b97"
   },
   {
    "type": "mcq",
    "prompt": "고객 테이블에 추가했던 CHK_AGE 제약조건을 삭제하는 문장은?",
    "choices": [
     "ALTER TABLE 고객 DROP CONSTRAINT CHK_AGE;",
     "DROP CONSTRAINT CHK_AGE FROM 고객;",
     "ALTER TABLE 고객 DROP COLUMN CHK_AGE;",
     "DELETE CONSTRAINT CHK_AGE ON 고객;"
    ],
    "answer": 0,
    "explanation": "제약조건 삭제는 ALTER TABLE 테이블_이름 DROP CONSTRAINT 제약조건_이름; 형식이다. (p.26)",
    "concept": "S1-10",
    "id": "d33b49a6a7"
   },
   {
    "type": "mcq",
    "prompt": "교착 상태(deadlock)는 어떤 장애 유형의 원인으로 분류되는가?",
    "choices": [
     "장애가 아니다",
     "시스템 장애",
     "트랜잭션 장애",
     "미디어 장애"
    ],
    "answer": 1,
    "explanation": "시스템 장애의 원인은 하드웨어 이상으로 인한 메인 메모리 정보 손실이나 교착 상태다. (p.23)",
    "concept": "R-09",
    "id": "79705cd467"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 객체 ID는 도큐먼트용 ___바이트 ID다.",
    "answer": "12",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "객체 ID(ObjectId)는 12바이트다. (p.14)",
    "concept": "H-13",
    "id": "f892020676"
   },
   {
    "type": "tf",
    "prompt": "insertOne으로 저장한 도큐먼트를 find로 확인하면, 입력하지 않았던 \"_id\" 키가 자동으로 추가되어 있다.",
    "answer": true,
    "explanation": "몽고DB는 저장 시 _id 키에 ObjectId를 자동으로 추가한다. (p.8)",
    "concept": "H-06",
    "id": "8baa147b82"
   },
   {
    "type": "fill",
    "prompt": "고객 테이블의 가입날짜 속성을 삭제하세요.",
    "answer": "COLUMN",
    "lang": "sql",
    "ignoreCase": true,
    "code": "ALTER TABLE 고객 DROP ___ 가입날짜;",
    "explanation": "속성 삭제는 ALTER TABLE ... DROP COLUMN 속성; 이다(예제 7-6). (p.24)",
    "concept": "S1-09",
    "id": "b87d445e6b"
   },
   {
    "type": "predict",
    "prompt": "아래 스케줄에서 T1이 rollback되면 X를 원래대로 되돌려야 한다. 이때 이미 완료된 T2는?",
    "choices": [
     "T2의 결과가 T1에 의해 덮어써진다",
     "T1이 변경한 X로 연산했지만 이미 완료되어 rollback할 수 없다",
     "자동으로 함께 rollback된다",
     "T1과 상관없으므로 영향이 없다"
    ],
    "answer": 1,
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
    "explanation": "T2는 T1이 변경한 X(4000)를 가져가 연산했으므로 rollback되어야 하지만 이미 완료되어 불가능하다(연쇄 복귀). (p.55)",
    "concept": "R-23",
    "id": "7662ca583e"
   },
   {
    "type": "predict",
    "prompt": "orange의 이벤트 참여 취소로 투플을 삭제한 뒤 실행 결과는?",
    "code": "DELETE FROM 이벤트참여 WHERE 고객아이디 = 'orange';\n-- 실행 후\nSELECT COUNT(*) FROM 이벤트참여 WHERE 고객이름 = '김용욱';",
    "lang": "sql",
    "choices": [
     "COUNT(*)\n0",
     "COUNT(*)\n1",
     "오류: 삭제할 수 없음",
     "COUNT(*)\n8"
    ],
    "answer": 0,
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
    "explanation": "silver 등급 고객은 orange뿐이라 투플 삭제와 함께 김용욱의 고객 정보(silver 등급)까지 사라진다(삭제 이상). (p.11)",
    "concept": "N-04",
    "id": "dc22711e9e"
   }
  ],
  [
   {
    "type": "order",
    "prompt": "정소화 고객이 주문한 내역을 주문 테이블에서 삭제하는 문장을 배열하세요.",
    "lines": [
     "DELETE FROM 주문",
     "WHERE 주문고객 IN (",
     "SELECT 고객아이디 FROM 고객",
     "WHERE 고객이름 = '정소화');"
    ],
    "lang": "sql",
    "explanation": "DELETE FROM ... WHERE 절에 부속 질의문을 사용해 삭제 대상을 정한다(예제 7-53). (p.102)",
    "concept": "S1-29",
    "id": "c550b48be3"
   },
   {
    "type": "mcq",
    "prompt": "2단계 로킹 규약의 확장 단계에서 할 수 있는 것은?",
    "choices": [
     "lock만 실행할 수 있다",
     "unlock만 실행할 수 있다",
     "lock과 unlock을 자유롭게 실행한다",
     "아무 연산도 할 수 없다"
    ],
    "answer": 0,
    "explanation": "확장 단계는 lock만, 축소 단계는 unlock만 실행할 수 있다. (p.70)",
    "concept": "R-28",
    "id": "9fea56da1d"
   },
   {
    "type": "code",
    "prompt": "판매 DB에서 banana 고객이 주문한 제품의 이름을 조인으로 검색하세요.",
    "answer": "SELECT 제품.제품명 FROM 제품, 주문 WHERE 주문.주문고객 = 'banana' AND 제품.제품번호 = 주문.주문제품;",
    "setup": "sales",
    "explanation": "제품번호와 주문제품을 조인 속성으로 연결한다(예제 7-37). (p.76)",
    "concept": "S1-22",
    "id": "c7c436ff72"
   },
   {
    "type": "tf",
    "prompt": "GRANT로 부여 받은 권한은 기본적으로 다른 사용자에게 다시 부여할 수 없다.",
    "answer": true,
    "explanation": "부여 받은 권한을 다시 부여하려면 WITH GRANT OPTION으로 받아야 한다. (p.10)",
    "concept": "G-04",
    "id": "65ff5b4080"
   },
   {
    "type": "predict",
    "prompt": "고객(고객아이디, 등급, 할인율)을 3NF로 분해했을 때 고객 릴레이션의 내용은?",
    "choices": [
     "고객아이디 | 할인율\napple | 10%\nbanana | 20%\ncarrot | 10%\norange | 5%",
     "고객아이디 | 등급\napple | gold\nbanana | vip",
     "등급 | 할인율\ngold | 10%\nvip | 20%\nsilver | 5%",
     "고객아이디 | 등급\napple | gold\nbanana | vip\ncarrot | gold\norange | silver"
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
    "explanation": "3NF 분해 후 고객 릴레이션에는 고객아이디와 등급만 남고 할인율은 고객등급으로 옮겨진다. (p.43)",
    "concept": "N-15",
    "id": "8857c9392c"
   },
   {
    "type": "tf",
    "prompt": "기본키나 후보키가 아닌 속성도 다른 속성의 값을 유일하게 결정하면 결정자가 될 수 있다.",
    "answer": true,
    "explanation": "일반적으로 기본키와 후보키가 결정자이지만, 그 외 속성도 다른 속성 값을 유일하게 결정하면 결정자가 될 수 있다. (p.16)",
    "concept": "N-07",
    "id": "c9c1e63fb3"
   },
   {
    "type": "predict",
    "prompt": "Kim이 GRANT SELECT ON 고객 TO Hong; 을 실행한 뒤, Hong이 아래 문장을 실행한 결과는?",
    "choices": [
     "성공: Park에게 모든 권한이 부여된다",
     "성공: Park이 고객 테이블을 검색할 수 있게 된다",
     "실패: SELECT 권한은 부여할 수 없는 권한이다",
     "실패: Hong은 WITH GRANT OPTION 없이 권한을 받아 다른 사용자에게 부여할 수 없다"
    ],
    "answer": 3,
    "code": "GRANT SELECT ON 고객 TO Park;",
    "lang": "sql",
    "explanation": "기본적으로 GRANT로 부여 받은 권한은 다른 사용자에게 부여할 수 없다. (p.12)",
    "concept": "G-05",
    "id": "74ffae8806"
   },
   {
    "type": "order",
    "prompt": "부분 완료 후 장애로 실패한 트랜잭션의 상태 변화를 순서대로 배열하세요.",
    "lines": [
     "활동(active)",
     "부분 완료(partially committed)",
     "실패(failed)",
     "철회(aborted)"
    ],
    "lang": "text",
    "explanation": "부분 완료 상태에서도 장애가 나면 실패 상태가 되고 rollback을 완료하면 철회 상태가 된다. (p.20)",
    "concept": "R-08",
    "id": "94d884313d"
   },
   {
    "type": "predict",
    "prompt": "지연 갱신 로그에서 2번 기록 직후 장애가 발생했다. 회복 동작은?",
    "choices": [
     "undo(T1)",
     "undo(T1), redo(T2)",
     "T1의 로그 기록을 무시하고 버린다",
     "redo(T1)"
    ],
    "answer": 2,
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
    "explanation": "지연 갱신에서 commit 전 장애가 난 트랜잭션은 DB에 반영된 것이 없으므로 로그를 무시하면 된다. (p.43)",
    "concept": "R-17",
    "id": "13e6beeb77"
   },
   {
    "type": "mcq",
    "prompt": "도큐먼트를 데이터베이스에서 영구적으로 삭제하는 함수로 짝지어진 것은?",
    "choices": [
     "findOne, deleteAll",
     "removeOne, dropMany",
     "deleteOne, deleteMany",
     "updateOne, deleteOne"
    ],
    "answer": 2,
    "explanation": "deleteOne과 deleteMany는 도큐먼트를 영구적으로 삭제한다. (p.11)",
    "concept": "H-09",
    "id": "cf28c38f40"
   },
   {
    "type": "mcq",
    "prompt": "고객(고객아이디, 고객이름, 등급)에서 고객아이디 → 고객이름, 고객아이디 → 등급이 성립할 때 같은 의미의 표현은?",
    "choices": [
     "등급 → 고객아이디",
     "고객아이디 → (고객이름, 등급)",
     "고객이름 → 등급",
     "(고객이름, 등급) → 고객아이디만 성립"
    ],
    "answer": 1,
    "explanation": "결정자가 같은 함수 종속은 고객아이디 → (고객이름, 등급)처럼 묶어서 표현할 수 있다. (p.14)",
    "concept": "N-05",
    "id": "5e8e44b1c2"
   },
   {
    "type": "predict",
    "prompt": "movies 컬렉션에 도큐먼트가 하나 있을 때 다음을 실행한 결과는?",
    "choices": [
     "_id, title, director, year를 가진 도큐먼트 1개",
     "도큐먼트 개수 1",
     "{ \"acknowledged\" : true }",
     "빈 결과"
    ],
    "answer": 0,
    "code": "> db.movies.findOne()",
    "lang": "javascript",
    "explanation": "findOne은 단일 도큐먼트를 읽어 그대로 보여 준다. (p.9)",
    "concept": "H-07",
    "id": "eedb0775a0"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB가 데이터를 관리하는 구조는?",
    "choices": [
     "고정 길이 레코드 구조",
     "JSON과 유사한 BSON 구조",
     "컬럼 패밀리 구조",
     "XML 구조"
    ],
    "answer": 1,
    "explanation": "몽고DB는 JSON과 유사한 BSON 구조로 데이터를 관리한다. (p.19)",
    "concept": "M-12",
    "id": "4701469f33"
   },
   {
    "type": "mcq",
    "prompt": "검사 시점 회복 기법의 장점으로 옳은 것은?",
    "choices": [
     "로그를 전혀 기록하지 않아도 된다",
     "undo와 redo가 모두 필요 없다",
     "가장 최근 검사 시점 이후의 트랜잭션만 회복하면 되어 회복 시간이 단축된다",
     "디스크 장애에서 덤프 없이 복구할 수 있다"
    ],
    "answer": 2,
    "explanation": "검사 시점 이후 기록만 대상으로 회복하므로 로그 전체를 대상으로 할 때의 비효율이 해결된다. (p.44)",
    "concept": "R-18",
    "id": "d7cf8af38a"
   },
   {
    "type": "mcq",
    "prompt": "ALTER TABLE 고객 DROP COLUMN 가입날짜; 가 실행되지 않는 경우는?",
    "choices": [
     "가입날짜 속성에 널 값이 있을 때",
     "고객 테이블을 다른 사용자가 조회한 적이 있을 때",
     "고객 테이블에 투플이 하나라도 있을 때",
     "가입날짜 속성과 관련된 제약조건이 존재할 때"
    ],
    "answer": 3,
    "explanation": "삭제할 속성과 관련된 제약조건이 있으면 속성 삭제가 수행되지 않으므로 제약조건을 먼저 삭제해야 한다. (p.24)",
    "concept": "S1-09",
    "id": "8f40131eb9"
   },
   {
    "type": "essay",
    "prompt": "CREATE VIEW 문의 기본 형식을 쓰고, 속성 리스트를 생략할 때와 SELECT 문 작성 시 주의할 점을 설명하세요.",
    "answer": "CREATE VIEW 뷰_이름[(속성_리스트)] AS SELECT 문 [WITH CHECK OPTION]; 형식이다. 속성 리스트를 생략하면 SELECT 절에 나열된 속성 이름을 뷰의 속성 이름으로 그대로 사용한다. 뷰를 정의하는 SELECT 문에는 ORDER BY를 사용할 수 없다.",
    "keywords": [
     "CREATE VIEW",
     "AS SELECT",
     "속성 이름",
     "ORDER BY"
    ],
    "explanation": "CREATE VIEW ... AS SELECT 형식이며 ORDER BY는 쓸 수 없다. (p.5)",
    "concept": "V-02",
    "id": "ff6bc6b612"
   },
   {
    "type": "mcq",
    "prompt": "컬렉션 이름으로 사용할 수 있는 것은?",
    "choices": [
     "blog.posts",
     "system.users",
     "빈 문자열(\"\")",
     "price$list"
    ],
    "answer": 0,
    "explanation": "컬렉션 이름에는 빈 문자열, \\0, $를 쓸 수 없고 system.으로 시작할 수 없다. .으로 서브 컬렉션을 구분할 수 있다. (p.30)",
    "concept": "M-15",
    "id": "62c91f079c"
   },
   {
    "type": "tf",
    "prompt": "쉘을 처음 실행한 직후 db 명령을 입력하면 test가 출력된다.",
    "answer": true,
    "explanation": "교재에서 쉘 실행 직후 db를 입력하면 test가 출력된다. (p.6)",
    "concept": "H-03",
    "id": "519c2d5d2e"
   },
   {
    "type": "code",
    "prompt": "apple 고객이 주문했거나 15개 이상 주문된 주문의 주문제품, 수량, 주문일자, 주문고객을 검색하세요.",
    "answer": "SELECT 주문제품, 수량, 주문일자, 주문고객 FROM 주문 WHERE 주문고객 = 'apple' OR 수량 >= 15;",
    "setup": "sales",
    "explanation": "둘 중 하나만 만족해도 되므로 OR로 연결한다(예제 7-20). (p.47)",
    "concept": "S1-15",
    "id": "a3a3e76a64"
   },
   {
    "type": "order",
    "prompt": "정규화 과정에서 각 단계에 수행하는 작업을 순서대로 배열하세요.",
    "lines": [
     "도메인이 원자 값만 되도록 분해",
     "부분 함수 종속 제거",
     "이행적 함수 종속 제거",
     "후보키가 아닌 결정자 제거"
    ],
    "lang": "text",
    "explanation": "1NF(원자 값) → 2NF(부분 함수 종속 제거) → 3NF(이행적 함수 종속 제거) → BCNF(후보키가 아닌 결정자 제거). (p.52)",
    "concept": "N-18",
    "id": "43152f4159"
   },
   {
    "type": "mcq",
    "prompt": "\"부속 질의문 결과 값을 모두와 비교한 결과가 참\"이면 검색 조건을 만족하는 연산자는? (비교 연산자와 함께 사용)",
    "choices": [
     "EXISTS",
     "ANY",
     "ALL",
     "IN"
    ],
    "answer": 2,
    "explanation": "ALL은 모든 값과의 비교가 참일 때, ANY(SOME)는 하나라도 참일 때 조건을 만족한다. (p.83)",
    "concept": "S1-25",
    "id": "50bd09c3ee"
   },
   {
    "type": "code",
    "prompt": "고객 테이블에 대한 검색 권한을 Lee에게 부여하되, Lee가 그 권한을 다른 사용자에게도 부여할 수 있게 하세요.",
    "answer": "GRANT SELECT ON 고객 TO Lee WITH GRANT OPTION;",
    "grading": "text",
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "예제 11-4다. (p.13)",
    "concept": "G-05",
    "id": "3de8aa738d"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 주문제품, SUM(수량) AS 총주문수량 FROM 주문 GROUP BY 주문제품;",
    "lang": "sql",
    "choices": [
     "주문제품 | 총주문수량\np01 | 24\np02 | 58\np03 | 52\np04 | 15\np06 | 81",
     "주문제품 | 총주문수량\np01 | 19\np02 | 50\np03 | 22\np04 | 15\np06 | 45",
     "주문제품 | 총주문수량\np01 | 2\np02 | 2\np03 | 3\np04 | 1\np06 | 2",
     "주문제품 | 총주문수량\np01 | 24\np02 | 58\np03 | 52\np04 | 15\np05 | 0\np06 | 81"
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
    "explanation": "주문제품이 같은 투플끼리 그룹을 만들어 수량을 합한다(p01은 5 + 19 = 24). 주문이 없는 p05는 그룹이 생기지 않는다. (p.68)",
    "concept": "S1-20",
    "id": "e0f58cbdc4"
   },
   {
    "type": "mcq",
    "prompt": "뷰의 장점으로 보기 어려운 것은?",
    "choices": [
     "데이터의 보안 유지에 도움이 된다",
     "질의문을 좀 더 쉽게 작성할 수 있다",
     "데이터를 좀 더 편리하게 관리할 수 있다",
     "뷰를 만들면 데이터가 복제되어 장애 시 복구용 백업이 된다"
    ],
    "answer": 3,
    "explanation": "뷰의 장점은 질의문 작성 용이, 보안 강화, 편리한 데이터 관리 세 가지이며, 뷰는 데이터를 저장하지 않는다. (p.16)",
    "concept": "V-08",
    "id": "9aa58792d4"
   },
   {
    "type": "mcq",
    "prompt": "직렬 가능 스케줄의 정의로 옳은 것은?",
    "choices": [
     "직렬 스케줄에 따라 수행한 것과 같은 정확한 결과를 생성하는 비직렬 스케줄",
     "인터리빙을 사용하지 않는 스케줄",
     "모든 트랜잭션이 동시에 끝나는 스케줄",
     "로그를 이용해 재실행 가능한 스케줄"
    ],
    "answer": 0,
    "explanation": "직렬 가능 스케줄은 수행 결과가 동일한 직렬 스케줄이 존재하는 비직렬 스케줄이다. (p.63)",
    "concept": "R-25",
    "id": "93b105c424"
   }
  ],
  [
   {
    "type": "tf",
    "prompt": "Hong이 Park에게 고객 검색 권한을 부여한 상태에서 REVOKE SELECT ON 고객 FROM Hong RESTRICT; 를 실행하면 Hong의 권한 취소가 거부된다.",
    "answer": true,
    "explanation": "RESTRICT는 Hong이 다른 사용자에게 권한을 부여한 적이 없을 때만 취소하므로 거부된다. (p.17)",
    "concept": "G-08",
    "id": "91eb69eab7"
   },
   {
    "type": "tf",
    "prompt": "검색 조건에서 널 값을 다른 값과 크기 비교하면 결과는 모두 거짓이 된다.",
    "answer": true,
    "explanation": "널 값은 다른 값과 크기를 비교하면 결과가 모두 거짓이므로 IS NULL / IS NOT NULL을 사용한다. (p.53)",
    "concept": "S1-17",
    "id": "740f4ecb9a"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 지연 갱신 회복 기법에서는 ___ 연산이 필요 없고 redo만 사용한다.",
    "answer": "undo",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "지연 갱신은 완료 전 장애 시 로그만 버리면 되므로 undo가 필요 없다. (p.41)",
    "concept": "R-17",
    "id": "fb1379f256"
   },
   {
    "type": "code",
    "prompt": "주문 테이블에서 주문제품별 수량의 합계를 검색하세요.",
    "answer": "SELECT 주문제품, SUM(수량) AS 총주문수량 FROM 주문 GROUP BY 주문제품;",
    "setup": "sales",
    "explanation": "주문제품별로 그룹을 나눠 SUM을 계산한다(예제 7-32). (p.68)",
    "concept": "S1-20",
    "id": "c44400eba4"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 몽고DB 쉘의 숫자형은 ___비트 부동소수점 수를 기반으로 한다.",
    "answer": "64",
    "lang": "text",
    "ignoreCase": true,
    "explanation": "숫자형은 64비트 부동소수점 수 기반이다. (p.12)",
    "concept": "H-11",
    "id": "d87d617697"
   },
   {
    "type": "predict",
    "prompt": "다음 두 도큐먼트는 몽고DB에서 같은 도큐먼트로 취급되는가?",
    "choices": [
     "오류: 숫자 값은 저장할 수 없다",
     "다르다: 값의 데이터형(숫자 5와 문자열 \"5\")이 다르다",
     "같다: 키와 값이 모두 5이다",
     "같다: 몽고DB는 데이터형을 구분하지 않는다"
    ],
    "answer": 1,
    "code": "{\"count\" : 5}\n{\"count\" : \"5\"}",
    "lang": "javascript",
    "explanation": "몽고DB는 데이터형을 구분하므로 {\"count\":5}와 {\"count\":\"5\"}는 다르다. (p.26)",
    "concept": "M-14",
    "id": "bf07b25ef3"
   },
   {
    "type": "mcq",
    "prompt": "키-값 데이터베이스의 한계로 옳은 것은?",
    "choices": [
     "키로 값 전체는 검색할 수 있지만 값의 일부나 값 내용을 이용한 질의는 할 수 없다",
     "키 없이 값만 저장한다",
     "질의 처리 속도가 매우 느리다",
     "이미지나 동영상은 값으로 저장할 수 없다"
    ],
    "answer": 0,
    "explanation": "키-값 DB는 키로 값 전체를 검색할 수 있지만 값의 일부 검색이나 값 내용을 이용한 질의는 별도 처리가 필요하다. (p.12)",
    "concept": "M-08",
    "id": "8139b8871e"
   },
   {
    "type": "predict",
    "prompt": "다음을 실행한 결과로 옳은 것은?",
    "choices": [
     "{ \"acknowledged\" : true, \"matchedCount\" : 1, \"modifiedCount\" : 1 }",
     "{ \"acknowledged\" : false }",
     "{ \"acknowledged\" : true, \"deletedCount\" : 1 }",
     "{ \"acknowledged\" : true, \"insertedId\" : ObjectId(\"...\") }"
    ],
    "answer": 2,
    "code": "> db.movies.deleteOne({title : \"Star Wars: Episode 4 - A New Hope\"})",
    "lang": "javascript",
    "explanation": "deleteOne은 조건에 맞는 도큐먼트 하나를 삭제하고 deletedCount를 반환한다. (p.11)",
    "concept": "H-09",
    "id": "90d6e2f01c"
   },
   {
    "type": "predict",
    "prompt": "우수고객 뷰가 있을 때 실행 결과는?",
    "code": "SELECT * FROM 우수고객 WHERE 나이 >= 25;",
    "lang": "sql",
    "choices": [
     "고객아이디 | 고객이름 | 나이\n(0행)",
     "고객아이디 | 고객이름 | 나이\nbanana | 김선우 | 25",
     "오류: 뷰에는 WHERE 절을 쓸 수 없음",
     "고객아이디 | 고객이름 | 나이\ncarrot | 고명석 | 28\nmelon | 성원용 | 35\npear | 채광주 | 31"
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
    "explanation": "뷰 검색은 고객 테이블에서 등급 vip이고 나이 25 이상인 투플 검색으로 변환되어 김선우만 나온다(예제 7-57). (p.9)",
    "concept": "V-05",
    "id": "7d8d146d09"
   },
   {
    "type": "mcq",
    "prompt": "로그를 이용해 지금까지 실행된 모든 변경 연산을 취소하여 원래 상태로 복구하는 연산은?",
    "choices": [
     "commit",
     "checkpoint",
     "undo(취소)",
     "redo(재실행)"
    ],
    "answer": 2,
    "explanation": "undo는 변경 중이었거나 이미 변경된 내용만 신뢰성을 잃은 경우 주로 사용한다. (p.32)",
    "concept": "R-13",
    "id": "a241ed8249"
   },
   {
    "type": "order",
    "prompt": "2NF 고객(고객아이디, 등급, 할인율)을 3NF로 정규화하는 과정을 순서대로 배열하세요.",
    "lines": [
     "함수 종속 고객아이디 → 등급, 등급 → 할인율을 확인한다",
     "할인율이 고객아이디에 이행적으로 종속됨을 찾는다",
     "고객(고객아이디, 등급)과 고객등급(등급, 할인율)으로 분해한다",
     "두 릴레이션 모두 3NF임을 확인한다"
    ],
    "lang": "text",
    "explanation": "이행적 함수 종속을 찾아 등급 → 할인율을 별도 릴레이션으로 분리한다. (p.43)",
    "concept": "N-15",
    "id": "32011f9ad4"
   },
   {
    "type": "code",
    "prompt": "고객 테이블에서 등급별 고객 수와 적립금 평균으로 구성된 뷰 등급별통계(등급, 고객수, 평균적립금)를 만드세요.",
    "answer": "CREATE VIEW 등급별통계(등급, 고객수, 평균적립금) AS SELECT 등급, COUNT(*), AVG(적립금) FROM 고객 GROUP BY 등급;",
    "setup": "sales",
    "check": "SELECT * FROM 등급별통계;",
    "placeholder": "CREATE VIEW ...",
    "explanation": "집계 함수로 계산된 속성은 뷰의 속성 리스트에서 새 이름을 지정한다. (p.8)",
    "concept": "V-04",
    "id": "d8899837a7"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 2NF 릴레이션에서 기본키가 아닌 속성이 기본키에 ___ 함수 종속되지 않도록 분해하면 3NF가 된다.",
    "answer": "이행적",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "이행"
    ],
    "explanation": "2NF → 3NF는 이행적 함수 종속을 제거하는 단계다. (p.41)",
    "concept": "N-15",
    "id": "afd853203e"
   },
   {
    "type": "tf",
    "prompt": "모순성은 한 트랜잭션이 일관성 없는 상태의 데이터베이스에서 데이터를 가져와 연산함으로써 모순된 결과가 발생하는 문제다.",
    "answer": true,
    "explanation": "모순성은 일관성 없는 상태의 데이터로 연산해 모순된 결과가 생기는 문제다. (p.50)",
    "concept": "R-22",
    "id": "7ccc008424"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 제품명, 단가 FROM 제품 WHERE 제조업체 = (SELECT 제조업체 FROM 제품 WHERE 제품명 = '달콤비스킷');",
    "lang": "sql",
    "choices": [
     "제품명 | 단가\n쿵떡파이 | 2600\n맛난초콜릿 | 2500",
     "제품명 | 단가\n달콤비스킷 | 1500",
     "제품명 | 단가\n쿵떡파이 | 2600\n맛난초콜릿 | 2500\n달콤비스킷 | 1500",
     "제품명 | 단가\n그냥만두 | 4500\n얼큰라면 | 1200"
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
    "explanation": "하위 질의문이 먼저 수행되어 달콤비스킷의 제조업체 한빛제과를 구하고, 한빛제과 제품 3개가 검색된다. (p.82)",
    "concept": "S1-23",
    "id": "d21c7ee41e"
   },
   {
    "type": "mcq",
    "prompt": "정규화의 목표로 옳은 것은?",
    "choices": [
     "모든 함수 종속성을 하나의 릴레이션에 모은다",
     "릴레이션 수를 최소화한다",
     "관련이 없는 함수 종속성은 별개의 릴레이션으로 표현한다",
     "기본키를 없앤다"
    ],
    "answer": 2,
    "explanation": "정규화의 목표는 관련 없는 함수 종속성을 별개의 릴레이션으로 표현하는 것이다. (p.21)",
    "concept": "N-10",
    "id": "e843568060"
   },
   {
    "type": "mcq",
    "prompt": "고객(고객아이디, 등급, 할인율)을 3NF로 분해한 결과로 옳은 것은?",
    "choices": [
     "고객(고객아이디, 등급) + 고객등급(등급, 할인율)",
     "고객(고객아이디) + 고객등급(등급) + 할인(할인율)",
     "고객(고객아이디, 할인율) + 고객등급(등급, 할인율)",
     "고객(고객아이디, 등급, 할인율) 그대로"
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
    "explanation": "이행적 함수 종속(등급 → 할인율)을 별도 릴레이션 고객등급으로 분리한다. (p.43)",
    "concept": "N-15",
    "id": "c89cb91921"
   },
   {
    "type": "essay",
    "prompt": "2단계 로킹 규약을 설명하고, 기본 로킹 규약과 비교해 무엇을 해결하는지 쓰세요.",
    "answer": "2단계 로킹 규약은 트랜잭션이 lock과 unlock 연산을 확장 단계와 축소 단계로 나누어 수행하는 규약이다. 확장 단계에서는 lock만, 축소 단계에서는 unlock만 실행할 수 있으며, 첫 번째 unlock 전에 필요한 모든 lock을 실행해야 한다. 기본 로킹 규약은 unlock을 이른 시점에 수행하면 직렬 가능성이 보장되지 않는데, 2단계 로킹 규약은 이를 해결해 직렬 가능성을 보장한다.",
    "keywords": [
     "확장 단계",
     "축소 단계",
     "lock",
     "unlock",
     "직렬 가능성"
    ],
    "explanation": "2단계 로킹 규약은 직렬 가능성을 보장한다. (p.70)",
    "concept": "R-28",
    "id": "17d634693a"
   },
   {
    "type": "code",
    "prompt": "주문 테이블에 대한 삽입과 수정 권한을 Lee에게 한 번에 부여하세요.",
    "answer": "GRANT INSERT, UPDATE ON 주문 TO Lee;",
    "grading": "text",
    "acceptableAnswers": [
     "GRANT UPDATE, INSERT ON 주문 TO Lee;"
    ],
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "여러 권한을 쉼표로 나열해 한 번에 부여할 수 있다. (p.10)",
    "concept": "G-04",
    "id": "63ba286d1c"
   },
   {
    "type": "order",
    "prompt": "banana가 주문한 제품의 제품명과 제조업체를 IN으로 검색하는 문장을 배열하세요.",
    "lines": [
     "SELECT 제품명, 제조업체",
     "FROM 제품",
     "WHERE 제품번호 IN (",
     "SELECT 주문제품 FROM 주문",
     "WHERE 주문고객 = 'banana');"
    ],
    "lang": "sql",
    "explanation": "다중 행 부속 질의문은 IN 연산자와 함께 괄호로 묶어 작성한다(예제 7-42). (p.84)",
    "concept": "S1-24",
    "id": "a12466c2e3"
   },
   {
    "type": "mcq",
    "prompt": "\"제품을 3개 이상 납품하는 제조업체\"처럼 그룹에 조건을 걸 때 사용하는 절은?",
    "choices": [
     "ORDER BY",
     "DISTINCT",
     "WHERE",
     "HAVING"
    ],
    "answer": 3,
    "explanation": "집계 함수를 이용한 그룹 조건은 WHERE가 아니라 HAVING 절에 작성한다. (p.71)",
    "concept": "S1-21",
    "id": "7fea3e094a"
   },
   {
    "type": "mcq",
    "prompt": "몽고DB 날짜형은 무엇을 기준으로 시간을 저장하는가?",
    "choices": [
     "0년 1월 1일부터 일 단위",
     "1970년 1월 1일부터 1/1000초 단위",
     "문자열 \"YYYY-MM-DD\" 그대로",
     "2000년 1월 1일부터 초 단위"
    ],
    "answer": 1,
    "explanation": "날짜형은 1970년 1월 1일부터의 시간을 1/1000초 단위로 저장한다. (p.13)",
    "concept": "H-12",
    "id": "9100579566"
   },
   {
    "type": "code",
    "prompt": "고객아이디 tomato, 고객이름 정은심, 나이 36, 등급 gold, 적립금 4000이고 직업은 아직 모르는 고객을 삽입하세요.",
    "answer": "INSERT INTO 고객(고객아이디, 고객이름, 나이, 등급, 적립금) VALUES ('tomato', '정은심', 36, 'gold', 4000);",
    "setup": "sales",
    "check": "SELECT * FROM 고객;",
    "placeholder": "INSERT INTO ...",
    "explanation": "직업을 빼고 속성 리스트를 쓰거나, 속성 리스트 없이 NULL을 직접 넣는다(예제 7-48). (p.93)",
    "concept": "S1-26",
    "id": "ed31427a45"
   },
   {
    "type": "essay",
    "prompt": "객체 권한과 시스템 권한을 비교하여 설명하세요.",
    "answer": "객체 권한은 테이블 같은 특정 객체에 대한 INSERT, DELETE, UPDATE, SELECT, REFERENCES 권한으로 객체의 소유자가 GRANT 권한 ON 객체 TO 사용자; 로 부여한다. 시스템 권한은 CREATE TABLE, CREATE VIEW 같은 데이터베이스 관리 작업(DDL 관련)에 대한 권한으로 데이터베이스 관리자가 부여하며, 특정 객체에 대한 권한이 아니므로 객체를 지정하지 않는다.",
    "keywords": [
     "소유자",
     "ON",
     "관리자",
     "CREATE TABLE",
     "객체를 지정|객체 지정"
    ],
    "explanation": "시스템 권한은 DB 관리자가 객체 지정 없이 부여한다. (p.14)",
    "concept": "G-07",
    "id": "8501bd60f3"
   },
   {
    "type": "mcq",
    "prompt": "트랜잭션 특성과 이를 보장하는 DBMS 기능의 연결로 옳은 것은?",
    "choices": [
     "격리성 ← 회복 기능",
     "지속성 ← 병행 제어 기능",
     "일관성·격리성 ← 병행 제어 기능",
     "원자성 ← 병행 제어 기능"
    ],
    "answer": 2,
    "explanation": "원자성과 지속성은 회복 기능, 일관성과 격리성은 병행 제어 기능으로 보장한다. (p.16)",
    "concept": "R-06",
    "id": "6d4550eadd"
   }
  ],
  [
   {
    "type": "mcq",
    "prompt": "2NF 고객(고객아이디, 등급, 할인율)에서 banana 고객 투플을 삭제하면?",
    "choices": [
     "gold 등급의 할인율이 바뀐다",
     "vip 등급의 할인율이 20%라는 정보도 함께 사라진다",
     "삭제가 거부된다",
     "banana의 이벤트 참여 정보만 사라지고 문제없다"
    ],
    "answer": 1,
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
    "explanation": "vip 등급인 고객이 banana뿐이므로 vip 할인율 정보까지 손실되는 삭제 이상이다. (p.38)",
    "concept": "N-04",
    "id": "2e6854d9a3"
   },
   {
    "type": "tf",
    "prompt": "test DB에서 db.movies를 입력하면 test.movies가 출력된다.",
    "answer": true,
    "explanation": "db.movies는 현재 DB(test)의 movies 컬렉션을 가리킨다. (p.8)",
    "concept": "H-05",
    "id": "6d127abf37"
   },
   {
    "type": "tf",
    "prompt": "뷰를 만들 때 SELECT 문에 ORDER BY를 써서 뷰의 투플 순서를 고정할 수 있다.",
    "answer": false,
    "explanation": "뷰를 정의하는 SELECT 문에는 ORDER BY를 사용할 수 없다. (p.5)",
    "concept": "V-02",
    "id": "338f0edca5"
   },
   {
    "type": "code",
    "prompt": "고객 테이블의 고객아이디와 고객이름 속성에 대한 검색 권한만 Jung에게 부여하세요.",
    "answer": "GRANT SELECT(고객아이디, 고객이름) ON 고객 TO Jung;",
    "grading": "text",
    "acceptableAnswers": [
     "GRANT SELECT(고객이름, 고객아이디) ON 고객 TO Jung;"
    ],
    "placeholder": "GRANT / REVOKE / CREATE ...",
    "explanation": "SELECT도 일부 속성에 대해 부여할 수 있다. (p.10)",
    "concept": "G-06",
    "id": "9c145a3af9"
   },
   {
    "type": "mcq",
    "prompt": "연쇄 복귀(cascading rollback)에 대한 설명으로 옳은 것은?",
    "choices": [
     "로그를 처음부터 끝까지 재실행하는 것",
     "하나의 트랜잭션 변경을 다른 트랜잭션이 덮어쓰는 문제",
     "두 트랜잭션이 서로의 unlock을 기다리는 상태",
     "장애로 rollback하는 트랜잭션이 변경한 데이터를 가져가 연산한 다른 트랜잭션도 연쇄적으로 rollback해야 하는 문제"
    ],
    "answer": 3,
    "explanation": "연쇄 복귀는 rollback한 트랜잭션의 변경 데이터를 사용한 다른 트랜잭션도 rollback해야 하는 문제다. (p.53)",
    "concept": "R-23",
    "id": "8f52167ccd"
   },
   {
    "type": "mcq",
    "prompt": "숫자 데이터에만 사용할 수 있는 집계 함수로 짝지어진 것은?",
    "choices": [
     "COUNT, SUM",
     "COUNT, MAX",
     "MAX, MIN",
     "SUM, AVG"
    ],
    "answer": 3,
    "explanation": "COUNT·MAX·MIN은 모든 데이터에, SUM·AVG는 숫자 데이터에만 사용한다. (p.59)",
    "concept": "S1-19",
    "id": "41ce88c7a2"
   },
   {
    "type": "order",
    "prompt": "video DB의 movies 컬렉션에 영화 도큐먼트를 저장하고 확인하는 명령을 순서대로 배열하세요.",
    "lines": [
     "use video",
     "movie = {\"title\" : \"Star Wars: Episode 4 - A New Hope\", \"director\" : \"George Lucas\", \"year\" : 1977}",
     "db.movies.insertOne(movie)",
     "db.movies.find().pretty()"
    ],
    "lang": "javascript",
    "explanation": "DB 선택 → 도큐먼트 변수 생성 → insertOne 저장 → find로 확인 순서다. (p.8)",
    "concept": "H-05",
    "id": "7507c09a38"
   },
   {
    "type": "tf",
    "prompt": "문서 기반 데이터베이스는 XQuery 같은 특별한 질의 언어로 문서 안의 일부 내용을 검색할 수 있다.",
    "answer": true,
    "explanation": "문서 전체 검색뿐 아니라 특별한 질의 언어로 문서 내 일부 검색도 가능하다. (p.13)",
    "concept": "M-09",
    "id": "38e4af227e"
   },
   {
    "type": "essay",
    "prompt": "즉시 갱신 회복 기법의 아래 로그에서 장애가 ① 2번 기록 직후, ② 6번 기록 직후에 발생했을 때 각각의 회복 동작을 쓰세요. (기출 7번)",
    "answer": "① T1은 <T1, start>만 있고 <T1, commit>이 없으므로 undo(T1)을 실행한다. ② T1은 start와 commit이 모두 있으므로 redo(T1)을, T2는 start만 있고 commit이 없으므로 undo(T2)를 실행한다.",
    "keywords": [
     "undo(T1)",
     "redo(T1)",
     "undo(T2)",
     "commit"
    ],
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
    "explanation": "즉시 갱신에서 commit 전 장애는 undo, commit 후 장애는 redo다. (p.40)",
    "concept": "R-16",
    "id": "21de066cbf"
   },
   {
    "type": "mcq",
    "prompt": "GRANT UPDATE(등급, 적립금) ON 고객 TO Park; 를 받은 Park이 할 수 있는 작업은?",
    "choices": [
     "등급 수정 권한을 다른 사용자에게 부여한다",
     "고객 테이블의 고객이름을 수정한다",
     "고객 테이블에 새 고객을 삽입한다",
     "고객 테이블의 적립금 값을 수정한다"
    ],
    "answer": 3,
    "explanation": "Park은 등급과 적립금 속성에 대해서만 UPDATE 권한을 받았고 WITH GRANT OPTION이 없다. (p.13)",
    "concept": "G-06",
    "id": "fd331b08b9"
   },
   {
    "type": "order",
    "prompt": "한빛제과 제품의 제품명·재고량·단가를 한빛제품 테이블에 삽입하는 문장을 배열하세요.",
    "lines": [
     "INSERT INTO 한빛제품(제품명, 재고량, 단가)",
     "SELECT 제품명, 재고량, 단가",
     "FROM 제품",
     "WHERE 제조업체 = '한빛제과';"
    ],
    "lang": "sql",
    "explanation": "INSERT INTO 뒤에 VALUES 대신 SELECT 문을 두면 검색 결과가 한꺼번에 삽입된다. (p.95)",
    "concept": "S1-27",
    "id": "cb019408ba"
   },
   {
    "type": "predict",
    "prompt": "아래 스케줄 실행 후 X, Y 값은?",
    "choices": [
     "X = 2500, Y = 2500",
     "X = 2000, Y = 2500",
     "X = 4000, Y = 4000",
     "X = 2000, Y = 2000"
    ],
    "answer": 1,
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
    "explanation": "T1이 X를 4000으로 바꾼 뒤 T2가 X=2000, Y=1500으로 만들고, T1이 Y=1500에 1000을 더해 2500이 된다(모순성). (p.51)",
    "concept": "R-22",
    "id": "5a36a9003a"
   },
   {
    "type": "mcq",
    "prompt": "2NF에서 3NF로 정규화할 때 제거하는 것은?",
    "choices": [
     "다중 값 속성",
     "후보키가 아닌 결정자",
     "부분 함수 종속",
     "이행적 함수 종속"
    ],
    "answer": 3,
    "explanation": "비정규형→1NF(원자 값), 1NF→2NF(부분 함수 종속 제거), 2NF→3NF(이행적 함수 종속 제거), 3NF→BCNF(후보키가 아닌 결정자 제거). (p.52)",
    "concept": "N-18",
    "id": "f6b68f08f9"
   },
   {
    "type": "predict",
    "prompt": "1NF 이벤트참여를 2NF로 분해했을 때 고객 릴레이션의 내용은?",
    "choices": [
     "고객아이디 | 이벤트번호 | 당첨여부\napple | E001 | Y\n…(8행)",
     "등급 | 할인율\ngold | 10%\nvip | 20%\nsilver | 5%",
     "고객아이디 | 등급 | 할인율\napple | gold | 10%\napple | gold | 10%\napple | gold | 10%\nbanana | vip | 20%\nbanana | vip | 20%\ncarrot | gold | 10%\ncarrot | gold | 10%\norange | silver | 5%",
     "고객아이디 | 등급 | 할인율\napple | gold | 10%\nbanana | vip | 20%\ncarrot | gold | 10%\norange | silver | 5%"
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
    "explanation": "2NF 분해 후 고객 릴레이션은 고객아이디별로 한 번씩만 등급·할인율을 저장해 4개 투플이 된다. (p.35)",
    "concept": "N-13",
    "id": "b618d3decc"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: 한 트랜잭션의 변경 결과를 다른 트랜잭션이 덮어써 무효화되는 문제를 갱신 ___(이)라고 한다.",
    "answer": "분실",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "손실"
    ],
    "explanation": "갱신 분실(lost update) 문제다. (p.47)",
    "concept": "R-21",
    "id": "f2568db8e4"
   },
   {
    "type": "predict",
    "prompt": "실행 결과는?",
    "code": "SELECT 제품.제품명 FROM 제품, 주문 WHERE 주문.주문고객 = 'banana' AND 제품.제품번호 = 주문.주문제품;",
    "lang": "sql",
    "choices": [
     "제품명\n통통우동",
     "제품명\n매운쫄면\n쿵떡파이",
     "제품명\n그냥만두\n쿵떡파이",
     "제품명\n통통우동\n그냥만두\n맛난초콜릿"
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
    "explanation": "banana의 주문(o03 p06, o06 p01, o09 p04)을 제품과 조인하면 통통우동, 그냥만두, 맛난초콜릿이다. (p.76)",
    "concept": "S1-22",
    "id": "5ed77edaac"
   },
   {
    "type": "order",
    "prompt": "NoSQL이 등장한 배경을 순서대로 배열하세요.",
    "lines": [
     "관계형 DB는 정형 데이터를 미리 정의한 구조로 저장한다",
     "웹 성장으로 이미지·동영상·SNS 등 비정형 데이터가 대량 생산된다",
     "대규모 데이터 처리와 빠른 확장이 요구된다",
     "관계형 DB의 대안으로 NoSQL이 등장한다"
    ],
    "lang": "text",
    "explanation": "비정형 데이터 증가와 확장 요구가 NoSQL 등장의 배경이다. (p.5)",
    "concept": "M-02",
    "id": "4136c827c3"
   },
   {
    "type": "fill",
    "prompt": "빈칸을 채우세요: {\"x\" : [\"a\", \"b\", \"c\"]}처럼 값의 셋이나 리스트를 표현하는 데이터형은 ___이다.",
    "answer": "배열",
    "lang": "text",
    "ignoreCase": true,
    "acceptableAnswers": [
     "array"
    ],
    "explanation": "배열은 값의 셋이나 리스트를 표현한다. (p.13)",
    "concept": "H-12",
    "id": "d9b8d3363c"
   },
   {
    "type": "essay",
    "prompt": "무손실 분해의 원칙을 설명하세요.",
    "answer": "정규화 과정에서 릴레이션을 분해할 때는 의미상 동등한 릴레이션들로 분해해야 하고 정보 손실이 발생하지 않아야 한다. 즉 분해된 릴레이션들을 자연 조인하면 분해 전의 릴레이션으로 복원할 수 있어야 한다.",
    "keywords": [
     "정보 손실|손실",
     "자연 조인",
     "복원",
     "동등"
    ],
    "explanation": "분해된 릴레이션을 자연 조인하면 원래 릴레이션이 복원되어야 한다. (p.21)",
    "concept": "N-10",
    "id": "f4feec37b9"
   },
   {
    "type": "code",
    "prompt": "한빛제과에서 제조한 제품의 재고량 합계를 \"재고량 합계\"라는 이름으로 검색하세요.",
    "answer": "SELECT SUM(재고량) AS \"재고량 합계\" FROM 제품 WHERE 제조업체 = '한빛제과';",
    "setup": "sales",
    "explanation": "SUM 함수와 WHERE 조건을 함께 사용한다(예제 7-29). (p.62)",
    "concept": "S1-19",
    "id": "b97a7d8b20"
   },
   {
    "type": "fill",
    "prompt": "주문고객과 주문제품을 묶어 기본키로 지정하세요.",
    "answer": "PRIMARY KEY",
    "lang": "sql",
    "ignoreCase": true,
    "code": "CREATE TABLE 주문2 (\n  주문고객 VARCHAR(20) NOT NULL,\n  주문제품 CHAR(3) NOT NULL,\n  수량 INT,\n  ___(주문고객, 주문제품)\n);",
    "explanation": "여러 속성으로 기본키를 구성할 때도 PRIMARY KEY(속성, 속성) 형식을 쓴다. (p.14)",
    "concept": "S1-05",
    "id": "ff6b0907f6"
   },
   {
    "type": "code",
    "prompt": "업체별제품수(제조업체, 제품수) 뷰가 만들어져 있다. 제품수가 3개 이상인 제조업체를 뷰에서 검색하세요.",
    "answer": "SELECT 제조업체 FROM 업체별제품수 WHERE 제품수 >= 3;",
    "setup": "sales_view",
    "explanation": "뷰를 미리 만들어 두면 GROUP BY·HAVING 없이 SELECT, FROM, WHERE만으로 검색할 수 있다(뷰의 장점). (p.9)",
    "concept": "V-05",
    "id": "bef212dd22"
   },
   {
    "type": "mcq",
    "prompt": "비직렬 스케줄에 대한 설명으로 옳은 것은?",
    "choices": [
     "항상 직렬 스케줄과 같은 결과를 낸다",
     "인터리빙 방식으로 병행 수행하며 갱신 분실·모순성·연쇄 복귀가 생길 수 있어 정확성을 보장하지 못한다",
     "병행 수행으로 볼 수 없다",
     "트랜잭션이 하나씩 독립적으로 수행된다"
    ],
    "answer": 1,
    "explanation": "비직렬 스케줄은 한 트랜잭션이 끝나기 전에 다른 트랜잭션 연산을 실행할 수 있어 잘못된 결과를 낼 수 있다. (p.60)",
    "concept": "R-24",
    "id": "ac6c2d755a"
   },
   {
    "type": "mcq",
    "prompt": "대량의 데이터를 분산된 여러 서버에 걸쳐 저장·처리할 수 있다는 NoSQL의 특징은?",
    "choices": [
     "조인 기반 검색",
     "트랜잭션 일관성",
     "수평적 확장성",
     "스키마가 없는 데이터 모델"
    ],
    "answer": 2,
    "explanation": "수평적 확장성은 대량 데이터를 여러 서버에 분산 저장·처리할 수 있는 특징이다. (p.7)",
    "concept": "M-04",
    "id": "7ad64dc26a"
   },
   {
    "type": "predict",
    "prompt": "아래 뷰를 만든 뒤 실행 결과는?",
    "code": "CREATE VIEW 업체별제품수(제조업체, 제품수) AS SELECT 제조업체, COUNT(*) FROM 제품 GROUP BY 제조업체\nWITH CHECK OPTION;\n-- 실행 후\nSELECT * FROM 업체별제품수;",
    "lang": "sql",
    "choices": [
     "제조업체 | 제품수\n대한식품 | 4500\n민국푸드 | 5500\n한빛제과 | 2600",
     "제조업체 | 제품수\n대한식품 | 1\n민국푸드 | 1\n한빛제과 | 1",
     "제조업체 | 제품수\n대한식품 | 2\n민국푸드 | 2\n한빛제과 | 3",
     "제조업체 | 제품수\n한빛제과 | 3"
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
    "explanation": "제조업체별 제품 수는 대한식품 2, 민국푸드 2, 한빛제과 3이다(예제 7-56). (p.8)",
    "concept": "V-04",
    "id": "fb2fddb362"
   }
  ]
 ]
};
