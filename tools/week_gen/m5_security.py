"""자료 5: 11장 보안과 권한 관리 (77문제: MT 28, PF 14, O 0, E 7, C 28)
GRANT/REVOKE/ROLE은 브라우저 DB(SQLite)에 없으므로 code 문제는 모두 grading='text'(정규화 문자열 비교)."""
from itertools import permutations
from qlib import Bank, T

B = Bank('보안')
mcq, tf, predict, fill, essay, code = B.mcq, B.tf, B.predict, B.fill, B.essay, B.code

PLIST = T('권한 목록 (고객 테이블)', ['사용자', '권한'], [['Kim', '소유자'], ['Hong', '?'], ['Park', '?'], ['Lee', '?']])
EX_CODE = 'GRANT SELECT ON 고객 TO Hong;\nGRANT INSERT, DELETE ON 고객 TO PUBLIC;\nGRANT UPDATE(등급, 적립금) ON 고객 TO Park;\nGRANT SELECT ON 고객 TO Lee WITH GRANT OPTION;'
EXAM8 = ('-- Kim(고객 테이블 소유자)\nGRANT SELECT ON 고객 TO Hong WITH GRANT OPTION;\n-- Hong\nGRANT SELECT ON 고객 TO Park;\n-- Hong\nGRANT UPDATE(등급, 적립금) ON 고객 TO Park;\n'
         '-- Kim\nREVOKE SELECT ON 고객 FROM Hong RESTRICT;')


def perms(fmt, items):
    return [fmt.format(', '.join(p)) for p in permutations(items)][1:]


def tcode(c, p, d, prompt, answer, exp, acc=None):
    return code(c, p, d, prompt, answer, exp, grading='text', acc=acc, placeholder='GRANT / REVOKE / CREATE ...')


# ============================== MT 28 ==============================
mcq('G-01', 3, 1, '데이터베이스 보안의 세 가지 유형에 속하지 않는 것은?', '네트워크 속도 향상을 통한 보안', ['물리적 환경에 대한 보안', '권한 관리를 통한 보안', '운영 관리를 통한 보안'],
    '데이터베이스 보안은 물리적 환경, 권한 관리, 운영 관리를 통한 보안으로 나뉜다.')
mcq('G-01', 4, 2, '접근이 허락된 사용자가 권한 내에서 데이터베이스를 사용하는 동안 무결성을 유지하도록 제약조건을 정의하고 통제하는 보안은?', '운영 관리를 통한 보안',
    ['물리적 환경에 대한 보안', '권한 관리를 통한 보안', '암호화를 통한 보안'],
    '운영 관리를 통한 보안은 권한이 있는 사용자로부터 데이터 무결성을 보호한다.')
tf('G-01', 3, 1, '데이터베이스 보안의 목표는 조직에서 허가한 사용자만 데이터베이스에 접근할 수 있도록 통제하는 것이다.', True, '보안의 목표는 허가한 사용자만 접근하도록 통제해 보안을 유지하는 것이다.')
mcq('G-02', 6, 1, '접근 제어(access control)에 대한 설명으로 옳은 것은?', '계정이 발급된 사용자가 로그인에 성공했을 때만 데이터베이스 접근을 허용한다',
    ['모든 사용자가 자유롭게 접근하되 기록만 남긴다', '로그인에 성공하면 모든 테이블을 제한 없이 사용할 수 있다', '물리적 재해로부터 데이터를 보호한다'],
    '접근 제어는 로그인에 성공한 사용자만 접근을 허용하고, 로그인 후에도 허용된 권한 내에서만 사용하게 한다.')
tf('G-02', 6, 1, '데이터베이스의 모든 객체는 기본적으로 그 객체를 생성한 사용자만 사용 권한을 가진다.', True, '객체를 생성한 소유자만 권한을 가지며 SQL 문으로 다른 사용자에게 권한을 부여·취소할 수 있다.')
tf('G-02', 6, 1, '사용자 계정 관리는 데이터베이스 관리자가 담당한다.', True, '사용자 계정 관리는 데이터베이스 관리자의 역할이다.')
mcq('G-03', 9, 1, '새로운 사용자 계정을 생성하는 SQL 문의 형식은?', 'CREATE USER 사용자명 IDENTIFIED BY 비밀번호;', ['CREATE ROLE 사용자명;', 'GRANT USER 사용자명 TO DBA;', 'INSERT USER 사용자명 VALUES (비밀번호);'],
    'CREATE USER ... IDENTIFIED BY로 계정을 만들고 DROP USER로 삭제한다.')
