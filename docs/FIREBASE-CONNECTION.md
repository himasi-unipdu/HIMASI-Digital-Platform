# Firebase Web App Connection

## Project

- Project ID: `himasi-digital-platform`
- Hosting URL: https://himasi-digital-platform.web.app
- Web App nickname: HIMASI Digital Platform

## Client configuration

The supplied Web App configuration has been placed in:

`public/assets/js/firebase/config.js`

This starter uses browser ES modules from the Firebase CDN because it is a static HTML/CSS/JavaScript project without an npm bundler. Do not paste the Firebase Console's bare `from "firebase/app"` imports into this file; those imports require npm/bundler resolution.

The Firebase Web API key is public client configuration. It is not an Admin SDK secret. Authorization must be enforced with Firestore Security Rules and (later) App Check. Restrict the key to the Firebase APIs used by this application. Never commit service-account JSON, Admin SDK private keys, or other server credentials.

## Services initialized

- Firebase App
- Firebase Authentication client
- Cloud Firestore client

Google Analytics is not initialized yet. The `measurementId` is retained in the config, but Analytics should only be enabled after the organization decides its privacy/measurement requirements.

## What initialization does and does not prove

Opening the site and seeing `[HIMASI] Firebase initialized for project: himasi-digital-platform` in the browser console proves that the browser loaded the Firebase modules and initialized the Firebase App. It does **not** prove that a Firestore database exists, that Authentication providers are enabled, or that Security Rules allow the intended operations.

Before testing data access:

1. Confirm Cloud Firestore Database has been created in Firebase Console.
2. Confirm Email/Password and Google providers are enabled in Authentication.
3. Confirm `himasi-digital-platform.web.app` is listed under Authentication > Settings > Authorized domains (if not already present).
4. Keep the current deny-by-default Firestore Rules until the rules have been reviewed and tested with the Firebase Emulator.
5. Do not enter real participant data until access controls and the private external file-storage provider have been tested.

## Deploy the updated client config

From the project root:

```powershell
firebase use
firebase deploy --only hosting
```

After deployment, open the Hosting URL and inspect the browser developer console. A successful app initialization message is expected. Firestore read/write testing is a separate next step.
