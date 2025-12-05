import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import colors from '../../theme/colors';
import { LibraryContext } from '../../context/LibraryContext';
import { AuthContext } from '../../context/AuthContext';
import { getCoverSource } from '../../utils/getCoverSource';

export default function BookDetailScreen({ route, navigation }) {
  const { bookId } = route.params;
  const { books, reserveBook } = useContext(LibraryContext);
  const { user } = useContext(AuthContext);

  const [book, setBook] = useState(null);

  useEffect(() => {
    const selected = books.find((b) => b.id === bookId);
    setBook(selected);
  }, [books, bookId]);

  if (!book) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={{ color: colors.muted }}>Carregando...</Text>
      </View>
    );
  }

  const coverSource = getCoverSource(book?.cover);

  async function handleReserve() {
    await reserveBook({
      bookId: book.id,
      userId: user.uid,
      date: Date.now(),
    });
    alert('Livro agendado com sucesso!');
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.container}>
      {/* CAPA */}
      <View style={styles.coverWrapper}>
        {coverSource ? (
          <Image source={coverSource} style={styles.cover} />
        ) : (
          <View
            style={[
              styles.cover,
              { backgroundColor: colors.surfaceAlt || colors.background },
            ]}
          />
        )}
      </View>

      {/* TÍTULO */}
      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>{book.author}</Text>

      {/* AVALIAÇÕES */}
      <View style={styles.ratingRow}>
        <Text style={styles.ratingStar}>⭐</Text>
        <Text style={styles.ratingValue}>4.8</Text>
        <Text style={styles.ratingCount}>120 avaliações</Text>
      </View>

      {/* TAGS  */}
      <View style={styles.tagsRow}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{book.genre}</Text>
        </View>
        {book.year && (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{book.year}</Text>
          </View>
        )}
      </View>

      {/* SINOPSE */}
      <Text style={styles.sectionTitle}>Sinopse</Text>
      <Text style={styles.synopsis}>
        {book.description ||
          'Sem sinopse disponível para este livro no momento.'}
      </Text>

      {/* BOTÃO */}
      <TouchableOpacity style={styles.primaryBtn} onPress={handleReserve}>
        <Text style={styles.primaryBtnText}>Agendar livro</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverWrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  cover: {
    width: 220,
    height: 330,
    borderRadius: 16,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
    letterSpacing: 1,
  },
  author: {
    color: colors.muted,
    fontSize: 14,
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 6,
  },
  ratingStar: {
    color: colors.primary,
    fontSize: 20,
  },
  ratingValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  ratingCount: {
    color: colors.muted,
    fontSize: 13,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  tag: {
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  tagText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 12,
  },
  synopsis: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 24,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
});
