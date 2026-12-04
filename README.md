# A를 가져가야 🅰️

대학 강의 복습용 **하루 한 레슨** 학습 웹앱입니다. XP, 연속 학습일(스트릭), 일일 목표로 매일 조금씩 풀게 만듭니다.

- 순수 HTML / CSS / JavaScript(ES 모듈). npm·번들러·프레임워크 없음
- PWA: 안드로이드 크롬에서 **홈 화면에 추가**, 첫 방문 뒤 **오프라인** 동작 (SQL 실행 포함)
- GitHub Pages에 폴더째 올리면 바로 배포
- 모바일 우선, 드래그 없이 전부 **탭**으로 조작
- 저장: **Firebase 연결됨**(프로젝트 `ssongminlingo`, 개인 Google 계정 소유). 이름+생년월일로 로그인하면 기기 간 동기화·리더보드, "로그인 없이 쓰기"를 고르면 이 기기 localStorage에만 저장됩니다.

## 현재 진행 상태

- **🔥 1주 집중 복습: 700문제 (7일 × 100문제, 하루 = 25문제 × 4세트).** 홈의 WK 챕터에 소단원 28개(`WK.1-1` … `WK.7-4`)가 보입니다. 7일차는 모의고사(세트마다 시험 범위 순서).
- 범위: 7장 SQL 1(161) · 7장 뷰(63) · 9장 정규화(119) · 10장 회복·병행(133) · 11장 보안(77) · NoSQL과 몽고DB(70) · 몽고DB 쉘 p4~14(77). 매일 모든 자료가 섞여 나옵니다.
- 각 날짜 세트 1 시작 전에 **그날의 핵심 개념 노트 1쪽**이 나옵니다. 모든 해설에 교재 쪽 번호 `(p.N)`와 개념 id(`#S1-21` 등)가 붙어 있습니다.
- 문제 원본은 `tools/week_gen/m1_sql1.py` … `m7_shell.py`(파이썬)이고, `data/lessons/chWK-*.js`는 **자동 생성 파일**입니다. 문제를 고치려면:
  ```powershell
  cd tools/week_gen
  py verify.py m1_sql1 m2_view m3_norm m4_recovery m5_security m6_nosql m7_shell   # 자료별 검사 (SQL 정답 실행 포함)
  py build.py                                                                       # 날짜·세트 배정 → data/lessons/chWK-1~7.js, REPORT.md
  ```
  그다음 `service-worker.js`의 `CACHE` 버전을 올리세요. 빌드 보고서는 `tools/week_gen/REPORT.md`.
- 예전 샘플 소단원(`ch1-1`)은 git 태그 `backup-before-reset`에 남아 있습니다.
- 사용자 기록(XP, 스트릭, 최고 점수)은 그대로 둡니다. 커리큘럼에 없는 단원을 가리키는 **오답노트·이어 풀기 기록은 앱을 열 때 자동으로 정리**됩니다.

---

## 1. 로컬에서 실행

```powershell
cd D:\boksup-lingo
python -m http.server 8000
```

브라우저에서 <http://localhost:8000> 을 엽니다.
(Windows에서 `python`이 안 되면 `py -m http.server 8000`)

