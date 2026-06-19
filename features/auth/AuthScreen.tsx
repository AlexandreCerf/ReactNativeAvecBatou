import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button, Card, Chip, Screen, Title, transportStyles, useTransportColors } from '@/components/transport-ui';
import { useAuth } from '@/contexts/auth';
import { useAppTheme } from '@/contexts/theme';
import type { ThemeMode } from '@/contexts/theme';
import { api } from '@/services/api';
import { LoginForm } from './components/LoginForm';
import { ProfileForm } from './components/ProfileForm';
import { RegisterForm } from './components/RegisterForm';
import type { LoginFormValues, ProfileFormValues, RegisterFormValues } from './schemas/auth-schemas';

export default function AuthScreen() {
  const colors = useTransportColors();
  const auth = useAuth();
  const { themeMode, setThemeMode } = useAppTheme();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [error, setError] = useState('');

  const run = async (action: () => Promise<void>) => {
    setError('');
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
    }
  };

  const submitLogin = (values: LoginFormValues) => run(() => auth.signIn(values));
  const submitRegister = (values: RegisterFormValues) => run(() => auth.register(values));
  const submitProfile = (values: ProfileFormValues) => run(async () => {
    const payload = {
      name: values.name,
      email: values.email,
      ...(values.password ? { password: values.password } : {})
    };
    auth.updateUser(await api.updateMe(payload));
    Alert.alert('Profil', 'Profil mis a jour.');
  });

  return (
    <Screen>
      <ScrollView contentContainerStyle={transportStyles.scroll}>
        <Title>{auth.user ? 'Compte' : 'Transport Live'}</Title>
        <ThemeSelector selectedMode={themeMode} onSelect={setThemeMode} />

        {!auth.user ? (
          <View style={transportStyles.row}>
            <Chip label="Connexion" selected={mode === 'login'} onPress={() => setMode('login')} />
            <Chip label="Inscription" selected={mode === 'register'} onPress={() => setMode('register')} />
          </View>
        ) : null}

        {auth.user ? (
          <ProfileForm user={auth.user} onSubmit={submitProfile} />
        ) : mode === 'login' ? (
          <LoginForm onSubmit={submitLogin} />
        ) : (
          <RegisterForm onSubmit={submitRegister} />
        )}

        {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}
        {auth.user ? <Button label="Se deconnecter" icon="log-out-outline" variant="secondary" onPress={auth.signOut} /> : null}
      </ScrollView>
    </Screen>
  );
}

function ThemeSelector({
  selectedMode,
  onSelect
}: {
  selectedMode: ThemeMode;
  onSelect: (mode: ThemeMode) => void;
}) {
  const colors = useTransportColors();

  return (
    <Card>
      <Text style={[transportStyles.strong, { color: colors.text }]}>Theme</Text>
      <View style={transportStyles.row}>
        <Chip label="Clair" selected={selectedMode === 'light'} onPress={() => onSelect('light')} />
        <Chip label="Sombre" selected={selectedMode === 'dark'} onPress={() => onSelect('dark')} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  error: {
    fontWeight: '800'
  }
});
