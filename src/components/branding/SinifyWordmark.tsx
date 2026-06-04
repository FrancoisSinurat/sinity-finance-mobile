import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { SINIFY_BRAND } from '@/constants/brand';

type SinifyWordmarkProps = {
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  style?: StyleProp<ViewStyle>;
};

export function SinifyWordmark({
  color = SINIFY_BRAND.blue,
  size = 'md',
  style,
}: SinifyWordmarkProps) {
  const textStyle =
    size === 'lg' ? styles.textLg : size === 'sm' ? styles.textSm : styles.textMd;
  const dotStyle =
    size === 'lg' ? styles.dotLg : size === 'sm' ? styles.dotSm : styles.dotMd;

  return (
    <View style={[styles.wrap, style]} accessibilityLabel="Sinify">
      <View style={styles.dotRow}>
        <View style={[styles.dot, dotStyle, { backgroundColor: color }]} />
        <View style={[styles.dot, dotStyle, { backgroundColor: color, opacity: 0.6 }]} />
        <View style={[styles.dot, dotStyle, { backgroundColor: color, opacity: 0.35 }]} />
      </View>
      <Text style={[styles.text, textStyle, { color }]}>sinify</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  dotRow: { flexDirection: 'row', gap: 4, marginBottom: -2, marginLeft: 18 },
  dot: { borderRadius: 99 },
  dotSm: { width: 4, height: 4 },
  dotMd: { width: 5, height: 5 },
  dotLg: { width: 7, height: 7 },
  text: { fontWeight: '900', letterSpacing: -1.1, textTransform: 'lowercase' },
  textSm: { fontSize: 22 },
  textMd: { fontSize: 32 },
  textLg: { fontSize: 42 },
});
