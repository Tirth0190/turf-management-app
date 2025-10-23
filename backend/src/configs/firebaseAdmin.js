import admin from "firebase-admin";

// Parse service account credentials from environment variable
const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);

// Initialize Firebase Admin SDK
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    // Optional: add databaseURL if you’re using Realtime Database
    // databaseURL: "https://<your-project-id>.firebaseio.com"
});

// Export Firestore or the admin instance
const db = admin.firestore();

export { admin, db };
