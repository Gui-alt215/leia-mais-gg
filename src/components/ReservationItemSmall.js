// src/components/ReservationItemSmall.js
import { View, Text, StyleSheet, Image } from 'react-native';
import colors from '../theme/colors';
import { getCoverSource } from '../utils/getCoverSource';

function getStatusColor(status) {
  if (status === 'pending') return '#F5A623';
  if (status === 'approved') return '#4CAF50';
  if (status === 'done') return colors.text;
  if (status === 'canceled') return colors.muted;
  return colors.muted;
}

export default function ReservationItemSmall({ book, userName, date, status }) {
  return (
    <View style={styles.box}>
      <Image source={getCoverSource(book.cover)} style={styles.cover} />

      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.user}>Usuário: {userName}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>

      <Text style={[styles.status, { color: getStatusColor(status) }]}>
        {status}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: colors.surface,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: 'center',
    gap: 12,
  },
  cover: {
    width: 50,
    height: 70,
    borderRadius: 8,
  },
  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  user: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
  date: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
  status: {
    fontSize: 12,
    fontWeight: '700',
  },
});
