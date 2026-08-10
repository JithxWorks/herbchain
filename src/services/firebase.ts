import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const env = (import.meta as any).env || {};

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || "AIzaSyDddD70lOP00ldFnLg0tAPnoV46aesTvmM",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || "aria-598bc.firebaseapp.com",
  projectId: env.VITE_FIREBASE_PROJECT_ID || "aria-598bc",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || "aria-598bc.firebasestorage.app",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || "290412343693",
  appId: env.VITE_FIREBASE_APP_ID || "1:290412343693:web:679bc6d237b26d7f990dc4",
};

// Initialize Firebase lazily and safely
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
