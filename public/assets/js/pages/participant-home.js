import { auth, db } from '../firebase/config.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { doc, getDoc } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import { logout } from '../services/auth-service.js';

const stateNode = document.querySelector('#participant-state');
const nameNode = document.querySelector('#participant-name');
const emailNode = document.querySelector('#participant-email');
const roleNode = document.querySelector('#participant-role');
const logoutButton = document.querySelector('#logout-button');

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.replace('/auth/login/');
    return;
  }

  emailNode.textContent = user.email || '—';
  nameNode.textContent = user.displayName || '—';
  logoutButton.hidden = false;

  try {
    const snapshot = await getDoc(doc(db, 'users', user.uid));
    if (!snapshot.exists()) {
      stateNode.textContent = 'Akun berhasil login, tetapi profil Firestore belum tersedia.';
      roleNode.textContent = 'Belum tersedia';
      return;
    }
    const profile = snapshot.data();
    nameNode.textContent = profile.displayName || user.displayName || '—';
    roleNode.textContent = profile.role || '—';
    stateNode.textContent = 'Login berhasil. Profil akun berhasil dibaca dari Firestore.';
  } catch (error) {
    stateNode.textContent = `Profil tidak dapat dibaca: ${error.code || error.message}`;
  }
});

logoutButton.addEventListener('click', async () => {
  logoutButton.disabled = true;
  try {
    await logout();
    window.location.replace('/auth/login/');
  } catch (error) {
    stateNode.textContent = `Logout gagal: ${error.code || error.message}`;
    logoutButton.disabled = false;
  }
});
