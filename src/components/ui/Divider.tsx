import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { getScreenColors } from '@/lib/theme/palette';

export function Divider() {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  return <View style={[styles.divider, { backgroundColor: colors.border }]} />;
}

const styles = StyleSheet.create({
  divider: { height: StyleSheet.hairlineWidth, alignSelf: 'stretch', marginVertical: 8 },
});
