import { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { settingsService } from '@/lib/api';
import { useTheme, type ColorTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors } from '@/lib/theme/palette';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Divider } from '@/components/ui/Divider';
import { Button } from '@/components/ui/Button';
import { haptics } from '@/lib/haptics';
import { registerForPushNotifications } from '@/lib/notifications';

const colorOptions: { id: ColorTheme; label: string; tint: string }[] = [
  { id: 'pink', label: 'Pink', tint: '#ec4899' },
  { id: 'sky', label: 'Sky', tint: '#0ea5e9' },
  { id: 'indigo', label: 'Indigo', tint: '#6366f1' },
  { id: 'green', label: 'Green', tint: '#22c55e' },
];

export function SettingsScreen() {
  const { theme, colorTheme, toggleTheme, setColorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const [notifyPush, setNotifyPush] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleTogglePush = async (next: boolean) => {
    haptics.light();
    setNotifyPush(next);
    if (next) {
      const token = await registerForPushNotifications();
      if (!token) setMessage('Izin notifikasi belum aktif atau FCM belum dikonfigurasi (Phase 16).');
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    setMessage(null);
    try {
      await settingsService.update({
        theme,
        color_theme: colorTheme,
        notify_push: notifyPush,
      });
      haptics.success();
      setMessage('Berhasil sinkron ke server.');
    } catch (e) {
      haptics.error();
      setMessage(e instanceof Error ? e.message : 'Gagal sinkron.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <Screen title="Settings" subtitle="Tema, notifikasi, sinkronisasi">
      <Card>
        <Text style={[styles.section, { color: colors.text }]}>Tampilan</Text>

        <View style={styles.row}>
          <Icon name="moon-outline" size={20} color={colors.muted} />
          <Text style={[styles.rowLabel, { color: colors.text }]}>Mode gelap</Text>
          <Switch
            value={theme === 'dark'}
            onValueChange={toggleTheme}
            thumbColor={theme === 'dark' ? palette.primary : '#fff'}
            trackColor={{ false: '#cbd5e1', true: palette.primaryMuted }}
          />
        </View>

        <Divider />

        <Text style={[styles.rowLabel, { color: colors.muted, fontSize: 12, fontWeight: '700' }]}>
          Warna aksen
        </Text>
        <View style={styles.colorRow}>
          {colorOptions.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => {
                haptics.light();
                setColorTheme(c.id);
              }}
              style={[
                styles.colorChip,
                {
                  backgroundColor: c.tint,
                  borderWidth: colorTheme === c.id ? 3 : 0,
                  borderColor: colors.card,
                  transform: [{ scale: colorTheme === c.id ? 1.12 : 1 }],
                },
              ]}>
              {colorTheme === c.id ? <Icon name="checkmark" size={16} color="#fff" /> : null}
            </Pressable>
          ))}
        </View>
      </Card>

      <Card>
        <Text style={[styles.section, { color: colors.text }]}>Notifikasi</Text>
        <View style={styles.row}>
          <Icon name="notifications-outline" size={20} color={colors.muted} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowLabel, { color: colors.text }]}>Push notification</Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>
              Budget alert & pengingat (Phase 16)
            </Text>
          </View>
          <Switch
            value={notifyPush}
            onValueChange={(v) => void handleTogglePush(v)}
            thumbColor={notifyPush ? palette.primary : '#fff'}
            trackColor={{ false: '#cbd5e1', true: palette.primaryMuted }}
          />
        </View>
      </Card>

      <Card>
        <Text style={[styles.section, { color: colors.text }]}>Sinkronisasi</Text>
        <Text style={{ color: colors.muted, fontSize: 13 }}>
          Kirim preferensi tema & notifikasi ke server agar tetap konsisten antar device.
        </Text>
        <Button
          label={syncing ? 'Menyimpan...' : 'Sinkronkan ke server'}
          loading={syncing}
          onPress={() => void handleSync()}
        />
        {message ? (
          <Text style={{ color: colors.muted, fontSize: 12, textAlign: 'center' }}>{message}</Text>
        ) : null}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 16, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 4 },
  rowLabel: { fontSize: 15, fontWeight: '600', flex: 1 },
  colorRow: { flexDirection: 'row', gap: 14, paddingVertical: 8 },
  colorChip: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
