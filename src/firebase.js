// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBA3q-jm1ta3tu7j3bRgPc3KEodWy5uzmI",
  authDomain: "auth-firebase-65c1e.firebaseapp.com",
  projectId: "auth-firebase-65c1e",
  storageBucket: "auth-firebase-65c1e.appspot.com",
  messagingSenderId: "1044314050504",
  appId: "1:1044314050504:web:51e9ec6c09cb2686b1bafd",
  measurementId: "G-LLWSSSN5EF",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
