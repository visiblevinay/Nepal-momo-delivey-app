// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyA0RR61G-MTM6i13U3a8j8h2Q4aEZplOB4",
  authDomain: "nepal-momo-house-18b18.firebaseapp.com",
  projectId: "nepal-momo-house-18b18",
  storageBucket: "nepal-momo-house-18b18.firebasestorage.app",
  messagingSenderId: "471054794071",
  appId: "1:471054794071:web:665fe979a4fc5232de1212",
  measurementId: "G-4VDR5JRFQT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
