import { initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged, signInAnonymously } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const cfg = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

let app, auth, db
try {
  app = initializeApp(cfg)
  auth = getAuth(app)
  db = getFirestore(app)
  onAuthStateChanged(auth, (u) => { if (!u) signInAnonymously(auth).catch(()=>{}) })
} catch (e) {
  console.warn('Firebase not initialized (using local fallback).', e?.message || e)
}

export { app, auth, db }
