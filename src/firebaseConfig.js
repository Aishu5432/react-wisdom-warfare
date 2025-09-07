/*
// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// (optional) analytics, not required for login
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD5olknMuO1mdZJ_25S96UXLEjtGuhj-WU",
  authDomain: "gamified-learning-89fa5.firebaseapp.com",
  projectId: "gamified-learning-89fa5",
  storageBucket: "gamified-learning-89fa5.appspot.com", // 🔹 fixed typo (was .app)
  messagingSenderId: "372047414058",
  appId: "1:372047414058:web:f9195649866927daa71453",
  measurementId: "G-Z233GF05ZC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth + Google Provider
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Optional: analytics
const analytics = getAnalytics(app);

// ✅ Export so other files can import them
export { auth, googleProvider, analytics };


*/
// src/firebaseConfig.js
// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD5olknMuO1mdZJ_25S96UXLEjtGuhj-WU",
  authDomain: "gamified-learning-89fa5.firebaseapp.com",
  projectId: "gamified-learning-89fa5",
  storageBucket: "gamified-learning-89fa5.appspot.com",
  messagingSenderId: "372047414058",
  appId: "1:372047414058:web:f9195649866927daa71453",
  measurementId: "G-Z233GF05ZC"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, googleProvider };
