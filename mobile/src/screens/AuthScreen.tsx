import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useGame } from '../context/GameContext';
import { COLORS } from '../theme/colors';

export const AuthScreen: React.FC = () => {
  const { login, register, authLoading } = useGame();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    try {
      if (mode === 'login') {
        await login(identifier, password);
      } else {
        await register(username, email, password);
      }
    } catch (err) {
      setError((err as Error).message || 'Une erreur est survenue.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>MP</Text>
          </View>
          <Text style={styles.title}>Otakukritere</Text>
          <Text style={styles.subtitle}>
            {mode === 'login'
              ? 'Connecte-toi pour retrouver ton rang et tes stats'
              : 'Crée ton compte pour entrer dans le classement mondial'}
          </Text>

          <View style={styles.switcher}>
            <TouchableOpacity
              onPress={() => {
                setMode('login');
                setError(null);
              }}
              style={[styles.switchBtn, mode === 'login' && styles.switchBtnActive]}
            >
              <Text style={[styles.switchText, mode === 'login' && styles.switchTextActive]}>
                Connexion
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setMode('register');
                setError(null);
              }}
              style={[styles.switchBtn, mode === 'register' && styles.switchBtnActive]}
            >
              <Text style={[styles.switchText, mode === 'register' && styles.switchTextActive]}>
                Inscription
              </Text>
            </TouchableOpacity>
          </View>

          {error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {mode === 'register' ? (
            <>
              <Text style={styles.label}>PSEUDO OTAKU</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Uchiha_Pro"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
              />
              <Text style={styles.label}>ADRESSE E-MAIL</Text>
              <TextInput
                style={styles.input}
                placeholder="otaku@exemple.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </>
          ) : (
            <>
              <Text style={styles.label}>PSEUDO OU E-MAIL</Text>
              <TextInput
                style={styles.input}
                placeholder="Ton pseudo ou ton e-mail"
                value={identifier}
                onChangeText={setIdentifier}
                autoCapitalize="none"
              />
            </>
          )}

          <Text style={styles.label}>MOT DE PASSE</Text>
          <TextInput
            style={styles.input}
            placeholder="Minimum 6 caractères"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity
            onPress={handleSubmit}
            disabled={authLoading}
            style={[styles.submitBtn, authLoading && { opacity: 0.6 }]}
          >
            <Text style={styles.submitText}>
              {authLoading
                ? 'CHARGEMENT...'
                : mode === 'login'
                ? 'SE CONNECTER'
                : 'CRÉER MON COMPTE'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  logoText: {
    color: COLORS.onPrimary,
    fontSize: 24,
    fontWeight: '900',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.onSurface,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 20,
  },
  switcher: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceLow,
    borderRadius: 999,
    padding: 4,
    marginBottom: 18,
  },
  switchBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: 'center',
  },
  switchBtnActive: {
    backgroundColor: COLORS.primary,
  },
  switchText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.onSurfaceVariant,
  },
  switchTextActive: {
    color: COLORS.onPrimary,
  },
  errorBox: {
    backgroundColor: COLORS.errorContainer,
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
  },
  errorText: {
    color: COLORS.onErrorContainer,
    fontSize: 12,
    fontWeight: '600',
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.onSurfaceVariant,
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    height: 48,
    backgroundColor: COLORS.surfaceLow,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: COLORS.onSurface,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
  },
  submitBtn: {
    height: 50,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  submitText: {
    color: COLORS.onPrimary,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
