import { app, auth, db, isFirebaseConfigured, firebaseConfig } from '../firebase/config.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import { logout } from '../services/auth-service.js';

const authState = document.querySelector('#auth-state');
const appResult = document.querySelector('#app-result');
const authResult = document.querySelector('#auth-result');
const firestoreResult = document.querySelector('#firestore-result');
const profileResult = document.querySelector('#profile-result');
const testMessage = document.querySelector('#test-message');
const runButton = document.querySelector('#run-test');
const logoutButton = document.querySelector('#logout');
let currentUser = null;

function setResult(node, message, state = 'neutral') {
  node.textContent = message;
  node.style.color = state === 'ok' ? '#56d6a0' : state === 'error' ? '#ff9b9b' : 'var(--muted)';
}

function explainError(error) {
  if (error?.code === 'permission-denied') {
    return 'PERMISSION_DENIED: Firestore Rules belum mengizinkan operasi ini. Pastikan rules terbaru sudah diuji dan dideploy.';
  }
  if (error?.code === 'unavailable') return 'Firestore tidak tersedia. Periksa koneksi internet atau status layanan Firebase.';
  if (error?.code === 'unauthenticated') return 'Sesi login tidak ditemukan. Masuk ulang terlebih dahulu.';
  return `${error?.code || 'error'}: ${error?.message || 'Kesalahan tidak diketahui.'}`;
}

if (isFirebaseConfigured && app && auth && db) {
  setResult(appResult, `OK — project ${firebaseConfig.projectId}`, 'ok');
} else {
  setResult(appResult, 'Gagal — periksa konfigurasi Web App.', 'error');
  runButton.disabled = true;
}

if (!auth) {
  authState.textContent = 'Firebase Authentication belum siap. Periksa konfigurasi aplikasi.';
  setResult(authResult, 'Gagal inisialisasi.', 'error');
} else onAuthStateChanged(auth, (user) => {
  currentUser = user;
  if (user) {
    authState.textContent = `Login sebagai ${user.email || user.uid}`;
    setResult(authResult, `OK — UID ${user.uid}`, 'ok');
    runButton.disabled = false;
    logoutButton.hidden = false;
  } else {
    authState.textContent = 'Belum login. Silakan masuk memakai akun uji.';
    setResult(authResult, 'Belum login.', 'error');
    runButton.disabled = true;
    logoutButton.hidden = true;
  }
});

runButton.addEventListener('click', async () => {
  if (!currentUser) return;
  runButton.disabled = true;
  runButton.textContent = 'Menjalankan tes...';
  setResult(firestoreResult, 'Sedang menguji...', 'neutral');
  setResult(profileResult, 'Sedang membaca profil...', 'neutral');
  testMessage.textContent = '';

  const profileRef = doc(db, 'users', currentUser.uid);
  const testRef = doc(db, 'connection_tests', currentUser.uid);
  let writeCompleted = false;

  try {
    const profileSnapshot = await getDoc(profileRef);
    if (profileSnapshot.exists()) {
      setResult(profileResult, 'OK — profil akun dapat dibaca.', 'ok');
    } else {
      setResult(profileResult, 'Profil belum ditemukan. Login melalui halaman autentikasi agar profil dibuat.', 'error');
    }

    // A previous leftover record can be safely replaced: Rules permit the
    // owner to update only this narrow diagnostic document.
    await setDoc(testRef, {
      uid: currentUser.uid,
      purpose: 'client-connectivity-check',
      createdAt: serverTimestamp()
    });
    writeCompleted = true;

    const testSnapshot = await getDoc(testRef);
    if (!testSnapshot.exists() || testSnapshot.data().uid !== currentUser.uid) {
      throw new Error('Dokumen uji tidak dapat dibaca kembali dengan nilai yang diharapkan.');
    }

    await deleteDoc(testRef);
    writeCompleted = false;
    setResult(firestoreResult, 'BERHASIL — create, read, dan delete berjalan. Dokumen tes sudah dibersihkan.', 'ok');
    testMessage.textContent = 'Firebase Authentication dan akses dasar Cloud Firestore berhasil diuji untuk akun ini.';
  } catch (error) {
    setResult(firestoreResult, explainError(error), 'error');
    testMessage.textContent = 'Tes belum lulus. Jangan masukkan data peserta sungguhan sebelum penyebabnya diperbaiki.';
    console.error('[HIMASI] Firestore diagnostic failed:', error);
  } finally {
    if (writeCompleted) {
      try { await deleteDoc(testRef); } catch (cleanupError) {
        console.error('[HIMASI] Gagal membersihkan dokumen tes:', cleanupError);
      }
    }
    runButton.disabled = !currentUser;
    runButton.textContent = 'Jalankan tes Firestore';
  }
});

logoutButton.addEventListener('click', async () => {
  logoutButton.disabled = true;
  try {
    await logout();
    window.location.assign('/auth/login/');
  } catch (error) {
    testMessage.textContent = explainError(error);
    logoutButton.disabled = false;
  }
});
