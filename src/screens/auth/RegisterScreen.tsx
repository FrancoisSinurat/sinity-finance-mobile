import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { authService } from '@/lib/api';
import { setToken } from '@/lib/auth';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors, hexAlpha } from '@/lib/theme/palette';
import { AuthGradientButton } from '@/components/auth/AuthGradientButton';
import { AuthScreenShell } from '@/components/auth/AuthScreenShell';
import { SinifyWordmark } from '@/components/branding/SinifyWordmark';
import { Input } from '@/components/ui/Input';
import { haptics } from '@/lib/haptics';
import type { AuthStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

export function RegisterScreen() {
  const navigation = useNavigation<Nav>();
  const { refresh } = useAuth();
  const { theme, colorTheme } = useTheme();
  const palette = getPalette(colorTheme);
  const colors = getScreenColors(theme, colorTheme);
  const { width } = useWindowDimensions();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const isSuccess = message.toLowerCase().includes('berhasil');
  const maxContentWidth = Math.min(width - 40, 390);
  const isDark = theme === 'dark';

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      haptics.warning();
      setMessage('Password tidak sama.');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const generatedName = name.trim() || email.split('@')[0]?.trim() || 'Sinify User';
      const result = await authService.register({ name: generatedName, email, password });
      await setToken(result.token);
      await refresh();
      haptics.success();
    } catch (err) {
      haptics.error();
      setMessage(err instanceof Error ? err.message : 'Gagal daftar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreenShell showBack>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={[styles.content, { maxWidth: maxContentWidth }]}>
            <View style={styles.brandBlock}>
              <SinifyWordmark color={isDark ? palette.primaryMuted : palette.primaryDeep} size="md" />
              <Text style={[styles.brandHint, { color: colors.muted }]}>
                Your finance theme, your rules
              </Text>
            </View>

            <View
              style={[
                styles.panel,
                {
                  backgroundColor: isDark ? 'rgba(15,23,42,0.82)' : 'rgba(255,255,255,0.82)',
                  borderColor: isDark ? 'rgba(148,163,184,0.18)' : hexAlpha(palette.border, 0.75),
                },
              ]}>
              <View style={styles.header}>
                <Text style={[styles.eyebrow, { color: palette.primary }]}>Start fresh</Text>
                <Text style={[styles.title, { color: colors.text }]}>Buat akun</Text>
              </View>

              <Input autoComplete="name" value={name} onChangeText={setName} placeholder="Nama" editable={!loading} />
              <Input
                autoCapitalize="none"
                autoComplete="email"
                textContentType="emailAddress"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                editable={!loading}
              />
              <Input
                autoComplete="password-new"
                textContentType="newPassword"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                editable={!loading}
              />
              <Input
                autoComplete="password-new"
                textContentType="newPassword"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirm Password"
                editable={!loading}
              />

              <AuthGradientButton
                label={loading ? 'Memproses...' : 'Daftar'}
                disabled={loading}
                onPress={() => void handleRegister()}
                containerStyle={styles.submit}
              />

              {message ? (
                <Text
                  style={[
                    styles.banner,
                    {
                      color: isSuccess ? '#15803d' : '#dc2626',
                      backgroundColor: isSuccess
                        ? 'rgba(34,197,94,0.12)'
                        : 'rgba(220,38,38,0.1)',
                    },
                  ]}>
                  {message}
                </Text>
              ) : null}

              <Text style={[styles.footer, { color: colors.muted }]}>
                Punya akun?{' '}
                <Pressable onPress={() => navigation.navigate('Login')}>
                  <Text style={{ color: palette.primary, fontWeight: '700' }}>Masuk</Text>
                </Pressable>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AuthScreenShell>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', alignSelf: 'center', gap: 22 },
  brandBlock: { alignItems: 'center', gap: 6 },
  brandHint: { fontSize: 12, fontWeight: '600', letterSpacing: 0.2 },
  panel: { borderWidth: 1, borderRadius: 28, gap: 14, padding: 20, elevation: 5 },
  header: { gap: 4, marginBottom: 2 },
  eyebrow: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.2 },
  title: { fontSize: 23, fontWeight: '800', letterSpacing: -0.5 },
  submit: { marginTop: 6 },
  banner: {
    borderRadius: 14,
    fontSize: 14,
    fontWeight: '600',
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 10,
    textAlign: 'center',
  },
  footer: { fontSize: 14, marginTop: 2, textAlign: 'center' },
});
