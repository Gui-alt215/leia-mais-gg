// src/screens/user/GenresScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import colors from '../../theme/colors';
import GenreCardLarge from '../../components/GenreCardLarge';
import { Ionicons } from '@expo/vector-icons';

export default function GenresScreen({ navigation }) {
  const genres = [
    { name: 'Terror',             image: require('../../../assets/images/genres/terror.jpg') },
    { name: 'Fantasia',           image: require('../../../assets/images/genres/fantasy.jpg') },
    { name: 'Suspense',           image: require('../../../assets/images/genres/thriller.jpg') },
    { name: 'Ficção Científica',  image: require('../../../assets/images/genres/sci-fi.jpg') },
    { name: 'Romance',            image: require('../../../assets/images/genres/romance.jpg') },
    { name: 'Aventura',           image: require('../../../assets/images/genres/adventure.jpg') },
    { name: 'Biografia',          image: require('../../../assets/images/genres/biography.jpg') },
    { name: 'HQs',                image: require('../../../assets/images/genres/hqs.jpg') },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Explorar</Text>

      <TouchableOpacity
        style={styles.searchBox}
        onPress={() => navigation.navigate('Search')}
      >
        <Ionicons name="search" size={18} color={colors.muted} />
        <Text style={styles.searchPlaceholder}>Buscar livros...</Text>
      </TouchableOpacity>

      <View style={{ marginTop: 10 }}>
        {genres.map((g) => (
          <GenreCardLarge
            key={g.name}
            name={g.name}
            image={g.image}
            onPress={() =>
              navigation.navigate('ExploreGenre', { genre: g.name })
            }
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 10,
    marginBottom: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  searchPlaceholder: {
    color: colors.muted,
    marginLeft: 8,
    fontSize: 13,
  },
});
