import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
 apiKey: "AIzaSyDRaoSPDuY4fbVP38LiimNIOoBQWQLTGT0",
  authDomain: "wash--n-chill.firebaseapp.com",
  projectId: "wash--n-chill",
  storageBucket: "wash--n-chill.firebasestorage.app",
  messagingSenderId: "66828427974",
  appId: "1:66828427974:web:c071eebd706a1efa6a6dc7",
  measurementId: "G-LGM4SMN271"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);