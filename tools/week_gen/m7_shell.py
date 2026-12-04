"""자료 7: 몽고DB 쉘 — 출제 범위 p4~14 (77문제: MT 35, PF 35, O 7, E 0, C 0)
p15~26(쉘 응용, Compass)은 사용자 지시로 범위 제외."""
from qlib import Bank

B = Bank('쉘')
mcq, tf, predict, fill, order = B.mcq, B.tf, B.predict, B.fill, B.order
JS = 'javascript'
MOVIE = 'movie = {"title" : "Star Wars: Episode 4 - A New Hope",\n         "director" : "George Lucas", "year" : 1977}'
SW = '"Star Wars: Episode 4 - A New Hope"'

# ============================== MT 35 ==============================
# H-01
mcq('H-01', 4, 1, '몽고DB 쉘에 대한 설명으로 옳은 것은?', '완전한 자바스크립트 해석기로, 인터프리터 형태로 명령을 실행한다', ['SQL 문만 실행할 수 있다', '명령을 컴파일한 뒤 한꺼번에 실행한다', '그래픽 화면에서만 사용할 수 있다'],
    '몽고DB 쉘은 완전한 자바스크립트 해석기이며 인터프리터 형태로 실행된다.')
tf('H-01', 4, 1, '몽고DB 쉘에서는 세미콜론(;)으로 여러 명령어를 구분해 한 줄에 입력할 수 있다.', True, '예: x = 200; x / 5 처럼 세미콜론으로 명령을 구분한다.')
mcq('H-01', 4, 1, '교재(v5.0.4)에서 cmd 클라이언트로 몽고DB 쉘을 실행할 때 입력하는 명령어는?', 'mongo', ['mongod --shell', 'sqlplus', 'use shell'], 'cmd 클라이언트에서 mongo 명령어를 입력해 쉘을 실행한다.')
# H-02
tf('H-02', 5, 1, '몽고DB 쉘에서는 표준 자바스크립트 라이브러리의 기능(예: Math.sin)을 그대로 사용할 수 있다.', True, '쉘은 표준 자바스크립트 라이브러리의 모든 기능을 활용할 수 있다.')
tf('H-02', 5, 2, '몽고DB 쉘에서는 자바스크립트 함수를 정의하고 호출할 수 있다.', True, '예: function factorial(n) {...}을 정의하고 factorial(5)로 호출한다.')
# H-03
mcq('H-03', 6, 1, '몽고DB 쉘에서 현재 선택된 데이터베이스를 확인하는 명령은?', 'db', ['use', 'show', 'select db'], 'db 명령어로 현재 선택된 DB를 확인한다(처음에는 test).')
mcq('H-03', 6, 1, 'video 데이터베이스를 선택하는 명령은?', 'use video', ['db video', 'select video', 'open video'], 'use 명령어로 데이터베이스를 선택한다.')
tf('H-03', 6, 2, '쉘을 처음 실행한 직후 db 명령을 입력하면 test가 출력된다.', True, '교재에서 쉘 실행 직후 db를 입력하면 test가 출력된다.')
# H-04
mcq('H-04', 7, 1, '쉘의 데이터 관리 작업 CRUD에 해당하지 않는 것은?', '권한 부여(Grant)', ['생성(Create)', '읽기(Read)', '삭제(Delete)'],
    'CRUD는 생성, 읽기, 갱신, 삭제 네 가지 작업이다.')
tf('H-04', 7, 1, 'movie = {"title" : ..., "year" : 1977} 처럼 쉘의 자바스크립트 변수에 도큐먼트를 저장할 수 있다.', True, '도큐먼트를 movie 변수에 저장한 뒤 insertOne으로 컬렉션에 저장한다.')
# H-05
mcq('H-05', 8, 1, 'movie 도큐먼트를 movies 컬렉션에 저장하는 명령은?', 'db.movies.insertOne(movie)', ['db.movies.find(movie)', 'db.movies.save.one(movie)', 'insert movie into movies'],
    'insertOne 함수로 도큐먼트 하나를 컬렉션에 저장한다.')
