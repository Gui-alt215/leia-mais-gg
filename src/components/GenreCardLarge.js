import { View, Text, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function GenreCardLarge({ name, image, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <ImageBackground
        source={image}
        style={styles.image}
        imageStyle={{ borderRadius: 20, opacity: 0.9 }}
      >
        <View style={styles.overlay}>
          <Text style={styles.text}>{name}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 140,
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  text: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
});
