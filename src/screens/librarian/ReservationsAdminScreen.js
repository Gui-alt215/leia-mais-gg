// src/screens/ReservationsAdminScreen.js
import React, { useContext, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { LibraryContext } from '../../context/LibraryContext';

const colors = {
  background: '#05060A',
  card: '#141622',
  primary: '#FF7A1A',
  text: '#FFFFFF',
  muted: '#8C90A3',
  danger: '#FF4B4B',
  success: '#4CD964',
};

export default function ReservationsAdminScreen() {
  const { reservations, books, changeReservationStatus, cancelReservation } =
    useContext(LibraryContext);

  const [tab, setTab] = useState('Pendentes'); // pending | confirmed | finished

  const filtered = useMemo(
    () => reservations.filter((r) => r.status === tab),
    [reservations, tab]
  );

  function getBook(bookId) {
    return books.find((b) => b.id === bookId);
  }

  function renderItem({ item }) {
    const book = getBook(item.bookId);

    return (
      <View style={styles.card}>
        <Text style={styles.bookTitle}>{book?.title ?? 'Livro removido'}</Text>
        <Text style={styles.bookMeta}>Usuário: {item.userId}</Text>
        <Text style={styles.bookMeta}>Data: {item.date}</Text>

        <View style={styles.rowButtons}>
          {item.status === 'Pendentes' && (
            <>
              <TouchableOpacity
                style={[styles.btn, styles.confirmBtn]}
                onPress={() => changeReservationStatus(item.id, 'confirmed')}
              >
                <Text style={styles.confirmText}>Confirmar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btn, styles.cancelBtn]}
                onPress={() => cancelReservation(item.id)}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>
            </>
          )}

          {item.status === 'Confirmados' && (
            <>
              <TouchableOpacity
                style={[styles.btn, styles.finishBtn]}
                onPress={() => changeReservationStatus(item.id, 'finished')}
              >
                <Text style={styles.finishText}>Concluir</Text>
              </TouchableOpacity>
            </>
          )}

          {item.status === 'Concluídos' && (
            <Text style={styles.finishedLabel}>Concluído</Text>
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>AGENDAMENTOS</Text>

      <View style={styles.tabsRow}>
        <Tab label="Pendentes" value="Pendentes" tab={tab} setTab={setTab} />
        <Tab label="Confirmados" value="Confirmados" tab={tab} setTab={setTab} />
        <Tab label="Concluídos" value="Concluídos" tab={tab} setTab={setTab} />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 32 }}
        renderItem={renderItem}
      />
    </View>
  );
}

function Tab({ label, value, tab, setTab }) {
  const active = tab === value;
  return (
    <TouchableOpacity
      style={[styles.tab, active && styles.tabActive]}
      onPress={() => setTab(value)}
    >
      <Text style={[styles.tabText, active && styles.tabTextActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 16,
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: '#11141E',
    borderRadius: 999,
    padding: 4,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    borderRadius: 999,
    paddingVertical: 8,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
  },
  tabTextActive: {
    color: colors.text,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  bookTitle: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 16,
  },
  bookMeta: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
  rowButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
    flexWrap: 'wrap',
  },
  btn: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  confirmBtn: {
    backgroundColor: colors.success,
  },
  cancelBtn: {
    backgroundColor: '#2A1A1A',
  },
  finishBtn: {
    backgroundColor: colors.primary,
  },
  confirmText: {
    color: '#000',
    fontWeight: '600',
  },
  cancelText: {
    color: colors.danger,
    fontWeight: '600',
  },
  finishText: {
    color: colors.text,
    fontWeight: '600',
  },
  finishedLabel: {
    color: colors.muted,
    fontStyle: 'italic',
  },
});
