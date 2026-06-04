import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { budgetService } from '@/lib/api';
import type { CategoryBudget } from '@/lib/api';
import { formatIDR } from '@/lib/format';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors, hexAlpha } from '@/lib/theme/palette';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import Icon from 'react-native-vector-icons/Ionicons';

type Scope = 'monthly' | 'weekly';

export function BudgetScreen() {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const [scope, setScope] = useState<Scope>('monthly');
  const [budgets, setBudgets] = useState<CategoryBudget[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const items = await budgetService.getAll(scope);
      setBudgets(items);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memuat budget');
      setBudgets([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [scope]);

  useEffect(() => {
    setLoading(true);
    void load();
  }, [load]);

  return (
    <Screen
      title="Budget"
      subtitle="Atur batas pengeluaran per kategori"
      loading={loading}
      refreshing={refreshing}
      onRefresh={() => {
        setRefreshing(true);
        void load();
      }}>
      <View style={styles.scopeRow}>
        {(['monthly', 'weekly'] as Scope[]).map((s) => (
          <Pressable
            key={s}
            onPress={() => setScope(s)}
            style={[
              styles.scopeChip,
              {
                backgroundColor: scope === s ? palette.primary : 'transparent',
                borderColor: scope === s ? palette.primary : palette.border,
              },
            ]}>
            <Text
              style={{
                color: scope === s ? '#fff' : palette.primary,
                fontWeight: '700',
              }}>
              {s === 'monthly' ? 'Bulanan' : 'Mingguan'}
            </Text>
          </Pressable>
        ))}
      </View>

      {error ? (
        <Card>
          <Text style={{ color: '#dc2626' }}>{error}</Text>
        </Card>
      ) : null}

      {budgets.length === 0 ? (
        <Card variant="flat">
          <EmptyState
            title="Belum ada budget"
            description="Atur batas pengeluaran per kategori untuk mendapat alert otomatis."
            icon={<Icon name="wallet-outline" size={42} color={colors.muted} />}
            action={
              <Button
                label="Atur Budget"
                onPress={() => {
                  /* TODO Phase 9: open budget form sheet */
                }}
              />
            }
          />
        </Card>
      ) : (
        budgets.map((b) => (
          <Card key={`${b.category}-${b.scope}`}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 }}>
                  {b.category}
                </Text>
                <Text style={{ color: colors.muted, fontSize: 12 }}>Limit {b.scope}</Text>
              </View>
              <Text style={{ color: palette.primary, fontWeight: '700' }}>
                {formatIDR(b.limit)}
              </Text>
            </View>
            <View
              style={[
                styles.progressTrack,
                { backgroundColor: hexAlpha(palette.primary, 0.1) },
              ]}>
              <View
                style={[
                  styles.progressFill,
                  { width: '0%', backgroundColor: palette.primary },
                ]}
              />
            </View>
            <Badge label="Realisasi belum sync" tone="muted" />
          </Card>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  scopeRow: { flexDirection: 'row', gap: 8 },
  scopeChip: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  progressTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 4 },
});
