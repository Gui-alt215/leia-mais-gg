// src/screens/onboarding/ProfileSetupScreen.js
import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import colors from '../../theme/colors';

export default function ProfileSetupScreen({ navigation }) {
  const { user, setUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [birth, setBirth] = useState('');

  function handleContinue() {
    if (user) {
      setUser({
        ...user,
        name,
        phone,
        birth,
      });
    }
    navigation.navigate('Login');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>COMPLETE SEU PERFIL</Text>
      <Text style={styles.subtitle}>
        Só mais alguns detalhes para personalizar sua experiência.
      </Text>

      <Label>Nome completo</Label>
      <Input value={name} onChangeText={setName} placeholder="Seu nome" />

      <Label>Número de telefone</Label>
      <Input
        value={phone}
        onChangeText={setPhone}
        placeholder="(00) 00000-0000"
        keyboardType="phone-pad"
      />

      <Label>Data de nascimento</Label>
      <Input
        value={birth}
        onChangeText={setBirth}
        placeholder="dd/mm/aaaa"
      />

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.secondaryText}>Pular</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryBtn} onPress={handleContinue}>
          <Text style={styles.primaryText}>Continuar</Text>
        </TouchableOpacity>
      </View>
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
      style={styles.input}
      placeholderTextColor={colors.muted}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24 },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  subtitle: { color: colors.muted, fontSize: 13, marginBottom: 16 },
  label: {
    color: colors.muted,
    marginTop: 8,
    marginBottom: 4,
    fontSize: 12,
  },
  input: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.outline,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: colors.text,
    backgroundColor: colors.surface,
  },
  footer: { flexDirection: 'row', marginTop: 24, gap: 12 },
  secondaryBtn: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.surfaceAlt,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryText: { color: colors.muted, fontWeight: '600' },
  primaryBtn: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryText: { color: colors.text, fontWeight: '700' },
});
