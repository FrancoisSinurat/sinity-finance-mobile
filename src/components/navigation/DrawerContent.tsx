import {
  DrawerContentScrollView,
  type DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { logout } from '@/lib/auth';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme, type ColorTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors, hexAlpha } from '@/lib/theme/palette';
import { SinifyWordmark } from '@/components/branding/SinifyWordmark';
import { haptics } from '@/lib/haptics';

type MenuItem = {
  name: keyof import('@/navigation/types').AppDrawerParamList;
  label: string;
  icon: string;
};

const menu: MenuItem[] = [
  { name: 'Dashboard', label: 'Dashboard', icon: 'grid-outline' },
  { name: 'Pemasukkan', label: 'Pemasukkan', icon: 'arrow-down-circle-outline' },
  { name: 'Pengeluaran', label: 'Pengeluaran', icon: 'arrow-up-circle-outline' },
  { name: 'Budget', label: 'Budget', icon: 'wallet-outline' },
  { name: 'Goals', label: 'Target', icon: 'trophy-outline' },
  { name: 'Accounts', label: 'Rekening', icon: 'card-outline' },
  { name: 'Reports', label: 'Laporan', icon: 'stats-chart-outline' },
  { name: 'Catering', label: 'Catering', icon: 'restaurant-outline' },
  { name: 'Settings', label: 'Settings', icon: 'settings-outline' },
  { name: 'Assistant', label: 'AI Assistant', icon: 'sparkles-outline' },
];

const colorThemes: { id: ColorTheme; label: string; tint: string }[] = [
  { id: 'pink', label: 'Pink', tint: '#ec4899' },
  { id: 'sky', label: 'Sky', tint: '#0ea5e9' },
  { id: 'indigo', label: 'Indigo', tint: '#6366f1' },
  { id: 'green', label: 'Green', tint: '#22c55e' },
];

export function DrawerContent(props: DrawerContentComponentProps) {
  const { refresh } = useAuth();
  const { theme, colorTheme, toggleTheme, setColorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const activeRoute = props.state.routeNames[props.state.index];

  const handleLogout = async () => {
    haptics.medium();
    await logout();
    await refresh();
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[styles.container, { backgroundColor: colors.card }]}>
      <View style={styles.header}>
        <SinifyWordmark color={palette.primary} size="md" />
        <Text style={[styles.tagline, { color: colors.muted }]}>Smart money, simple flow</Text>
      </View>

      <View style={styles.menu}>
        {menu.map((item) => {
          const isActive = activeRoute === item.name;
          return (
            <Pressable
              key={item.name}
              onPress={() => {
                haptics.select();
                props.navigation.navigate(item.name);
              }}
              style={({ pressed }) => [
                styles.item,
                {
                  backgroundColor: isActive
                    ? hexAlpha(palette.primary, theme === 'dark' ? 0.18 : 0.12)
                    : pressed
                      ? hexAlpha(palette.primary, 0.06)
                      : 'transparent',
                },
              ]}>
              <Icon
                name={item.icon}
                size={20}
                color={isActive ? palette.primary : colors.muted}
              />
              <Text
                style={[
                  styles.itemLabel,
                  { color: isActive ? palette.primary : colors.text },
                ]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <View style={styles.themeRow}>
        <Text style={[styles.sectionLabel, { color: colors.muted }]}>Warna aksen</Text>
        <View style={styles.colorRow}>
          {colorThemes.map((c) => (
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
                  transform: [{ scale: colorTheme === c.id ? 1.1 : 1 }],
                },
              ]}
            />
          ))}
        </View>
      </View>

      <Pressable
        onPress={() => {
          haptics.light();
          toggleTheme();
        }}
        style={({ pressed }) => [
          styles.item,
          { backgroundColor: pressed ? hexAlpha(palette.primary, 0.06) : 'transparent' },
        ]}>
        <Icon
          name={theme === 'dark' ? 'sunny-outline' : 'moon-outline'}
          size={20}
          color={colors.muted}
        />
        <Text style={[styles.itemLabel, { color: colors.text }]}>
          Mode {theme === 'dark' ? 'terang' : 'gelap'}
        </Text>
      </Pressable>

      <Pressable
        onPress={() => {
          haptics.select();
          props.navigation.navigate('Profile');
        }}
        style={({ pressed }) => [
          styles.item,
          { backgroundColor: pressed ? hexAlpha(palette.primary, 0.06) : 'transparent' },
        ]}>
        <Icon name="person-outline" size={20} color={colors.muted} />
        <Text style={[styles.itemLabel, { color: colors.text }]}>Profil</Text>
      </Pressable>

      <Pressable
        onPress={() => void handleLogout()}
        style={({ pressed }) => [
          styles.item,
          { backgroundColor: pressed ? 'rgba(220,38,38,0.08)' : 'transparent' },
        ]}>
        <Icon name="log-out-outline" size={20} color="#dc2626" />
        <Text style={[styles.itemLabel, { color: '#dc2626', fontWeight: '700' }]}>Logout</Text>
      </Pressable>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 24, paddingBottom: 24 },
  header: { alignItems: 'flex-start', paddingHorizontal: 18, marginBottom: 16, gap: 4 },
  tagline: { fontSize: 12, fontWeight: '600', letterSpacing: 0.2 },
  menu: { paddingHorizontal: 10, gap: 2 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    marginHorizontal: 4,
  },
  itemLabel: { fontSize: 15, fontWeight: '600' },
  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 18, marginVertical: 12 },
  themeRow: { paddingHorizontal: 18, paddingVertical: 8, gap: 8 },
  sectionLabel: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  colorRow: { flexDirection: 'row', gap: 10 },
  colorChip: { width: 28, height: 28, borderRadius: 14 },
});
