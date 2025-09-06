// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDFCcW-JcnMLpmZg6esxCuyM5K-68nq3bo",
  authDomain: "busybuy-main.firebaseapp.com",
  projectId: "busybuy-main",
  storageBucket: "busybuy-main.firebasestorage.app",
  messagingSenderId: "935591934402",
  appId: "1:935591934402:web:93b3deaf5373e688a83e5b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
export const auth = getAuth(app);