mcq('G-04', 10, 2, 'REFERENCES 권한의 의미는?', '외래키 제약조건을 정의할 수 있는 권한', ['테이블을 검색할 수 있는 권한', '뷰를 만들 수 있는 권한', '권한을 다른 사용자에게 넘길 수 있는 권한'],
    'REFERENCES는 외래키 제약조건을 정의할 수 있는 권한이다.')
mcq('G-04', 10, 1, 'GRANT 문으로 부여할 수 있는 주요 객체 권한이 아닌 것은?', 'CREATE TABLE', ['INSERT', 'SELECT', 'REFERENCES'],
    '주요 객체 권한은 INSERT, DELETE, UPDATE, SELECT, REFERENCES이고 CREATE TABLE은 시스템 권한이다.')
tf('G-04', 10, 2, 'GRANT로 부여 받은 권한은 기본적으로 다른 사용자에게 다시 부여할 수 없다.', True, '부여 받은 권한을 다시 부여하려면 WITH GRANT OPTION으로 받아야 한다.')
mcq('G-05', 11, 1, '모든 사용자에게 똑같이 권한을 부여할 때 사용자 이름 대신 쓰는 키워드는?', 'PUBLIC', ['ALL', 'EVERYONE', 'DBA'],
    '특정 사용자 대신 PUBLIC을 쓰면 모든 사용자에게 권한이 부여된다(예제 11-2).')
mcq('G-05', 11, 2, 'WITH GRANT OPTION의 의미는?', '부여 받은 권한을 다른 사용자에게도 부여할 수 있게 한다', ['권한을 일정 기간 후 자동 취소한다', '권한을 모든 사용자에게 부여한다', '권한 취소 시 연쇄적으로 취소한다'],
    'WITH GRANT OPTION으로 받은 사용자는 그 권한을 다른 사용자에게 다시 부여할 수 있다.')
tf('G-05', 13, 2, 'GRANT SELECT ON 고객 TO Lee WITH GRANT OPTION; 이 실행되면 Lee는 고객 테이블의 검색 권한을 다른 사용자에게 부여할 수 있다.', True,
   'WITH GRANT OPTION으로 권한을 받았으므로 Lee는 검색 권한을 다른 사용자에게 부여할 수 있다(예제 11-4).')
tf('G-06', 10, 1, 'UPDATE와 SELECT 권한은 테이블의 일부 속성에 대해서만 부여할 수도 있다.', True, '예: GRANT UPDATE(등급, 적립금) ON 고객 TO Park;')
mcq('G-06', 13, 2, 'GRANT UPDATE(등급, 적립금) ON 고객 TO Park; 를 받은 Park이 할 수 있는 작업은?', '고객 테이블의 적립금 값을 수정한다',
    ['고객 테이블의 고객이름을 수정한다', '고객 테이블에 새 고객을 삽입한다', '등급 수정 권한을 다른 사용자에게 부여한다'],
    'Park은 등급과 적립금 속성에 대해서만 UPDATE 권한을 받았고 WITH GRANT OPTION이 없다.')
mcq('G-07', 14, 2, '시스템 권한에 대한 설명으로 옳은 것은?', '데이터베이스 관리자가 부여하며 CREATE TABLE처럼 객체를 지정하지 않고 부여한다',
    ['객체의 소유자가 부여하며 ON 절로 객체를 지정한다', 'SELECT, INSERT 같은 데이터 조작 권한이다', 'REVOKE로 취소할 수 없다'],
    '시스템 권한은 DB 관리자가 부여하는 DDL 관련 권한으로 객체 지정이 필요 없다(예제 11-5).')
tf('G-07', 18, 2, '시스템 권한을 취소할 때도 ON 절로 대상 객체를 반드시 지정해야 한다.', False, '시스템 권한은 특정 객체에 대한 권한이 아니므로 취소할 때 객체를 지정하지 않는다(예제 11-9).')
mcq('G-08', 15, 2, 'A가 B에게, B가 C에게 같은 권한을 부여한 상태에서 A가 B의 권한을 CASCADE로 취소하면?', 'B와 C가 받은 권한이 연쇄적으로 함께 취소된다',
    ['B의 권한만 취소되고 C는 유지된다', 'B가 C에게 부여했으므로 취소가 거부된다', 'A의 권한도 함께 취소된다'],
    'CASCADE는 B뿐 아니라 B가 C에게 부여한 권한도 연쇄적으로 취소한다.')
