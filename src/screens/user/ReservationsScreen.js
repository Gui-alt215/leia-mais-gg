// src/screens/user/ReservationsScreen.js
import React, { useContext, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import colors from '../../theme/colors';
import { LibraryContext } from '../../context/LibraryContext';
import { AuthContext } from '../../context/AuthContext';

export default function ReservationsScreen({ navigation }) {
  const { reservations, books, changeReservationStatus } = useContext(LibraryContext);
  const { user } = useContext(AuthContext);

  const myReservations = useMemo(() => {
    return reservations.filter((r) => r.userId === user.uid);
  }, [reservations, user]);

  function getStatusStyle(status) {
    switch (status) {
      case 'pending':
        return { color: '#F5A623', label: 'Pendente' };
      case 'approved':
      case 'confirmed':
        return { color: '#4CAF50', label: 'Aprovado' };
      case 'done':
      case 'finished':
        return { color: colors.text, label: 'Finalizado' };
      case 'canceled':
        return { color: colors.muted, label: 'Cancelado' };
      default:
        return { color: colors.muted, label: status };
    }
  }

  async function handleCancel(id) {
    await changeReservationStatus(id, 'canceled');
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Meus agendamentos</Text>

      <View style={{ height: 16 }} />

      {myReservations.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>Você não possui agendamentos.</Text>
        </View>
      ) : (
        myReservations
          .sort((a, b) => b.date - a.date)
          .map((r) => {
            const book = books.find((b) => b.id === r.bookId);
            if (!book) return null;

            const status = getStatusStyle(r.status);
            const formattedDate = new Date(r.date).toLocaleDateString('pt-BR');

            return (
              <View key={r.id} style={styles.card}>
                {book.cover ? (
                  <Image source={{ uri: book.cover }} style={styles.cover} />
                ) : (
                  <View style={[styles.cover, { backgroundColor: colors.surface }]} />
                )}

                <View style={styles.info}>
                  <Text style={styles.bookTitle}>{book.title}</Text>

                  <Text style={[styles.status, { color: status.color }]}>
                    {status.label}
                  </Text>

                  <Text style={styles.date}>Agendado em: {formattedDate}</Text>

                  <View style={styles.buttonsRow}>
                    <TouchableOpacity
                      style={styles.detailsBtn}
                      onPress={() =>
                        navigation.navigate('BookDetails', { bookId: book.id })
                      }
                    >
                      <Text style={styles.detailsBtnText}>Ver detalhes</Text>
                    </TouchableOpacity>

                    {r.status === 'pending' && (
                      <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() => handleCancel(r.id)}
                      >
                        <Text style={styles.cancelBtnText}>Cancelar</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>
            );
          })
      )}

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
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    gap: 12,
  },
  cover: {
    width: 70,
    height: 100,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    justifyContent: 'space-between',
  },
  bookTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  status: {
    marginTop: 4,
    fontWeight: '600',
    fontSize: 13,
  },
  date: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 6,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  detailsBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: colors.primary,
    borderRadius: 999,
  },
  detailsBtnText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
  },
  cancelBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  cancelBtnText: {
    color: colors.outline,
    fontSize: 12,
    fontWeight: '600',
  },
  emptyBox: {
    marginTop: 60,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.muted,
    fontSize: 14,
  },
});
