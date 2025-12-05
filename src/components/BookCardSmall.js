// src/components/BookCardSmall.js
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../theme/colors';

export default function BookCardSmall({ book, onPress }) {
  const hasCover = !!book.cover;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {hasCover ? (
        <Image source={{ uri: book.cover }} style={styles.cover} />
      ) : (
        <View style={[styles.cover, styles.coverPlaceholder]} />
      )}
      <Text numberOfLines={1} style={styles.title}>
        {book.title}
      </Text>
      <Text numberOfLines={1} style={styles.author}>
        {book.author}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 130,
    marginRight: 12,
  },
  cover: {
    width: '100%',
    height: 180,
    borderRadius: 12,
  },
  coverPlaceholder: {
    backgroundColor: colors.surface,
  },
  title: {
    color: colors.text,
    marginTop: 6,
    fontWeight: '700',
    fontSize: 13,
  },
  author: {
    color: colors.muted,
    fontSize: 12,
  },
});
