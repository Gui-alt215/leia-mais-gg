// src/screens/auth/RegisterScreen.js
import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import colors from '../../theme/colors';
import { AuthContext } from '../../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const { register } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // 'user' | 'librarian'
console.log("role:",role)
  async function handleRegister() {
    try {
      await register( email, password, role, name );
    } catch (e) {
      console.log(e);
      alert('Erro ao criar conta.');
    }
  }
console.log(email, password, role);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRIAR CONTA</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Seu nome"
        placeholderTextColor={colors.muted}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="seu@email.com"
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="••••••••"
        placeholderTextColor={colors.muted}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={[styles.label, { marginTop: 12 }]}>Tipo de conta</Text>
      <View style={styles.roleRow}>
        <TouchableOpacity
          style={[styles.roleChip, role === 'user' && styles.roleChipActive]}
          onPress={() => setRole('user')}
        >
          <Text
            style={[
              styles.roleText,
              role === 'user' && styles.roleTextActive,
            ]}
          >
            Usuário
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.roleChip,
            role === 'librarian' && styles.roleChipActive,
          ]}
          onPress={() => setRole('librarian')}
        >
          <Text
            style={[
              styles.roleText,
              role === 'librarian' && styles.roleTextActive,
            ]}
          >
            Bibliotecário
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={handleRegister}>
        <Text style={styles.primaryText}>Criar conta</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>
          Já tem conta? Entrar
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, paddingTop: 60 },
  title: { color: colors.text, fontSize: 22, fontWeight: '800', marginBottom: 24 },
  label: { color: colors.muted, fontSize: 12, marginBottom: 4 },
  input: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.outline,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.surface,
    color: colors.text,
    marginBottom: 12,
  },
  roleRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  roleChip: {
    flex: 1,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
  },
  roleChipActive: {
    borderWidth: 1,
    borderColor: colors.primary,
  },
  roleText: { color: colors.muted, fontWeight: '600' },
  roleTextActive: { color: colors.primary },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryText: { color: colors.text, fontWeight: '700' },
  link: { color: colors.muted, marginTop: 16, textAlign: 'center' },
});
