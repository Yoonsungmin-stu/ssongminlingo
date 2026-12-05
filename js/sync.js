// (선택) Firebase Firestore 동기화: 이름+생년월일 로그인, 기기 간 동기화, 리더보드.
// firebaseConfig.js가 비어 있으면(PASTE_) 아무것도 하지 않는다 → localStorage만 사용.
import { firebaseConfig } from './firebaseConfig.js';
import * as S from './state.js';

const SDK = 'https://www.gstatic.com/firebasejs/10.12.2';
export const firebaseEnabled = !!firebaseConfig && !String(firebaseConfig.apiKey || '').startsWith('PASTE_');

let fb = null;
async function fire() {
  if (fb) return fb;
  const [{ initializeApp }, auth, fs] = await Promise.all([
    import(`${SDK}/firebase-app.js`),
    import(`${SDK}/firebase-auth.js`),
    import(`${SDK}/firebase-firestore.js`),
  ]);
  const app = initializeApp(firebaseConfig);
  const a = auth.getAuth(app);
  if (!a.currentUser) await auth.signInAnonymously(a); // 보안 규칙의 request.auth != null 용
  fb = { db: fs.getFirestore(app), fs };
  return fb;
}

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
export async function userIdFor(name, birth) {
  return (await sha256(`${name.trim().normalize('NFC')}|${birth}`)).slice(0, 32);
}

function payload(st) {
  const { profile, skipLogin, dev, ...rest } = st; // 로그인 정보·기기 id는 기기에만
  return rest;
}

async function readRemote(uid) {
  const { db, fs } = await fire();
  const snap = await fs.getDoc(fs.doc(db, 'userData', uid));
  if (!snap.exists()) return null;
  try { return JSON.parse(snap.data().state); } catch { return null; }
}

/** 받은 기록을 지금 기기 기록과 합쳐 반영 (덮어쓰지 않음). 반영하는 동안 생긴 기기 쪽 변경도 지켜진다. */
function absorb(remote, uid) {
  const local = payload(S.getState());
  const merged = S.mergeStates(local, remote);
  if (!S.sameContent(merged, S.mergeStates(local, local))) {
    S.replaceState({ ...merged, syncedUid: uid }, { remote: true });
  }
}

// 서버에 올릴 때도 트랜잭션 안에서 서버 기록을 읽어 합친 뒤 쓴다.
// 그래서 오래 열어 둔 탭이나 기록이 빈 기기가 다른 기기의 기록을 지울 수 없다.
let pushing = false, pending = false;
async function push({ overwrite = false } = {}) {
  const st = S.getState();
  if (!firebaseEnabled || !st.profile) return;
  if (pushing) { pending = true; return; }
  pushing = true;
  try {
    const { db, fs } = await fire();
    const uid = st.profile.uid;
    const ref = fs.doc(db, 'userData', uid);
    let merged = null;
    await fs.runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      let remote = null;
      if (snap.exists()) { try { remote = JSON.parse(snap.data().state); } catch { remote = null; } }
      const local = payload(S.getState());
      merged = remote && !overwrite ? S.mergeStates(local, remote) : local;
      tx.set(ref, { state: JSON.stringify(merged), updatedAt: merged.updatedAt || Date.now() });
    });
    absorb(merged, uid);
    const now = S.getState();
    await fs.setDoc(fs.doc(db, 'users', uid), { name: st.profile.name, xp: now.xp, streak: S.currentStreak(), updatedAt: now.updatedAt });
  } catch (e) {
    console.warn('동기화 실패 (나중에 다시 시도)', e);
  } finally {
    pushing = false;
    if (pending) { pending = false; schedule(); }
  }
}

let timer = null;
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(push, 1500);
}

/** 서버 기록을 받아 합친다. 기기에만 있는 내용이 있으면 서버에도 올린다. */
async function pull() {
  const st = S.getState();
  if (!firebaseEnabled || !st.profile) return;
  try {
    const uid = st.profile.uid;
    const remote = await readRemote(uid);
    if (!remote) { schedule(); return; }
    absorb(remote, uid);
    if (!S.sameContent(S.mergeStates(payload(S.getState()), remote), S.mergeStates(remote, remote))) schedule();
  } catch (e) {
    console.warn('서버 기록을 가져오지 못했어요 (오프라인일 수 있음)', e);
  }
}

export async function login(name, birth) {
  const uid = await userIdFor(name, birth);
  const local = payload(S.getState());
  const remote = await readRemote(uid);
  const next = remote ? S.mergeStates(local, remote) : local;
  S.replaceState({ ...next, syncedUid: uid }, { remote: false });
  S.getState().profile = { uid, name: name.trim() };
  S.save();
  await push();
}

export async function logout() {
  clearTimeout(timer);
  await push();
  S.resetAll();
}

/** 학습 기록 초기화: 로그인 중이면 서버 기록도 지금(빈) 기록으로 바꾼다 */
export async function overwriteRemote() {
  clearTimeout(timer);
  await push({ overwrite: true });
}

/** 앱 시작 시와 앱으로 돌아올 때마다 서버 기록과 합치고, 이후 저장할 때마다 올린다 */
export async function init() {
  if (!firebaseEnabled) return;
  S.onSave((_, meta) => { if (!meta.remote) schedule(); });
  window.addEventListener('online', schedule);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pull(); });
  await pull();
}

export async function fetchLeaderboard(n = 50) {
  const { db, fs } = await fire();
  const q = fs.query(fs.collection(db, 'users'), fs.orderBy('xp', 'desc'), fs.limit(n));
  const snap = await fs.getDocs(q);
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
}
