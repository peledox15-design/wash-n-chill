import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCK-1_CfdLIW_-JlZUBychod6VbT3jlHis",
  authDomain: "laundry-record-system.firebaseapp.com",
  projectId: "laundry-record-system",
  storageBucket: "laundry-record-system.firebasestorage.app",
  messagingSenderId: "239630055493",
  appId: "1:239630055493:web:80cc9328a1c42284a10b2c",
  measurementId: "G-X32R9X6RRB"
};

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)