mcq('G-08', 15, 2, 'REVOKE ... RESTRICT; 에서 권한 취소가 수행되는 경우는?', '권한이 취소되는 사용자가 다른 사용자에게 그 권한을 부여하지 않은 경우',
    ['항상 수행된다', '권한이 취소되는 사용자가 다른 사용자에게 권한을 부여한 경우', '모든 사용자의 권한이 동시에 취소되는 경우'],
    'RESTRICT는 취소 대상 사용자가 다른 사용자에게 권한을 부여하지 않았을 때만 취소한다.')
tf('G-08', 17, 2, 'Hong이 Park에게 고객 검색 권한을 부여한 상태에서 REVOKE SELECT ON 고객 FROM Hong RESTRICT; 를 실행하면 Hong의 권한 취소가 거부된다.', True,
   'RESTRICT는 Hong이 다른 사용자에게 권한을 부여한 적이 없을 때만 취소하므로 거부된다.')
mcq('G-08', 16, 3, 'Kim이 Hong에게 GRANT SELECT ON 고객 TO Hong WITH GRANT OPTION; 을, Hong이 Park에게 GRANT SELECT ON 고객 TO Park; 을 실행했다. Kim이 REVOKE SELECT ON 고객 FROM Hong CASCADE; 를 실행한 후 상태는?',
    'Hong과 Park 모두 고객 검색 권한이 없다', ['Hong은 권한이 없고 Park은 권한이 남는다', 'Hong과 Park 모두 권한이 남는다', 'Hong은 권한이 남고 Park만 권한이 없다'],
    'CASCADE이므로 Hong이 Park에게 부여한 검색 권한까지 함께 취소된다(예제 11-7).')
mcq('G-09', 19, 2, '권한 목록에 기록되는 내용으로 옳은 것은?', '어떤 사용자에게 어떤 권한을 부여했는지와 WITH GRANT OPTION 포함 여부',
    ['사용자의 비밀번호', '트랜잭션 로그 레코드', '테이블의 모든 투플 값'],
    '권한 목록은 어떤 권한을 부여했는지, WITH GRANT OPTION 포함 여부 등 권한 부여 내용을 기록한다.')
mcq('G-10', 20, 1, '역할(role)의 정의로 옳은 것은?', '여러 권한을 그룹으로 묶어 놓은 것(권한 바구니)', ['데이터베이스 사용자 계정', '외래키 제약조건의 이름', '테이블의 일부 속성으로 만든 뷰'],
    '역할은 여러 권한을 그룹으로 묶어 놓은 권한 바구니다.')
mcq('G-10', 21, 2, 'Kim이 고객 테이블의 검색·삽입·삭제 권한을 Hong, Park, Lee에게 모두 부여하려 한다. 역할 없이 GRANT 문을 권한별·사용자별로 하나씩 쓰면 몇 개가 필요한가?', '9개',
    ['3개', '1개', '6개'], '권한 3개 × 사용자 3명 = 9개의 GRANT 문이 필요해 번거로우므로 역할을 이용한다.')
tf('G-10', 22, 2, '역할에 새 권한을 추가하면, 그 역할을 부여 받은 모든 사용자에게 변화가 그대로 전달된다.', True, '역할에 생긴 변화는 역할을 부여 받은 모든 사용자에게 그대로 전달되어 권한 관리가 쉬워진다.')
mcq('G-11', 24, 2, '역할에 객체와 관련된 권한을 추가하는 작업을 담당하는 사람은?', '객체의 소유자', ['데이터베이스 관리자만', '역할을 부여 받은 사용자', 'PUBLIC'],
    '역할 생성·부여·취소·제거는 DB 관리자가, 역할에 객체 권한을 추가하는 것은 객체 소유자가 담당한다.')
mcq('G-12', 28, 2, 'DROP ROLE role_1; 을 실행하면?', 'role_1을 부여 받은 모든 사용자에게서 role_1에 속한 권한이 모두 취소된다',
    ['role_1에 속한 권한만 비워지고 사용자에게는 남는다', '고객 테이블이 삭제된다', 'role_1을 부여 받은 사용자 계정이 삭제된다'],
    '역할을 제거하면 그 역할을 부여 받은 모든 사용자에 대해 역할의 권한이 모두 취소된다(예제 11-14).')
