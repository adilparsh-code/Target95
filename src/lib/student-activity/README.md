# Student activity data

Student login and categorized learning activity are stored in the server-only Firestore `studentActivity` collection. Client Firestore access is explicitly denied; trusted server routes use the Firebase Admin SDK.

## Collection schema
- `uid`: verified Firebase UID
- `eventType`: `session_started`, `session_ended`, `page_view`, or `activity`
- `page`: optional allow-listed page category (never a raw URL)
- `occurredAt`: server-generated event timestamp
- `expiresAt`: server-generated TTL timestamp
- `source`: `server-auth` or `student-client`

## Abuse controls
All student activity requests share a Firestore transaction-backed per-UID rate limiter: at most 10 event writes per rolling one-minute window. The transaction serializes concurrent calls, and rate-limit documents expire after two minutes.

## Retention
The initial retention policy for identifiable student activity records is 90 days. Every event includes an `expiresAt` field for Firestore TTL deletion. The `studentActivity.expiresAt` TTL policy must be enabled in the Firebase project before production launch. Rate-limit counters use a short TTL.

This initial 90-day period is a proposed product/privacy default and must be reviewed against the published privacy notice and any applicable school retention requirements before production enablement. Activity history begins only after deployment; older logins cannot be reconstructed.

## Minimization
Do not add raw URLs, query strings, IP addresses, device fingerprints, passwords, ID tokens, session cookies, keystrokes, or answer content to this collection.
