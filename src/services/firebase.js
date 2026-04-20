// src/services/firebase.js
// Initialize Firebase and export auth + db instances

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyAe7YiJXO1UPje7SDwvptJv0yJw6C_txHc",
  authDomain: "mun-war-room.firebaseapp.com",
  projectId: "mun-war-room",
  storageBucket: "mun-war-room.firebasestorage.app",
  messagingSenderId: "481638148398",
  appId: "1:481638148398:web:2ce52a0d2479f4684af2bf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth and Firestore instances
export const auth = getAuth(app);
export const db = getFirestore(app);
