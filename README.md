# HIMASI Digital Platform

Platform web untuk mengelola kompetisi HIMASI. Rilis awal difokuskan pada HITC; dibangun dengan HTML, CSS, Vanilla JavaScript ES Modules, Firebase Hosting, Firebase Authentication, dan Cloud Firestore.

## Struktur

```text
public/                 Static website served by Firebase Hosting
  assets/css/           Global styles
  assets/js/firebase/   Firebase client initialization
  assets/js/services/   Auth and file-storage adapters
  hitc/                 HITC public pages
  auth/                 Login and registration pages
  admin/                Admin area placeholder
  peserta/              Participant area placeholder
docs/                   SRS, decisions, Milestone 1 instructions
firebase.json           Firebase Hosting configuration
firestore.rules         Baseline Firestore Security Rules
firestore.indexes.json  Firestore index configuration
```

## Local preview

Untuk preview lokal, jalankan dari root project (membutuhkan Python):

```bash
python -m http.server 5500 --directory public
```

Lalu buka `http://localhost:5500`. Alternatifnya gunakan VS Code Live Server. Untuk Firebase Hosting Emulator, install Firebase CLI dan jalankan:

```bash
firebase emulators:start --only hosting
```

## Connect Firebase

See [`docs/MILESTONE-1.md`](docs/MILESTONE-1.md). Replace placeholder values in `public/assets/js/firebase/config.js` with the web app config from Firebase Console, then select the Firebase project with `firebase use --add`.

## Deploy

```bash
firebase deploy --only hosting
```

Setelah membuat Firestore, uji Firestore Rules dengan Emulator terlebih dahulu. Deploy Rules hanya setelah pengujian lulus:

```bash
firebase deploy --only firestore:rules,firestore:indexes
```

## Important safeguards

- This is a starter foundation, not a production-ready registration system yet.
- The included Firestore Rules are a baseline draft and have not yet been validated in the Firebase Emulator.
- The registration route is intentionally a placeholder; it must not accept real participant data until auth, Firestore Rules, and the external private file provider have been configured and tested.
- Do not use `allow read, write: if true;` in Firestore Rules.
- Do not upload identity documents or payment proofs to a public URL.
- Do not put service-account keys, private keys, or admin credentials in `public/` or Git.
- No participant profile photo is requested, based on the event organizer's operational update.

## Current status

Milestone 1 starter files are prepared. Firebase project creation, Firebase web app registration, project linking, and deployment require the organization's Firebase account and are not yet completed.
