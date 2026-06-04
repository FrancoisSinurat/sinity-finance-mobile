import { forwardRef, type ReactNode } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { getScreenColors } from '@/lib/theme/palette';

type InputProps = TextInputProps & {
  label?: string;
  error?: string | null;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, error, style, leftIcon, rightIcon, ...rest },
  ref,
) {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);

  return (
    <View style={styles.wrap}>
      {label ? <Text style={[styles.label, { color: colors.text }]}>{label}</Text> : null}
      <View style={styles.control}>
        <TextInput
          ref={ref}
          placeholderTextColor={colors.muted}
          style={[
            styles.input,
            leftIcon ? { paddingLeft: 46 } : null,
            rightIcon ? { paddingRight: 46 } : null,
            {
              color: colors.text,
              backgroundColor: theme === 'dark' ? 'rgba(30,41,59,0.72)' : '#f8fafc',
              borderColor: error ? '#dc2626' : colors.border,
            },
            style,
          ]}
          {...rest}
        />
        {leftIcon ? <View style={styles.leftSlot}>{leftIcon}</View> : null}
        {rightIcon ? <View style={styles.rightSlot}>{rightIcon}</View> : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { fontSize: 14, fontWeight: '600' },
  control: { position: 'relative', justifyContent: 'center' },
  input: {
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    minHeight: 52,
  },
  leftSlot: { position: 'absolute', left: 14, top: 0, bottom: 0, justifyContent: 'center' },
  rightSlot: { position: 'absolute', right: 14, top: 0, bottom: 0, justifyContent: 'center' },
  error: { color: '#dc2626', fontSize: 12, marginTop: 2 },
});