tf('G-12', 25, 1, '역할을 사용자에게 부여하는 작업은 데이터베이스 관리자가 담당한다.', True, '역할 부여는 DB 관리자가 GRANT 롤이름 TO 사용자; 로 수행한다.')

# ============================== PF: predict 7 ==============================
predict('G-09', 19, 2, '아래 문장을 모두 실행한 뒤 권한 목록에서 Hong의 권한은?', 'INSERT, DELETE, SELECT', ['SELECT', 'INSERT, DELETE, UPDATE(등급, 적립금)', 'INSERT, DELETE, SELECT(WITH GRANT OPTION)'],
        'Hong은 예제 11-1의 SELECT와 PUBLIC에게 부여된 INSERT, DELETE를 가진다(표 11-1).', code=EX_CODE, lang='sql', tables=[PLIST])
predict('G-09', 19, 2, '아래 문장을 모두 실행한 뒤 권한 목록에서 Park의 권한은?', 'INSERT, DELETE, UPDATE(등급, 적립금)', ['UPDATE(등급, 적립금)', 'INSERT, DELETE, SELECT', 'INSERT, DELETE, UPDATE(등급, 적립금)(WITH GRANT OPTION)'],
        'Park은 PUBLIC의 INSERT, DELETE와 등급·적립금에 대한 UPDATE 권한을 가진다(표 11-1).', code=EX_CODE, lang='sql', tables=[PLIST])
predict('G-08', 16, 3, '아래 문장을 순서대로 실행한 뒤 최종 권한 상태는? (기출 8번)', 'Hong: SELECT(WITH GRANT OPTION) / Park: SELECT',
        ['Hong: 권한 없음 / Park: 권한 없음', 'Hong: SELECT(WITH GRANT OPTION) / Park: SELECT, UPDATE(등급, 적립금)', 'Hong: 권한 없음 / Park: SELECT'],
        'Hong은 UPDATE 권한이 없어 Park에게 UPDATE를 부여할 수 없고, Hong이 Park에게 SELECT를 부여했으므로 RESTRICT 취소는 거부되어 둘 다 권한이 남는다.',
        code=EXAM8, lang='sql')
predict('G-08', 17, 2, 'Kim: GRANT SELECT ON 고객 TO Hong WITH GRANT OPTION; → Hong: GRANT SELECT ON 고객 TO Park; 이후 Kim이 아래 문장을 실행한 결과는?', 'Hong과 Park의 검색 권한이 모두 취소된다',
        ['Hong의 권한만 취소된다', '취소가 거부된다', 'Park의 권한만 취소된다'],
        'CASCADE는 Hong이 다른 사용자에게 부여한 검색 권한도 함께 취소한다(예제 11-7).', code='REVOKE SELECT ON 고객 FROM Hong CASCADE;', lang='sql')
predict('G-12', 28, 2, '아래 문장을 순서대로 실행한 뒤 Hong과 Park의 고객 테이블 권한은?', 'Hong, Park 모두 SELECT·INSERT·DELETE 권한이 없다',
        ['Hong, Park 모두 SELECT·INSERT·DELETE 권한이 남는다', 'Hong만 권한이 남는다', 'Park만 권한이 남는다'],
        '역할을 제거하면 역할을 부여 받은 모든 사용자에게서 역할의 권한이 모두 취소된다.',
        code='CREATE ROLE role_1;\nGRANT SELECT, INSERT, DELETE ON 고객 TO role_1;\nGRANT role_1 TO Hong;\nGRANT role_1 TO Park;\nDROP ROLE role_1;', lang='sql')
predict('G-10', 22, 3, '아래 문장을 순서대로 실행한 뒤 Hong이 고객 테이블에 대해 가진 권한은?', 'SELECT, INSERT, DELETE, UPDATE',
        ['SELECT, INSERT, DELETE', 'UPDATE', '권한 없음'],
        '역할에 새 권한(UPDATE)을 추가하면 역할을 부여 받은 Hong에게 변화가 그대로 전달된다.',
        code='CREATE ROLE role_1;\nGRANT SELECT, INSERT, DELETE ON 고객 TO role_1;\nGRANT role_1 TO Hong;\nGRANT UPDATE ON 고객 TO role_1;', lang='sql')
