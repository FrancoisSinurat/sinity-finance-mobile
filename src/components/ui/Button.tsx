import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  type PressableProps,
  type PressableStateCallbackType,
} from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette } from '@/lib/theme/palette';
import { haptics } from '@/lib/haptics';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = Omit<PressableProps, 'style'> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  hapticOnPress?: boolean;
  fullWidth?: boolean;
  containerStyle?: ViewStyle;
  leftIcon?: React.ReactNode;
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  hapticOnPress = true,
  fullWidth,
  containerStyle,
  leftIcon,
  onPress,
  ...rest
}: ButtonProps) {
  const { colorTheme } = useTheme();
  const palette = getPalette(colorTheme);

  const handlePress = (event: Parameters<NonNullable<PressableProps['onPress']>>[0]) => {
    if (hapticOnPress) haptics.light();
    onPress?.(event);
  };

  const sizeStyle =
    size === 'sm' ? baseStyles.sm : size === 'lg' ? baseStyles.lg : baseStyles.md;

  const resolveStyle = ({ pressed }: PressableStateCallbackType): ViewStyle[] => {
    const out: ViewStyle[] = [baseStyles.base, sizeStyle];
    if (fullWidth) out.push({ alignSelf: 'stretch' });
    if (variant === 'primary') {
      out.push({
        backgroundColor: palette.primary,
        opacity: disabled || loading ? 0.5 : pressed ? 0.9 : 1,
      });
    }
    if (variant === 'danger') {
      out.push({
        backgroundColor: '#dc2626',
        opacity: disabled || loading ? 0.5 : pressed ? 0.9 : 1,
      });
    }
    if (variant === 'outline') {
      out.push({
        borderWidth: 1,
        borderColor: palette.primary,
        backgroundColor: pressed ? palette.soft : 'transparent',
      });
    }
    if (variant === 'ghost') {
      out.push({ backgroundColor: pressed ? palette.soft : 'transparent' });
    }
    if (containerStyle) out.push(containerStyle);
    return out;
  };

  const labelColor =
    variant === 'primary' || variant === 'danger' ? '#ffffff' : palette.primary;

  return (
    <Pressable disabled={disabled || loading} style={resolveStyle} onPress={handlePress} {...rest}>
      <View style={baseStyles.content}>
        {loading ? (
          <ActivityIndicator size="small" color={labelColor} />
        ) : (
          <>
            {leftIcon}
            <Text style={[baseStyles.label, { color: labelColor }]}>{label}</Text>
          </>
        )}
      </View>
    </Pressable>
  );
}

const baseStyles = StyleSheet.create({
  base: { borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  sm: { paddingVertical: 9, paddingHorizontal: 14, minHeight: 38 },
  md: { paddingVertical: 14, paddingHorizontal: 18, minHeight: 48 },
  lg: { paddingVertical: 17, paddingHorizontal: 20, minHeight: 56 },
  content: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { fontSize: 16, fontWeight: '600' },
});
