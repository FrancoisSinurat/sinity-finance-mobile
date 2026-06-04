import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { profileService } from '@/lib/api';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors, hexAlpha } from '@/lib/theme/palette';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { haptics } from '@/lib/haptics';

export function ProfileScreen() {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');

  useEffect(() => {
    void (async () => {
      try {
        const me = await profileService.getMe();
        setName(me.name);
        setEmail(me.email);
        setPhone(me.phone ?? '');
        setBio(me.bio ?? '');
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const save = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await profileService.updateMe({ name, phone, bio });
      haptics.success();
      setMessage('Profil tersimpan.');
    } catch (e) {
      haptics.error();
      setMessage(e instanceof Error ? e.message : 'Gagal menyimpan.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen title="Profil" loading={loading}>
      <View style={styles.avatarWrap}>
        <View
          style={[
            styles.avatar,
            { backgroundColor: hexAlpha(palette.primary, 0.16), borderColor: palette.primary },
          ]}>
          <Icon name="person" size={42} color={palette.primary} />
        </View>
        <Text style={[styles.name, { color: colors.text }]}>{name || 'Sinify User'}</Text>
        <Text style={{ color: colors.muted }}>{email}</Text>
      </View>

      <Card>
        <Input label="Nama" value={name} onChangeText={setName} />
        <Input label="Telepon" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Input
          label="Bio"
          value={bio}
          onChangeText={setBio}
          multiline
          numberOfLines={4}
          style={{ minHeight: 90, textAlignVertical: 'top' }}
        />
        <Button label={saving ? 'Menyimpan...' : 'Simpan'} loading={saving} onPress={() => void save()} />
        {message ? (
          <Text style={{ color: colors.muted, fontSize: 12, textAlign: 'center' }}>{message}</Text>
        ) : null}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatarWrap: { alignItems: 'center', gap: 6, paddingVertical: 8 },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontSize: 18, fontWeight: '800' },
});
