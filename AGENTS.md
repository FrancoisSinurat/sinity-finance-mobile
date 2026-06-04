# Sinify Finance Mobile — Agent Notes

Stack: **bare React Native CLI 0.81.5** (NOT Expo) — TypeScript strict, New Architecture ON,
Hermes, React Navigation v7, TanStack Query v5, Tamagui (provider), `react-native-mmkv`,
`react-native-keychain`, `react-native-config`.

## Hard rules

1. **No Expo.** Tidak boleh import `expo-*` apa pun. Semua sudah dipetakan ke library bare RN
   (lihat README "Stack" section).
2. **Path alias `@/*` → `src/*`** via `babel-plugin-module-resolver`. Jangan pakai relative
   import `../../..` panjang untuk lib bersama.
3. **Env via `react-native-config`**, bukan `process.env.EXPO_PUBLIC_*`. Tambah variabel baru di
   `.env.example` dan `Config.*` di `src/lib/api/config.ts`.
4. **Token sensitif** → `react-native-keychain` (`src/lib/storage/keychain.ts`). Non-sensitif
   sync → `react-native-mmkv` (`src/lib/storage/mmkv.ts`). Jangan pakai AsyncStorage.
5. **Reanimated 4** butuh `react-native-worklets/plugin` di posisi **terakhir** di
   `babel.config.js`. Jangan tukar urutan plugin.
6. **`applicationId = com.sinity.finance`** (release), namespace tetap `com.sinifyapp` untuk
   menghindari rename folder Java/Kotlin.
7. Untuk dev USB ke device pribadi, cleartext HTTP diizinkan via
   `manifestPlaceholders { usesCleartextTraffic: "true" }`. Untuk release production, ganti
   ke HTTPS atau atur `network_security_config.xml` whitelist.

## Workflow

Lihat `README.md` untuk setup dan run commands. Status tiap fitur ada di `TASKS.md`.

## Saat menulis kode baru

- UI primitives di `src/components/ui/` — ekstensikan dulu sebelum buat ad-hoc styling.
- Theme color via `useTheme()` + `getScreenColors(theme, colorTheme)` / `getPalette(colorTheme)`,
  bukan hardcode hex.
- Haptic feedback via `import { haptics } from '@/lib/haptics'` (light/medium/success/error).
- API call via service di `src/lib/api/services/*.service.ts`. Untuk fetching+caching pakai
  TanStack Query (`useQuery` / `useMutation`).
- Navigation typed: ambil `NativeStackNavigationProp` / `DrawerNavigationProp` dari
  `@/navigation/types`.
