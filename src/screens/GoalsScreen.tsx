import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { goalsService } from '@/lib/api';
import type { SavingsTarget, WishlistItem } from '@/lib/goals-storage';
import { computeTargetProgress } from '@/lib/goals-storage';
import { formatIDR } from '@/lib/format';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors, hexAlpha } from '@/lib/theme/palette';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

type Tab = 'targets' | 'wishlist';

export function GoalsScreen() {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const [tab, setTab] = useState<Tab>('targets');
  const [targets, setTargets] = useState<SavingsTarget[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const [t, w] = await Promise.all([
        goalsService.listTargets(),
        goalsService.listWishlist(),
      ]);
      setTargets(t);
      setWishlist(w);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <Screen
      title="Target"
      subtitle="Tabungan & wishlist"
      loading={loading}
      refreshing={refreshing}
      onRefresh={() => {
        setRefreshing(true);
        void load();
      }}>
      <View style={styles.tabRow}>
        {(['targets', 'wishlist'] as Tab[]).map((t) => (
          <Pressable
            key={t}
            onPress={() => setTab(t)}
            style={[
              styles.tabChip,
              {
                backgroundColor: tab === t ? palette.primary : 'transparent',
                borderColor: tab === t ? palette.primary : palette.border,
              },
            ]}>
            <Text style={{ color: tab === t ? '#fff' : palette.primary, fontWeight: '700' }}>
              {t === 'targets' ? `Target (${targets.length})` : `Wishlist (${wishlist.length})`}
            </Text>
          </Pressable>
        ))}
      </View>

      {tab === 'targets' ? (
        targets.length === 0 ? (
          <Card variant="flat">
            <EmptyState
              title="Belum ada target"
              description="Buat target tabungan untuk mulai melacak progress."
              icon={<Icon name="trophy-outline" size={42} color={colors.muted} />}
            />
          </Card>
        ) : (
          targets.map((target) => {
            const percent = Math.round(computeTargetProgress(target));
            return (
              <Card key={target.id}>
                <View style={styles.row}>
                  <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16, flex: 1 }}>
                    {target.name}
                  </Text>
                  <Badge label={`${percent}%`} />
                </View>
                <View style={styles.row}>
                  <Text style={{ color: colors.muted, fontSize: 12, flex: 1 }}>
                    {formatIDR(target.savedAmount)} dari {formatIDR(target.targetAmount)}
                  </Text>
                </View>
                <View
                  style={[styles.progressTrack, { backgroundColor: hexAlpha(palette.primary, 0.1) }]}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${percent}%`, backgroundColor: palette.primary },
                    ]}
                  />
                </View>
                {target.note ? (
                  <Text style={{ color: colors.muted, fontSize: 13 }}>{target.note}</Text>
                ) : null}
              </Card>
            );
          })
        )
      ) : wishlist.length === 0 ? (
        <Card variant="flat">
          <EmptyState
            title="Belum ada wishlist"
            description="Tambah barang impian dan hubungkan ke target tabungan."
            icon={<Icon name="heart-outline" size={42} color={colors.muted} />}
          />
        </Card>
      ) : (
        wishlist.map((w) => (
          <Card key={w.id}>
            <View style={styles.row}>
              <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16, flex: 1 }}>
                {w.name}
              </Text>
              <Badge
                label={w.status}
                tone={
                  w.status === 'bought' ? 'success' : w.status === 'ready' ? 'primary' : 'muted'
                }
              />
            </View>
            <Text style={{ color: palette.primary, fontWeight: '700' }}>{formatIDR(w.price)}</Text>
            {w.note ? <Text style={{ color: colors.muted, fontSize: 13 }}>{w.note}</Text> : null}
          </Card>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  tabRow: { flexDirection: 'row', gap: 8 },
  tabChip: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  progressTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 4 },
});
