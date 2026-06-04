import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { invoicesService } from '@/lib/api';
import type { Invoice } from '@/lib/api';
import { monthlyTrend, monthRange } from '@/lib/finance-analytics';
import { formatJakartaMonthLabel, getJakartaMonthKey } from '@/lib/date-time';
import { formatIDR } from '@/lib/format';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors } from '@/lib/theme/palette';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';

export function ReportsScreen() {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      const data = await invoicesService.getAll();
      setInvoices(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const currentMonth = getJakartaMonthKey();
  const fromMonth = useMemo(() => {
    const [y, m] = currentMonth.split('-').map(Number);
    const d = new Date(y, m - 1 - 5, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }, [currentMonth]);
  const months = monthRange(fromMonth, currentMonth);
  const trend = monthlyTrend(invoices);
  const trendMap = new Map(trend.map((t) => [t.month, t]));

  const incomeData = months.map((m) => ({
    value: trendMap.get(m)?.pemasukkan ?? 0,
    label: m.slice(5),
    frontColor: palette.primary,
  }));
  const expenseData = months.map((m) => ({
    value: trendMap.get(m)?.pengeluaran ?? 0,
    label: m.slice(5),
    frontColor: '#dc2626',
  }));

  const totals = trend.reduce(
    (acc, t) => {
      acc.pemasukkan += t.pemasukkan;
      acc.pengeluaran += t.pengeluaran;
      return acc;
    },
    { pemasukkan: 0, pengeluaran: 0 },
  );

  return (
    <Screen
      title="Laporan"
      subtitle="Tren 6 bulan terakhir"
      loading={loading}
      refreshing={refreshing}
      onRefresh={() => {
        setRefreshing(true);
        void load();
      }}>
      <View style={styles.summaryRow}>
        <Card style={{ flex: 1 }}>
          <Text style={{ color: colors.muted, fontSize: 12 }}>Total pemasukan</Text>
          <Text style={{ color: palette.primary, fontWeight: '800', fontSize: 18 }}>
            {formatIDR(totals.pemasukkan)}
          </Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={{ color: colors.muted, fontSize: 12 }}>Total pengeluaran</Text>
          <Text style={{ color: '#dc2626', fontWeight: '800', fontSize: 18 }}>
            {formatIDR(totals.pengeluaran)}
          </Text>
        </Card>
      </View>

      <Card variant="elevated">
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Pemasukan per bulan</Text>
        <BarChart
          data={incomeData}
          barWidth={24}
          spacing={16}
          height={150}
          hideRules
          xAxisColor={colors.border}
          yAxisColor="transparent"
          xAxisLabelTextStyle={{ color: colors.muted, fontSize: 10 }}
          yAxisTextStyle={{ color: colors.muted, fontSize: 10 }}
        />
      </Card>

      <Card variant="elevated">
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Pengeluaran per bulan</Text>
        <BarChart
          data={expenseData}
          barWidth={24}
          spacing={16}
          height={150}
          hideRules
          xAxisColor={colors.border}
          yAxisColor="transparent"
          xAxisLabelTextStyle={{ color: colors.muted, fontSize: 10 }}
          yAxisTextStyle={{ color: colors.muted, fontSize: 10 }}
        />
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Detail bulanan</Text>
        {months.map((m) => {
          const t = trendMap.get(m);
          return (
            <View key={m} style={styles.detailRow}>
              <Text style={{ color: colors.text, fontWeight: '600', flex: 1 }}>
                {formatJakartaMonthLabel(m)}
              </Text>
              <Text style={{ color: palette.primary, fontWeight: '700' }}>
                {formatIDR(t?.pemasukkan ?? 0)}
              </Text>
              <Text style={{ color: '#dc2626', fontWeight: '700' }}>
                {formatIDR(t?.pengeluaran ?? 0)}
              </Text>
            </View>
          );
        })}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  summaryRow: { flexDirection: 'row', gap: 10 },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 6,
  },
});