mcq('H-05', 8, 2, 'insertOne 실행 결과 { "acknowledged" : true, "insertedId" : ObjectId("...") }에서 insertedId의 의미는?', '새로 저장된 도큐먼트에 자동으로 붙은 _id 값',
    ['삽입된 도큐먼트의 개수', '컬렉션의 이름', '데이터베이스의 버전'], 'insertedId는 저장된 도큐먼트의 _id(ObjectId)다.')
tf('H-05', 8, 2, 'test DB에서 db.movies를 입력하면 test.movies가 출력된다.', True, 'db.movies는 현재 DB(test)의 movies 컬렉션을 가리킨다.')
# H-06
mcq('H-06', 8, 2, 'db.movies.find().pretty()에서 pretty 함수의 역할은?', '출력 결과를 보기 좋게 정렬해 보여 준다', ['도큐먼트를 정렬해 저장한다', '중복 도큐먼트를 제거한다', '첫 번째 도큐먼트만 보여 준다'],
    'find로 내용을 확인하고 pretty로 보기 좋게 정렬해 출력한다.')
tf('H-06', 8, 2, 'insertOne으로 저장한 도큐먼트를 find로 확인하면, 입력하지 않았던 "_id" 키가 자동으로 추가되어 있다.', True, '몽고DB는 저장 시 _id 키에 ObjectId를 자동으로 추가한다.')
mcq('H-06', 8, 3, 'movie 변수에는 title, director, year 키만 있었다. insertOne 후 find().pretty() 결과의 키 목록은?', '_id, title, director, year', ['title, director, year', 'insertedId, title, director, year', '_id, acknowledged'],
    '저장 시 _id가 자동으로 추가되므로 _id와 원래 키 세 개가 출력된다.')
# H-07
mcq('H-07', 9, 2, 'find와 findOne의 차이로 옳은 것은?', 'findOne은 컬렉션에서 단일 도큐먼트만 읽는다', ['find는 도큐먼트를 삭제한다', 'findOne은 모든 도큐먼트를 읽는다', 'findOne은 조건을 전달할 수 없다'],
    'find와 findOne 모두 읽기 함수이며 findOne은 단일 도큐먼트를 읽는다.')
tf('H-07', 9, 2, 'find와 findOne에는 쿼리 도큐먼트 형태로 조건을 전달해 결과를 제한할 수 있다.', True, '쿼리 도큐먼트로 조건을 전달해 결과를 제한한다.')
# H-08
mcq('H-08', 10, 2, 'updateOne의 두 매개변수에 대한 설명으로 옳은 것은?', '첫 번째는 수정 대상 도큐먼트를 찾는 기준, 두 번째는 갱신 작업을 설명하는 도큐먼트',
    ['첫 번째는 새 도큐먼트, 두 번째는 컬렉션 이름', '첫 번째는 갱신 작업, 두 번째는 찾는 기준', '두 매개변수 모두 컬렉션 이름'],
    'updateOne(필터, 갱신 작업) 형식이다.')
mcq('H-08', 10, 2, 'updateOne에서 reviews 필드를 빈 배열로 추가할 때 사용하는 갱신 연산자는?', '$set', ['$add', '$insert', '$push'],
    '교재 예: {$set : {reviews: []}}로 reviews 필드를 추가한다.')
tf('H-08', 10, 3, 'updateOne 결과의 matchedCount는 조건에 맞은 도큐먼트 수, modifiedCount는 실제로 수정된 도큐먼트 수를 뜻한다.', True,
   '교재 예에서 matchedCount 1, modifiedCount 1로 한 도큐먼트가 찾아지고 수정되었다.')
# H-09
mcq('H-09', 11, 2, '도큐먼트를 데이터베이스에서 영구적으로 삭제하는 함수로 짝지어진 것은?', 'deleteOne, deleteMany', ['removeOne, dropMany', 'findOne, deleteAll', 'updateOne, deleteOne'],
    'deleteOne과 deleteMany는 도큐먼트를 영구적으로 삭제한다.')
