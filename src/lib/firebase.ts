// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: 'lawflow-rt811',
  appId: '1:294462741495:web:f3a30465f298828144acf2',
  storageBucket: 'lawflow-rt811.firebasestorage.app',
  apiKey: 'AIzaSyCvBEyY3yFng30SSDavhn89xRzuYU28tnQ',
  authDomain: 'lawflow-rt811.firebaseapp.com',
  messagingSenderId: '294462741495',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
