# Milestone 1 — Project Foundation & Firebase Integration

**Project:** `himasi-digital-platform`  
**Hosting:** https://himasi-digital-platform.web.app  
**Status:** Hosting deployed; client integration prepared; live Firestore access and Auth flows require owner-side testing.

## Confirmed by the project owner

- Firebase Project ID: `himasi-digital-platform`.
- Firebase Hosting deployment completed successfully.
- Firebase Hosting URL: `https://himasi-digital-platform.web.app`.
- Firebase CLI alias: `himasi-digital-platform`.
- Firebase Web App configuration supplied and added to `public/assets/js/firebase/config.js`.
- Owner reports Cloud Firestore database created.
- Owner reports Firebase Authentication enabled.
- The Authentication methods selected for the project are Email/Password and Google; verify both provider toggles in Console before user testing.

## Implemented in this update

- Firebase App, Authentication client, and Firestore client use modular browser ES modules from Firebase CDN.
- Registration and login pages now call Firebase Authentication for Email/Password and Google.
- New account profiles are created under `users/{uid}` with the client-controlled role fixed to `participant`.
- Password reset action is available on the login page.
- Participant page checks the current Auth session and reads the user's own profile from Firestore.
- `/dev/firebase-check/` runs a real authenticated Firestore create/read/delete test against `connection_tests/{uid}` and attempts to clean up the diagnostic document.
- Firestore Rules include a narrow, owner-only rule for the temporary connection test document.
- Local Firestore Emulator configuration and automated baseline Rules tests are included.

## Critical configuration note

The Firebase Web App configuration must match the Firebase Console exactly. The API key in `public/assets/js/firebase/config.js` was checked against the configuration supplied by the owner. If the app reports `auth/api-key-not-valid`, compare the value again with Project settings > Your apps.

The Firebase Hosting default domains (`<project-id>.web.app` and `<project-id>.firebaseapp.com`) are normally authorized automatically. For local development, a `localhost` domain may need to be added manually under Authentication > Settings > Authorized domains. Do not authorize arbitrary domains.

## Required owner-side checks

1. Confirm Email/Password and Google are enabled under Authentication > Sign-in method.
2. Confirm `himasi-digital-platform.web.app` is present under Authentication > Settings > Authorized domains.
3. Run the Firestore Rules unit tests locally before deploying Rules.
4. Deploy the reviewed Rules file to the intended Firebase project.
5. Deploy the updated Hosting files.
6. Test registration/login using test accounts only; then run `/dev/firebase-check/` and verify create/read/delete succeeds.
7. Confirm the diagnostic document is removed from `connection_tests` after the test.

## Local Rules tests

Requirements: Node.js 20+, Firebase CLI, and Java compatible with the Firestore Emulator.

```powershell
npm install
npm run test:rules
```

The tests check:

- Anonymous users cannot access connection-test documents.
- An authenticated user can create/read/delete only their own diagnostic document.
- A user cannot read another user's diagnostic document.
- A user can create their own `participant` profile.
- A user cannot assign themselves `super_admin`.
- A user cannot read another participant's profile.

Only after the tests pass:

```powershell
firebase use himasi-digital-platform
firebase deploy --only firestore:rules,firestore:indexes
```

## Hosting deployment

```powershell
firebase use himasi-digital-platform
firebase deploy --only hosting
```

## Live integration test

1. Open `/auth/register/` on the deployed Hosting domain and create a test account with Email/Password.
2. Confirm the account appears in Authentication > Users.
3. Confirm a corresponding `users/{uid}` profile exists in Firestore with `role: participant`.
4. Log out and log in at `/auth/login/`.
5. Open `/dev/firebase-check/` while signed in and click **Jalankan tes Firestore**.
6. Confirm all checks pass and the test document is cleaned up.
7. Test Google login separately after confirming Google provider and authorized domain settings.

## Not yet production-ready

- Registration form and submission workflow are not enabled.
- External private file-storage provider has not been selected/integrated.
- Event Admin provisioning and Super Admin provisioning must be controlled securely.
- Existing event/competition/registration Rules still need fuller test coverage before accepting real registrations.
- No real participant data, identity scans, or payment proofs should be entered yet.
