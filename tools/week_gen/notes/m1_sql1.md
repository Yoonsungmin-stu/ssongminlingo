# 자료 1: 7장 데이터베이스 언어 SQL 1 (104쪽)
손글씨 표시: 없음 (p1-104 전체 확인. p80·p83 밑줄은 슬라이드 인쇄 밑줄)

p3 SQL: 비절차적 언어(무엇을 원하는지만 기술). 역사: IBM SYSTEM R용 SEQUEL에서 출발. ANSI/ISO 표준(ISO/IEC 9075:2023, ANSI X3.135). 대화식 SQL / 삽입 SQL.
p4-5 분류: DDL(테이블 생성·변경·삭제), DML(SELECT, INSERT, UPDATE, DELETE), DCL(GRANT, REVOKE 접근 권한)
p6-8 / p29-31 판매 DB
- 고객(고객아이디PK, 고객이름, 나이, 등급, 직업, 적립금): apple 정소화 20 gold 학생 1000 / banana 김선우 25 vip 간호사 2500 / carrot 고명석 28 gold 교사 4500 / orange 김용욱 22 silver 학생 0 / melon 성원용 35 gold 회사원 5000 / peach 오형준 NULL silver 의사 300 / pear 채광주 31 silver 회사원 500
- 제품(제품번호PK, 제품명, 재고량, 단가, 제조업체): p01 그냥만두 5000 4500 대한식품 / p02 매운쫄면 2500 5500 민국푸드 / p03 쿵떡파이 3600 2600 한빛제과 / p04 맛난초콜릿 1250 2500 한빛제과 / p05 얼큰라면 2200 1200 대한식품 / p06 통통우동 1000 1550 민국푸드 / p07 달콤비스킷 1650 1500 한빛제과
- 주문(주문번호PK, 주문고객FK, 주문제품FK, 수량, 배송지, 주문일자): o01 apple p03 10 서울시 마포구 2019-01-01 / o02 melon p01 5 인천시 계양구 2019-01-10 / o03 banana p06 45 경기도 부천시 2019-01-11 / o04 carrot p02 8 부산시 금정구 2019-02-01 / o05 melon p06 36 경기도 용인시 2019-02-20 / o06 banana p01 19 충청북도 보은군 2019-03-02 / o07 apple p03 22 서울시 영등포구 2019-03-15 / o08 pear p02 50 강원도 춘천시 2019-04-10 / o09 banana p04 15 전라남도 목포시 2019-04-11 / o10 carrot p03 20 경기도 안양시 2019-05-22
p10 CREATE TABLE 구성: ①속성(타입, NOT NULL, DEFAULT) ②PRIMARY KEY ③UNIQUE ④FOREIGN KEY…REFERENCES [ON DELETE][ON UPDATE] ⑤CONSTRAINT 이름 CHECK. [] 생략가능, ; 끝, 대소문자 구분 안 함
p12 NOT NULL; DEFAULT(문자·날짜는 작은따옴표, 따옴표 안은 대소문자 구분) 예 적립금 INT DEFAULT 0, 담당자 VARCHAR(10) DEFAULT '방경아'
p13 데이터타입: INT/INTEGER, SMALLINT, CHAR(n) 고정길이, VARCHAR(n) 가변길이, NUMERIC/DECIMAL(p,s) p=전체 자릿수(소수점 제외) s=소수점 이하, FLOAT(n), REAL, DATE, TIME, DATETIME
p14 PRIMARY KEY(고객아이디), PRIMARY KEY(주문고객, 주문제품) 복합키. UNIQUE = 대체키, 유일하지만 NULL 허용
p15-16 FOREIGN KEY(소속부서) REFERENCES 부서(부서번호) ON DELETE/ON UPDATE: NO ACTION, CASCADE, SET NULL, SET DEFAULT
p17 부서(1 인사부, 2 연구부, 3 홍보부) / 사원(1001 정소화 3, 1002 김용욱 1, 1003 고명석 2). 홍보부(3) 삭제 시:
  NO ACTION = 부서 투플 삭제 못 함 / CASCADE = 정소화 사원 투플도 삭제 / SET NULL = 정소화 소속부서 NULL / SET DEFAULT = 정소화 소속부서 기본값