tf('H-09', 11, 2, 'deleteOne과 deleteMany는 필터 도큐먼트로 삭제 조건을 지정한다.', True, '필터 도큐먼트로 삭제할 도큐먼트의 조건을 지정한다.')
mcq('H-09', 11, 3, 'deleteOne 실행 결과에서 삭제된 도큐먼트 수를 알려 주는 키는?', 'deletedCount', ['modifiedCount', 'insertedId', 'matchedCount'],
    'deleteOne 결과는 { "acknowledged" : true, "deletedCount" : 1 } 형태다.')
# H-10
mcq('H-10', 12, 2, 'JSON이 지원하지 않지만 몽고DB(BSON)가 추가로 지원하는 데이터형은?', '날짜형', ['불리언', '숫자', '배열'],
    'JSON은 null, 불리언, 숫자, 문자, 배열, 객체만 지원하고, 몽고DB는 날짜형, 함수, 정규형 등을 추가 지원한다.')
tf('H-10', 12, 1, 'JSON은 날짜형과 함수형 데이터를 기본으로 지원한다.', False, 'JSON은 null, 불리언, 숫자, 문자, 배열, 객체만 지원한다.')
# H-11
mcq('H-11', 12, 2, '몽고DB 쉘에서 숫자형은 기본적으로 어떤 형식을 기반으로 하는가?', '64비트 부동소수점 수', ['32비트 정수', '고정 소수점 10진수', '문자열'],
    '몽고DB 숫자형은 64비트 부동소수점 수를 기반으로 한다.')
mcq('H-11', 12, 1, '{"x" : null}에서 null 데이터형의 의미는?', '존재하지 않는 필드를 표현한다', ['0을 뜻한다', '빈 문자열을 뜻한다', '거짓(false)을 뜻한다'], 'null은 존재하지 않는 필드를 표현한다.')
tf('H-11', 12, 1, '불리언 데이터형은 참(true) 또는 거짓(false) 값을 가진다.', True, '예: {"x" : true}')
# H-12
mcq('H-12', 13, 2, '몽고DB 날짜형은 무엇을 기준으로 시간을 저장하는가?', '1970년 1월 1일부터 1/1000초 단위', ['2000년 1월 1일부터 초 단위', '0년 1월 1일부터 일 단위', '문자열 "YYYY-MM-DD" 그대로'],
    '날짜형은 1970년 1월 1일부터의 시간을 1/1000초 단위로 저장한다.')
mcq('H-12', 13, 2, '{"x" : {"foo" : "bar"}}처럼 값으로 도큐먼트를 포함하는 데이터형은?', '내장 도큐먼트', ['배열', '정규 표현식', '객체 ID'], '값으로 도큐먼트를 포함하면 내장 도큐먼트다.')
# H-13
mcq('H-13', 14, 2, '몽고DB 객체 ID(ObjectId)의 크기는?', '12바이트', ['4바이트', '8바이트', '16바이트'], '객체 ID는 도큐먼트용 12바이트 ID다.')
tf('H-13', 14, 2, '이진 데이터형은 임의의 바이트 문자열이며 쉘에서 조작할 수 없다.', True, '이진 데이터는 임의의 바이트 문자열이며 조작이 불가능하다.')

mcq('H-12', 13, 1, '몽고DB 문자열 데이터형에 대한 설명으로 옳은 것은?', '다양한 유니코드 문자열을 표현한다', ['ASCII 문자만 저장할 수 있다', '최대 8글자까지 저장한다', '숫자로 자동 변환된다'],
    '문자열형은 다양한 유니코드 문자열을 표현한다(예: {"x" : "foobar"}).')
