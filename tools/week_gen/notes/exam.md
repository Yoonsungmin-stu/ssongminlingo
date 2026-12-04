# 기말고사 기출문제 (7쪽) — 출제 패턴

배경 DB: 인스타그램 (photo, story 테이블)
- photo(photo_id, user_id, location, tags, views, uploaded_at): 101 ctw 서울 성수동 23 / 102 ljy 제주도 협재해변 76 / 103 ctw 서울 신사동 13 / 104 kkm NULL 37 / 105 ctw 부산 광안리 21
- story(story_id, user_id, photo_id, reels_id, viewers, added_at): 1 ctw 101 NULL 'ljy, kkm' / 2 ljy 102 NULL ces / 3 ctw NULL 501 kkm / 4 ctw 103 NULL NULL / 5 ljy NULL 502 ctw

| 번호 | 범위 | 유형 | 내용 |
|---|---|---|---|
| 1 | 7장 SQL1 부속질의 | SQL 작성 (3점) | 가장 높은 views 사진을 올린 사용자의 story_id, added_at → 중첩 부속질의 + MAX |
| 2 | 7장 SQL1 그룹·집계 | 결과 테이블 그리기 (3점) | `SELECT user_id, COUNT(*) AS 업로드수, AVG(views) AS 평균조회수 FROM photo GROUP BY user_id HAVING SUM(views) >= 50;` → ctw 3 19 / ljy 1 76 |
| 3 | 7장 SQL1 ALTER | SQL 작성 (3점) | story의 viewers 속성 삭제 → `ALTER TABLE story DROP COLUMN viewers;` |
| 4 | 9장 정규화 | 서술 + 분해 (3점) | 함수 종속 다이어그램(고객아이디,이벤트번호 → 당첨여부, 고객아이디 → 고객이름): 부분 함수 종속 설명 + 2NF 분해 |
| 5 | 10장 ACID | 서술 (4점) | 원자성(all-or-nothing)·일관성·격리성·지속성 각각 설명 |
| 6 | 10장 병행 제어 | 그림 보고 문제 설명 (3점) | T1 read X(3000), X+1000 / T2 read X, X*0.5 / T1 write 4000 / T2 write 1500 → 갱신 분실 |
| 7 | 10장 즉시 갱신 회복 | 로그 보고 회복 동작 (3점) | 로그 1:<T1,start> 2:<T1,A,5000,4000> 3:<T1,B,0,1000> 4:<T1,commit> 5:<T2,start> 6:<T2,C,3000,1000> 7:<T2,D,0,2000> 8:<T2,commit>; 장애 ①(2 이후) → undo(T1), ②(6 이후) → undo(T2), redo(T1) |
| 8 | 11장 GRANT/REVOKE | 권한 목록 작성 (3점) | Kim(소유자): GRANT SELECT ON 고객 TO Hong WITH GRANT OPTION; Hong: GRANT SELECT ON 고객 TO Park; Hong: GRANT UPDATE(등급,적립금) ON 고객 TO Park; Kim: REVOKE SELECT ON 고객 FROM Hong RESTRICT; → Kim 소유자, Hong SELECT(WITH GRANT OPTION), Park SELECT (RESTRICT라 Hong이 Park에 부여한 권한 때문에 취소 거부, Hong은 UPDATE 권한이 없어 UPDATE 부여 실패) |
| 9 | 11장 역할 | 서술 (2점) | 역할 사용 이유: 권한 부여·취소의 편의성, 관리의 용이성 |
| 10 | 몽고DB | 서술 (3점) | 도큐먼트(정렬된 키와 연결된 값의 집합으로 이루어진 모델), 컬렉션(도큐먼트를 그룹 관리하는 구성요소), 데이터베이스(사용자에게 몽고DB를 서비스하는 단위, 독립적인 서비스) |

시사점: SQL 작성·결과 표·서술 위주, 그림/로그/명령 시퀀스를 주고 결과를 추론하게 함. 앱 문제도 같은 형태(code, predict, essay, 로그/스케줄 표 제시 후 mcq)를 많이 쓴다.
