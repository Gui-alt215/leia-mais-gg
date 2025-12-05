import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import colors from '../../theme/colors';

export default function OnboardingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ImageBackground
         source={require('../../../assets/images/onboarding.png')} // ajuste para sua imagem
        style={styles.headerImage}
        imageStyle={{ opacity: 0.9 }}
      />
      <View style={styles.content}>
        <Text style={styles.title}>
          O APLICATIVO DE BIBLIOTECA{'\n'}QUE VAI FACILITAR SUA VIDA
        </Text>
        <Text style={styles.subtitle}>
          Encontre, agende e acompanhe seus livros da biblioteca da escola em um
          só lugar.
        </Text>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate('GenreSelection')}
        >
          <Text style={styles.primaryText}>Vamos começar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.secondaryText}>Já tem uma conta? Faça login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  headerImage: { width: '100%', height: '45%' },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 24 },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  subtitle: { color: colors.muted, fontSize: 13, lineHeight: 20, marginBottom: 24 },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryText: { color: colors.text, fontWeight: '700', fontSize: 15 },
  secondaryBtn: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.text,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryText: { color: colors.text, fontWeight: '600', fontSize: 13 },
});
