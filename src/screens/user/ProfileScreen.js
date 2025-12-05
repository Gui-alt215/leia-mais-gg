// src/screens/user/ProfileScreen.js
import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import colors from '../../theme/colors';
import { AuthContext } from '../../context/AuthContext';

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);

  // Campos extras só para exibição/edição local por enquanto
  const [phone, setPhone] = useState('');
  const [birth, setBirth] = useState('');

  const accountLabel =
    user?.role === 'librarian' ? 'Bibliotecário(a)' : 'Usuário(a)';

  return (
    <View style={styles.container}>
      {/* Header Leia+ / Leia S */}
      <Text style={styles.header}>LEIA +</Text>

      {/* Cartão principal */}
      <View style={styles.card}>
        {/* Avatar */}
        <View style={styles.avatarWrapper}>
          <Image
            source={{
              uri:
                'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
            }}
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.editAvatarBtn}>
            <Text style={styles.editAvatarText}>✎</Text>
          </TouchableOpacity>
        </View>

        {/* Nome */}
        <Label>Nome</Label>
        <Input
          value={user?.name || ''}
          editable={false}
        />

        {/* Tipo de conta (Usuário / Bibliotecário) */}
        <Label>Tipo de conta</Label>
        <Input value={accountLabel} editable={false} />

        {/* Telefone */}
        <Label>Número de telefone</Label>
        <Input
          value={phone}
          onChangeText={setPhone}
          placeholder="(00) 00000-0000"
        />

        {/* Email */}
        <Label>Email</Label>
        <Input
          value={user?.email || ''}
          editable={false}
        />

        {/* Data de nascimento */}
        <Label>Data de nascimento</Label>
        <Input
          value={birth}
          onChangeText={setBirth}
          placeholder="dd/mm/aaaa"
        />
      </View>

      {/* Botões principais */}
      <TouchableOpacity style={styles.primaryBtn}>
        <Text style={styles.primaryBtnText}>Salvar alterações</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Sair da conta</Text>
      </TouchableOpacity>
    </View>
  );
}

function Label({ children }) {
  return <Text style={styles.label}>{children}</Text>;
}

function Input(props) {
  return (
    <TextInput
      {...props}
      style={[styles.input, !props.editable && styles.inputDisabled]}
      placeholderTextColor={colors.muted}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  header: {
    color: colors.text,
    fontSize: 18,
    letterSpacing: 4,
    fontWeight: '700',
    marginBottom: 18,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 16,
  },
  avatarWrapper: {
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: (82 / 2) - 10,
    backgroundColor: colors.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
  },
  editAvatarText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  label: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.outline,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: colors.text,
    fontSize: 14,
    backgroundColor: colors.surface,
  },
  inputDisabled: {
    borderColor: colors.surfaceAlt,
    color: colors.muted,
  },
  primaryBtn: {
    marginTop: 20,
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 15,
  },
  logoutBtn: {
    marginTop: 14,
    alignItems: 'center',
  },
  logoutText: {
    color: colors.muted,
    fontSize: 13,
  },
});
