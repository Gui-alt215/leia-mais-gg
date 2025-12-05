// src/context/AuthContext.js
import React, { createContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { auth, db } from '../services/firebase';

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from 'firebase/auth';

import { doc, setDoc, getDoc } from 'firebase/firestore';

export const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (!auth) return;
    setAuthReady(true);
  }, []);

  useEffect(() => {
    if (!authReady) return;

    const unsubscribe = onAuthStateChanged(auth, async (userLogged) => {
      if (userLogged) {
        const ref = doc(db, 'users', userLogged.uid);
        const snap = await getDoc(ref);

        const data = snap.exists()
          ? snap.data()
          : { email: userLogged.email };

        // monta o objeto user corretamente
        setUser({ uid: userLogged.uid, ...data });
      } else {
        setUser(null);
      }

      setLoadingInitial(false);
    });

    return unsubscribe;
  }, [authReady]);

  async function login(email, password) {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      Alert.alert('Erro ao entrar', err.message);
    }
  }

  // compatível com RegisterScreen
  async function register(email, password, role, name) {
    console.log('tentando criar conta com:', email, password, role, name);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const uid = cred.user.uid;

      await setDoc(doc(db, 'users', uid), {
        email: email,
        name: name || '',
        role: role || 'user',
      });
    } catch (err) {
      Alert.alert('Erro ao cadastrar', err.message);
    }
  }

  async function logout() {
    await signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser, // disponível para Onboarding/Profile
        loadingInitial,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
