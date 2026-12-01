import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import {
  FirebaseAdminConfigError,
  FIREBASE_ADMIN_ERROR_CODES,
  assertProjectMatch,
  parseServiceAccount,
} from "./firebaseServiceAccount.mjs";

// A dedicated app name keeps Admin initialisation out of the default app slot,
// so an unrelated `initializeApp()` elsewhere in the process can never be
// picked up here with the wrong (or missing) credential.
const ADMIN_APP_NAME = "target95-admin";

function getAdminApp() {
  const existing = getApps().find((app) => app.name === ADMIN_APP_NAME);
  if (existing) return existing;

  const serviceAccount = parseServiceAccount(process.env.FIREBASE_SERVICE_ACCOUNT);

  // Fail closed: a service account for a different project can only ever
  // reject real users, so refuse to start instead of serving broken auth.
  assertProjectMatch(serviceAccount, process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);

  try {
    return initializeApp(
      {
        credential: cert(serviceAccount),
        // Pin the app to the credential's project so Auth and Firestore can
        // never drift onto an inferred, different project.
        projectId: serviceAccount.project_id,
      },
      ADMIN_APP_NAME
    );
  } catch (error) {
    // cert()/initializeApp() reject credential material that passed the shape
    // checks (for example a structurally invalid PEM). Keep the cause
    // distinguishable and never echo the key.
    throw new FirebaseAdminConfigError(
      FIREBASE_ADMIN_ERROR_CODES.INIT_FAILED,
      `Firebase Admin could not be initialised from FIREBASE_SERVICE_ACCOUNT (${error?.code || error?.name || "unknown error"}).`
    );
  }
}

export function getAdminAuth() {
  return getAuth(getAdminApp());
}

export function getAdminDb() {
  return getFirestore(getAdminApp());
}
