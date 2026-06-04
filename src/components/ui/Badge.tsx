import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, hexAlpha } from '@/lib/theme/palette';

type BadgeTone = 'primary' | 'success' | 'warning' | 'danger' | 'muted';

type BadgeProps = {
  label: string;
  tone?: BadgeTone;
  style?: StyleProp<ViewStyle>;
};

const toneMap: Record<BadgeTone, { bg: string; fg: string }> = {
  primary: { bg: '', fg: '' },
  success: { bg: 'rgba(34,197,94,0.12)', fg: '#16a34a' },
  warning: { bg: 'rgba(251,191,36,0.16)', fg: '#b45309' },
  danger: { bg: 'rgba(220,38,38,0.12)', fg: '#dc2626' },
  muted: { bg: 'rgba(100,116,139,0.12)', fg: '#475569' },
};

export function Badge({ label, tone = 'primary', style }: BadgeProps) {
  const { colorTheme } = useTheme();
  const palette = getPalette(colorTheme);
  const { bg, fg } =
    tone === 'primary'
      ? { bg: hexAlpha(palette.primary, 0.14), fg: palette.primaryDeep }
      : toneMap[tone];

  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      <Text style={[styles.label, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  label: { fontSize: 11, fontWeight: '700', letterSpacing: 0.2, textTransform: 'uppercase' },
});
