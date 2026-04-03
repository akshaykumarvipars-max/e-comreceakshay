const admin = require('firebase-admin');

// Initialize Firebase Admin with your Project ID
// Note: For full Firestore access, download your service account JSON file from:
// Console > Project Settings > Service Accounts > Generate New Private Key
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_PATH 
    ? require(process.env.FIREBASE_SERVICE_ACCOUNT_PATH)
    : null;

if (serviceAccount) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log("Firebase Admin initialized with Cloud Certificate.");
} else {
    // Fallback for initial setup (Requires gcloud auth or specific setup)
    admin.initializeApp({
        projectId: 'viswaakshay-ecomrace'
    });
    console.log("Firebase Admin initialized with Project ID: viswaakshay-ecomrace");
}

const db = admin.firestore();

module.exports = db;
