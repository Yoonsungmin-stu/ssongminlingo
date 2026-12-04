// 코드 문제의 setup 키 → 초기화 SQL. 문제를 채점할 때마다 새 DB에서 이 스크립트를 먼저 실행한다.
export default {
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