mcq('H-07', 9, 3, '컬렉션에 도큐먼트가 여러 개 있을 때 db.movies.find()와 db.movies.findOne()의 결과 차이는?', 'find는 조건에 맞는 도큐먼트들을, findOne은 그중 단일 도큐먼트만 보여 준다',
    ['둘 다 항상 도큐먼트 하나만 보여 준다', 'findOne은 도큐먼트 개수만 보여 준다', 'find는 도큐먼트를 삭제하고 findOne은 읽는다'],
    'find와 findOne 모두 읽기 함수이지만 findOne은 단일 도큐먼트를 읽는다.')

# ============================== PF: predict 20 ==============================
predict('H-01', 4, 1, '쉘에서 다음을 실행한 결과는?', '40', ['200', '1000', '오류'], 'x에 200을 저장한 뒤 x / 5를 계산하므로 40이다.', code='> x = 200; x / 5', lang=JS)
predict('H-02', 5, 1, '쉘에서 다음을 실행한 결과는?', '1', ['0', '0.5', 'NaN'], 'sin(π/2) = 1이다.', code='> Math.sin(Math.PI / 2)', lang=JS)
predict('H-02', 5, 3, '쉘에서 다음을 실행한 결과는?', 'Hello, World!', ['Hello, MongoDB!', 'MongoDB, World!', '오류'],
        '"world"(소문자)는 문자열의 "World"와 대소문자가 달라 치환되지 않고 원래 문자열이 그대로 출력된다.', code='> "Hello, World!".replace("world", "MongoDB")', lang=JS)
predict('H-02', 5, 2, '쉘에서 다음을 실행한 결과는?', 'Hello, MongoDB!', ['Hello, World!', 'MongoDB, World!', 'Hello, MongoDB, World!'],
        '"World"가 대소문자까지 일치하므로 MongoDB로 치환된다.', code='> "Hello, World!".replace("World", "MongoDB")', lang=JS)
predict('H-02', 5, 2, '쉘에서 다음을 실행한 결과는?', '120', ['24', '5', '720'], '5 × 4 × 3 × 2 × 1 = 120이다.',
        code='> function factorial(n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n  }\n> factorial(5);', lang=JS)
predict('H-02', 5, 3, '위와 같은 factorial 함수를 정의한 뒤 다음을 실행한 결과는?', '6', ['3', '9', '1'], '3 × 2 × 1 = 6이다.',
        code='> function factorial(n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n  }\n> factorial(3);', lang=JS)
predict('H-03', 6, 1, '쉘을 처음 실행한 직후 다음을 입력한 결과는?', 'test', ['admin', 'video', 'null'], '처음 선택된 DB는 test다.', code='> db', lang=JS)
predict('H-03', 6, 2, '쉘에서 다음을 순서대로 실행했을 때 마지막 db의 결과는?', 'video', ['test', 'switched to db video', 'db'],
        'use video로 DB를 선택하면 switched to db video가 출력되고, 이후 db는 video를 출력한다.', code='> use video\n> db', lang=JS)
predict('H-03', 6, 2, '다음을 실행했을 때 첫 줄(use video)의 출력은?', 'switched to db video', ['video', 'test', 'OK'], 'use video를 실행하면 switched to db video가 출력된다.', code='> use video', lang=JS)
predict('H-05', 8, 2, 'test DB에서 다음을 실행한 결과로 옳은 것은?', '{ "acknowledged" : true, "insertedId" : ObjectId("61a51613065f36387bf557b8") }',
        ['{ "acknowledged" : true, "matchedCount" : 1, "modifiedCount" : 1 }', '{ "acknowledged" : true, "deletedCount" : 1 }', 'test.movies'],
        'insertOne은 acknowledged와 새 도큐먼트의 insertedId를 반환한다.', code=MOVIE + '\n> db.movies.insertOne(movie)', lang=JS)
