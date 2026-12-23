import { auth, db } from '../firebase/config.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { doc, getDoc } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import { logout } from '../services/auth-service.js';

const stateNode = document.querySelector('#admin-state');
const emailNode = document.querySelector('#admin-email');
const roleNode = document.querySelector('#admin-role');
const logoutButton = document.querySelector('#logout-button');

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.replace('/auth/login/');
    return;
  }

  emailNode.textContent = user.email || '—';
  logoutButton.hidden = false;

  try {
    const snapshot = await getDoc(doc(db, 'users', user.uid));
    const role = snapshot.exists() ? snapshot.data().role : 'participant';
    roleNode.textContent = role;

    if (!['event_admin', 'super_admin'].includes(role)) {
      stateNode.textContent = 'Akun ini tidak memiliki hak akses panitia. Mengalihkan ke area peserta...';
      window.setTimeout(() => window.location.replace('/peserta/'), 1200);
      return;
    }
    stateNode.textContent = 'Identitas panitia terverifikasi. Modul administrasi masih dalam tahap pengembangan.';
  } catch (error) {
    stateNode.textContent = `Tidak dapat memverifikasi hak akses: ${error.code || error.message}`;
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
