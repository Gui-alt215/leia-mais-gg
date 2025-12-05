// src/services/firebase.js
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyD69D4Jj2QBiPebXgj_01HCwj8RV8C7Y7w",
  authDomain: "leia-mais-b10ef.firebaseapp.com",
  projectId: "leia-mais-b10ef",
storageBucket: "leia-mais-b10ef.firebasestorage.app",
  messagingSenderId: "134359439232",
  appId: "1:134359439232:web:6630568c20c08fb3c71365",
  measurementId: "G-6RJNM9FRNN"
};

const app = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

const db = getFirestore(app);

export { app, auth, db };
