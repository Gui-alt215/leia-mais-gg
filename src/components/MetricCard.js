import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function MetricCard({ label, value }) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    padding: 20,
    borderRadius: 16,
    width: 150,
    marginRight: 12,
  },
  value: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  label: {
    color: colors.muted,
    marginTop: 6,
    fontSize: 13,
  },
});
