import { auth, isFirebaseConfigured } from '../firebase/config.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {
  completeGoogleRedirectSignIn,
  getDashboardPath,
  loginWithEmail,
  loginWithGoogle,
  registerWithEmail,
  requestPasswordReset
} from '../services/auth-service.js';

const page = document.body.dataset.authPage;
const messageNode = document.querySelector('#auth-message');
const registerForm = document.querySelector('#register-form');
const loginForm = document.querySelector('#login-form');
const googleButton = document.querySelector('#google-sign-in');
const resetButton = document.querySelector('#reset-password');

function showMessage(message, kind = 'info') {
  if (!messageNode) return;
  messageNode.textContent = message;
  messageNode.dataset.kind = kind;
}

function readableError(error) {
  const code = error?.code || '';
  const messages = {
    'auth/email-already-in-use': 'Email ini sudah memiliki akun. Silakan masuk.',
    'auth/invalid-email': 'Format email tidak valid.',
    'auth/weak-password': 'Password terlalu lemah. Gunakan minimal 8 karakter.',
    'auth/invalid-credential': 'Email atau password tidak sesuai.',
    'auth/user-disabled': 'Akun ini dinonaktifkan. Hubungi panitia.',
    'auth/popup-closed-by-user': 'Jendela Google ditutup sebelum proses selesai.',
    'auth/popup-blocked': 'Browser memblokir popup. Izinkan popup atau coba lagi.',
    'auth/unauthorized-domain': 'Domain belum diizinkan di Firebase Authentication.',
    'auth/account-exists-with-different-credential': 'Email sudah digunakan dengan metode login lain. Masuk memakai metode awal terlebih dahulu.',
    'permission-denied': 'Akses Firestore ditolak. Periksa Security Rules dan deploy rules yang sudah diuji.',
    'unavailable': 'Layanan sementara tidak tersedia. Periksa koneksi internet lalu coba lagi.'
  };
  return messages[code] || error?.message || 'Terjadi kesalahan. Silakan coba lagi.';
}

function setBusy(button, busy, label) {
  if (!button) return;
  button.disabled = busy;
  if (busy) {
    button.dataset.originalLabel = button.textContent;
    button.textContent = label;
  } else if (button.dataset.originalLabel) {
    button.textContent = button.dataset.originalLabel;
    delete button.dataset.originalLabel;
  }
}

if (!isFirebaseConfigured || !auth) {
  showMessage('Konfigurasi Firebase belum lengkap.', 'error');
  if (registerForm) registerForm.querySelector('button[type="submit"]').disabled = true;
  if (loginForm) loginForm.querySelector('button[type="submit"]').disabled = true;
  if (googleButton) googleButton.disabled = true;
} else {
  onAuthStateChanged(auth, (user) => {
    if (user) showMessage(`Sesi aktif: ${user.email || user.uid}. `, 'info');
  });

  // Complete a Google redirect flow (used on mobile browsers).
  try {
    const redirectedUser = await completeGoogleRedirectSignIn();
    if (redirectedUser) {
      showMessage('Login Google berhasil. Mengarahkan ke dashboard...');
      window.location.assign(await getDashboardPath(redirectedUser));
    }
  } catch (error) {
    showMessage(readableError(error), 'error');
  }
}

registerForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submitButton = registerForm.querySelector('button[type="submit"]');
  const formData = new FormData(registerForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');

  if (password.length < 8) {
    showMessage('Password harus memiliki minimal 8 karakter.', 'error');
    return;
  }

  setBusy(submitButton, true, 'Membuat akun...');
  showMessage('');
  try {
    const user = await registerWithEmail(name, email, password);
    showMessage(`Akun berhasil dibuat untuk ${user.email}. Periksa email untuk verifikasi.`, 'success');
    registerForm.reset();
  } catch (error) {
    showMessage(readableError(error), 'error');
  } finally {
    setBusy(submitButton, false);
  }
});

loginForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submitButton = loginForm.querySelector('button[type="submit"]');
  const formData = new FormData(loginForm);
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');

  setBusy(submitButton, true, 'Memeriksa akun...');
  showMessage('');
  try {
    const user = await loginWithEmail(email, password);
    showMessage('Login berhasil. Mengarahkan ke dashboard...');
    window.location.assign(await getDashboardPath(user));
  } catch (error) {
    showMessage(readableError(error), 'error');
  } finally {
    setBusy(submitButton, false);
  }
});

googleButton?.addEventListener('click', async () => {
  setBusy(googleButton, true, 'Menghubungkan Google...');
  showMessage('');
  try {
    const user = await loginWithGoogle();
    if (user) {
      showMessage('Login Google berhasil. Mengarahkan ke dashboard...');
      window.location.assign(await getDashboardPath(user));
    }
  } catch (error) {
    showMessage(readableError(error), 'error');
    setBusy(googleButton, false);
  }
});

resetButton?.addEventListener('click', async () => {
  const emailInput = loginForm?.querySelector('input[name="email"]');
  const email = String(emailInput?.value || '').trim();
  if (!email) {
    showMessage('Masukkan email terlebih dahulu, lalu klik Lupa password.', 'error');
    emailInput?.focus();
    return;
  }
  setBusy(resetButton, true, 'Mengirim...');
  try {
    await requestPasswordReset(email);
    showMessage('Tautan reset password dikirim jika email terdaftar. Periksa inbox dan folder spam.');
  } catch (error) {
    showMessage(readableError(error), 'error');
  } finally {
    setBusy(resetButton, false);
  }
});
