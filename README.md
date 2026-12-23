# HIMASI Digital Platform

Platform web untuk mengelola kompetisi HIMASI. Rilis awal difokuskan pada HITC; dibangun dengan HTML, CSS, Vanilla JavaScript ES Modules, Firebase Hosting, Firebase Authentication, dan Cloud Firestore.

## Teknologi

- HTML5 + CSS3
- Vanilla JavaScript ES Modules
- Firebase Hosting
- Firebase Authentication (Email/Password + Google)
- Cloud Firestore
- Firebase Local Emulator Suite untuk pengujian Security Rules

## Struktur

```text
public/                 Static website served by Firebase Hosting
  assets/css/           Global and auth styles
  assets/js/firebase/   Firebase client initialization
  assets/js/services/   Auth and external file-storage adapters
  assets/js/pages/      Page-specific JavaScript
  auth/                 Login and registration pages
  dev/firebase-check/   Authenticated Firestore diagnostic page
  hitc/                 HITC public pages
  peserta/              Participant area
  admin/                Admin area placeholder
docs/                   SRS, decisions, Firebase guide, milestone notes
tests/                  Firestore Rules unit tests
firebase.json           Firebase Hosting, Firestore and Emulator config
firestore.rules         Firestore Security Rules
firestore.indexes.json  Firestore index configuration
```

## Local preview

```powershell
python -m http.server 5500 --directory public
```

Open `http://localhost:5500`. The `localhost` host may need to be added under Firebase Authentication > Settings > Authorized domains for live Auth testing. For production checks, use the deployed Hosting domain.

## Install test dependencies

Node.js 20+ recommended.

```powershell
npm install
npm run test:rules
```

The Rules test command starts the Firestore Emulator, runs automated authorization tests, and stops the emulator. Ensure Java and Firebase CLI are available.

## Firebase project

The default Firebase project alias is `himasi-digital-platform` in `.firebaserc`.

```powershell
firebase use
firebase projects:list
```

## Deploy

Deploy Hosting:

```powershell
firebase deploy --only hosting
```

Deploy Firestore Rules only after emulator tests pass:

```powershell
firebase deploy --only firestore:rules,firestore:indexes
```

## Connection check

After deploying the latest files and Rules, sign in with a test account and open:

`https://himasi-digital-platform.web.app/dev/firebase-check/`

The diagnostic page verifies the signed-in user's profile read and performs a temporary Firestore create/read/delete operation under `connection_tests/{uid}`. The diagnostic document is deleted after the test.

## Important safeguards

- This is a development foundation, not a production-ready registration system yet.
- Do not enter real participant data until all registration Rules and end-to-end tests pass.
- Do not use `allow read, write: if true;` in Firestore Rules.
- Do not upload identity documents or payment proofs to a public URL.
- External private-file storage provider has not been selected/integrated.
- Do not put service-account keys, private keys, or admin credentials in `public/` or Git.
- Self-service registration can only create `participant` profiles.
- No participant profile photo is requested, based on the event organizer's operational update.
