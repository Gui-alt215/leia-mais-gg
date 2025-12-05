import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import colors from '../../theme/colors';
import { LibraryContext } from '../../context/LibraryContext';
import * as ImagePicker from 'expo-image-picker';

export default function BookFormScreen({ navigation }) {
  const { addBook } = useContext(LibraryContext);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const [description, setDescription] = useState('');
  const [cover, setCover] = useState(null);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      aspect: [4, 5],
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      console.log(result.assets[0].uri);
      setCover(result.assets[0].uri);
    }
  }

  async function handleSave() {
    if (!title || !author || !genre) {
      alert('Preencha todos os campos obrigatórios!');
      return;
    }

    // Garante que o gênero seja salvo limpinho
    const cleanedGenre = genre.trim();

    await addBook(
      { title, author, genre: cleanedGenre, description },
      cover
    );

    alert('Livro adicionado com sucesso!');
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Novo Livro</Text>

      {/* Upload da capa */}
      <TouchableOpacity style={styles.coverUpload} onPress={pickImage}>
        {cover ? (
          <Image source={{ uri: cover }} style={styles.coverImage} />
        ) : (
          <Text style={styles.coverText}>Adicionar capa</Text>
        )}
      </TouchableOpacity>

      {/* INPUTS */}
      <Text style={styles.label}>Título</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: O Iluminado"
        placeholderTextColor={colors.muted}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Autor</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Stephen King"
        placeholderTextColor={colors.muted}
        value={author}
        onChangeText={setAuthor}
      />

      <Text style={styles.label}>Gênero</Text>
      <TextInput
        style={styles.input}
        placeholder='Use um dos gêneros: Terror, Fantasia, Romance, Suspense, Ficação Científica, Aventura, Biografia, HQs'
        placeholderTextColor={colors.muted}
        value={genre}
        onChangeText={setGenre}
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={[styles.input, styles.textarea]}
        multiline
        numberOfLines={5}
        placeholder="Sinopse do livro..."
        placeholderTextColor={colors.muted}
        value={description}
        onChangeText={setDescription}
      />

      {/* BOTÃO */}
      <TouchableOpacity style={styles.primaryBtn} onPress={handleSave}>
        <Text style={styles.primaryBtnText}>Salvar</Text>
      </TouchableOpacity>

      <View style={{ height: 50 }} />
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
    marginBottom: 20,
    letterSpacing: 1,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: colors.surface,
    padding: 14,
    borderRadius: 12,
    color: colors.text,
    fontSize: 14,
  },
  textarea: {
    height: 130,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 999,
    marginTop: 30,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  coverUpload: {
    width: '100%',
    height: 200,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 16,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverText: {
    color: colors.muted,
    fontSize: 16,
  },
  coverImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
});
