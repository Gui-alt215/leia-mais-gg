import React, { useContext, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import colors from '../../theme/colors';
import { LibraryContext } from '../../context/LibraryContext';
import MetricCard from '../../components/MetricCard';
import ReservationItemSmall from '../../components/ReservationItemSmall';
import { AuthContext } from '../../context/AuthContext';

export default function LibrarianDashboardScreen() {
  const { reservations, books, users } = useContext(LibraryContext);
  const { user } = useContext(AuthContext);

  const today = new Date().toLocaleDateString('pt-BR');

  const metrics = {
    todayReservations: reservations.filter(
      (r) => new Date(r.date).toLocaleDateString('pt-BR') === today
    ).length,
    active: reservations.filter((r) => r.status === 'approved').length,
    delayed: reservations.filter((r) => r.status === 'delayed').length,
    totalBooks: books.length,
  };

  const recent = reservations
    .sort((a, b) => b.date - a.date)
    .slice(0, 6);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      {/* Métricas */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <MetricCard label="Agendamentos Hoje" value={metrics.todayReservations} />
        <MetricCard label="Ativos" value={metrics.active} />
        <MetricCard label="Atrasados" value={metrics.delayed} />
        <MetricCard label="Total de Livros" value={metrics.totalBooks} />
      </ScrollView>

      {/* Agendamentos Recentes */}
      <Text style={styles.sectionTitle}>Agendamentos Recentes</Text>

      {recent.map((r) => {
        const book = books.find((b) => b.id === r.bookId);
        if (!book) return null;

        const userInfo = users.find((u) => u.uid === r.userId);
        const formattedDate = new Date(r.date).toLocaleDateString('pt-BR');

        return (
          <ReservationItemSmall
            key={r.id}
            book={book}
            userName={userInfo ? userInfo.name : 'Usuário'}
            date={formattedDate}
            status={r.status}
          />
        );
      })}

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
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 20,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 30,
    marginBottom: 12,
  },
});
