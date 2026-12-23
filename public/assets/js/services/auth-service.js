import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  updateProfile
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import { auth, db, isFirebaseConfigured } from '../firebase/config.js';

function ensureConfigured() {
  if (!isFirebaseConfigured || !auth || !db) {
    throw new Error('Firebase belum dikonfigurasi. Lengkapi firebaseConfig terlebih dahulu.');
  }
}

async function ensureParticipantProfile(user) {
  const profileRef = doc(db, 'users', user.uid);
  const profileSnapshot = await getDoc(profileRef);

  if (!profileSnapshot.exists()) {
    await setDoc(profileRef, {
      uid: user.uid,
      displayName: user.displayName || '',
      email: user.email || '',
      phone: '',
      institution: '',
      educationLevel: '',
      role: 'participant',
      assignedEventIds: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  }
}

export async function registerWithEmail(name, email, password) {
  ensureConfigured();
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(credential.user, { displayName: name.trim() });
  await ensureParticipantProfile(credential.user);
  await sendEmailVerification(credential.user);
  return credential.user;
}

export async function loginWithEmail(email, password) {
  ensureConfigured();
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  await ensureParticipantProfile(credential.user);
  return credential.user;
}

export async function loginWithGoogle() {
  ensureConfigured();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  // Redirect is generally more reliable on mobile; popup is convenient on desktop.
  const isMobile = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  if (isMobile) {
    await signInWithRedirect(auth, provider);
    return null; // Browser navigates away; handle result on the next page load.
  }

  const credential = await signInWithPopup(auth, provider);
  await ensureParticipantProfile(credential.user);
  return credential.user;
}

export async function completeGoogleRedirectSignIn() {
  ensureConfigured();
  const credential = await getRedirectResult(auth);
  if (!credential?.user) return null;
  await ensureParticipantProfile(credential.user);
  return credential.user;
}

export async function requestPasswordReset(email) {
  ensureConfigured();
  await sendPasswordResetEmail(auth, email.trim());
}

export async function logout() {
  ensureConfigured();
  await signOut(auth);
}


export async function getDashboardPath(user) {
  ensureConfigured();
  await ensureParticipantProfile(user);
  const snapshot = await getDoc(doc(db, 'users', user.uid));
  const role = snapshot.exists() ? snapshot.data().role : 'participant';
  return role === 'super_admin' || role === 'event_admin' ? '/admin/' : '/peserta/';
}
