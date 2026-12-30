# Target95 Android shell

Target95 uses Next.js as its learning platform and Capacitor as the Android
container. The Android application currently opens the deployed Target95 web
origin; it does not yet bundle the Next.js application or support offline-first
native operation.

## Current foundation

- Capacitor configuration: `capacitor.config.ts`
- Android application ID: `com.target95.app`
- Display name: `Target95`
- Remote origin: `https://target95.vercel.app`
- Local `public/error.html`: configured through Capacitor `server.errorPath` and loaded when the remote origin fails; it is a connection-only fallback, not a bundled copy of the Target95 website.
- Capacitor packages: `@capacitor/core`, `@capacitor/android`, and
  `@capacitor/cli`, all pinned to `8.7.1`
- Node.js minimum: `22`
- Commands:
  - `npm run android:sync`
  - `npm run android:open`
  - `npm run android:build`
  - `npm run android:generate`
  - `npm run android:check`
  - `npm run android:build:debug`
  - `npm run android:check:all`

## Architecture and constraints

The app shares the existing Target95 website, Firebase authentication, content,
and backend. It does not establish a separate authentication boundary.
Unauthenticated users are routed to the existing `/login` flow; email
verification and existing server authorization remain authoritative.

The Capacitor `server.url` configuration loads the live Target95 web origin.
The local `public/error.html` is selected through `server.errorPath` when the
remote origin cannot load; it does not provide lessons, authentication or
offline-first operation.
Before a Play Store release, decide and implement the production packaging model:

1. Keep a remote origin only if the Play policy review and app functionality
   qualify for an acceptable web-wrapper app.
2. Do not enable Next.js static export without a separate compatibility project:
   the current app uses request-time Proxy, cookies, redirects and response
   headers that static export does not support. Preserve the server-backed app
   unless those features are deliberately redesigned and fully tested.
3. If remote content remains necessary, define an explicit trusted-origin,
   network-failure, versioning, and fallback strategy.

## Required native generation and QA

The native Gradle project has been generated with the pinned Capacitor 8 CLI and
committed to this Android feature branch. The first complete hosted native
validation passed: Capacitor sync/doctor, Gradle lint, Android unit tests and
debug APK assembly. Newer manifest/network/FileProvider hardening changes are
being revalidated in CI.

The verified generated Gradle defaults are `minSdkVersion = 24`,
`compileSdkVersion = 36`, and `targetSdkVersion = 36`. Recheck these values
whenever the Android platform template is regenerated.

The launcher icon now follows Target95's existing target/bullseye brand cue
(blue field, white/red target and yellow arrow) in adaptive and legacy vector
resources. The generated splash bitmap set still needs its final branded design
and visual review before a store release.

1. Run `npm run android:sync`, `npm run android:check`,
   `npm run android:check:all`, and the debug APK build after every native change.
2. The Android Native Validation workflow now includes an API 36 emulator
   install/launch smoke test and uploads screenshot/logcat diagnostics. Review
   the first successful run before treating emulator smoke coverage as complete.
3. Validate login, registration, email verification, Google OAuth, session
   persistence, deep links, downloads, external links, and Android back behavior
   on the emulator and a physical Android device.
4. Validate offline/network failure behavior. The current remote-origin mode
   cannot be described as offline-first.
5. Review app identity, launcher icon and splash screen, privacy policy, Data
   Safety, audience/age classification, consent, and applicable Google Play policies.

## Security

- Do not put Firebase Admin credentials, service-account JSON, private API keys,
  or other server secrets in the Android bundle.
- Request only the Android `INTERNET` permission; do not add storage, location, camera, contacts or notification permissions without a reviewed feature requirement.
- Disable Android app-data backup and device transfer for this account-based remote app; student data remains server-side.
- Explicitly block cleartext network traffic in both Capacitor and Android Network Security Config.
- Keep the FileProvider limited to app-specific external files and cache; do not expose the shared external-storage root.
- Do not include the Google Services Gradle plugin until a native Google/Firebase service genuinely needs it. The current web Firebase client remains part of the website, not a new Android SDK.
- Restrict navigation to explicitly trusted origins.
- Do not enable WebView debugging in release builds.
- Do not add ad SDKs until consent, audience classification, privacy disclosures,
  and applicable Google Play Families policy requirements have been reviewed.

## Release gate

Keep the PR in Draft. Do not merge, create a signed AAB, or deploy production
until the latest CI passes after the security hardening, authentication and
navigation are verified on Android emulator and physical devices, app branding
is finalized, and security, privacy, Play Console and independent review gates
are complete. Reconcile this feature branch with the latest `main` before any
merge and rerun the full validation.
