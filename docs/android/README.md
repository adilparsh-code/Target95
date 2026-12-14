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

The Capacitor `server.url` configuration is a remote development/foundation
approach, not an offline-capable packaged web application. Before a Play Store
release, decide and implement the production packaging model:

1. Keep a remote origin only if the Play policy review and app functionality
   qualify for an acceptable web-wrapper app.
2. Otherwise, implement an approved local web asset build/export strategy for
   Next.js routes. Do not point Capacitor at `public/` and assume that this
   directory contains a complete built application.
3. If remote content remains necessary, define an explicit trusted-origin,
   network-failure, versioning, and fallback strategy.

## Required native generation and QA

The Android Gradle project is not generated yet. After a reproducible install:

1. Run `npx cap add android` and commit the generated native Android project.
2. Run `npx cap sync android`, `npm run android:check`, `npm run android:check:all`, and debug APK build.
3. Validate login, registration, email verification, Google OAuth, session
   persistence, deep links, downloads, external links, and Android back behavior
   on emulator and a physical Android device.
4. Validate offline/network failure behavior. The current remote-origin mode
   cannot be described as offline-first.
5. Review app identity, icon, splash screen, privacy policy, Data Safety,
   audience/age classification, consent, and applicable Google Play policies.

## Security

- Do not put Firebase Admin credentials, service-account JSON, private API keys,
  or other server secrets in the Android bundle.
- Keep cleartext traffic and mixed content disabled.
- Restrict navigation to explicitly trusted origins.
- Do not enable WebView debugging in release builds.
- Do not add ad SDKs until consent, audience classification, privacy disclosures,
  and applicable Google Play Families policy requirements have been reviewed.

## Release gate

Keep the PR in Draft. Do not merge, create a signed AAB, or deploy production
until the native project is generated, current CI and native Gradle build pass,
authentication and navigation are verified on Android devices, and security,
privacy, Play Console and independent review gates are complete.
