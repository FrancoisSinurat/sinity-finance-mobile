import { useMemo, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import type { InvoiceType } from '@/lib/api';
import { useInvoicesData } from '@/lib/api';
import { formatIDR } from '@/lib/format';
import {
  formatJakartaDate,
  getJakartaMonthKey,
  getJakartaToday,
} from '@/lib/date-time';
import { filterByMonth } from '@/lib/finance-analytics';
import { parseCurrencyInput, formatCurrencyInput } from '@/lib/currency-input';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors, hexAlpha } from '@/lib/theme/palette';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { haptics } from '@/lib/haptics';

type Props = { type: InvoiceType };

export function InvoicesScreen({ type }: Props) {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const { invoices, categories, loading, error, createInvoice, deleteInvoice, refetch } =
    useInvoicesData(type);
  const monthKey = getJakartaMonthKey();
  const monthInvoices = useMemo(
    () => filterByMonth(invoices, monthKey),
    [invoices, monthKey],
  );

  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [category, setCategory] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const title = type === 'pemasukkan' ? 'Pemasukkan' : 'Pengeluaran';
  const accentColor = type === 'pemasukkan' ? palette.primary : '#dc2626';

  const total = useMemo(
    () => monthInvoices.reduce((sum, i) => sum + i.amount, 0),
    [monthInvoices],
  );

  const handleAdd = async () => {
    const parsed = parseCurrencyInput(amount);
    if (!parsed || parsed <= 0) {
      haptics.warning();
      Alert.alert('Validasi', 'Nominal tidak valid.');
      return;
    }
    setSubmitting(true);
    const cat = category.trim() || categories[0]?.name || 'Lainnya';
    const created = await createInvoice({
      date: getJakartaToday(),
      amount: parsed,
      note: note.trim() || '-',
      category: cat,
    });
    if (created) {
      haptics.success();
      setAmount('');
      setNote('');
      setCategory('');
      setShowForm(false);
      await refetch();
    } else {
      haptics.error();
    }
    setSubmitting(false);
  };

  const handleDelete = (id: number) => {
    Alert.alert('Hapus transaksi?', 'Tindakan ini tidak bisa dibatalkan.', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          haptics.medium();
          await deleteInvoice(id);
        },
      },
    ]);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
    <Screen
      title={title}
      subtitle={`Total bulan ini: ${formatIDR(total)} · ${monthInvoices.length} transaksi`}
      loading={loading}
      refreshing={refreshing}
      onRefresh={onRefresh}>
      {error ? (
        <Card>
          <Text style={{ color: '#dc2626' }}>{error}</Text>
        </Card>
      ) : null}

      <Card variant="elevated">
        <View style={styles.cardHeader}>
          <Text style={[styles.section, { color: colors.text }]}>Tambah cepat</Text>
          <Pressable
            onPress={() => {
              haptics.select();
              setShowForm((s) => !s);
            }}>
            <Icon
              name={showForm ? 'chevron-up' : 'chevron-down'}
              size={22}
              color={colors.muted}
            />
          </Pressable>
        </View>

        {showForm ? (
          <View style={{ gap: 12 }}>
            <Input
              label="Nominal"
              keyboardType="numeric"
              value={amount}
              onChangeText={(v) => setAmount(formatCurrencyInput(v))}
              placeholder="Rp 0"
            />
            <Input
              label="Kategori"
              value={category}
              onChangeText={setCategory}
              placeholder={categories[0]?.name ?? 'Lainnya'}
            />
            <Input label="Catatan" value={note} onChangeText={setNote} placeholder="Opsional" />
            <Button
              label="Simpan"
              loading={submitting}
              onPress={() => void handleAdd()}
              fullWidth
            />
          </View>
        ) : (
          <Pressable
            onPress={() => {
              haptics.light();
              setShowForm(true);
            }}
            style={[styles.addCta, { backgroundColor: hexAlpha(accentColor, 0.12) }]}>
            <Icon name="add" size={20} color={accentColor} />
            <Text style={{ color: accentColor, fontWeight: '700' }}>Tambah transaksi</Text>
          </Pressable>
        )}
      </Card>

      <View>
        <View style={[styles.cardHeader, { paddingHorizontal: 4, marginBottom: 4 }]}>
          <Text style={[styles.section, { color: colors.text }]}>Daftar transaksi</Text>
          <Badge label={monthInvoices.length.toString()} tone="muted" />
        </View>

        {monthInvoices.length === 0 ? (
          <Card variant="flat">
            <EmptyState
              title={`Belum ada ${title.toLowerCase()}`}
              description="Tambahkan transaksi pertamamu untuk mulai melihat ringkasan."
              icon={<Icon name="receipt-outline" size={42} color={colors.muted} />}
            />
          </Card>
        ) : (
          <FlatList
            data={monthInvoices}
            keyExtractor={(item) => String(item.id)}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            renderItem={({ item }) => (
              <Card>
                <View style={styles.invoiceTop}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: colors.text, fontWeight: '700' }}>{item.category}</Text>
                    <Text style={{ color: colors.muted, fontSize: 12 }}>
                      {formatJakartaDate(item.date)}
                    </Text>
                  </View>
                  <Text style={{ color: accentColor, fontWeight: '700', fontSize: 16 }}>
                    {formatIDR(item.amount)}
                  </Text>
                </View>
                {item.note && item.note !== '-' ? (
                  <Text style={{ color: colors.muted, fontSize: 13 }} numberOfLines={2}>
                    {item.note}
                  </Text>
                ) : null}
                <View style={styles.actions}>
                  <Button
                    label="Hapus"
                    variant="ghost"
                    size="sm"
                    leftIcon={<Icon name="trash-outline" size={16} color="#dc2626" />}
                    onPress={() => handleDelete(item.id)}
                    containerStyle={{ alignSelf: 'flex-end' }}
                  />
                </View>
              </Card>
            )}
          />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 16, fontWeight: '700' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  invoiceTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 4 },
  addCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 14,
  },
});
