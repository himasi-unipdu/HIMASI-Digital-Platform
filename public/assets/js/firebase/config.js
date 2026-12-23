// Firebase Web App config from Firebase Console > Project settings > Your apps.
// Firebase Web API keys are public client identifiers. Protect data with
// Firestore Security Rules and App Check; never put Admin SDK credentials here.

import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

export const firebaseConfig = {
  apiKey: 'AIzaSyBIsyPUqK61Zfsz7S3gDTQHkPjsWjPkc70',
  authDomain: 'himasi-digital-platform.firebaseapp.com',
  projectId: 'himasi-digital-platform',
  storageBucket: 'himasi-digital-platform.firebasestorage.app',
  messagingSenderId: '74233114241',
  appId: '1:74233114241:web:2ccc07da9f54680cd22780',
  measurementId: 'G-P62MFQEW42'
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);

export const app = isFirebaseConfigured
  ? (getApps().length > 0 ? getApp() : initializeApp(firebaseConfig))
  : null;

export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;

// Analytics is intentionally not initialized yet. The measurementId is kept
// in the config so Analytics can be enabled later after privacy review.
if (app) {
  console.info(`[HIMASI] Firebase initialized for project: ${firebaseConfig.projectId}`);
}