predict('H-05', 8, 1, 'test DB에서 다음을 실행한 결과는?', 'test.movies', ['movies', 'test', 'db.movies'], 'db.movies는 현재 DB의 movies 컬렉션이므로 test.movies가 출력된다.', code='> db.movies', lang=JS)
predict('H-06', 8, 3, 'movie를 insertOne으로 저장한 뒤 다음을 실행한 결과로 옳은 것은?',
        '{\n  "_id" : ObjectId("61a5..."),\n  "title" : "Star Wars: Episode 4 - A New Hope",\n  "director" : "George Lucas",\n  "year" : 1977\n}',
        ['{\n  "title" : "Star Wars: Episode 4 - A New Hope",\n  "director" : "George Lucas",\n  "year" : 1977\n}', '{ "acknowledged" : true, "insertedId" : ObjectId("61a5...") }',
         '{\n  "insertedId" : ObjectId("61a5..."),\n  "title" : "Star Wars: Episode 4 - A New Hope"\n}'],
        'find().pretty()는 저장된 도큐먼트를 정렬해 보여 주며 _id가 자동으로 추가되어 있다.', code='> db.movies.find().pretty()', lang=JS)
predict('H-07', 9, 2, 'movies 컬렉션에 도큐먼트가 하나 있을 때 다음을 실행한 결과는?', '_id, title, director, year를 가진 도큐먼트 1개',
        ['도큐먼트 개수 1', '{ "acknowledged" : true }', '빈 결과'], 'findOne은 단일 도큐먼트를 읽어 그대로 보여 준다.', code='> db.movies.findOne()', lang=JS)
predict('H-08', 10, 2, '다음을 실행한 결과로 옳은 것은?', '{ "acknowledged" : true, "matchedCount" : 1, "modifiedCount" : 1 }',
        ['{ "acknowledged" : true, "insertedId" : ObjectId("...") }', '{ "acknowledged" : true, "deletedCount" : 1 }', '{ "acknowledged" : true, "matchedCount" : 0, "modifiedCount" : 0 }'],
        '조건에 맞는 도큐먼트 1개가 찾아지고 수정되었다.', code=f'> db.movies.updateOne({{title : {SW}}},\n                     {{$set : {{reviews: []}}}})', lang=JS)
predict('H-08', 10, 3, 'updateOne으로 {$set : {reviews: []}}를 적용한 뒤 find().pretty()에 새로 나타나는 내용은?', '"reviews" : [ ]', ['"reviews" : null', '"$set" : { }', '변화 없음'],
        '$set으로 reviews 필드가 빈 배열로 추가된다.', code=f'> db.movies.updateOne({{title : {SW}}}, {{$set : {{reviews: []}}}})\n> db.movies.find().pretty()', lang=JS)
predict('H-09', 11, 2, '다음을 실행한 결과로 옳은 것은?', '{ "acknowledged" : true, "deletedCount" : 1 }', ['{ "acknowledged" : true, "matchedCount" : 1, "modifiedCount" : 1 }',
        '{ "acknowledged" : true, "insertedId" : ObjectId("...") }', '{ "acknowledged" : false }'],
        'deleteOne은 조건에 맞는 도큐먼트 하나를 삭제하고 deletedCount를 반환한다.', code=f'> db.movies.deleteOne({{title : {SW}}})', lang=JS)
predict('H-09', 11, 3, '컬렉션에 영화 도큐먼트가 하나만 있었다. 다음을 순서대로 실행했을 때 마지막 명령의 결과는?', '아무 도큐먼트도 출력되지 않는다',
        ['삭제 전 도큐먼트가 그대로 출력된다', '_id만 남은 도큐먼트가 출력된다', '{ "deletedCount" : 1 }'],
        'deleteOne은 도큐먼트를 영구적으로 삭제하므로 이후 find 결과가 없다.', code=f'> db.movies.deleteOne({{title : {SW}}})\n> db.movies.find().pretty()', lang=JS)
