// src/context/LibraryContext.js
import React, { createContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { db } from '../services/firebase';

// Firestore
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';

// Storage
import {
  getStorage,
  ref,
  getDownloadURL,
  uploadBytes,
} from 'firebase/storage';

export const LibraryContext = createContext();

export function LibraryProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Usa o app já inicializado em firebase.js
  const storage = getStorage();

  // Carrega livros + reservas + usuários ao iniciar
  useEffect(() => {
    async function bootstrap() {
      try {
        await Promise.all([loadBooks(), loadReservations(), loadUsers()]);
      } finally {
        setLoading(false);
      }
    }

    bootstrap();
  }, []);

  // --------------------------------------------------
  // 👤 CARREGAR USUÁRIOS (para o Dashboard)
  // --------------------------------------------------
  async function loadUsers() {
    try {
      const snap = await getDocs(collection(db, 'users'));
      const list = snap.docs.map((d) => ({
        uid: d.id,
        ...d.data(),
      }));
      setUsers(list);
    } catch (err) {
      console.log('Erro ao carregar usuários:', err);
    }
  }

  // --------------------------------------------------
  // 📚 CARREGAR LIVROS
  // --------------------------------------------------
  async function loadBooks() {
    try {
      const snap = await getDocs(collection(db, 'books'));
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setBooks(list);
    } catch (err) {
      console.log('Erro ao carregar livros:', err);
      Alert.alert('Erro', 'Não foi possível carregar os livros.');
    }
  }

  // --------------------------------------------------
  // 📚 CARREGAR RESERVAS
  // --------------------------------------------------
  async function loadReservations() {
    try {
      const snap = await getDocs(collection(db, 'reservations'));
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setReservations(list);
    } catch (err) {
      console.log('Erro ao carregar reservas:', err);
      Alert.alert('Erro', 'Não foi possível carregar as reservas.');
    }
  }

  // --------------------------------------------------
  // ➕ ADICIONAR LIVRO (COM UPLOAD OPCIONAL DE IMAGEM)
  // --------------------------------------------------
  async function addBook(bookData, imageUri) {
    console.log('addBook chamado com:', bookData, imageUri);

    let downloadURL = null;

    // 1) Tenta fazer upload da imagem (se tiver)
    if (imageUri) {
      try {
        const response = await fetch(imageUri);
        const blob = await response.blob();

        const storageRef = ref(storage, `bookCovers/${Date.now()}.jpg`);
        await uploadBytes(storageRef, blob);

        downloadURL = await getDownloadURL(storageRef);
      } catch (err) {
        console.log('Erro no upload da imagem, salvando livro sem capa:', err);
        Alert.alert(
          'Aviso',
          'Não foi possível enviar a capa. O livro será salvo sem imagem.'
        );
      }
    }

    // 2) Sempre tenta salvar o livro no Firestore
    const newBook = {
      ...bookData,
      cover: downloadURL || bookData.cover || '',
      createdAt: Date.now(),
    };

    try {
      const refDoc = await addDoc(collection(db, 'books'), newBook);
      const bookWithId = { id: refDoc.id, ...newBook };

      setBooks((prev) => [...prev, bookWithId]);

      return bookWithId;
    } catch (err) {
      console.log('Erro ao adicionar livro no Firestore:', err);
      Alert.alert('Erro', 'Não foi possível salvar o livro.');
      throw err;
    }
  }

  // --------------------------------------------------
  // ✏️ ATUALIZAR LIVRO
  // --------------------------------------------------
  async function updateBook(id, data) {
    try {
      await updateDoc(doc(db, 'books', id), data);
      setBooks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, ...data } : b))
      );
    } catch (err) {
      console.log('Erro ao atualizar livro:', err);
      Alert.alert('Erro', 'Não foi possível atualizar o livro.');
    }
  }

  // --------------------------------------------------
  // 🗑️ DELETAR LIVRO
  // --------------------------------------------------
  async function deleteBook(id) {
    try {
      await deleteDoc(doc(db, 'books', id));

      setBooks((prev) => prev.filter((b) => b.id !== id));
      setReservations((prev) => prev.filter((r) => r.bookId !== id));
    } catch (err) {
      console.log('Erro ao deletar livro:', err);
      Alert.alert('Erro', 'Não foi possível deletar o livro.');
    }
  }

  // --------------------------------------------------
  // 📅 CRIAR RESERVA
  // --------------------------------------------------
  async function reserveBook({ bookId, userId, date }) {
    const payload = {
      bookId,
      userId,
      date,
      status: 'pending',
      createdAt: Date.now(),
    };

    try {
      const refDoc = await addDoc(collection(db, 'reservations'), payload);
      setReservations((prev) => [...prev, { id: refDoc.id, ...payload }]);
    } catch (err) {
      console.log('Erro ao criar reserva:', err);
      Alert.alert('Erro', 'Não foi possível criar a reserva.');
      throw err;
    }
  }

  // --------------------------------------------------
  // 🔄 ATUALIZAR STATUS DA RESERVA
  // --------------------------------------------------
  async function changeReservationStatus(id, status) {
    try {
      await updateDoc(doc(db, 'reservations', id), { status });
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
    } catch (err) {
      console.log('Erro ao atualizar reserva:', err);
      Alert.alert('Erro', 'Não foi possível atualizar o status da reserva.');
    }
  }

  // --------------------------------------------------
  // ❌ CANCELAR RESERVA (ADMIN)
  // --------------------------------------------------
  async function cancelReservation(id) {
    try {
      await deleteDoc(doc(db, 'reservations', id));
      setReservations((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.log('Erro ao cancelar reserva:', err);
      Alert.alert('Erro', 'Não foi possível cancelar a reserva.');
    }
  }

  const value = {
    books,
    reservations,
    users,
    loading,
    addBook,
    updateBook,
    deleteBook,
    reserveBook,
    changeReservationStatus,
    cancelReservation,
    reloadBooks: loadBooks,
    reloadReservations: loadReservations,
    reloadUsers: loadUsers,
  };

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
}
