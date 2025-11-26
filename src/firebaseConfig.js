
// Import the functions you need from the SDKs you need
import { getAI } from "firebase/ai";
import { getFirestore} from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyA54tbh2OMpuOGJLj0kiT3M5LIjiJefcTg",
  authDomain: "react-crud-4df10.firebaseapp.com",
  projectId: "react-crud-4df10",
  storageBucket: "react-crud-4df10.firebasestorage.app",
  messagingSenderId: "155026893486",
  appId: "1:155026893486:web:f50794d0d83672653adb3f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
signInAnonymously(auth).catch(err=> console.error("anonymous sign-in failed:",err));