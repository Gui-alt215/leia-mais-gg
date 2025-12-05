import React, { useContext, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import colors from '../../theme/colors';
import { LibraryContext } from '../../context/LibraryContext';

// Normaliza strings: tira espaços extras, acentos e deixa minúsculo
function normalize(str = '') {
  return str
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function GenreCategoryScreen({ route, navigation }) {
  const { genre } = route.params;
  const { books } = useContext(LibraryContext);

  // Filtra TODOS os livros do contexto pelo gênero escolhido
  const booksByGenre = useMemo(() => {
    const target = normalize(genre);
    return (books || []).filter((book) => normalize(book.genre) === target);
  }, [books, genre]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>{genre}</Text>

      {booksByGenre.length === 0 ? (
        <Text style={styles.emptyText}>
          Ainda não há livros cadastrados neste gênero.
        </Text>
      ) : (
        booksByGenre.map((book) => (
          <TouchableOpacity
            key={book.id}
            style={styles.bookRow}
            onPress={() =>
              navigation.navigate('BookDetails', { bookId: book.id })
            }
          >
            {book.cover ? (
              <Image source={{ uri: book.cover }} style={styles.cover} />
            ) : (
              <View style={[styles.cover, styles.coverPlaceholder]} />
            )}

            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle} numberOfLines={1}>
                {book.title}
              </Text>
              <Text style={styles.bookAuthor} numberOfLines={1}>
                {book.author}
              </Text>
            </View>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 20,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 14,
  },
  bookRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: colors.surface,
    padding: 10,
  },
  cover: {
    width: 60,
    height: 90,
    borderRadius: 8,
    backgroundColor: colors.surfaceAlt,
  },
  coverPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookInfo: {
    marginLeft: 12,
    flex: 1,
  },
  bookTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  bookAuthor: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 2,
  },
});