predict('G-05', 12, 2, 'Kim이 GRANT SELECT ON 고객 TO Hong; 을 실행한 뒤, Hong이 아래 문장을 실행한 결과는?', '실패: Hong은 WITH GRANT OPTION 없이 권한을 받아 다른 사용자에게 부여할 수 없다',
        ['성공: Park이 고객 테이블을 검색할 수 있게 된다', '성공: Park에게 모든 권한이 부여된다', '실패: SELECT 권한은 부여할 수 없는 권한이다'],
        '기본적으로 GRANT로 부여 받은 권한은 다른 사용자에게 부여할 수 없다.', code='GRANT SELECT ON 고객 TO Park;', lang='sql')

# ============================== PF: fill 7 ==============================
fill('G-04', 12, 1, '고객 테이블에 대한 검색 권한을 Hong에게 부여하세요.', 'ON', 'GRANT 권한 ON 객체 TO 사용자; 형식이다(예제 11-1).', code='GRANT SELECT ___ 고객 TO Hong;')
fill('G-08', 17, 1, 'Hong에게 부여한 검색 권한을 연쇄적으로 취소하세요.', 'FROM', 'REVOKE 권한 ON 객체 FROM 사용자 CASCADE | RESTRICT; 형식이다(예제 11-7).', code='REVOKE SELECT ON 고객 ___ Hong CASCADE;')
fill('G-05', 13, 2, 'Lee가 받은 검색 권한을 다른 사용자에게도 부여할 수 있도록 빈칸을 채우세요.', 'GRANT', 'WITH GRANT OPTION을 붙이면 받은 권한을 다시 부여할 수 있다(예제 11-4).', code='GRANT SELECT ON 고객 TO Lee WITH ___ OPTION;')
fill('G-05', 12, 1, '모든 사용자에게 고객 테이블의 삽입·삭제 권한을 부여하세요.', 'PUBLIC', '모든 사용자에게 부여할 때는 PUBLIC을 쓴다(예제 11-2).', code='GRANT INSERT, DELETE ON 고객 TO ___;')
fill('G-11', 23, 1, 'role_1이라는 역할을 생성하세요.', 'ROLE', '역할 생성은 CREATE ROLE 롤이름; 이다(예제 11-10).', code='CREATE ___ role_1;')
fill('G-03', 9, 1, '새 사용자 Kang의 계정을 비밀번호 db1234로 생성하세요.', 'IDENTIFIED', 'CREATE USER 사용자명 IDENTIFIED BY 비밀번호; 형식이다.', code='CREATE USER Kang ___ BY db1234;')
fill('G-08', 17, 2, 'Hong이 다른 사용자에게 검색 권한을 부여한 적이 없는 경우에만 취소되도록 빈칸을 채우세요.', 'RESTRICT', 'RESTRICT는 다른 사용자에게 부여하지 않은 경우에만 취소한다(예제 11-8).',
     code='REVOKE SELECT ON 고객 FROM Hong ___;')

# ============================== E 7 ==============================
essay('G-10', 22, 2, '역할(role)을 사용하는 이유를 설명하세요. (기출 9번)',
      '여러 사용자에게 동일한 권한들을 부여하고 취소하는 작업을 편리하게 하기 위해서다. 여러 권한을 역할에 미리 넣어 두고 역할을 부여하면 한 번에 여러 권한이 부여되고, 역할을 취소하면 한 번에 취소된다. 또 역할에 새 권한을 추가하거나 취소하면 그 역할을 부여 받은 모든 사용자에게 변화가 그대로 전달되므로 권한 관리가 쉬워진다.',
      ['편리|편의', '한 번에', '관리', '전달|모든 사용자'], '역할은 권한 부여·취소의 편의성과 관리 용이성 때문에 사용한다.')
essay('G-08', 16, 3, '아래 문장을 순서대로 실행했을 때 최종 권한 목록(Kim, Hong, Park)을 쓰고 그 이유를 설명하세요. (기출 8번)',
      'Kim: 소유자, Hong: SELECT(WITH GRANT OPTION), Park: SELECT. Hong은 WITH GRANT OPTION으로 검색 권한을 받아 Park에게 SELECT를 부여할 수 있었다. Hong은 UPDATE 권한이 없으므로 Park에게 UPDATE(등급, 적립금)를 부여하는 것은 실패한다. 마지막 REVOKE는 RESTRICT인데 Hong이 Park에게 권한을 부여했으므로 취소가 거부된다.',
      ['소유자', 'WITH GRANT OPTION', 'UPDATE', 'RESTRICT', '거부'], 'RESTRICT는 다른 사용자에게 권한을 부여한 경우 취소가 거부된다.', code=EXAM8, lang='sql')
