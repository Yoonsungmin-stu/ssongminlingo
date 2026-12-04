// 코드 문제의 setup 키 → 초기화 SQL. 문제를 채점할 때마다 새 DB에서 이 스크립트를 먼저 실행한다.
// 7장 SQL 판매 데이터베이스 (교재 그림 7-6~7-8, 주문일자는 'YYYY-MM-DD' 문자열)
const sales = `
CREATE TABLE 고객 (
  고객아이디 VARCHAR(20) NOT NULL,
  고객이름   VARCHAR(10) NOT NULL,
  나이       INT,
  등급       VARCHAR(10) NOT NULL,
  직업       VARCHAR(20),
  적립금     INT DEFAULT 0,
  PRIMARY KEY (고객아이디)
);
CREATE TABLE 제품 (
  제품번호 CHAR(3) NOT NULL,
  제품명   VARCHAR(20),
  재고량   INT,
  단가     INT,
  제조업체 VARCHAR(20),
  PRIMARY KEY (제품번호),
  CHECK (재고량 >= 0 AND 재고량 <= 10000)
);
CREATE TABLE 주문 (
  주문번호 CHAR(3) NOT NULL,
  주문고객 VARCHAR(20),
  주문제품 CHAR(3),
  수량     INT,
  배송지   VARCHAR(30),
  주문일자 DATE,
  PRIMARY KEY (주문번호),
  FOREIGN KEY (주문고객) REFERENCES 고객(고객아이디),
  FOREIGN KEY (주문제품) REFERENCES 제품(제품번호)
);
INSERT INTO 고객 VALUES
  ('apple', '정소화', 20, 'gold', '학생', 1000),
  ('banana', '김선우', 25, 'vip', '간호사', 2500),
  ('carrot', '고명석', 28, 'gold', '교사', 4500),
  ('orange', '김용욱', 22, 'silver', '학생', 0),
  ('melon', '성원용', 35, 'gold', '회사원', 5000),
  ('peach', '오형준', NULL, 'silver', '의사', 300),
  ('pear', '채광주', 31, 'silver', '회사원', 500);
INSERT INTO 제품 VALUES
  ('p01', '그냥만두', 5000, 4500, '대한식품'),
  ('p02', '매운쫄면', 2500, 5500, '민국푸드'),
  ('p03', '쿵떡파이', 3600, 2600, '한빛제과'),
  ('p04', '맛난초콜릿', 1250, 2500, '한빛제과'),
  ('p05', '얼큰라면', 2200, 1200, '대한식품'),
  ('p06', '통통우동', 1000, 1550, '민국푸드'),
  ('p07', '달콤비스킷', 1650, 1500, '한빛제과');
INSERT INTO 주문 VALUES
  ('o01', 'apple', 'p03', 10, '서울시 마포구', '2019-01-01'),
  ('o02', 'melon', 'p01', 5, '인천시 계양구', '2019-01-10'),
  ('o03', 'banana', 'p06', 45, '경기도 부천시', '2019-01-11'),
  ('o04', 'carrot', 'p02', 8, '부산시 금정구', '2019-02-01'),
  ('o05', 'melon', 'p06', 36, '경기도 용인시', '2019-02-20'),
  ('o06', 'banana', 'p01', 19, '충청북도 보은군', '2019-03-02'),
  ('o07', 'apple', 'p03', 22, '서울시 영등포구', '2019-03-15'),
  ('o08', 'pear', 'p02', 50, '강원도 춘천시', '2019-04-10'),
  ('o09', 'banana', 'p04', 15, '전라남도 목포시', '2019-04-11'),
  ('o10', 'carrot', 'p03', 20, '경기도 안양시', '2019-05-22');
`;

// 판매 DB + 교재 뷰 4개 (SQLite는 WITH CHECK OPTION을 지원하지 않아 뺀 정의)
const salesViews = `
CREATE VIEW 우수고객(고객아이디, 고객이름, 나이) AS SELECT 고객아이디, 고객이름, 나이 FROM 고객 WHERE 등급 = 'vip';
CREATE VIEW 업체별제품수(제조업체, 제품수) AS SELECT 제조업체, COUNT(*) FROM 제품 GROUP BY 제조업체;
CREATE VIEW 제품1 AS SELECT 제품번호, 재고량, 제조업체 FROM 제품;
CREATE VIEW 제품2 AS SELECT 제품명, 재고량, 제조업체 FROM 제품;
`;

export default {
  sales,
  sales_view: sales + salesViews,
  company: `
CREATE TABLE DEPT (
  deptno INTEGER PRIMARY KEY,
  dname  TEXT NOT NULL,
  loc    TEXT
);
CREATE TABLE EMP (
  empno     INTEGER PRIMARY KEY,
  ename     TEXT NOT NULL,
  deptno    INTEGER REFERENCES DEPT(deptno),
  salary    INTEGER,
  hire_year INTEGER
);
INSERT INTO DEPT VALUES (10, '영업', '서울'), (20, '개발', '판교'), (30, '인사', '서울');
INSERT INTO EMP VALUES
  (1, '김민준', 20, 4200, 2019),
  (2, '이서연', 10, 3100, 2021),
  (3, '박지호', 20, 5100, 2016),
  (4, '최수아', 30, 2800, 2022),
  (5, '정예준', 10, 3600, 2020),
  (6, '강하은', 20, 2900, 2023),
  (7, '윤도윤', NULL, 3300, 2018);
`,
};
