import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { DrawerNavigationProp } from '@react-navigation/drawer';
import { PieChart } from 'react-native-gifted-charts';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { goalsService, useInvoicesData } from '@/lib/api';
import { getAccountsAsync, type Account } from '@/lib/accounts-storage';
import {
  computeTargetProgress,
  type SavingsTarget,
  type WishlistItem,
} from '@/lib/goals-storage';
import { filterByMonth, groupByCategory, totalsByType } from '@/lib/finance-analytics';
import { formatJakartaMonthLabel, getJakartaMonthKey } from '@/lib/date-time';
import { formatIDR } from '@/lib/format';
import { useTheme } from '@/contexts/ThemeContext';
import { getChartColors, getPalette, getScreenColors, hexAlpha } from '@/lib/theme/palette';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { haptics } from '@/lib/haptics';
import type { AppDrawerParamList } from '@/navigation/types';

type Nav = DrawerNavigationProp<AppDrawerParamList, 'Dashboard'>;
type ChartMode = 'pengeluaran' | 'pemasukkan';

export function DashboardScreen() {
  const navigation = useNavigation<Nav>();
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const chartColors = getChartColors(colorTheme, theme === 'dark');
  const monthKey = getJakartaMonthKey();

  const pemasukkan = useInvoicesData('pemasukkan');
  const pengeluaran = useInvoicesData('pengeluaran');
  const [targets, setTargets] = useState<SavingsTarget[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [chartMode, setChartMode] = useState<ChartMode>('pengeluaran');
  const [refreshing, setRefreshing] = useState(false);

  const loading = pemasukkan.loading || pengeluaran.loading;

  const loadAux = async () => {
    try {
      const [t, w] = await Promise.all([
        goalsService.listTargets(),
        goalsService.listWishlist(),
      ]);
      setTargets(t);
      setWishlist(w);
    } catch {
      // optional
    }
    setAccounts(await getAccountsAsync());
  };

  useEffect(() => {
    void loadAux();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    haptics.light();
    await Promise.all([pemasukkan.refetch(), pengeluaran.refetch(), loadAux()]);
    setRefreshing(false);
  };

  const allInvoices = useMemo(
    () => [...pemasukkan.invoices, ...pengeluaran.invoices],
    [pemasukkan.invoices, pengeluaran.invoices],
  );
  const monthInvoices = useMemo(() => filterByMonth(allInvoices, monthKey), [allInvoices, monthKey]);
  const totals = useMemo(() => totalsByType(monthInvoices), [monthInvoices]);
  const netBalance = totals.pemasukkan - totals.pengeluaran;

  const categoryBreakdown = useMemo(
    () => groupByCategory(monthInvoices.filter((i) => i.type === chartMode)).slice(0, 5),
    [monthInvoices, chartMode],
  );

  const pieData = categoryBreakdown.map((c, i) => ({
    value: c.value,
    color: chartColors[i % chartColors.length],
    text: c.name,
  }));

  return (
    <Screen
      title="Dashboard"
      subtitle={formatJakartaMonthLabel(monthKey)}
      loading={loading}
      refreshing={refreshing}
      onRefresh={onRefresh}>
      <HeroCard balance={netBalance} count={monthInvoices.length} />

      <View style={styles.metricsRow}>
        <MetricButton
          label="Pemasukan"
          value={formatIDR(totals.pemasukkan)}
          icon="arrow-down-circle"
          color={palette.primary}
          bg={hexAlpha(palette.primary, 0.12)}
          onPress={() => navigation.navigate('Pemasukkan')}
        />
        <MetricButton
          label="Pengeluaran"
          value={formatIDR(totals.pengeluaran)}
          icon="arrow-up-circle"
          color="#dc2626"
          bg="rgba(220,38,38,0.12)"
          onPress={() => navigation.navigate('Pengeluaran')}
        />
      </View>

      <Card variant="elevated">
        <View style={styles.cardHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Top kategori</Text>
          <View style={styles.toggleRow}>
            <ToggleChip
              label="Keluar"
              active={chartMode === 'pengeluaran'}
              onPress={() => setChartMode('pengeluaran')}
            />
            <ToggleChip
              label="Masuk"
              active={chartMode === 'pemasukkan'}
              onPress={() => setChartMode('pemasukkan')}
            />
          </View>
        </View>

        {pieData.length === 0 ? (
          <Text style={{ color: colors.muted, textAlign: 'center', paddingVertical: 12 }}>
            Belum ada data bulan ini.
          </Text>
        ) : (
          <View style={styles.chartWrap}>
            <PieChart
              donut
              radius={80}
              innerRadius={48}
              data={pieData}
              centerLabelComponent={() => (
                <View style={{ alignItems: 'center' }}>
                  <Text style={{ color: colors.muted, fontSize: 11 }}>Total</Text>
                  <Text style={{ color: colors.text, fontSize: 14, fontWeight: '700' }}>
                    {categoryBreakdown.length}
                  </Text>
                </View>
              )}
            />
            <View style={{ flex: 1, gap: 6 }}>
              {categoryBreakdown.map((item, i) => (
                <View key={item.name} style={styles.legendRow}>
                  <View style={[styles.dot, { backgroundColor: chartColors[i % chartColors.length] }]} />
                  <Text style={[styles.legendName, { color: colors.text }]} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={[styles.legendValue, { color: colors.muted }]}>
                    {formatIDR(item.value)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </Card>

      <Card>
        <View style={styles.cardHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Target & wishlist</Text>
          <Badge label={`${targets.length}T · ${wishlist.length}W`} tone="muted" />
        </View>
        {targets.slice(0, 2).map((target) => {
          const linked = pemasukkan.invoices
            .filter((inv) => inv.target_id === target.id)
            .reduce((sum, inv) => sum + inv.amount, 0);
          const percent = Math.round(computeTargetProgress(target, linked || target.savedAmount));
          return (
            <View key={target.id} style={styles.targetRow}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontWeight: '600' }}>{target.name}</Text>
                <View
                  style={[
                    styles.progressTrack,
                    { backgroundColor: hexAlpha(palette.primary, 0.12) },
                  ]}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${percent}%`, backgroundColor: palette.primary },
                    ]}
                  />
                </View>
              </View>
              <Text style={{ color: colors.muted, fontSize: 13 }}>{percent}%</Text>
            </View>
          );
        })}
        <Pressable onPress={() => navigation.navigate('Goals')}>
          <Text style={{ color: palette.primary, fontWeight: '700' }}>Lihat semua target →</Text>
        </Pressable>
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Rekening</Text>
        {accounts.slice(0, 3).map((acc) => (
          <View key={acc.id} style={styles.targetRow}>
            <View style={[styles.accountDot, { backgroundColor: hexAlpha(palette.primary, 0.18) }]}>
              <Icon name="card" size={16} color={palette.primary} />
            </View>
            <Text style={{ color: colors.text, flex: 1, fontWeight: '600' }}>{acc.name}</Text>
            <Text style={{ color: colors.muted }}>{formatIDR(acc.balance)}</Text>
          </View>
        ))}
        <Pressable onPress={() => navigation.navigate('Accounts')}>
          <Text style={{ color: palette.primary, fontWeight: '700' }}>Kelola rekening →</Text>
        </Pressable>
      </Card>

      <Card variant="flat" style={{ padding: 0, overflow: 'hidden' }}>
        <View style={styles.quickGrid}>
          <QuickLink
            icon="add-circle-outline"
            label="Tambah Pemasukan"
            onPress={() => navigation.navigate('Pemasukkan')}
            tint={palette.primary}
            colors={colors}
          />
          <QuickLink
            icon="remove-circle-outline"
            label="Tambah Pengeluaran"
            onPress={() => navigation.navigate('Pengeluaran')}
            tint="#dc2626"
            colors={colors}
          />
          <QuickLink
            icon="wallet-outline"
            label="Budget"
            onPress={() => navigation.navigate('Budget')}
            tint={palette.primaryDeep}
            colors={colors}
          />
          <QuickLink
            icon="stats-chart-outline"
            label="Laporan"
            onPress={() => navigation.navigate('Reports')}
            tint={palette.primaryMuted}
            colors={colors}
          />
        </View>
      </Card>
    </Screen>
  );
}

function HeroCard({ balance, count }: { balance: number; count: number }) {
  const { colorTheme } = useTheme();
  const palette = getPalette(colorTheme);
  return (
    <LinearGradient
      colors={[palette.primaryMuted, palette.primaryDeep]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.hero}>
      <Text style={styles.heroLabel}>Saldo bersih bulan ini</Text>
      <Text style={styles.heroValue}>{formatIDR(balance)}</Text>
      <Text style={styles.heroMeta}>{count} transaksi</Text>
    </LinearGradient>
  );
}

function MetricButton({
  label,
  value,
  icon,
  color,
  bg,
  onPress,
}: {
  label: string;
  value: string;
  icon: string;
  color: string;
  bg: string;
  onPress: () => void;
}) {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  return (
    <Pressable
      onPress={() => {
        haptics.select();
        onPress();
      }}
      style={({ pressed }) => [
        styles.metricCard,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}>
      <View style={[styles.metricIcon, { backgroundColor: bg }]}>
        <Icon name={icon} size={22} color={color} />
      </View>
      <Text style={[styles.metricLabel, { color: colors.muted }]}>{label}</Text>
      <Text style={[styles.metricValue, { color: colors.text }]}>{value}</Text>
    </Pressable>
  );
}

function ToggleChip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  const { colorTheme } = useTheme();
  const palette = getPalette(colorTheme);
  return (
    <Pressable
      onPress={() => {
        haptics.select();
        onPress();
      }}
      style={[
        styles.toggleChip,
        {
          backgroundColor: active ? palette.primary : 'transparent',
          borderColor: active ? palette.primary : palette.border,
        },
      ]}>
      <Text style={{ color: active ? '#fff' : palette.primary, fontSize: 12, fontWeight: '700' }}>
        {label}
      </Text>
    </Pressable>
  );
}

function QuickLink({
  icon,
  label,
  onPress,
  tint,
  colors,
}: {
  icon: string;
  label: string;
  onPress: () => void;
  tint: string;
  colors: ReturnType<typeof getScreenColors>;
}) {
  return (
    <Pressable
      onPress={() => {
        haptics.select();
        onPress();
      }}
      style={({ pressed }) => [
        styles.quickItem,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.9 : 1,
        },
      ]}>
      <View style={[styles.quickIcon, { backgroundColor: hexAlpha(tint, 0.14) }]}>
        <Icon name={icon} size={22} color={tint} />
      </View>
      <Text style={[styles.quickLabel, { color: colors.text }]} numberOfLines={2}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 22, padding: 20, gap: 4 },
  heroLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 14, fontWeight: '600' },
  heroValue: { color: '#fff', fontSize: 30, fontWeight: '800', letterSpacing: -0.5, marginTop: 2 },
  heroMeta: { color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4 },
  metricsRow: { flexDirection: 'row', gap: 10 },
  metricCard: { flex: 1, padding: 14, borderRadius: 18, borderWidth: 1, gap: 6 },
  metricIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricLabel: { fontSize: 12, fontWeight: '600' },
  metricValue: { fontSize: 16, fontWeight: '700' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  toggleRow: { flexDirection: 'row', gap: 6 },
  toggleChip: { paddingVertical: 4, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1 },
  chartWrap: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingTop: 8 },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendName: { flex: 1, fontSize: 13, fontWeight: '600' },
  legendValue: { fontSize: 12 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  targetRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6 },
  progressTrack: { height: 6, borderRadius: 3, marginTop: 4, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  accountDot: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, padding: 4 },
  quickItem: {
    flexBasis: '47%',
    flexGrow: 1,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    gap: 8,
  },
  quickIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { fontSize: 13, fontWeight: '600' },
});
