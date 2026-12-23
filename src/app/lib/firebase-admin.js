import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import {
  FirebaseAdminConfigError,
  FIREBASE_ADMIN_ERROR_CODES,
  assertProjectMatch,
  parseServiceAccount,
} from "./firebaseServiceAccount.mjs";

const ADMIN_APP_NAME = "target95-admin";

function getAdminApp() {
  const existing = getApps().find((app) => app.name === ADMIN_APP_NAME);
  if (existing) return existing;

  const serviceAccount = parseServiceAccount(process.env.FIREBASE_SERVICE_ACCOUNT);
  assertProjectMatch(serviceAccount, process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);

  try {
    return initializeApp(
      {
        credential: cert(serviceAccount),
        projectId: serviceAccount.project_id,
      },
      ADMIN_APP_NAME
    );
  } catch (error) {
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
