import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View, type ViewStyle } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

type SkeletonProps = {
  height?: number;
  width?: number | `${number}%`;
  radius?: number;
  style?: ViewStyle;
};

export function Skeleton({ height = 16, width = '100%', radius = 8, style }: SkeletonProps) {
  const opacity = useRef(new Animated.Value(0.4)).current;
  const { theme } = useTheme();

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 850,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 850,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  const bg = theme === 'dark' ? 'rgba(148,163,184,0.18)' : 'rgba(15,23,42,0.08)';

  return (
    <Animated.View
      style={[
        styles.bar,
        { height, width, borderRadius: radius, backgroundColor: bg, opacity },
        style,
      ]}
    />
  );
}

export function SkeletonCard() {
  return (
    <View style={styles.card}>
      <Skeleton width="60%" height={14} />
      <Skeleton width="40%" height={24} />
      <Skeleton width="80%" height={12} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {},
  card: { gap: 10, padding: 16, borderRadius: 22 },
});