p18 CHECK: 특정 속성 제약. CONSTRAINT 키워드로 이름 부여 가능. 예 CHECK(재고량 >= 0 AND 재고량 <= 10000), CONSTRAINT CHK_CPY CHECK(제조업체 = '한빛제과')
p19 예제 7-1 CREATE TABLE 고객(고객아이디 VARCHAR(20) NOT NULL, 고객이름 VARCHAR(10) NOT NULL, 나이 INT, 등급 VARCHAR(10) NOT NULL, 직업 VARCHAR(20), 적립금 INT DEFAULT 0, PRIMARY KEY(고객아이디));
p20 예제 7-2 CREATE TABLE 제품(제품번호 CHAR(3) NOT NULL, 제품명 VARCHAR(20), 재고량 INT, 단가 INT, 제조업체 VARCHAR(20), PRIMARY KEY(제품번호), CHECK(재고량 >= 0 AND 재고량 <= 10000));
p21 예제 7-3 CREATE TABLE 주문(주문번호 CHAR(3) NOT NULL, 주문고객 VARCHAR(20), 주문제품 CHAR(3), 수량 INT, 배송지 VARCHAR(30), 주문일자 DATE, PRIMARY KEY(주문번호), FOREIGN KEY(주문고객) REFERENCES 고객(고객아이디), FOREIGN KEY(주문제품) REFERENCES 제품(제품번호));
p22 예제 7-4 CREATE TABLE 배송업체(업체번호 CHAR(3) NOT NULL, 업체명 VARCHAR(20), 주소 VARCHAR(100), 전화번호 VARCHAR(20), PRIMARY KEY(업체번호));
p23 ALTER TABLE 테이블 ADD 속성 타입 [NOT NULL][DEFAULT]; 예제 7-5 ALTER TABLE 고객 ADD 가입날짜 DATE;
p24 ALTER TABLE 테이블 DROP COLUMN 속성; 관련 제약조건 있으면 삭제 안 됨 → 제약조건 먼저 삭제. 예제 7-6 ALTER TABLE 고객 DROP COLUMN 가입날짜;
p25 ALTER TABLE 테이블 ADD CONSTRAINT 이름 내용; 예제 7-7 ALTER TABLE 고객 ADD CONSTRAINT CHK_AGE CHECK(나이 >= 20);
p26 ALTER TABLE 테이블 DROP CONSTRAINT 이름; 예제 7-8 ALTER TABLE 고객 DROP CONSTRAINT CHK_AGE;
p27 DROP TABLE 테이블; 참조하는 테이블 있으면 삭제 안 됨 → 관련 외래키 제약조건 먼저 삭제. 예제 7-9 DROP TABLE 배송업체;
p28 데이터 조작: 검색 SELECT, 삽입 INSERT, 수정 UPDATE, 삭제 DELETE
p32 SELECT [ALL|DISTINCT] 속성_리스트 FROM 테이블_리스트; ALL=중복 허용(생략 가능, 기본), DISTINCT=중복 제거. 결과는 테이블 형태
p33 예제 7-10 SELECT 고객아이디, 고객이름, 등급 FROM 고객; (7행)
p34-35 예제 7-11/7-12 모든 속성: 속성 나열 또는 * (모든 속성 검색 시 * 사용 가능)
p36 예제 7-13 SELECT 제조업체 FROM 제품; → 7행(중복 포함: 대한식품, 민국푸드, 한빛제과, 한빛제과, 대한식품, 민국푸드, 한빛제과)
p37 예제 7-14 SELECT ALL 제조업체 FROM 제품; → 7행 동일
p38 예제 7-15 SELECT DISTINCT 제조업체 FROM 제품; → 대한식품, 민국푸드, 한빛제과 (3행)
p39 AS: 결과 테이블에서 속성 이름 바꿔 출력. 공백 포함 시 큰따옴표/작은따옴표 (오라클 큰따옴표, MS SQL 작은따옴표). AS 생략 가능
p40 예제 7-16 SELECT 제품명, 단가 AS 가격 FROM 제품;
p41 산술식: SELECT 절에 속성 이름과 + - * / 및 상수. 실제 속성 값이 변경되지 않고 결과 테이블에서만 계산
p42 예제 7-17 SELECT 제품명, 단가 + 500 AS "조정 단가" FROM 제품; → 5000,6000,3100,3000,1700,2050,2000
p43 조건 검색 SELECT … FROM … [WHERE 조건]; 비교·논리 연산자. 문자·날짜 비교 가능 예 'A' < 'C', '2019-12-01' < '2019-12-02'. 문자·날짜는 작은따옴표
p44 표7-2 비교 연산자 = <> < > <= >= / 표7-3 논리 AND(모두 만족), OR(하나만 만족해도), NOT(만족하지 않는 것)
p45 예제 7-18 SELECT 제품명, 재고량, 단가 FROM 제품 WHERE 제조업체='한빛제과'; → 쿵떡파이 3600 2600 / 맛난초콜릿 1250 2500 / 달콤비스킷 1650 1500
p46 예제 7-19 SELECT 주문제품, 수량, 주문일자 FROM 주문 WHERE 주문고객='apple' AND 수량 >= 15; → p03 22 2019-03-15
p47 예제 7-20 … WHERE 주문고객='apple' OR 수량 >= 15; → 8행 (o01,o03,o05,o06,o07,o08,o09,o10)
p48 예제 7-21 SELECT 제품명, 단가, 제조업체 FROM 제품 WHERE 단가 >= 2000 AND 단가 <= 3000; → 쿵떡파이 2600 한빛제과 / 맛난초콜릿 2500 한빛제과
p49 LIKE: 부분 일치 검색, 문자열 조건에만 사용. 표7-4 % = 0개 이상의 문자, _ = 1개의 문자
p50 표7-5 LIKE '데이터%'(데이터로 시작), '%데이터'(끝), '%데이터%'(포함), '데이터___'(데이터로 시작하는 6자), '__한%'(세 번째 글자가 '한')
p51 예제 7-22 SELECT 고객이름, 나이, 등급, 적립금 FROM 고객 WHERE 고객이름 LIKE '김%'; → 김선우 25 vip 2500 / 김용욱 22 silver 0
p52 예제 7-23 SELECT 고객아이디, 고객이름, 등급 FROM 고객 WHERE 고객아이디 LIKE '_____'; → apple 정소화 gold / melon 성원용 gold / peach 오형준 silver
p53 IS NULL / IS NOT NULL. 검색 조건에서 널 값은 다른 값과 크기 비교하면 결과가 모두 거짓. 예제 7-24 WHERE 나이 IS NULL → 오형준
p54 예제 7-25 WHERE 나이 IS NOT NULL → 정소화, 김선우, 고명석, 김용욱, 성원용, 채광주 (6명)
p55 ORDER BY 속성 [ASC|DESC]: 오름차순 기본 ASC. 널 값은 오름차순에서 맨 마지막, 내림차순에서 맨 먼저 출력(교재 기준; SQLite는 반대이므로 NULL 포함 정렬은 실행 문제로 쓰지 않음). 여러 기준은 차례대로
p56 예제 7-26 SELECT 고객이름, 등급, 나이 FROM 고객 ORDER BY 나이 DESC; → 오형준 silver (null) / 성원용 35 / 채광주 31 / 고명석 28 / 김선우 25 / 김용욱 22 / 정소화 20
p57 예제 7-27 SELECT 주문고객, 주문제품, 수량, 주문일자 FROM 주문 WHERE 수량 >= 10 ORDER BY 주문제품 ASC, 수량 DESC; → banana p01 19 / pear p02 50 / apple p03 22 / carrot p03 20 / apple p03 10 / banana p04 15 / banana p06 45 / melon p06 36
p58 집계 함수(aggregate function) = 열 함수(column function). 개수·합계·평균·최댓값·최솟값. 주의: 널인 속성 값은 제외하고 계산. WHERE 절에서는 사용 불가, SELECT 절이나 HAVING 절에서만 사용
p59 표7-6 COUNT·MAX·MIN = 모든 데이터, SUM·AVG = 숫자 데이터
p60-61 예제 7-28 SELECT AVG(단가) FROM 제품; → 2764.2857… (그림: 2764)
p62 예제 7-29 SELECT SUM(재고량) AS "재고량 합계" FROM 제품 WHERE 제조업체='한빛제과'; → 6500
p63 예제 7-30 COUNT(고객아이디) → 7, COUNT(나이) → 6, COUNT(*) → 7
p64 널인 속성 값은 제외하고 개수 계산 (COUNT(나이)=6)
p65 정확한 개수 계산은 보통 기본키 속성이나 * 이용 (그림 7-9 COUNT(*))
p66 예제 7-31 SELECT COUNT(DISTINCT 제조업체) AS "제조업체 수" FROM 제품; → 3. DISTINCT로 중복 없애고 서로 다른 개수만
p67 SELECT … FROM … [WHERE] [GROUP BY 속성 [HAVING 조건]] [ORDER BY …]; GROUP BY=특정 속성 값이 같은 투플을 모아 그룹. HAVING=그룹 조건. 그룹 기준 속성을 SELECT 절에도 작성하는 것이 좋음
p68-69 예제 7-32 SELECT 주문제품, SUM(수량) AS 총주문수량 FROM 주문 GROUP BY 주문제품; → p03 52, p02 58, p06 81, p04 15, p01 24 (그림 7-10: p01 5+19=24)
p70 예제 7-33 SELECT 제조업체, COUNT(*) AS 제품수, MAX(단가) AS 최고가 FROM 제품 GROUP BY 제조업체; → 대한식품 2 4500 / 민국푸드 2 5500 / 한빛제과 3 2600
p71 집계 함수 조건은 WHERE 불가, HAVING에서. 예제 7-34 … GROUP BY 제조업체 HAVING COUNT(*) >= 3; → 한빛제과 3 2600
p72 예제 7-35 SELECT 등급, COUNT(*) AS 고객수, AVG(적립금) AS 평균적립금 FROM 고객 GROUP BY 등급 HAVING AVG(적립금) >= 1000; → gold 3 3500 / vip 1 2500
p73 집계 함수나 GROUP BY 절에 명시된 속성 외의 속성은 SELECT 절에 작성 불가. 예제 7-36 SELECT 주문제품, 주문고객, SUM(수량) AS 총주문수량 FROM 주문 GROUP BY 주문제품, 주문고객; → 9행: p02 carrot 8 / p01 banana 19 / p06 melon 36 / p03 apple 32 / p01 melon 5 / p02 pear 50 / p03 carrot 20 / p06 banana 45 / p04 banana 15
p74 조인 검색: 여러 테이블 연결. 조인 속성: 이름은 달라도 되지만 도메인은 같아야 함. 일반적으로 외래키를 조인 속성으로. FROM에 모든 테이블, WHERE에 조인 조건. 같은 이름 속성은 테이블명.속성 (예 주문.주문고객)
p75-76 예제 7-37 SELECT 제품.제품명 FROM 제품, 주문 WHERE 주문.주문고객='banana' AND 제품.제품번호=주문.주문제품; → 그냥만두, 맛난초콜릿, 통통우동
p77 예제 7-38 SELECT 주문.주문제품, 주문.주문일자 FROM 고객, 주문 WHERE 고객.나이 >= 30 AND 고객.고객아이디 = 주문.주문고객; → p01 2019-01-10 / p06 2019-02-20 / p02 2019-04-10
p78 이름 같은 속성 없으면 테이블 이름 없이 작성 가능. 별명: FROM 고객 c, 주문 o WHERE c.나이 >= 30 AND o.주문고객 = c.고객아이디
p79 예제 7-39 SELECT 제품.제품명 FROM 고객, 제품, 주문 WHERE 고객.고객이름='고명석' AND 고객.고객아이디=주문.주문고객 AND 제품.제품번호=주문.주문제품; → 매운쫄면, 쿵떡파이
p80 부속 질의문: SQL문 안에 다른 SQL문을 포함하는 중첩(nested) 질의문. 주 질의문(main query) / 하위 질의문(sub query). 하위 질의문은 괄호로 묶고 ORDER BY 사용 불가. 단일 행 부속 질의문 vs 다중 행 부속 질의문 (슬라이드 인쇄 밑줄)
p81 DBMS는 하위 질의문을 먼저 수행하고 그 결과로 주 질의문 수행. 단일 행 부속 질의문 = 비교 연산자(= <> > >= < <=), 다중 행 = IN, NOT IN, EXISTS, NOT EXISTS, ALL, ANY …
p82 예제 7-40 SELECT 제품명, 단가 FROM 제품 WHERE 제조업체 = (SELECT 제조업체 FROM 제품 WHERE 제품명='달콤비스킷'); → 쿵떡파이 2600 / 맛난초콜릿 2500 / 달콤비스킷 1500 (단일 행이므로 =)
p83 표7-7: IN(일치하는 것 있으면 참), NOT IN(없으면 참), EXISTS(결과 값 하나라도 존재하면 참), NOT EXISTS(하나도 없으면 참), ALL(모두와 비교 결과 참, 비교 연산자와 함께), ANY/SOME(하나라도 비교 결과 참, 비교 연산자와 함께) — "비교 연산자와 함께 사용"은 슬라이드 인쇄 밑줄
p84 예제 7-42 SELECT 제품명, 제조업체 FROM 제품 WHERE 제품번호 IN (SELECT 주문제품 FROM 주문 WHERE 주문고객='banana'); → 그냥만두 대한식품 / 맛난초콜릿 한빛제과 / 통통우동 민국푸드 (하위 결과 'p01','p04','p06')
p85 예제 7-43 … NOT IN … → 쿵떡파이 한빛제과 / 매운쫄면 민국푸드 / 얼큰라면 대한식품 / 달콤비스킷 한빛제과
p86 예제 7-44 SELECT 제품명, 단가, 제조업체 FROM 제품 WHERE 단가 > ALL (SELECT 단가 FROM 제품 WHERE 제조업체='대한식품'); → 매운쫄면 5500 민국푸드
p87 예제 7-45 SELECT 고객이름 FROM 고객 WHERE EXISTS (SELECT * FROM 주문 WHERE 주문일자='2019-03-15' AND 주문.주문고객=고객.고객아이디); → 정소화
p88 예제 7-46 NOT EXISTS … → 채광주, 성원용, 고명석, 오형준, 김선우, 김용욱 (6명)
p89 같은 질의를 조인 / IN / EXISTS로 다양하게 표현 가능 (banana 주문 제품명·제조업체)
p90 INSERT INTO 테이블[(속성_리스트)] VALUES (속성값_리스트); 속성 리스트 생략 시 테이블 정의 순서대로. INTO 속성과 VALUES 값은 순서대로 일대일 대응
p91-92 예제 7-47 INSERT INTO 고객(고객아이디, 고객이름, 나이, 등급, 직업, 적립금) VALUES ('strawberry','최유경',30,'vip','공무원',100); = 속성 리스트 생략 버전
p93-94 예제 7-48 INSERT INTO 고객(고객아이디, 고객이름, 나이, 등급, 적립금) VALUES ('tomato','정은심',36,'gold',4000); → 직업 NULL. = INSERT INTO 고객 VALUES ('tomato','정은심',36,'gold',NULL,4000);
p95 부속 질의문을 이용한 삽입: INSERT INTO 테이블[(속성)] SELECT 문; 예 INSERT INTO 한빛제품(제품명, 재고량, 단가) SELECT 제품명, 재고량, 단가 FROM 제품 WHERE 제조업체='한빛제과';
p96 UPDATE 테이블 SET 속성1=값1, 속성2=값2 … [WHERE 조건]; WHERE 만족 투플만 수정, WHERE 생략 시 모든 투플 수정
p97 예제 7-49 UPDATE 제품 SET 제품명='통큰파이' WHERE 제품번호='p03';
p98 예제 7-50 UPDATE 제품 SET 단가 = 단가 * 1.1; → 4950, 6050, 2860, 2750, 1320, 1705, 1650 (모든 투플)
p99 예제 7-51 부속 질의 UPDATE: UPDATE 주문 SET 수량=5 WHERE 주문고객 IN (SELECT 고객아이디 FROM 고객 WHERE 고객이름='정소화'); → o01, o07 수량 5
p100 DELETE FROM 테이블 [WHERE 조건]; WHERE 만족 투플만 삭제, 생략 시 모든 투플 삭제 → 빈 테이블
p101 예제 7-52 DELETE FROM 주문 WHERE 주문일자='2019-05-22'; → o10 삭제, 9행
p102 예제 7-53 DELETE FROM 주문 WHERE 주문고객 IN (SELECT 고객아이디 FROM 고객 WHERE 고객이름='정소화'); → o01, o07 삭제 (o10은 7-52에서 이미 삭제된 상태라 7행)
p103 예제 7-54 DELETE FROM 주문; → 빈 테이블이 남음, DROP TABLE과는 다름
p104 끝
