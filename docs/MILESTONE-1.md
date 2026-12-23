# Milestone 1 — Project Foundation

## Confirmed in the project

- Firebase Project ID: `himasi-digital-platform`.
- Firebase Hosting deployed successfully.
- Hosting URL: https://himasi-digital-platform.web.app
- Firebase CLI project alias selected by the project owner.
- Firebase Web App configuration supplied and inserted into `public/assets/js/firebase/config.js`.
- Firebase App, Authentication client, and Firestore client are initialized through modular browser ES modules.
- Landing page, HITC information page, and registration placeholder are included.
- Authentication service skeleton supports Email/Password and Google.
- External private file-storage adapter remains a placeholder.
- SRS, decision log, and this milestone record are included.

## Still to verify in Firebase Console

- Cloud Firestore Database has been created and its location confirmed.
- Email/Password provider is enabled.
- Google provider is enabled.
- Hosting domain is present in Authentication authorized domains.
- Firestore Rules have been tested in the Emulator before any production deployment.
- The first Super Admin identity is provisioned securely.

## Important distinction

The Firebase Web App configuration only initializes the client SDK. It does not prove that Firestore has been created or that Authentication providers are enabled. The browser console message confirms app initialization only. Data-access testing is a separate task.

## Before accepting real registrations

1. Review and test Firestore Rules with the Emulator.
2. Choose and test an external private file-storage provider for payment proof, Instagram follow proof, and UI/UX team identity PDF.
3. Confirm current competition dates and payment instructions with the committee.
4. Provision Super Admin securely.
5. Perform end-to-end tests with test accounts and synthetic data.

## Deployment

```powershell
firebase use
firebase deploy --only hosting
```

Deploy Firestore Rules only after Emulator tests pass:

```powershell
firebase deploy --only firestore:rules,firestore:indexes
```