essay('G-01', 3, 1, '데이터베이스 보안의 세 가지 유형을 각각 무엇으로부터 보호하는지와 함께 설명하세요.',
      '물리적 환경에 대한 보안은 자연 재해처럼 물리적 손실을 발생시키는 위험으로부터 데이터베이스를 보호한다. 권한 관리를 통한 보안은 권한이 없는 사용자로부터 보호하며, 접근이 허락된 사용자만 권한 내에서 사용하게 한다. 운영 관리를 통한 보안은 권한이 있는 사용자로부터 보호하며, 무결성을 유지하도록 제약조건을 정의하고 통제한다.',
      ['물리적|자연 재해', '권한 관리|권한이 없는', '운영 관리|무결성'], '보안은 물리적 환경·권한 관리·운영 관리 보안으로 나뉜다.')
essay('G-08', 15, 2, 'REVOKE 문의 CASCADE와 RESTRICT의 차이를 설명하세요.',
      'A가 B에게, B가 C에게 같은 권한을 부여했을 때, A가 B의 권한을 CASCADE로 취소하면 B뿐 아니라 C가 부여 받은 권한도 연쇄적으로 함께 취소된다. RESTRICT로 취소하면 B가 다른 사용자에게 권한을 부여하지 않은 경우에만 취소되고, 부여한 경우에는 취소가 거부된다.',
      ['연쇄', '함께 취소', '부여하지 않은', '거부'], 'CASCADE는 연쇄 취소, RESTRICT는 조건부 취소다.')
essay('G-07', 14, 2, '객체 권한과 시스템 권한을 비교하여 설명하세요.',
      '객체 권한은 테이블 같은 특정 객체에 대한 INSERT, DELETE, UPDATE, SELECT, REFERENCES 권한으로 객체의 소유자가 GRANT 권한 ON 객체 TO 사용자; 로 부여한다. 시스템 권한은 CREATE TABLE, CREATE VIEW 같은 데이터베이스 관리 작업(DDL 관련)에 대한 권한으로 데이터베이스 관리자가 부여하며, 특정 객체에 대한 권한이 아니므로 객체를 지정하지 않는다.',
      ['소유자', 'ON', '관리자', 'CREATE TABLE', '객체를 지정|객체 지정'], '시스템 권한은 DB 관리자가 객체 지정 없이 부여한다.')
essay('G-02', 6, 1, '권한 관리에서 접근 제어의 개념을 설명하세요.',
      '접근 제어는 계정이 발급된 사용자가 로그인에 성공했을 경우에만 데이터베이스에 접근할 수 있도록 허용하는 것이다. 로그인에 성공하더라도 각 사용자는 허용된 권한 내에서만 데이터베이스를 사용할 수 있으며, 사용자 계정 관리는 데이터베이스 관리자가 담당한다.',
      ['계정', '로그인', '권한 내|허용된 권한', '관리자'], '접근 제어는 로그인과 권한 확인으로 이루어진다.')
essay('G-05', 11, 2, 'PUBLIC과 WITH GRANT OPTION의 의미를 각각 설명하세요.',
      'PUBLIC은 특정 사용자 대신 사용해 모든 사용자에게 똑같은 권한을 부여할 때 쓴다. WITH GRANT OPTION은 권한을 부여 받은 사용자가 그 권한을 다른 사용자에게도 다시 부여할 수 있도록 하는 옵션이다.',
      ['모든 사용자', '다른 사용자', '부여'], 'PUBLIC은 모든 사용자, WITH GRANT OPTION은 재부여 허용이다.')

# ============================== C 28 (텍스트 채점) ==============================
tcode('G-04', 12, 1, '고객 테이블에 대한 검색 권한을 Hong에게 부여하세요.', 'GRANT SELECT ON 고객 TO Hong;', '예제 11-1이다.')
tcode('G-05', 12, 1, '고객 테이블에 대한 삽입과 삭제 권한을 모든 사용자에게 부여하세요.', 'GRANT INSERT, DELETE ON 고객 TO PUBLIC;', '모든 사용자에게는 PUBLIC으로 부여한다(예제 11-2).',
      acc=['GRANT DELETE, INSERT ON 고객 TO PUBLIC;'])
