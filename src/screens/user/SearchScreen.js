// src/screens/user/SearchScreen.js
import React, { useContext, useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../../theme/colors';
import { LibraryContext } from '../../context/LibraryContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SearchScreen({ navigation }) {
  const { books } = useContext(LibraryContext);
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState([]);

  const categories = [
    'Terror',
    'Romance',
    'Fantasia',
    'Biografia',
    'Ficção Científica',
    'Suspense',
  ];

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    const stored = await AsyncStorage.getItem('@searchHistory');
    if (stored) setHistory(JSON.parse(stored));
  }

  async function saveToHistory(text) {
    if (!text.trim()) return;

    const newHistory = [text, ...history.filter((h) => h !== text)].slice(0, 6);

    setHistory(newHistory);
    await AsyncStorage.setItem('@searchHistory', JSON.stringify(newHistory));
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return books.filter((b) => {
      const title = (b.title || '').toLowerCase();
      const author = (b.author || '').toLowerCase();
      const genre = (b.genre || '').toLowerCase();

      return (
        title.includes(q) ||
        author.includes(q) ||
        genre.includes(q)
      );
    });
  }, [query, books]);

  function handleSelectCategory(cat) {
    setQuery(cat);
    saveToHistory(cat);
  }

  function handleSearchSubmit() {
    if (!query.trim()) return;
    saveToHistory(query);
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buscar</Text>
      </View>

      {/* Barra de busca */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={colors.muted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Pesquisar livros..."
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearchSubmit}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Categorias + histórico quando não há texto */}
        {query.length === 0 && (
          <>
            <Text style={styles.sectionTitle}>Categorias populares</Text>
            <View style={styles.tagsWrap}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={styles.tag}
                  onPress={() => handleSelectCategory(cat)}
                >
                  <Text style={styles.tagText}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {history.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Pesquisas recentes</Text>
                {history.map((term, i) => (
                  <TouchableOpacity
                    key={i}
                    style={styles.recentRow}
                    onPress={() => setQuery(term)}
                  >
                    <Ionicons
                      name="time-outline"
                      size={16}
                      color={colors.muted}
                    />
                    <Text style={styles.recentText}>{term}</Text>
                  </TouchableOpacity>
                ))}
              </>
            )}
          </>
        )}

        {/* Resultados */}
        <View style={{ marginTop: 20 }}>
          {results.map((book) => (
            <TouchableOpacity
              key={book.id}
              style={styles.card}
              onPress={() =>
                navigation.navigate('BookDetails', { bookId: book.id })
              }
            >
              {book.cover ? (
                <Image source={{ uri: book.cover }} style={styles.cover} />
              ) : (
                <View style={[styles.cover, { backgroundColor: colors.surface }]} />
              )}

              <View style={{ flex: 1 }}>
                <Text style={styles.bookTitle}>{book.title}</Text>
                <Text style={styles.bookAuthor}>{book.author}</Text>
                <Text style={styles.bookGenre}>{book.genre}</Text>
              </View>

              <Ionicons name="chevron-forward" size={18} color={colors.muted} />
            </TouchableOpacity>
          ))}

          {query.length > 0 && results.length === 0 && (
            <Text style={styles.emptyText}>
              Nenhum resultado encontrado para "{query}".
            </Text>
          )}
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.outline,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    color: colors.text,
    marginLeft: 8,
    fontSize: 14,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  tagText: {
    color: colors.muted,
    fontSize: 13,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  recentText: {
    color: colors.text,
    fontSize: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    gap: 12,
  },
  cover: {
    width: 50,
    height: 70,
    borderRadius: 8,
  },
  bookTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  bookAuthor: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
  bookGenre: {
    color: colors.muted,
    fontSize: 11,
    marginTop: 2,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 20,
  },
});
