# Target95 Android shell

This repository keeps the Next.js website as the single learning platform and
uses Capacitor as the native Android container. The Android shell points to the
deployed Target95 web origin so existing student accounts, curriculum, quizzes,
and server-side authorization remain centralized.

## Current foundation

- Capacitor configuration: `capacitor.config.ts`
- Android application ID: `com.target95.app`
- Display name: `Target95`
- Remote origin: `https://target95.vercel.app`
- Android-specific scripts:
  - `npm run android:sync`
  - `npm run android:open`
  - `npm run android:build`

## Important implementation notes

1. The Android wrapper is not yet a release-ready native application.
2. Before creating a Play Store release, install the approved Capacitor packages,
   generate the native Android project, and verify the exact Capacitor version.
3. Confirm that the production domain, Firebase Auth authorized domains, OAuth
   redirect behavior, cookies/session endpoints, deep links, file downloads,
   external links, and back navigation work in a physical Android device.
4. Do not put Firebase Admin credentials, service-account JSON, private API
   keys, or other server secrets in the Android bundle.
5. Do not add ad SDKs until consent, age/audience classification, privacy
   disclosures, and Google Play Families policy applicability are reviewed.
6. Keep this work on `feat/target95-android-app-foundation`. Do not merge to
   `main` or deploy production as part of the foundation work.

## Release gate

A signed Android App Bundle (`.aab`) can be considered only after native
project generation, authenticated user-flow QA, content navigation QA,
offline behavior decisions, privacy/data-safety review, and Play Console
requirements are verified.
