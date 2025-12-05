import { Text, View, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function SectionTitle({ children }) {
  return (
    <View style={{ marginBottom: 8, marginTop: 20 }}>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
