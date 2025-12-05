// src/screens/onboarding/GenreSelectionScreen.js
import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import colors from '../../theme/colors';
import { AuthContext } from '../../context/AuthContext';

const GENRES = [
  'Terror',
  'Fantasia',
  'Ficção Científica',
  'Romance',
  'Suspense',
  'Aventura',
  'Biografia',
  'HQs',
];

export default function GenreSelectionScreen({ navigation }) {
  const { user, setUser } = useContext(AuthContext);
  const [selected, setSelected] = useState(user?.genres || []);

  function toggleGenre(g) {
    setSelected((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
    );
  }

  function handleContinue() {
    if (user) {
      setUser({ ...user, genres: selected });
    }
    navigation.navigate('ProfileSetup');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ESCOLHA SEUS GÊNEROS FAVORITOS</Text>
      <Text style={styles.subtitle}>
        Isso nos ajuda a recomendar os melhores livros para você.
      </Text>
      <FlatList
        data={GENRES}
        keyExtractor={(item) => item}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        renderItem={({ item }) => {
          const active = selected.includes(item);
          return (
            <TouchableOpacity
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => toggleGenre(item)}
            >
              <Text
                style={[styles.chipText, active && styles.chipTextActive]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
        contentContainerStyle={{ paddingTop: 16 }}
      />
      <View style={styles.footer}>
        <TouchableOpacity style={styles.secondaryBtn} onPress={handleContinue}>
          <Text style={styles.secondaryText}>Pular</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryBtn} onPress={handleContinue}>
          <Text style={styles.primaryText}>Continuar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24 },
  title: {
    color: colors.text,
    fontWeight: '800',
    fontSize: 18,
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  subtitle: { color: colors.muted, fontSize: 13, marginBottom: 16 },
  chip: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 12,
    width: '48%',
    alignItems: 'center',
  },
  chipActive: { borderWidth: 1, borderColor: colors.primary },
  chipText: { color: colors.text },
  chipTextActive: { color: colors.primary },
  footer: { flexDirection: 'row', marginTop: 16, gap: 12 },
  secondaryBtn: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.surfaceAlt,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryText: { color: colors.muted, fontWeight: '600' },
  primaryBtn: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryText: { color: colors.text, fontWeight: '700' },
});
