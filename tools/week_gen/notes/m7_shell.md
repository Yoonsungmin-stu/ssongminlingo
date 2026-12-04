# 자료 7: 2. 몽고DB 쉘 (27쪽)
손글씨 표시: PDF 렌더링에서는 취소선이 보이지 않음(p3 목차 원본 확대 확인). 그러나 사용자 지시("몽고DB 쉘의 4. 몽고DB 쉘 응용, 5. 몽고DB Compass는 취소선 = 범위 제외")에 따라 p15-26 제외. 노란 형광 강조: p7(title/director/year 키), p8(insertOne, _id ObjectId), p9(findOne), p10(updateOne), p12-14(데이터형 이름들), p16·p17·p18·p19(제외 범위)
출제 범위: p4-14

p2 학습목표: 쉘 기본 사용 방법, 사용 가능한 데이터 유형, (쉘 응용, compass — 제외)
p3 목차: 1 쉘 실행 / 2 쉘 기본 작업 / 3 데이터형 / 4 몽고DB 쉘 응용(제외) / 5 몽고DB compass(제외)
p4 cmd 클라이언트에서 mongo 명령어 입력해 쉘 실행 ($ mongo → MongoDB shell version v5.0.4 >). 쉘은 완전한 자바스크립트 해석기, 인터프리터 형태로 실행. 세미콜론(;)으로 여러 명령어 구분: > x = 200; x / 5 → 40
p5 표준 자바스크립트 라이브러리 모든 기능 활용: Math.sin(Math.PI / 2) → 1 / new Date("20109/1/1") → ISODate("20108-12-31T15:00:00Z") / "Hello, World!".replace("world", "MongoDB") → Hello, World! (대소문자 달라 치환 안 됨). 자바스크립트 함수 정의·호출: function factorial(n) { if (n <= 1) return 1; return n * factorial(n-1); } factorial(5); → 120
p6 현재 선택된 DB 정보 확인: db 명령어 → test. SQL 쉘 사용자에게 친숙한 명령어 제공. use 명령어로 DB 선택: use video → switched to db video, db → video
p7 쉘에서 데이터 관리 명령어(DML)로 분류되는 생성, 읽기, 갱신, 삭제(CRUD) 네 가지 작업. 생성: movie 변수에 도큐먼트 저장 movie = {"title" : "Start Wars: Episode 4 - A New Hope", "director" : "George Lucas", "year" : 1977} → 도큐먼트 출력
p8 생성: 영화를 test DB의 movies 컬렉션에 저장. db.movies.insertOne(movie) → { "acknowledged" : true, "insertedId" : ObjectId("61a51613065f36387bf557b8") }. db.movies → test.movies. find 함수로 내용 확인, pretty 함수로 정렬: db.movies.find().pretty() → {"_id" : ObjectId("61a5…"), "title" …, "director" …, "year" : 1977} (_id 자동 추가)
p9 읽기: find와 findOne 모두 컬렉션 내용을 읽는 함수. findOne은 단일 도큐먼트를 읽음. 쿼리 도큐먼트 형태로 조건을 전달하여 결과 제한. db.movies.findOne() → 도큐먼트 1개
p10 갱신: updateOne 사용(2개의 매개변수). 첫 번째 = 수정 대상 도큐먼트를 찾는 기준, 두 번째 = 갱신 작업을 설명하는 도큐먼트. db.movies.updateOne({title : "Star Wars: Episode 4 - A New Hope"}, {$set : {reviews: []}}) → { "acknowledged" : true, "matchedCount" : 1, "modifiedCount" : 1 } → find().pretty() 결과에 "reviews" : [ ] 추가
p11 삭제: deleteOne과 deleteMany는 도큐먼트를 DB에서 영구적으로 삭제. 필터 도큐먼트로 삭제 조건 지정. db.movies.deleteOne({title : "Star Wars: Episode 4 - A New Hope"}) → { "acknowledged" : true, "deletedCount" : 1 } → 이후 find().pretty() 결과 없음
p12 기본 데이터형(BSON). JSON은 null, 불리언, 숫자, 문자, 배열, 객체만 지원하지만 몽고DB는 날짜형, 함수, 정규형 같은 데이터형을 추가 지원. null = 존재하지 않는 필드 {"x" : null} / 불리언 = 참 또는 거짓 {"x" : true} / 숫자 = 64비트 부동소수점 수 기반 {"x" : 3.14}
p13 문자열 = 다양한 유니코드 문자열 {"x" : "foobar"} / 날짜 = 1970년 1월 1일부터 1/1000초 단위 {"x" : new Date()} / 정규 표현식 = 자바스크립트 정규 표현식 {"x" : /foobar/i} / 배열 = 값의 셋이나 리스트 {"x" : ["a", "b", "c"]} / 내장 도큐먼트 = 값으로 도큐먼트를 포함 {"x" : {"foo" : "bar"}}
p14 객체 ID = 도큐먼트용 12바이트 ID {"x" : ObjectId()} / 이진 데이터 = 임의의 바이트 문자열이며 조작 불가 / 코드 = 자바스크립트 코드 포함 {"x" : function() { /* … */ } }
--- 제외 범위(참고만) ---
p15-23 쉘 응용: 원격 연결 mongo some-host:30000/myDB, new Mongo(), help, db.help, 함수명 괄호 없이 입력 시 내부 코드, mongo script1.js…, load(), 쉘 보조자(use video=db.getSisterDB("video"), show dbs=db.getMongo().getDBs(), show collections=db.getCollectionNames()), .mongorc.js, prompt 재정의
p24-26 compass 설치·연결(mongodb://127.0.0.1:27017)·DB 생성
