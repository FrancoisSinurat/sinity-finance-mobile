import { type ReactNode } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/contexts/ThemeContext';
import { getScreenColors } from '@/lib/theme/palette';

type ScreenProps = {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  scroll?: boolean;
  loading?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  contentStyle?: ViewStyle;
  showHeader?: boolean;
};

export function Screen({
  children,
  title,
  subtitle,
  scroll = true,
  loading,
  refreshing,
  onRefresh,
  contentStyle,
  showHeader = true,
}: ScreenProps) {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);

  const body = loading ? (
    <View style={styles.centered}>
      <ActivityIndicator size="large" color={colors.palette.primary} />
    </View>
  ) : (
    children
  );

  const content = (
    <View style={[styles.inner, contentStyle]}>
      {showHeader && title ? (
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      ) : null}
      {showHeader && subtitle ? (
        <Text style={[styles.subtitle, { color: colors.muted }]}>{subtitle}</Text>
      ) : null}
      {body}
    </View>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={
            onRefresh ? (
              <RefreshControl
                refreshing={!!refreshing}
                onRefresh={onRefresh}
                tintColor={colors.palette.primary}
                colors={[colors.palette.primary]}
              />
            ) : undefined
          }>
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingBottom: 32 },
  inner: { paddingHorizontal: 16, paddingTop: 8, gap: 12 },
  title: { fontSize: 26, fontWeight: '700', letterSpacing: -0.5 },
  subtitle: { fontSize: 14, marginBottom: 4 },
  centered: { minHeight: 200, alignItems: 'center', justifyContent: 'center' },
});
