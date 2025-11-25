
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Using hardcoded keys as environment variables are missing
const firebaseConfig = {
    apiKey: "AIzaSyDqlaPI0XTBZVR6OPpQGJgF52trs4A4kUE",
    authDomain: "chiraback.firebaseapp.com",
    projectId: "chiraback",
    storageBucket: "chiraback.firebasestorage.app",
    messagingSenderId: "1082295928060",
    appId: "1:1082295928060:web:79660d62ab1625a40a0379",
    measurementId: "G-WTBTTS8CBE"
};

// Initialize Firebase
console.log("Initializing Firebase with hardcoded config...");

let app;
let analytics;
let auth;
let db;

try {
    app = initializeApp(firebaseConfig);
    console.log("Firebase App initialized:", app.name);

    analytics = getAnalytics(app);
    auth = getAuth(app);
    db = getFirestore(app);
    console.log("Firebase Services initialized");
} catch (error) {
    console.error("Error initializing Firebase:", error);
}

export { app, analytics, auth, db };