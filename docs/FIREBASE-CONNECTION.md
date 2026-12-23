# Firebase Connection & Verification

## Project

- Project ID: `himasi-digital-platform`
- Hosting: https://himasi-digital-platform.web.app
- Web App nickname: HIMASI Digital Platform
- Owner-confirmed status: Firestore created; Authentication enabled.

## Client SDK

The client is initialized in `public/assets/js/firebase/config.js` using Firebase modular browser ES modules from `https://www.gstatic.com/firebasejs/13.5.1/`. This CDN method suits the current static HTML/CSS/JavaScript project. Firebase recommends npm and a module bundler for most production applications, but CDN modules are supported for projects that intentionally use browser modules. See https://firebase.google.com/docs/web/alt-setup.

The Web App configuration is public client configuration, not an Admin SDK credential. Enforce authorization with Firestore Security Rules. Never put service-account JSON, Admin SDK private keys, or privileged credentials in `public/` or Git.

## Authentication

Implemented flows:

- Email/Password registration.
- Email/Password login.
- Google popup on desktop and redirect on mobile.
- Google redirect result handling.
- Password reset email.
- Automatic `users/{uid}` participant profile creation after sign-in when a profile does not yet exist.

New self-service accounts always request `role: participant`. Admin roles must never be assignable by client-side registration.

Check Authentication > Sign-in method to confirm Email/Password and Google are enabled. Check Authentication > Settings > Authorized domains. Firebase's default Hosting domains are automatically authorized; `localhost` is not automatically authorized for projects created after April 28, 2025. Reference: https://firebase.google.com/docs/auth/faq-and-troubleshooting#locate-project.

## Firestore diagnostic

Open:

`https://himasi-digital-platform.web.app/dev/firebase-check/`

Sign in first, then run the Firestore test. The test:

1. Reads the signed-in user's own profile.
2. Deletes any leftover `connection_tests/{uid}` diagnostic document.
3. Creates a temporary document containing only the caller UID, a fixed purpose string, and timestamp.
4. Reads it back and checks the UID.
5. Deletes it.

The new Rules match allows only the authenticated owner to create/read/delete this exact diagnostic record. It does not grant access to other users' test documents.

## Security Rules test suite

Run locally:

```powershell
npm install
npm run test:rules
```

The automated suite uses the Firestore Emulator and `@firebase/rules-unit-testing`. Firebase recommends emulator-based Rules tests to verify both allowed and denied operations before deployment. See https://firebase.google.com/docs/firestore/security/test-rules-emulator.

Deploy Rules only after tests pass:

```powershell
firebase use himasi-digital-platform
firebase deploy --only firestore:rules,firestore:indexes
```

## Hosting deployment

```powershell
firebase use himasi-digital-platform
firebase deploy --only hosting
```

## Troubleshooting

| Error | Likely cause | Action |
|---|---|---|
| `auth/unauthorized-domain` | Current host isn't authorized | Add the exact host under Authentication > Settings > Authorized domains. |
| `auth/operation-not-allowed` | Provider is disabled | Enable Email/Password or Google under Sign-in method. |
| `auth/api-key-not-valid` | Web config doesn't match the Firebase project or API key restrictions block it | Re-copy the Web App config from Project settings and check API restrictions. |
| `permission-denied` | Deployed Firestore Rules do not include the required access or a rule condition fails | Run Rules tests, inspect Firebase Rules logs, then deploy the tested Rules file. |
| `unavailable` | Network/service connectivity issue | Check internet, browser extensions, and Firebase service status. |

## Safety

Use test accounts and synthetic values only during this milestone. Do not accept real HITC registration data until the full registration Rules, external private-file provider, admin provisioning, and end-to-end workflow have been tested.
