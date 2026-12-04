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
  const { profile, skipLogin, ...rest } = st; // 로그인 정보는 기기에만
  return rest;
}

async function readRemote(uid) {
  const { db, fs } = await fire();
  const snap = await fs.getDoc(fs.doc(db, 'userData', uid));
  if (!snap.exists()) return null;
  try { return JSON.parse(snap.data().state); } catch { return null; }
}

let pushing = false, pending = false;
async function push() {
  const st = S.getState();
  if (!firebaseEnabled || !st.profile) return;
  if (pushing) { pending = true; return; }
  pushing = true;
  try {
    const { db, fs } = await fire();
    const uid = st.profile.uid;
    await Promise.all([
      fs.setDoc(fs.doc(db, 'users', uid), { name: st.profile.name, xp: st.xp, streak: S.currentStreak(), updatedAt: st.updatedAt }),
      fs.setDoc(fs.doc(db, 'userData', uid), { state: JSON.stringify(payload(st)), updatedAt: st.updatedAt }),
    ]);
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

export async function login(name, birth) {
  const uid = await userIdFor(name, birth);
  const local = S.getState();
  const remote = await readRemote(uid);
  let next;
  if (!remote) next = payload(local);
  else if (local.syncedUid === uid) next = (remote.updatedAt || 0) > (local.updatedAt || 0) ? remote : payload(local);
  else next = local.xp > 0 ? S.mergeStates(payload(local), remote) : remote; // 이 기기에서 처음 로그인
  S.replaceState({ ...next, syncedUid: uid, updatedAt: Math.max(next.updatedAt || 0, Date.now()) }, { remote: false });
  S.getState().profile = { uid, name: name.trim() };
  S.save();
  await push();
}

export async function logout() {
  clearTimeout(timer);
  await push();
  S.resetAll();
}

/** 앱 시작 시: 로그인 상태면 서버의 최신 기록을 받아오고, 이후 저장할 때마다 올린다 */
export async function init() {
  if (!firebaseEnabled) return;
  S.onSave((_, meta) => { if (!meta.remote) schedule(); });
  window.addEventListener('online', schedule);
  const st = S.getState();
  if (!st.profile) return;
  try {
    const remote = await readRemote(st.profile.uid);
    if (remote && (remote.updatedAt || 0) > (st.updatedAt || 0)) {
      S.replaceState({ ...remote, syncedUid: st.profile.uid }, { remote: true });
    } else {
      schedule();
    }
  } catch (e) {
    console.warn('서버 기록을 가져오지 못했어요 (오프라인일 수 있음)', e);
  }
}

export async function fetchLeaderboard(n = 50) {
  const { db, fs } = await fire();
  const q = fs.query(fs.collection(db, 'users'), fs.orderBy('xp', 'desc'), fs.limit(n));
  const snap = await fs.getDocs(q);
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
}
