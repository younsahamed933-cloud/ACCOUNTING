// firebase-config.js
// Firebase কনফিগারেশন ফাইল

const firebaseConfig = {
  apiKey: "AIzaSyCyovsNNegJobpRwnInMRUzwOnUqNCY-W0",
  authDomain: "anwar-accounting-80097.firebaseapp.com",
  projectId: "anwar-accounting-80097",
  storageBucket: "anwar-accounting-80097.firebasestorage.app",
  messagingSenderId: "872939683052",
  appId: "1:872939683052:web:d93e30ccd14957dcf479c9"
};

// Firebase initialization
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db, firebaseConfig };