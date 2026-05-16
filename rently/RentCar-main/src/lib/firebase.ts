import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQf8DoUTm_phdSGXewngiBwoGGnZuT-Kk",
  authDomain: "rently-92b06.firebaseapp.com",
  projectId: "rently-92b06",
  storageBucket: "rently-92b06.firebasestorage.app",
  messagingSenderId: "785468463786",
  appId: "1:785468463786:web:2953dd159ad97f067b8ed3",
  measurementId: "G-H0CKB0PS2W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