> `index.html`을 더블클릭(file://)하면 ES 모듈과 서비스 워커가 동작하지 않습니다. 꼭 서버로 여세요.

## 2. GitHub Pages 배포

1. GitHub에서 새 저장소를 만듭니다 (예: `a-lingo`).
2. 이 폴더의 파일 전체를 올립니다 (`index.html`이 저장소 최상위에 오도록).
   ```powershell
   git init
   git add .
   git commit -m "first deploy"
   git branch -M main
   git remote add origin https://github.com/<내아이디>/a-lingo.git
   git push -u origin main
   ```
3. 저장소 **Settings → Pages → Build and deployment**에서 Source를 **Deploy from a branch**, Branch를 **main / (root)**로 저장합니다.
4. 1~2분 뒤 `https://<내아이디>.github.io/a-lingo/` 에서 열립니다. 모든 경로가 상대 경로라 하위 경로에서도 그대로 동작합니다.

### 안드로이드 홈 화면에 추가
크롬으로 배포 주소를 연 뒤 **⋮ 메뉴 → 홈 화면에 추가(앱 설치)**. 한 번 열어 두면 비행기 모드에서도 실행됩니다.

### 업데이트를 배포할 때
`service-worker.js` 맨 위의 `CACHE = 'a-lingo-v5'` 숫자를 올려 주세요. 서비스 워커는 네트워크 우선이라 온라인이면 최신 파일을 받지만, 버전을 올려야 오프라인 캐시도 깔끔하게 교체됩니다.

---

## 3. 폴더 구조

```
index.html              앱 껍데기 + 하단 탭바
manifest.json           PWA 정보 (이름, 아이콘, 색)
service-worker.js       오프라인 캐시 (ASSETS 목록)
css/style.css
js/app.js               해시 라우팅과 화면: #/ (과목 선택) #/s/과목 #/lesson/ID #/wrong/과목 #/review/ID #/stats/과목 #/leaderboard #/login
js/curriculum.js        과목(SUBJECTS) → 챕터 → 소단원. db: WK 챕터 7일 × 4세트 = 28개 / ai: AI 챕터(기말 암기)
                        소단원 id "AI.R1" → data/lessons/chAI-R1.js (file을 주면 그 파일)
js/lessonEngine.js      문제 유형별 렌더링 + 채점
js/lessonRunner.js      레슨 진행 (진행 바, 피드백, 오답 재출제, 이어 풀기 저장)
js/codePractice.js      SQL 작성 문제 실행·채점 (sql.js)
js/sqlSetups.js         SQL 문제용 초기화 스크립트 (setup 키)
js/state.js             진행상황 저장 (localStorage), XP·스트릭·오답노트
js/sync.js              (선택) Firebase 동기화·로그인·리더보드
js/firebaseConfig.js    Firebase 설정 (PASTE_ 자리표시자)
js/ui.js                공통 UI 도우미 (코드 하이라이트, 표, 요약 노트 블록)
data/lessons/           소단원 문제 파일 (chWK-1~7.js: build.py가 생성)
tools/week_gen/         1주 복습 문제 원본(m*.py)·검사(verify.py)·빌드(build.py)·강의 노트(notes/)
vendor/sql-wasm.js      sql.js 1.17.0 (CDN 없이 동작)
vendor/sql-wasm.wasm
icons/                  앱 아이콘 192·512
```

## 4. 앱 동작 요약

| 화면 | 내용 |
|---|---|
| 홈(스킬트리) | 챕터별 소단원을 길처럼 배치. 완료 ★(최고 점수), 진행 중 ▶(이어 풀기), 준비 중 🔒 |
| 요약 노트 | 소단원 시작 전에 핵심 정리를 여러 쪽으로. "요약 노트만 보기"도 가능 |
| 레슨 | 문제 하나씩, 위쪽 진행 바. 정답 **+10 XP**. 틀린 문제는 레슨 끝에 **한 번 더** 출제. 중간에 나가도 이어 풀기 |
| 레슨 완료 | 정답 수(첫 시도 기준), 얻은 XP, 스트릭, 오늘 목표 달성률 |
| 오답노트 | 챕터별로 틀린 문제 모음. "다시 풀기"에서 **맞히면 오답노트에서 빠짐** |
| 통계 | 총 XP, 스트릭(최고 기록), 일일 목표(기본 100 XP, 50/100/150/200 선택) 달성률, 최근 16주 활동 캘린더 |
| 리더보드 | XP 순위 (Firebase 연결 시. 아니면 내 기록만) |

- **스트릭**: XP를 얻은 날이 하루라도 이어지면 +1, 하루 이상 비면 다시 1부터.
- **이어 풀기**: 문제 하나를 확인할 때마다 저장되므로 앱을 닫아도 그 문제 다음부터 이어집니다.

---

## 5. 새 소단원 추가하기

1. `data/lessons/{소단원 id}.js` 파일을 만듭니다 (예: `chWK-1.js`). 예전 샘플을 참고하려면:
   ```powershell
   git restore --source=backup-before-reset data/lessons/ch1-1.js
   ```
   ```powershell
   Move-Item data/lessons/ch1-1.js data/lessons/chWK-1.js
   ```
   (파일 안의 `id: 'ch1-1'`도 `'chWK-1'`로 바꾸세요)
2. `js/curriculum.js`의 `SUBJECTS`에서 과목 → 챕터의 `units`에 소단원을 추가합니다. id `X.Y`는 `data/lessons/chX-Y.js`를 찾습니다.
   ```js
   {
     id: 'WK', hideId: true, title: '1주 집중 복습 (하루 100문제)', icon: '🔥',
     status: 'ready',                       // ← 문제를 넣었으면 'ready'로!
     units: [
       { id: 'chWK-1', title: '1일차', status: 'ready' },
       { id: 'chWK-2', title: '2일차', status: 'locked' },   // 아직 준비 중
     ],
   }
   ```
   - 챕터 `status: 'locked'`이면 안의 소단원도 **전부 "준비 중"**으로 보입니다. 문제를 넣었으면 챕터도 `'ready'`로 바꾸세요.
   - `hideId: true`면 홈의 챕터 머리에 "CHAPTER WK" 대신 `icon`만 보입니다. 챕터 `id`는 숫자(`1`)나 문자(`'WK'`) 모두 됩니다.
3. `service-worker.js`의 `ASSETS`에 `'data/lessons/chWK-1.js'`를 추가하고 `CACHE` 버전을 올립니다. (없는 파일을 적으면 오프라인 설치가 실패하니 실제 있는 파일만)

> 소단원 id나 문제 `id`를 나중에 바꾸면 그 단원의 오답노트·이어 풀기 기록은 자동으로 정리됩니다.

### 소단원 파일 형식

```js
export default {
  id: 'ch1-2',
  title: '집계 함수와 GROUP BY',
  emoji: '📊',            // 선택
  notes: [                 // 요약 노트 (쪽 단위)
    { title: '쪽 제목', blocks: [ /* 아래 블록들 */ ] },
  ],
  questions: [ /* 아래 문제들 */ ],
};
```

### 요약 노트 블록

| type | 필드 | 예 |
|---|---|---|
| `h` | `text` | `{ type: 'h', text: '소제목' }` |
| `p` | `text` | `` { type: 'p', text: '`코드`와 **굵게** 지원' } `` |
| `list` | `items`, `ordered?` | `{ type: 'list', items: ['하나', '둘'] }` |
| `code` | `code`, `lang`, `caption?` | `{ type: 'code', lang: 'sql', code: 'SELECT 1;' }` |
| `table` | `headers`, `rows`, `caption?` | `{ type: 'table', headers: ['A','B'], rows: [[1,2]] }` |
| `tip` | `text` | 파란 강조 박스 💡 |
| `warn` | `text` | 주황 "시험 주의" 박스 ⚠️ |

### 문제 공통 필드

| 필드 | 필수 | 설명 |
|---|---|---|
| `id` | ✔ | 소단원 안에서 고유 (`q1`, `q2`…). **바꾸면 기존 오답노트 항목이 사라집니다** |
| `type` | ✔ | `mcq` `predict` `tf` `fill` `order` `essay` `code` |
| `prompt` | ✔ | 지문. `` `코드` ``, `**굵게**`, 줄바꿈 지원 |
| `code`, `lang` | | 지문 아래 코드 블록 |
| `output` | | 어두운 "실행 결과" 블록 |
| `tables` | | 릴레이션 표 배열 `[{ name, headers, rows }]` (`null`은 NULL로 표시) |
| `choices` | | 보기 (mcq / predict) |
| `answer` | ✔ | 유형별 정답 (아래) |
| `explanation` | ✔ | 채점 후 보여 줄 해설 |
| `concept` | | 개념 태그 (피드백·오답노트에 `#태그`로 표시) |

### 유형별 정답 형식

| type | answer | 기타 |
|---|---|---|
| `mcq` 객관식 | 정답 보기 **인덱스**(0부터) | `choices` |
| `predict` 결과 고르기 | 정답 보기 인덱스 | `choices`는 고정폭 글꼴로 표시, 줄바꿈 `\n` |
| `tf` 참·거짓 | `true` / `false` | |
| `fill` 빈칸 | 문자열, 빈칸이 여러 개면 배열 | `code`(없으면 `prompt`) 안의 `___`(밑줄 3개 이상)가 입력칸이 됨. `acceptableAnswers`로 추가 정답 (빈칸 1개: `['A','B']`, 여러 개: `[['A'],['B','C']]`). SQL(`lang` 생략 시 기본)은 대소문자·공백·끝 `;` 무시. 다른 언어는 `ignoreCase: true`로 켤 수 있음 |
| `order` 줄 순서 | (없음) | `lines`에 **정답 순서**로 저장 → 엔진이 섞어서 표시 |
| `essay` 서술형 | 모범답안 문자열 | `keywords: ['UNKNOWN|알 수 없', 'IS NULL']` — `A|B`는 둘 중 하나만 있어도 인정. 학생이 쓴 답에 들어 있으면 칩이 초록색. 채점은 학생이 직접(⭕/❌) |
| `code` SQL 작성 | 정답 SQL | 아래 참고 |

### `code` (SQL 직접 작성) 문제

```js
{
  id: 'q10', type: 'code',
  prompt: '개발 부서 직원의 이름과 급여를 급여가 높은 순으로 조회하세요.',
  setup: 'company',                    // js/sqlSetups.js의 키
  answer: 'SELECT ename, salary FROM EMP WHERE deptno = 20 ORDER BY salary DESC;',
  blocks: ['SELECT', 'ename,', 'salary', 'FROM', 'EMP', 'WHERE', 'deptno = 20', 'ORDER BY', 'salary', 'DESC;'],
  distractors: ['ASC;', 'HAVING', '*'],
  explanation: '...',
}
```

- 채점할 때마다 **새 메모리 DB**를 만들고 `setup` 스크립트 → 학생 SQL 순서로 실행합니다. 정답 SQL도 같은 방식으로 실행해 **결과 테이블을 비교**합니다.
- 비교 규칙: 열 **개수**와 값이 같아야 함(열 이름·별칭은 무시). 정답 SQL에 `ORDER BY`가 있으면 행 순서까지, 없으면 순서 무시. `orderMatters: true/false`로 직접 지정 가능.
- SQL 문법 오류는 오류 메시지만 보여 주고 **채점하지 않습니다** (고쳐서 다시 확인).
- `check`: INSERT/UPDATE/DELETE 문제처럼 결과가 테이블 상태인 경우, 학생 SQL 실행 뒤 이 SELECT를 돌려 비교합니다. 예: `check: 'SELECT * FROM EMP ORDER BY empno'`
- `blocks` / `distractors`: "🧩 코드블록으로 넣기"에 나올 조각. `blocks`를 생략하면 정답을 공백 기준으로 잘라 씁니다.
- "📋 테이블 보기"는 setup으로 만든 모든 테이블 내용을 보여 줍니다.
- `grading: 'text'`: GRANT·REVOKE·CREATE ROLE·WITH CHECK OPTION처럼 SQLite로 실행할 수 없는 문장은 실행 대신 **정규화한 문장 비교**로 채점합니다(공백·대소문자·따옴표 종류·괄호/쉼표 주변 공백 무시). `acceptableAnswers`에 다른 정답 표현을 넣을 수 있습니다. 실행·테이블 보기 버튼은 숨겨집니다.
- 하루 파일을 세트로 나누기: `curriculum.js`의 소단원에 `file: 'chWK-1', set: 0`을 주면 그 파일의 `sets[0]`을 문제로 쓰고, `notes`는 `set: 0`일 때만 보여 줍니다. 파일 형식은 `{ title, emoji, notes, sets: [[...], [...]] }`.

새 데이터셋은 `js/sqlSetups.js`에 키를 추가하면 됩니다 (SQLite 문법). 지금 있는 키: `sales`(7장 판매 DB: 고객·제품·주문), `sales_view`(판매 DB + 교재 뷰 우수고객·업체별제품수·제품1·제품2), `company`(예전 샘플).

---

## 6. Firebase 설정 (선택: 로그인 · 동기화 · 리더보드)

`js/firebaseConfig.js`의 `apiKey`가 `PASTE_`로 시작하면 Firebase를 쓰지 않고 localStorage만 씁니다. 켜려면:

### ① 프로젝트 만들기
1. <https://console.firebase.google.com> → **프로젝트 추가** → 이름 입력 (Google 애널리틱스는 꺼도 됨).
2. 프로젝트 개요의 **웹(</>) 아이콘** → 앱 닉네임 입력 → **앱 등록** (Firebase Hosting 체크는 안 해도 됨).
3. 화면에 나온 `firebaseConfig` 값들을 `js/firebaseConfig.js`에 붙여 넣습니다.
   ```js
   export const firebaseConfig = {
     apiKey: 'AIza....',
     authDomain: 'my-project.firebaseapp.com',
     projectId: 'my-project',
     storageBucket: 'my-project.appspot.com',
     messagingSenderId: '1234567890',
     appId: '1:1234567890:web:abcdef',
   };
   ```
   > 웹 apiKey는 공개돼도 되는 값입니다(접근 제어는 아래 보안 규칙이 담당).

### ② 익명 로그인 켜기
**빌드 → Authentication → 시작하기 → Sign-in method → 익명(Anonymous) → 사용 설정 → 저장**.
(앱의 "이름+생년월일" 로그인은 계정 구분용이고, 실제 Firestore 접근 권한은 익명 인증으로 받습니다.)

### ③ 승인된 도메인 추가
**Authentication → 설정 → 승인된 도메인**에 `<내아이디>.github.io`를 추가합니다. (`localhost`는 기본 포함)

### ④ Firestore 만들기
**빌드 → Firestore Database → 데이터베이스 만들기** → 위치 `asia-northeast3 (서울)` → **프로덕션 모드**로 시작.

### ⑤ 보안 규칙
Firestore → **규칙** 탭에 아래 내용을 붙여 넣고 **게시**합니다.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // 리더보드용 공개 프로필: 이름, XP, 스트릭만
    match /users/{uid} {
      allow read: if request.auth != null;
      allow create, update: if request.auth != null
        && request.resource.data.keys().hasOnly(['name', 'xp', 'streak', 'updatedAt'])
        && request.resource.data.name is string
        && request.resource.data.name.size() > 0
        && request.resource.data.name.size() <= 20
        && request.resource.data.xp is int
        && request.resource.data.xp >= 0
        && request.resource.data.xp < 10000000
        && request.resource.data.streak is int
        && request.resource.data.updatedAt is int;
      allow delete: if false;
    }

    // 학습 기록 전체 (JSON 문자열). 문서 id를 아는 사람만 읽을 수 있고 목록 조회는 금지
    match /userData/{uid} {
      allow get: if request.auth != null;
      allow list: if false;
      allow create, update: if request.auth != null
        && request.resource.data.keys().hasOnly(['state', 'updatedAt'])
        && request.resource.data.state is string
        && request.resource.data.state.size() < 500000
        && request.resource.data.updatedAt is int;
      allow delete: if false;
    }
  }
}
```

### ⑥ 확인
앱을 새로고침하면 로그인 화면이 나옵니다. 이름과 생년월일을 넣으면 끝. 다른 기기에서 같은 이름·생년월일로 로그인하면 기록이 이어집니다. 첫 로그인 때 기기에 이미 기록이 있으면 서버 기록과 **합칩니다**(XP·최고 점수는 큰 쪽, 오답노트는 합집합).

### 동작 방식과 한계
- 문서 id = `SHA-256(이름|생년월일)` 앞 32자. 비밀번호가 없으므로 **이름과 생년월일을 아는 사람은 그 기록을 볼 수 있습니다.** 친구끼리 쓰는 복습 앱 수준의 보안이며, 민감한 정보는 저장하지 마세요.
- 리더보드는 `users` 컬렉션의 XP 상위 50명을 보여 줍니다(이름 공개).
- 저장할 때마다 1.5초 모아서 업로드합니다. 오프라인이면 기기에 저장해 두었다가 다음 저장이나 온라인 복귀 때 올립니다.
- Firebase SDK(gstatic.com)는 CDN에서 불러오므로 **동기화는 온라인일 때만** 됩니다. 학습 자체는 오프라인에서도 됩니다.

---

## 7. 개발 메모
- 테스트용으로 기록을 지우려면 **통계 → 이 기기의 학습 기록 초기화**.
- 저장 키: `localStorage['agp-state-v1']`.
- sql.js는 1.17.0입니다. 업그레이드하려면 `vendor/`의 두 파일만 교체하세요.
- 아이콘은 `icons/icon-192.png`, `icon-512.png`(maskable 겸용)를 바꾸면 됩니다.
