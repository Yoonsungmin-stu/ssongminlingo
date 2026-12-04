# 자료 5: 11장 보안과 권한 관리 (29쪽)
손글씨 표시: 없음 (p1-29 전체 확인)

p1 목차: 보안 / 권한 관리
p2 맵: DB 보안 — 물리적 환경에 대한 보안(자연 재해 등으로부터 보호), 권한 관리를 통한 보안(객체 권한: 권한 부여 GRANT, 권한 취소 REVOKE / 역할(권한 바구니): 역할 생성 CREATE ROLE, 역할에 대한 권한 부여 GRANT, 역할 부여 GRANT), 운영 관리를 통한 보안(무결성을 통한 보호)
p3 DB 보안의 목표: 조직에서 허가한 사용자만 DB에 접근할 수 있도록 통제하여 보안 유지. 그림 11-1: 물리적 환경에 대한 보안(자연 재해 등으로부터 보호), 권한 관리를 통한 보안(권한이 없는 사용자로부터 보호), 운영 관리를 통한 보안(권한이 있는 사용자로부터 보호)
p4 물리적 환경 보안: 자연 재해처럼 물리적 손실을 발생시키는 위험으로부터 보호. 권한 관리 보안: 접근이 허락된 사용자만 권한 내에서 DB 사용. 계정 발급된 사용자만 접근 통제, 사용자별 사용 범위와 수행 가능한 작업 내용 제한. 운영 관리 보안: 접근 허락된 사용자가 권한 내에서 사용하는 동안 데이터 무결성 유지하도록 제약조건 정의하고 위반하지 않도록 통제
p5 그림 11-2 보안과 무결성 유지 (그림)
p6 권한 관리 개념 — 접근 제어(Access Control): 계정이 발급된 사용자가 로그인에 성공했을 경우에만 DB 접근 허용. 사용자 계정 관리는 데이터베이스 관리자가 담당. 각 사용자는 허용된 권한 내에서만 사용(로그인 성공해도 사용 범위·작업 제한). 보안 데이터 단위는 DB 전체부터 특정 테이블의 특정 행과 열 위치의 특정 데이터 값까지 다양. DB의 모든 객체는 객체를 생성한 사용자만 사용 권한을 가짐. 소유자는 필요에 따라 SQL 문으로 다른 사용자에게 권한 부여·취소 가능
p7 그림 11-3: ①로그인 → ②권한 확인 (사용자1 테이블1 허가, 테이블2 거부 / 사용자2 로그인 거부)
p8 그림 11-4: 객체 권한(권한 부여 GRANT, 권한 취소 REVOKE), 역할(역할 생성 CREATE ROLE, 역할에 대한 권한 부여 GRANT, 역할 부여 GRANT)
p9 CREATE USER 사용자명 IDENTIFIED BY 비밀번호; (새로운 사용자 계정 생성) / DROP USER 사용자명 (계정 삭제)
p10 객체 권한 부여 GRANT: 객체의 소유자가 다른 사용자에게 객체에 대한 사용 권한 부여. GRANT 권한 ON 객체 TO 사용자 [WITH GRANT OPTION]; 주요 권한: INSERT, DELETE, UPDATE, SELECT, REFERENCES. REFERENCES = 외래키 제약조건을 정의할 수 있는 권한. UPDATE나 SELECT는 테이블의 일부 속성에 대한 권한 부여도 가능. 여러 권한 한 번에 부여 가능. 기본적으로 GRANT로 부여 받은 권한은 다른 사용자에게 부여할 수 없음
p11 PUBLIC: 모든 사용자에게 똑같이 부여 시 특정 사용자 대신 PUBLIC. WITH GRANT OPTION: 자신이 부여 받은 권한을 다른 사용자에게도 부여할 수 있도록 함
p12 예제 11-1 GRANT SELECT ON 고객 TO Hong; / 예제 11-2 GRANT INSERT, DELETE ON 고객 TO PUBLIC;
p13 예제 11-3 GRANT UPDATE(등급, 적립금) ON 고객 TO Park; / 예제 11-4 GRANT SELECT ON 고객 TO Lee WITH GRANT OPTION;
p14 시스템 권한: DB 관리자가 부여. DB 관리와 관련된 작업에 대한 권한 — CREATE TABLE, CREATE VIEW 등 DDL 관련. 부여 시 객체 지정 필요 없음. 예제 11-5 GRANT CREATE TABLE TO Song; / 예제 11-6 GRANT CREATE VIEW TO Shin;
p15 객체 권한 취소 REVOKE: 객체 소유자가 다른 사용자에게 부여한 사용 권한 취소. REVOKE 권한 ON 객체 FROM 사용자 CASCADE | RESTRICT; A가 B에게, B가 C에게 같은 권한 부여한 경우 — CASCADE: A가 B뿐 아니라 C가 부여 받은 권한도 연쇄적으로 함께 취소 / RESTRICT: 권한이 취소되는 B가 다른 사용자에게 권한을 부여하지 않은 경우에만 취소
p16 Kim이 Hong에게 부여한 고객 검색 권한 취소 시 Park에게 부여된 검색 권한은? → 선택 가능(CASCADE 또는 RESTRICT). 그림 11-5: Kim: GRANT SELECT ON 고객 TO Hong WITH GRANT OPTION → Hong: GRANT SELECT ON 고객 TO Park
p17 예제 11-7 REVOKE SELECT ON 고객 FROM Hong CASCADE; (Hong이 다른 사용자에게 부여한 검색 권한도 함께 취소) / 예제 11-8 REVOKE SELECT ON 고객 FROM Hong RESTRICT; (Hong이 다른 사용자에게 부여한 적이 없는 경우에만 취소)
p18 시스템 권한 취소: DB 관리자가 부여한 시스템 권한 취소. 특정 객체에 대한 권한 취소가 아니므로 객체 지정 필요 없음. 예제 11-9 REVOKE CREATE TABLE FROM Hong;
p19 권한 목록: 권한 부여에 관한 내용을 기록(어떤 권한을 부여했는지, WITH GRANT OPTION 포함 여부 등). 표11-1 고객 테이블: Kim 소유자 / Hong INSERT/DELETE/SELECT / Park INSERT/DELETE/UPDATE(등급, 적립금) / Lee INSERT/DELETE/SELECT(WITH GRANT OPTION)  (예제 11-1~11-4 결과: INSERT/DELETE는 PUBLIC)
p20 역할(Role): 여러 권한을 그룹으로 묶어 놓은 것, 권한들을 넣어둔 바구니
p21 필요성: Kim이 고객 테이블 검색·삽입·삭제 권한을 Hong, Park, Lee에게 모두 부여하려면 GRANT 9개로 번거로움 → 역할 이용하면 편리
p22 필요성: 여러 사용자에게 동일한 권한들을 부여하고 취소하는 작업을 편리하게 — 여러 권한을 역할에 미리 넣어두고 역할을 부여하면 한 번에 부여, 역할을 취소하면 한 번에 여러 권한 취소. 권한 관리가 쉬워짐 — 역할에 변화(새 권한 추가, 기존 권한 취소)가 생기면 해당 역할을 부여 받은 모든 사용자에게 변화가 그대로 전달
p23 역할 생성: 새로운 역할의 생성은 DB 관리자가 담당. CREATE ROLE 롤이름; 예제 11-10 CREATE ROLE role_1;
p24 역할에 권한 추가: 객체와 관련된 권한을 역할에 추가하는 작업은 객체의 소유자가 담당. GRANT 권한 ON 객체 TO 롤이름; 예제 11-11 GRANT SELECT, INSERT, DELETE ON 고객 TO role_1;
p25 역할 부여: 역할을 사용자에게 부여하는 것은 DB 관리자 담당. GRANT 롤이름 TO 사용자; 예제 11-12 GRANT role_1 TO Hong;
p26 그림 11-8: role_1(SELECT, INSERT, DELETE) → GRANT role_1 TO Hong; / Park; / Lee; 손쉽게 부여, 새 권한 추가도 간편
p27 역할 취소: DB 관리자 담당. REVOKE 롤이름 FROM 사용자; 예제 11-13 REVOKE role_1 FROM Hong;
p28 역할 제거: 제거하면 그 역할을 부여 받은 모든 사용자에 대해 역할에 속해 있던 권한이 모두 취소. DB 관리자 담당. DROP ROLE 롤이름; 예제 11-14 DROP ROLE role_1;
p29 끝
