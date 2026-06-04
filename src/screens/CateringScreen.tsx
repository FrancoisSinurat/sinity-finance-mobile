import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { cateringService } from '@/lib/api';
import type { CateringMenu } from '@/lib/api';
import { formatIDR } from '@/lib/format';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors, hexAlpha } from '@/lib/theme/palette';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

export function CateringScreen() {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const [menus, setMenus] = useState<CateringMenu[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setError(null);
      const data = await cateringService.listMenus();
      setMenus(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memuat menu');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <Screen
      title="Catering"
      subtitle="Menu & penjualan"
      loading={loading}
      refreshing={refreshing}
      onRefresh={() => {
        setRefreshing(true);
        void load();
      }}>
      {error ? (
        <Card>
          <Text style={{ color: '#dc2626' }}>{error}</Text>
        </Card>
      ) : null}

      {menus.length === 0 && !error ? (
        <Card variant="flat">
          <EmptyState
            title="Belum ada menu"
            description="Tambah menu catering untuk mulai mencatat penjualan harian."
            icon={<Icon name="restaurant-outline" size={42} color={colors.muted} />}
          />
        </Card>
      ) : (
        menus.map((m) => (
          <Card key={m.id}>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: hexAlpha(palette.primary, 0.12),
                }}>
                <Icon name="restaurant" size={20} color={palette.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15 }}>
                  {m.name}
                </Text>
                <Text style={{ color: palette.primary, fontWeight: '700' }}>
                  {formatIDR(m.default_price)}
                </Text>
              </View>
              {m.is_active === false ? (
                <Badge label="Nonaktif" tone="muted" />
              ) : (
                <Badge label="Aktif" tone="success" />
              )}
            </View>
          </Card>
        ))
      )}
    </Screen>
  );
}
