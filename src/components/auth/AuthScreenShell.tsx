import { type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { SINIFY_BRAND } from '@/constants/brand';
import { useTheme } from '@/contexts/ThemeContext';
import { getAuthBackgroundGradient, getPalette, hexAlpha } from '@/lib/theme/palette';

type AuthScreenShellProps = {
  children: ReactNode;
  showBack?: boolean;
};

export function AuthScreenShell({ children, showBack }: AuthScreenShellProps) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { theme, colorTheme, toggleTheme } = useTheme();
  const palette = getPalette(colorTheme);
  const bg = getAuthBackgroundGradient(theme, colorTheme);
  const isDark = theme === 'dark';

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[...bg.colors]}
        locations={[...bg.locations]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          styles.accentOrb,
          { backgroundColor: hexAlpha(palette.primaryMuted, isDark ? 0.16 : 0.24) },
        ]}
      />
      <View
        style={[
          styles.accentOrbSmall,
          { backgroundColor: hexAlpha(palette.blobSoft, isDark ? 0.1 : 0.18) },
        ]}
      />

      {showBack && navigation.canGoBack() ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Kembali"
          hitSlop={12}
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.backButton,
            { top: Math.max(insets.top, 8) + 8, opacity: pressed ? 0.65 : 1 },
          ]}>
          <Icon
            name="arrow-back"
            size={22}
            color={isDark ? palette.primaryMuted : palette.primaryDeep}
          />
        </Pressable>
      ) : null}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={theme === 'light' ? 'Mode gelap' : 'Mode terang'}
        hitSlop={10}
        onPress={toggleTheme}
        style={({ pressed }) => [
          styles.themeButton,
          {
            top: Math.max(insets.top, 8) + 8,
            borderColor: isDark ? 'rgba(148,163,184,0.2)' : hexAlpha(palette.border, 0.72),
            backgroundColor: isDark ? 'rgba(15,23,42,0.72)' : 'rgba(255,255,255,0.82)',
            opacity: pressed ? 0.72 : 1,
          },
        ]}>
        <Icon
          name={theme === 'light' ? 'moon-outline' : 'sunny-outline'}
          size={19}
          color={theme === 'light' ? palette.primaryDeep : '#fbbf24'}
        />
      </Pressable>

      <View
        style={[
          styles.inner,
          {
            paddingHorizontal: 16,
            paddingTop: Math.max(insets.top, 8) + (showBack ? 54 : 26),
            paddingBottom: Math.max(insets.bottom, 16) + 16,
          },
        ]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: SINIFY_BRAND.surface, overflow: 'hidden' },
  accentOrb: {
    position: 'absolute',
    top: -72,
    right: -72,
    width: 180,
    height: 180,
    borderRadius: 110,
    pointerEvents: 'none',
  },
  accentOrbSmall: {
    position: 'absolute',
    bottom: -70,
    left: -78,
    width: 180,
    height: 180,
    borderRadius: 90,
    pointerEvents: 'none',
  },
  backButton: { position: 'absolute', left: 20, zIndex: 2, padding: 4 },
  themeButton: {
    position: 'absolute',
    right: 18,
    zIndex: 2,
    borderWidth: StyleSheet.hairlineWidth + 1,
    borderRadius: 999,
    padding: 10,
  },
  inner: { flex: 1, justifyContent: 'center' },
});