predict('H-11', 12, 2, '다음 도큐먼트에서 x의 데이터형은?', '숫자 (64비트 부동소수점)', ['문자열', '정규 표현식', '이진 데이터'], '3.14는 64비트 부동소수점 기반 숫자형이다.', code='{"x" : 3.14}', lang=JS)
predict('H-12', 13, 2, '다음 도큐먼트에서 x의 데이터형은?', '정규 표현식', ['문자열', '코드', '배열'], '/foobar/i는 자바스크립트 정규 표현식이다.', code='{"x" : /foobar/i}', lang=JS)
predict('H-13', 14, 2, '다음 도큐먼트에서 x의 데이터형은?', '객체 ID (12바이트)', ['날짜', '내장 도큐먼트', '이진 데이터'], 'ObjectId()는 도큐먼트용 12바이트 객체 ID다.', code='{"x" : ObjectId()}', lang=JS)

# ============================== PF: fill 15 ==============================
fill('H-03', 6, 1, 'video 데이터베이스를 선택하세요.', 'use', 'use 명령어로 DB를 선택한다.', code='> ___ video', lang=JS)
fill('H-05', 8, 1, 'movie 도큐먼트를 movies 컬렉션에 저장하세요.', 'insertOne', 'insertOne으로 도큐먼트 하나를 저장한다.', code='> db.movies.___(movie)', lang=JS, ignoreCase=False)
fill('H-06', 8, 2, 'movies 컬렉션의 내용을 보기 좋게 정렬해 출력하세요.', 'pretty', 'find()로 읽고 pretty()로 정렬해 출력한다.', code='> db.movies.find().___()', lang=JS, ignoreCase=False)
fill('H-07', 9, 2, 'movies 컬렉션에서 도큐먼트 하나만 읽으세요.', 'findOne', 'findOne은 단일 도큐먼트를 읽는다.', code='> db.movies.___()', lang=JS, ignoreCase=False)
fill('H-08', 10, 2, '영화 도큐먼트에 reviews 필드를 빈 배열로 추가하세요.', 'updateOne', '갱신은 updateOne(찾는 기준, 갱신 작업)으로 한다.', code=f'> db.movies.___({{title : {SW}}}, {{$set : {{reviews: []}}}})', lang=JS, ignoreCase=False)
fill('H-08', 10, 3, '갱신 연산자를 채우세요.', '$set', '$set으로 필드 값을 설정(추가)한다.', code=f'> db.movies.updateOne({{title : {SW}}}, {{___ : {{reviews: []}}}})', lang=JS)
fill('H-09', 11, 2, '조건에 맞는 영화 도큐먼트 하나를 삭제하세요.', 'deleteOne', 'deleteOne은 필터에 맞는 도큐먼트 하나를 영구 삭제한다.', code=f'> db.movies.___({{title : {SW}}})', lang=JS, ignoreCase=False)
fill('H-09', 11, 2, '빈칸을 채우세요: 조건에 맞는 도큐먼트를 여러 개 한꺼번에 영구 삭제하는 함수는 ___이다.', 'deleteMany', 'deleteOne은 하나, deleteMany는 여러 개를 삭제한다.', lang='text', ignoreCase=False)
fill('H-03', 6, 1, '현재 선택된 데이터베이스를 확인하세요.', 'db', 'db 명령어로 현재 DB를 확인한다.', code='> ___', lang=JS)
fill('H-13', 14, 2, '빈칸을 채우세요: 객체 ID는 도큐먼트용 ___바이트 ID다.', '12', '객체 ID(ObjectId)는 12바이트다.', lang='text')
fill('H-12', 13, 2, '빈칸을 채우세요: 몽고DB 날짜형은 1970년 1월 1일부터 1/___초 단위로 시간을 저장한다.', '1000', '날짜형은 1/1000초(밀리초) 단위다.', lang='text')
fill('H-11', 12, 2, '빈칸을 채우세요: 몽고DB 쉘의 숫자형은 ___비트 부동소수점 수를 기반으로 한다.', '64', '숫자형은 64비트 부동소수점 수 기반이다.', lang='text')
fill('H-12', 13, 2, '빈칸을 채우세요: {"x" : ["a", "b", "c"]}처럼 값의 셋이나 리스트를 표현하는 데이터형은 ___이다.', '배열', '배열은 값의 셋이나 리스트를 표현한다.', acc=['array'], lang='text')
fill('H-13', 14, 3, '빈칸을 채우세요: {"x" : function() { /* ... */ }}처럼 자바스크립트 코드를 포함하는 데이터형은 ___이다.', '코드', '코드형은 도큐먼트에 자바스크립트 코드를 포함한다.', acc=['code'], lang='text')
fill('H-11', 12, 1, '빈칸을 채우세요: 존재하지 않는 필드를 표현할 때 사용하는 데이터형은 ___이다.', 'null', 'null은 존재하지 않는 필드를 표현한다.', acc=['널'], lang='text')

