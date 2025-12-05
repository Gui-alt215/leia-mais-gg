// src/screens/user/HomeScreen.js
import React, { useContext, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import colors from '../../theme/colors';
import { LibraryContext } from '../../context/LibraryContext';
import SectionTitle from '../../components/SectionTitle';
import BookCardSmall from '../../components/BookCardSmall';
import GenreCard from '../../components/GenreCard';

const GENRES = [
  { name: 'Terror', image: require('../../../assets/images/genres/terror.jpg') },
  { name: 'Fantasia', image: require('../../../assets/images/genres/fantasy.jpg') },
  { name: 'Suspense', image: require('../../../assets/images/genres/thriller.jpg') },
  { name: 'Ficção Científica', image: require('../../../assets/images/genres/sci-fi.jpg') },
  { name: 'Romance', image: require('../../../assets/images/genres/romance.jpg') },
  { name: 'Aventura', image: require('../../../assets/images/genres/adventure.jpg') },
  { name: 'Biografia', image: require('../../../assets/images/genres/biography.jpg') },
];

export default function HomeScreen({ navigation }) {
  const { books } = useContext(LibraryContext);

  // Livros mais novos (ordenados por createdAt)
  const newestBooks = useMemo(() => {
    if (!books || books.length === 0) return [];
    return [...books]
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
      .slice(0, 10);
  }, [books]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* Logo / título */}
      <Text style={styles.logo}>LEIA +</Text>

      {/* EXPLORAR POR GÊNERO */}
      <SectionTitle
        title="Explorar por gênero"
        actionLabel="Ver todos"
        onActionPress={() => navigation.navigate('Genres')}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.horizontalList}
      >
        {GENRES.map((genre) => (
          <GenreCard
            key={genre.name}
            name={genre.name}
            image={genre.image}
            onPress={() =>
              navigation.navigate('ExploreGenre', { genre: genre.name })
            }
          />
        ))}
      </ScrollView>

      {/* NOVOS NO CATÁLOGO */}
      <SectionTitle title="Novos no catálogo" />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.horizontalList}
      >
        {newestBooks.map((book) => (
          <BookCardSmall
            key={book.id}
            book={book}
            onPress={() =>
              navigation.navigate('BookDetails', { bookId: book.id })
            }
          />
        ))}
      </ScrollView>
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
    paddingTop: 32,
    paddingBottom: 32,
  },
  logo: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 24,
  },
  horizontalList: {
    marginBottom: 24,
  },
});
