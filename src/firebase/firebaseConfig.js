import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCQWxExzvyhQoT2YCF7OK_Jd_7tSCNabb8",
  authDomain: "ev-final-4af2f.firebaseapp.com",
  projectId: "ev-final-4af2f",
  storageBucket: "ev-final-4af2f.firebasestorage.app",
  messagingSenderId: "1028471583164",
  appId: "1:1028471583164:web:087fbdd5beb1d82cd87bb9",
  measurementId: "G-HHG3TQCSJT"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export default app;
