/**
 * Minimal Tamagui runtime config. We use Tamagui as a library (not as a
 * compiler) so the babel plugin is not enabled. Components throughout the app
 * use plain React Native primitives + theme palette helpers in `@/lib/theme/palette`.
 * To enable Tamagui's compiler later, add @tamagui/babel-plugin to babel.config.js
 * and import these tokens from `@my/ui` or use <Stack> primitives.
 */
import { defaultConfig } from '@tamagui/config/v4';
import { createTamagui } from 'tamagui';

export const tamaguiConfig = createTamagui(defaultConfig);

export type TamaguiConfig = typeof tamaguiConfig;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends TamaguiConfig {}
}
