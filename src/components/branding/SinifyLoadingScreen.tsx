import { useEffect, useRef } from 'react';
import { Animated, Easing, StatusBar, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SinifyWordmark } from '@/components/branding/SinifyWordmark';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, hexAlpha } from '@/lib/theme/palette';

export function SinifyLoadingScreen() {
  const floatY = useRef(new Animated.Value(0)).current;
  const { theme, colorTheme } = useTheme();
  const palette = getPalette(colorTheme);
  const isDark = theme === 'dark';
  const wordmarkColor = isDark ? palette.primaryMuted : '#FFFFFF';
  const gradientColors: string[] = isDark
    ? ['#020617', '#111827', palette.primaryDeep]
    : [palette.primaryDeep, palette.primary, palette.primaryMuted];

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(floatY, {
          toValue: -9,
          duration: 1250,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(floatY, {
          toValue: 0,
          duration: 1250,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [floatY]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          styles.glow,
          { backgroundColor: hexAlpha(isDark ? palette.primaryMuted : '#ffffff', 0.12) },
        ]}
      />
      <View
        style={[styles.glowSmall, { backgroundColor: hexAlpha(palette.blobSoft, isDark ? 0.12 : 0.18) }]}
      />
      <Animated.View style={{ transform: [{ translateY: floatY }] }}>
        <SinifyWordmark color={wordmarkColor} size="lg" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#020617', overflow: 'hidden' },
  glow: { position: 'absolute', width: 180, height: 180, borderRadius: 130, top: -70, right: -80 },
  glowSmall: { position: 'absolute', width: 150, height: 150, borderRadius: 75, bottom: 72, left: -54 },
});