tcode('G-06', 13, 2, '고객 테이블의 등급과 적립금 속성에 대한 수정 권한을 Park에게 부여하세요.', 'GRANT UPDATE(등급, 적립금) ON 고객 TO Park;', '일부 속성에 대한 UPDATE 권한이다(예제 11-3).',
      acc=['GRANT UPDATE(적립금, 등급) ON 고객 TO Park;'])
tcode('G-05', 13, 2, '고객 테이블에 대한 검색 권한을 Lee에게 부여하되, Lee가 그 권한을 다른 사용자에게도 부여할 수 있게 하세요.', 'GRANT SELECT ON 고객 TO Lee WITH GRANT OPTION;', '예제 11-4다.')
tcode('G-07', 14, 1, 'Song에게 테이블을 생성할 수 있는 시스템 권한을 부여하세요.', 'GRANT CREATE TABLE TO Song;', '시스템 권한은 객체를 지정하지 않는다(예제 11-5).')
tcode('G-07', 14, 1, 'Shin에게 뷰를 생성할 수 있는 시스템 권한을 부여하세요.', 'GRANT CREATE VIEW TO Shin;', '예제 11-6이다.')
tcode('G-08', 17, 2, 'Hong에게 부여한 고객 테이블의 검색 권한을 취소하되, Hong이 다른 사용자에게 부여한 검색 권한도 함께 취소하세요.', 'REVOKE SELECT ON 고객 FROM Hong CASCADE;', '연쇄 취소는 CASCADE다(예제 11-7).')
tcode('G-08', 17, 2, 'Hong에게 부여한 고객 테이블의 검색 권한을, Hong이 다른 사용자에게 부여한 적이 없는 경우에만 취소하세요.', 'REVOKE SELECT ON 고객 FROM Hong RESTRICT;', '조건부 취소는 RESTRICT다(예제 11-8).')
tcode('G-07', 18, 2, 'Hong에게 부여된 테이블 생성 시스템 권한을 취소하세요.', 'REVOKE CREATE TABLE FROM Hong;', '시스템 권한 취소는 객체를 지정하지 않는다(예제 11-9).')
tcode('G-11', 23, 1, 'role_1이라는 이름의 역할을 생성하세요.', 'CREATE ROLE role_1;', '예제 11-10이다.')
tcode('G-11', 24, 2, '고객 테이블에 대한 검색, 삽입, 삭제 권한을 role_1 역할에 추가하세요.', 'GRANT SELECT, INSERT, DELETE ON 고객 TO role_1;', '역할에 권한 추가는 GRANT 권한 ON 객체 TO 롤이름; 이다(예제 11-11).',
      acc=perms('GRANT {} ON 고객 TO role_1;', ['SELECT', 'INSERT', 'DELETE']))
tcode('G-12', 25, 1, 'role_1 역할을 Hong에게 부여하세요.', 'GRANT role_1 TO Hong;', '역할 부여는 GRANT 롤이름 TO 사용자; 이다(예제 11-12).')
tcode('G-12', 27, 1, 'Hong에게 부여한 role_1 역할을 취소하세요.', 'REVOKE role_1 FROM Hong;', '역할 취소는 REVOKE 롤이름 FROM 사용자; 이다(예제 11-13).')
tcode('G-12', 28, 1, 'role_1 역할을 제거하세요.', 'DROP ROLE role_1;', '역할을 제거하면 부여 받은 모든 사용자의 해당 권한이 취소된다(예제 11-14).')
tcode('G-03', 9, 1, '비밀번호가 db1234인 새 사용자 Kang의 계정을 생성하세요.', 'CREATE USER Kang IDENTIFIED BY db1234;', 'CREATE USER 사용자명 IDENTIFIED BY 비밀번호; 형식이다.')
tcode('G-03', 9, 1, '사용자 Kang의 계정을 삭제하세요.', 'DROP USER Kang;', '계정 삭제는 DROP USER 사용자명이다.')
tcode('G-05', 11, 1, '제품 테이블에 대한 검색 권한을 모든 사용자에게 부여하세요.', 'GRANT SELECT ON 제품 TO PUBLIC;', '모든 사용자에게는 PUBLIC을 사용한다.')
tcode('G-04', 10, 2, 'Choi가 고객 테이블을 참조하는 외래키 제약조건을 정의할 수 있도록 권한을 부여하세요.', 'GRANT REFERENCES ON 고객 TO Choi;', 'REFERENCES는 외래키 제약조건을 정의할 수 있는 권한이다.')
tcode('G-06', 10, 2, '고객 테이블의 고객아이디와 고객이름 속성에 대한 검색 권한만 Jung에게 부여하세요.', 'GRANT SELECT(고객아이디, 고객이름) ON 고객 TO Jung;', 'SELECT도 일부 속성에 대해 부여할 수 있다.',
      acc=['GRANT SELECT(고객이름, 고객아이디) ON 고객 TO Jung;'])
