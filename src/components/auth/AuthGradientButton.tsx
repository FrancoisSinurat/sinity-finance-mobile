import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette } from '@/lib/theme/palette';
import { SINIFY_BRAND } from '@/constants/brand';
import { haptics } from '@/lib/haptics';

type AuthGradientButtonProps = {
  label: string;
  disabled?: boolean;
  onPress: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  colors?: readonly [string, string];
};

export function AuthGradientButton({
  label,
  disabled,
  onPress,
  containerStyle,
  colors,
}: AuthGradientButtonProps) {
  const { colorTheme } = useTheme();
  const palette = getPalette(colorTheme);
  const buttonColors = colors ?? palette.gradient;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={() => {
        haptics.light();
        onPress();
      }}
      style={({ pressed }) => [
        { opacity: disabled ? 0.5 : pressed ? 0.92 : 1 },
        containerStyle,
      ]}>
      <LinearGradient
        colors={[buttonColors[0], buttonColors[1]]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.gradient}>
        <Text style={[styles.label, { color: SINIFY_BRAND.surface }]}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  gradient: {
    alignItems: 'center',
    borderRadius: 18,
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    minHeight: 52,
  },
  label: { fontSize: 16, fontWeight: '700', letterSpacing: 0.15 },
});
