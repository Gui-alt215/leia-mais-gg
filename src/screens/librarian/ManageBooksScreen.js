// src/screens/admin/ManageBooksScreen.js
import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LibraryContext } from '../../context/LibraryContext';
import { useNavigation } from '@react-navigation/native';

const colors = {
  background: '#05060A',
  card: '#141622',
  primary: '#FF7A1A',
  text: '#FFFFFF',
  muted: '#8C90A3',
  danger: '#FF4B4B',
};

export default function ManageBooksScreen() {
  const { books, deleteBook } = useContext(LibraryContext);
  const navigation = useNavigation();

  function renderItem({ item }) {
    const hasCover = !!item.cover;

    return (
      <View style={styles.card}>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {hasCover ? (
              <Image
                source={{ uri: item.cover }}
                style={{ width: '20%', aspectRatio: 4 / 5, borderRadius: 8 }}
              />
            ) : (
              <View
                style={{
                  width: '20%',
                  aspectRatio: 4 / 5,
                  borderRadius: 8,
                  backgroundColor: '#222436',
                }}
              />
            )}

            <View style={{ marginLeft: 20, flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.author}>{item.author}</Text>
              <Text style={styles.info}>
                {item.availableCopies ?? 0} de {item.totalCopies ?? 0} disponíveis
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonsCol}>
          <TouchableOpacity
            style={[styles.smallButton, styles.editButton]}
            onPress={() =>
              navigation.navigate('BookForm', {
                mode: 'edit',
                bookId: item.id,
              })
            }
          >
            <Text style={styles.editText}>Editar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallButton, styles.deleteButton]}
            onPress={() => deleteBook(item.id)}
          >
            <Text style={styles.deleteText}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>LIVROS</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('BookForm', { mode: 'create' })}
        >
          <Text style={styles.addButtonText}>+ Novo</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={books}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 32 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 18,
    letterSpacing: 2,
    fontWeight: '700',
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  addButtonText: {
    color: colors.text,
    fontWeight: '600',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  title: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 16,
  },
  author: {
    color: colors.muted,
    fontSize: 13,
    marginBottom: 4,
  },
  info: {
    color: colors.muted,
    fontSize: 12,
  },
  buttonsCol: {
    justifyContent: 'space-between',
  },
  smallButton: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  editButton: {
    borderWidth: 1,
    borderColor: colors.primary,
  },
  deleteButton: {
    marginTop: 4,
    backgroundColor: '#2A1A1A',
  },
  editText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  deleteText: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: '600',
  },
});
