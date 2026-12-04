CREATE VIEW 우수고객(고객아이디, 고객이름, 나이) AS SELECT 고객아이디, 고객이름, 나이 FROM 고객 WHERE 등급 = 'vip';
CREATE VIEW 업체별제품수(제조업체, 제품수) AS SELECT 제조업체, COUNT(*) FROM 제품 GROUP BY 제조업체;
CREATE VIEW 제품1 AS SELECT 제품번호, 재고량, 제조업체 FROM 제품;
CREATE VIEW 제품2 AS SELECT 제품명, 재고량, 제조업체 FROM 제품;
