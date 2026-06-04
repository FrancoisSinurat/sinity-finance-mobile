import { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { getScreenColors } from '@/lib/theme/palette';

type CardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: 'elevated' | 'outlined' | 'flat';
};

export function Card({ children, style, variant = 'outlined' }: CardProps) {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: variant === 'flat' ? 'transparent' : colors.border,
          ...(variant === 'elevated'
            ? {
                shadowColor: '#000',
                shadowOpacity: theme === 'dark' ? 0.4 : 0.06,
                shadowRadius: 16,
                shadowOffset: { width: 0, height: 6 },
                elevation: 4,
              }
            : null),
        },
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 22, borderWidth: 1, padding: 16, gap: 8 },
});
