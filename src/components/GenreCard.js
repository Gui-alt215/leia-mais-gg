import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../theme/colors';

export default function GenreCard({ name, image, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.wrapper}>
      <ImageBackground
        source={image}
        resizeMode="cover"
        style={styles.bg}
        imageStyle={{ borderRadius: 16, opacity: 0.85 }}
      >
        <View style={styles.overlay}>
          <Text style={styles.text}>{name}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 140,
    height: 90,
    marginRight: 12,
    borderRadius: 16,
  },
  bg: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  overlay: {
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  text: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 14,
  },
});