# ============================== O 7 ==============================
order('H-04', 7, 1, '쉘의 CRUD 작업을 교재 순서대로 배열하세요.', ['생성 (insertOne)', '읽기 (find / findOne)', '갱신 (updateOne)', '삭제 (deleteOne / deleteMany)'],
      'CRUD는 생성(Create), 읽기(Read), 갱신(Update), 삭제(Delete)다.', lang='text')
order('H-05', 8, 2, 'video DB의 movies 컬렉션에 영화 도큐먼트를 저장하고 확인하는 명령을 순서대로 배열하세요.',
      ['use video', 'movie = {"title" : "Star Wars: Episode 4 - A New Hope", "director" : "George Lucas", "year" : 1977}', 'db.movies.insertOne(movie)', 'db.movies.find().pretty()'],
      'DB 선택 → 도큐먼트 변수 생성 → insertOne 저장 → find로 확인 순서다.', lang=JS)
order('H-08', 10, 3, '영화 도큐먼트에 reviews 필드를 추가하고 결과를 확인한 뒤 삭제하는 명령을 순서대로 배열하세요.',
      [f'db.movies.updateOne({{title : {SW}}}, {{$set : {{reviews: []}}}})', 'db.movies.find().pretty()', f'db.movies.deleteOne({{title : {SW}}})'],
      '갱신 → 확인 → 삭제 순이다.', lang=JS)
order('H-02', 5, 2, '쉘에서 factorial 함수를 정의하는 코드를 순서대로 배열하세요.', ['function factorial(n) {', 'if (n <= 1) return 1;', 'return n * factorial(n - 1);', '}', 'factorial(5);'],
      '함수 선언 → 종료 조건 → 재귀 호출 → 닫는 중괄호 → 호출 순이다.', lang=JS)
order('H-03', 6, 1, '쉘을 실행해 video DB로 전환하고 확인하는 순서를 배열하세요.', ['cmd에서 mongo 입력 (쉘 실행)', 'db  → test', 'use video  → switched to db video', 'db  → video'],
      '쉘 실행 직후 db는 test이고, use video 후 db는 video다.', lang='text')
order('H-06', 8, 2, 'insertOne으로 저장한 도큐먼트를 확인하기까지의 과정을 순서대로 배열하세요.', ['movie 변수에 도큐먼트를 만든다', 'insertOne으로 movies 컬렉션에 저장한다',
      '몽고DB가 _id에 ObjectId를 자동으로 추가한다', 'find().pretty()로 _id가 포함된 도큐먼트를 확인한다'], '저장 시 _id가 자동 추가되고 find로 확인할 수 있다.', lang='text')
order('H-12', 13, 3, '다음 데이터형을 교재(p.12~14)에 소개된 순서대로 배열하세요.', ['null', '불리언', '숫자', '문자열', '날짜', '정규 표현식', '배열', '내장 도큐먼트', '객체 ID'],
      '교재는 null, 불리언, 숫자(p.12), 문자열, 날짜, 정규 표현식, 배열, 내장 도큐먼트(p.13), 객체 ID, 이진 데이터, 코드(p.14) 순으로 소개한다.', lang='text')

QUESTIONS = B.qs
