import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getAccountsAsync, type Account, type AccountType } from '@/lib/accounts-storage';
import { formatIDR } from '@/lib/format';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors, hexAlpha } from '@/lib/theme/palette';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

const typeIcons: Record<AccountType, string> = {
  bank: 'business-outline',
  ewallet: 'phone-portrait-outline',
  cash: 'cash-outline',
  other: 'wallet-outline',
};

const typeLabels: Record<AccountType, string> = {
  bank: 'Bank',
  ewallet: 'E-Wallet',
  cash: 'Tunai',
  other: 'Lainnya',
};

export function AccountsScreen() {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setAccounts(await getAccountsAsync());
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0);
  const grouped = accounts.reduce<Record<AccountType, Account[]>>(
    (acc, a) => {
      (acc[a.type] ||= []).push(a);
      return acc;
    },
    { bank: [], ewallet: [], cash: [], other: [] },
  );

  return (
    <Screen
      title="Rekening"
      subtitle={`Total saldo: ${formatIDR(totalBalance)}`}
      loading={loading}
      refreshing={refreshing}
      onRefresh={() => {
        setRefreshing(true);
        void load();
      }}>
      {accounts.length === 0 ? (
        <Card variant="flat">
          <EmptyState
            title="Belum ada rekening"
            description="Tambah rekening untuk melacak saldo per sumber."
            icon={<Icon name="card-outline" size={42} color={colors.muted} />}
          />
        </Card>
      ) : (
        (Object.keys(grouped) as AccountType[])
          .filter((k) => grouped[k].length > 0)
          .map((groupKey) => (
            <View key={groupKey} style={{ gap: 8 }}>
              <Text
                style={{
                  color: colors.muted,
                  fontWeight: '700',
                  fontSize: 11,
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                  paddingHorizontal: 4,
                }}>
                {typeLabels[groupKey]}
              </Text>
              {grouped[groupKey].map((a) => (
                <Card key={a.id}>
                  <View style={styles.row}>
                    <View style={[styles.iconWrap, { backgroundColor: hexAlpha(palette.primary, 0.12) }]}>
                      <Icon name={typeIcons[a.type]} size={20} color={palette.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15 }}>
                        {a.name}
                      </Text>
                      {a.accountNumber ? (
                        <Text style={{ color: colors.muted, fontSize: 12 }}>{a.accountNumber}</Text>
                      ) : null}
                    </View>
                    <Text style={{ color: palette.primary, fontWeight: '800' }}>
                      {formatIDR(a.balance)}
                    </Text>
                  </View>
                  <View style={[styles.row, { marginTop: 4 }]}>
                    <Badge label={`Masuk ${formatIDR(a.income)}`} tone="success" />
                    <Badge label={`Keluar ${formatIDR(a.expense)}`} tone="danger" />
                  </View>
                </Card>
              ))}
            </View>
          ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconWrap: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
