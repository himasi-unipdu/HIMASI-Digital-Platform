import { app, isFirebaseConfigured } from './firebase/config.js';

const yearNode = document.querySelector('[data-current-year]');
if (yearNode) yearNode.textContent = new Date().getFullYear();

const menuButton = document.querySelector('[data-menu-toggle]');
const mobileNav = document.querySelector('[data-mobile-nav]');

if (menuButton && mobileNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    mobileNav.hidden = isOpen;
  });
}

if (isFirebaseConfigured && app) {
  console.info('[HIMASI] Firebase app is ready. Firestore access must still be tested with Security Rules.');
} else {
  console.warn('[HIMASI] Firebase Web App configuration is incomplete.');
}