tcode('G-06', 13, 3, '제품 테이블의 재고량 속성에 대한 수정 권한을 Park에게 부여하되, Park이 이 권한을 다른 사용자에게도 부여할 수 있게 하세요.', 'GRANT UPDATE(재고량) ON 제품 TO Park WITH GRANT OPTION;',
      '속성 단위 UPDATE 권한과 WITH GRANT OPTION을 함께 쓴다.')
tcode('G-05', 16, 2, '고객 테이블의 소유자 Kim이 Hong에게 검색 권한을 부여하되 Hong이 다른 사용자에게도 부여할 수 있게 하는 문장을 쓰세요. (기출 8번)', 'GRANT SELECT ON 고객 TO Hong WITH GRANT OPTION;',
      '그림 11-5에서 Kim이 실행한 문장이다.')
tcode('G-05', 16, 2, 'Kim에게서 WITH GRANT OPTION으로 고객 검색 권한을 받은 Hong이 Park에게 고객 테이블 검색 권한을 부여하는 문장을 쓰세요.', 'GRANT SELECT ON 고객 TO Park;',
      'WITH GRANT OPTION으로 받은 권한은 다른 사용자에게 부여할 수 있다(그림 11-5).')
tcode('G-04', 10, 2, '주문 테이블에 대한 삽입과 수정 권한을 Lee에게 한 번에 부여하세요.', 'GRANT INSERT, UPDATE ON 주문 TO Lee;', '여러 권한을 쉼표로 나열해 한 번에 부여할 수 있다.',
      acc=['GRANT UPDATE, INSERT ON 주문 TO Lee;'])
tcode('G-08', 15, 2, 'Park에게 부여한 고객 테이블의 삭제 권한을, Park이 다른 사용자에게 부여하지 않은 경우에만 취소하세요.', 'REVOKE DELETE ON 고객 FROM Park RESTRICT;', 'RESTRICT를 사용한다.')
tcode('G-11', 24, 3, '역할 role_2를 생성하고, 제품 테이블에 대한 검색과 수정 권한을 role_2에 추가하세요. (두 문장)', 'CREATE ROLE role_2; GRANT SELECT, UPDATE ON 제품 TO role_2;',
      '역할 생성(CREATE ROLE) 후 GRANT로 권한을 추가한다.', acc=['CREATE ROLE role_2; GRANT UPDATE, SELECT ON 제품 TO role_2;'])
tcode('G-10', 22, 2, '이미 여러 사용자에게 부여된 role_1에 고객 테이블의 수정 권한을 추가해, 모든 사용자에게 한 번에 전달되도록 하세요.', 'GRANT UPDATE ON 고객 TO role_1;',
      '역할에 권한을 추가하면 역할을 부여 받은 모든 사용자에게 변화가 전달된다.')
tcode('G-08', 15, 3, 'Lee는 WITH GRANT OPTION으로 받은 고객 검색 권한을 다른 사용자에게 이미 부여했다. Lee의 검색 권한과 Lee가 부여한 권한을 모두 취소하세요.', 'REVOKE SELECT ON 고객 FROM Lee CASCADE;',
      'Lee가 부여한 권한까지 연쇄적으로 취소하려면 CASCADE를 쓴다.')
tcode('G-05', 11, 2, '주문 테이블에 대한 삭제 권한을 Hong에게 부여하되, Hong이 다른 사용자에게도 부여할 수 있게 하세요.', 'GRANT DELETE ON 주문 TO Hong WITH GRANT OPTION;', 'WITH GRANT OPTION을 붙인다.')

QUESTIONS = B.qs
