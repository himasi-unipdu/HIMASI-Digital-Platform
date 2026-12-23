import { readFile } from 'node:fs/promises';
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails
} from '@firebase/rules-unit-testing';
import {
  deleteDoc,
  doc,
  getDoc,
  setDoc,
  Timestamp
} from 'firebase/firestore';

const PROJECT_ID = 'demo-himasi-digital-platform';
let testEnv;

before(async () => {
  const rules = await readFile(new URL('../firestore.rules', import.meta.url), 'utf8');
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: { rules }
  });
});

after(async () => {
  await testEnv?.cleanup();
});

beforeEach(async () => {
  await testEnv.clearFirestore();
});

test('pengunjung tanpa login tidak dapat membaca connection test', async () => {
  const db = testEnv.unauthenticatedContext().firestore();
  await assertFails(getDoc(doc(db, 'connection_tests', 'visitor')));
});

test('pengguna login dapat membuat, membaca, dan menghapus test miliknya', async () => {
  const uid = 'participant-a';
  const db = testEnv.authenticatedContext(uid, { email: 'a@example.com' }).firestore();
  const ref = doc(db, 'connection_tests', uid);

  await assertSucceeds(setDoc(ref, {
    uid,
    purpose: 'client-connectivity-check',
    createdAt: Timestamp.now()
  }));

  const snapshot = await assertSucceeds(getDoc(ref));
  assert.equal(snapshot.data().uid, uid);

  await assertSucceeds(setDoc(ref, {
    uid,
    purpose: 'client-connectivity-check',
    createdAt: Timestamp.now()
  }));

  await assertSucceeds(deleteDoc(ref));
});

test('pengguna tidak dapat membaca connection test milik akun lain', async () => {
  const ownerDb = testEnv.authenticatedContext('participant-a', { email: 'a@example.com' }).firestore();
  await setDoc(doc(ownerDb, 'connection_tests', 'participant-a'), {
    uid: 'participant-a',
    purpose: 'client-connectivity-check',
    createdAt: Timestamp.now()
  });

  const otherDb = testEnv.authenticatedContext('participant-b', { email: 'b@example.com' }).firestore();
  await assertFails(getDoc(doc(otherDb, 'connection_tests', 'participant-a')));
});

test('pengguna dapat membuat profil dengan role participant', async () => {
  const uid = 'participant-a';
  const db = testEnv.authenticatedContext(uid, { email: 'a@example.com' }).firestore();

  await assertSucceeds(setDoc(doc(db, 'users', uid), {
    uid,
    displayName: 'Peserta Uji',
    email: 'a@example.com',
    phone: '',
    institution: '',
    educationLevel: '',
    role: 'participant',
    assignedEventIds: [],
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now()
  }));
});

test('pengguna tidak dapat membuat profil dengan role super_admin', async () => {
  const uid = 'attacker';
  const db = testEnv.authenticatedContext(uid, { email: 'attacker@example.com' }).firestore();

  await assertFails(setDoc(doc(db, 'users', uid), {
    uid,
    displayName: 'Tidak Sah',
    email: 'attacker@example.com',
    phone: '',
    institution: '',
    educationLevel: '',
    role: 'super_admin',
    assignedEventIds: [],
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now()
  }));
});

test('pengguna tidak dapat membaca profil peserta lain', async () => {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    await setDoc(doc(context.firestore(), 'users', 'participant-a'), {
      uid: 'participant-a',
      displayName: 'Peserta A',
      email: 'a@example.com',
      role: 'participant',
      assignedEventIds: []
    });
  });

  const otherDb = testEnv.authenticatedContext('participant-b', { email: 'b@example.com' }).firestore();
  await assertFails(getDoc(doc(otherDb, 'users', 'participant-a')));
});
