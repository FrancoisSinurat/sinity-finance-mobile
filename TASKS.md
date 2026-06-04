# Sinify Mobile — Tasks & Progress

Single source of truth untuk progress migrasi Expo → bare React Native CLI.  
Centang `[ ]` → `[x]` saat selesai. Phase 1–7 adalah **foundation + dashboard** (target sprint
ini). Phase 8–19 adalah sprint berikutnya untuk fitur lengkap.

Legend: `(P0)` wajib · `(P1)` tinggi · `(P2)` opsional

---

## Phase 1 — Tooling lokal Windows (manual oleh user)

- [ ] **1.1** Install JDK 17 (Temurin) — set `JAVA_HOME`
- [ ] **1.2** Install Android Studio + SDK Platform 34/35 + Build-Tools 34 + Platform-Tools + NDK
- [ ] **1.3** Set `ANDROID_HOME` env var + append `platform-tools` ke `PATH`
- [ ] **1.4** Enable USB debugging di HP, izinkan koneksi, verify `adb devices` muncul serial
- [ ] **1.5** Run `npm install --legacy-peer-deps` di root repo
- [ ] **1.6** Copy `.env.example` → `.env`, set `API_BASE_URL` ke IP LAN laptop

> Instruksi lengkap di [README.md](./README.md) section **Phase 1**.

---

## Phase 2 — Bootstrap RN CLI project (DONE)

- [x] **2.1** Init repo dari `@react-native-community/cli` template RN 0.81.5
- [x] **2.2** Aktifkan New Architecture (`newArchEnabled=true` di `gradle.properties`)
- [x] **2.3** Set `applicationId = com.sinity.finance` di `android/app/build.gradle`
- [x] **2.4** Set app name "Sinify" di `strings.xml`
- [x] **2.5** Manifest cleartext placeholder utk dev (HTTP ke LAN)
- [x] **2.6** Install core deps (navigation, Tamagui, query, RHF, keychain, mmkv, gradient, charts, icons, haptics, config)
- [x] **2.7** Babel: `module-resolver` (`@/` alias) + `react-native-worklets/plugin` (urutan terakhir)
- [x] **2.8** TypeScript path alias `@/*` → `src/*`
- [x] **2.9** `react-native-vector-icons/fonts.gradle` auto-link (Ionicons available)
- [ ] **2.10** Smoke test "Hello Sinify" jalan di device USB → **dieksekusi user setelah Phase 1**

---

## Phase 3 — Foundation (DONE)

- [x] **3.1** Theme tokens & palette di [`src/lib/theme/palette.ts`](./src/lib/theme/palette.ts) (pink/sky/indigo/green + light/dark)
- [x] **3.2** Tamagui runtime config minimal ([`src/lib/theme/tamagui.config.ts`](./src/lib/theme/tamagui.config.ts))
- [x] **3.3** Providers stack ([`src/app/providers.tsx`](./src/app/providers.tsx)): GestureHandler → SafeArea → Tamagui → Query → Theme → Auth
- [x] **3.4** `ThemeContext` (port + MMKV persisted) — [`src/contexts/ThemeContext.tsx`](./src/contexts/ThemeContext.tsx)
- [x] **3.5** `AuthContext` (port) — [`src/contexts/AuthContext.tsx`](./src/contexts/AuthContext.tsx)
- [x] **3.6** Storage wrappers: [`src/lib/storage/mmkv.ts`](./src/lib/storage/mmkv.ts) + [`keychain.ts`](./src/lib/storage/keychain.ts)
- [x] **3.7** `persisted-storage.ts` shim (sync MMKV, drop AsyncStorage hydration)
- [x] **3.8** `auth.ts` token helpers (Keychain + JWT decode without `Buffer`)
- [x] **3.9** API client + config: `react-native-config` env, all 10 services ported
- [x] **3.10** Date/format/currency/utils/finance-analytics ported verbatim
- [x] **3.11** Budget/goals/accounts storage ported + use MMKV
- [x] **3.12** Haptics wrapper

---

## Phase 4 — UI Primitives (DONE)

- [x] **4.1** [`Screen`](./src/components/ui/Screen.tsx) — SafeArea + ScrollView + pull-to-refresh + loading state
- [x] **4.2** [`Button`](./src/components/ui/Button.tsx) — variants (primary/outline/ghost/danger), sizes (sm/md/lg), loading, haptic
- [x] **4.3** [`Input`](./src/components/ui/Input.tsx) — forwardRef, label, error, left/right icon slots
- [x] **4.4** [`Card`](./src/components/ui/Card.tsx) — variants (elevated/outlined/flat)
- [x] **4.5** [`Badge`](./src/components/ui/Badge.tsx) — tones (primary/success/warning/danger/muted)
- [x] **4.6** [`Skeleton`](./src/components/ui/Skeleton.tsx) — animated shimmer
- [x] **4.7** [`EmptyState`](./src/components/ui/EmptyState.tsx) — title + description + icon + action
- [x] **4.8** [`Divider`](./src/components/ui/Divider.tsx)
- [ ] **4.9** Bottom Sheet primitive (untuk Phase 8 invoice form modal) — pakai Tamagui Sheet atau `@gorhom/bottom-sheet`
- [ ] **4.10** Dialog primitive (confirm + form)

---

## Phase 5 — Auth Screens (DONE)

- [x] **5.1** [`AuthScreenShell`](./src/components/auth/AuthScreenShell.tsx) — vertical gradient + accent orbs + back/theme buttons
- [x] **5.2** [`AuthGradientButton`](./src/components/auth/AuthGradientButton.tsx) — CTA pill dengan `react-native-linear-gradient`
- [x] **5.3** [`LoginScreen`](./src/screens/auth/LoginScreen.tsx) — KAV + ScrollView + form + haptic
- [x] **5.4** [`RegisterScreen`](./src/screens/auth/RegisterScreen.tsx) — idem
- [ ] **5.5** Refactor form ke React Hook Form + Zod schema validation
- [ ] **5.6** "Forgot password" flow placeholder
- [ ] **5.7** Toast feedback (pakai `burnt`) menggantikan banner inline

---

## Phase 6 — Drawer Shell + Branding (DONE)

- [x] **6.1** [`SinifyWordmark`](./src/components/branding/SinifyWordmark.tsx) — port verbatim
- [x] **6.2** [`SinifyLoadingScreen`](./src/components/branding/SinifyLoadingScreen.tsx) — gradient + floating wordmark
- [x] **6.3** [`AppDrawer`](./src/navigation/AppDrawer.tsx) — typed Drawer dengan 11 screens
- [x] **6.4** [`AuthStack`](./src/navigation/AuthStack.tsx) — typed NativeStack
- [x] **6.5** [`RootNavigator`](./src/navigation/RootNavigator.tsx) — gate Auth vs App by `useAuth().authenticated`
- [x] **6.6** [`DrawerContent`](./src/components/navigation/DrawerContent.tsx) — branded header, active-state icons, color theme chips, theme toggle, logout dengan haptic

---

## Phase 7 — Dashboard (DONE — basic)

- [x] **7.1** Hero card gradient saldo bersih
- [x] **7.2** Metric buttons pemasukan/pengeluaran → tap navigasi ke screen masing-masing
- [x] **7.3** Top kategori dengan **donut chart** (`react-native-gifted-charts` PieChart) + toggle in/out
- [x] **7.4** Target & wishlist summary dengan progress bar
- [x] **7.5** Daftar 3 rekening teratas dengan icon
- [x] **7.6** Quick links grid (Tambah Pemasukan, Pengeluaran, Budget, Laporan)
- [x] **7.7** Pull-to-refresh
- [ ] **7.8** Budget alerts card (panggil `syncBudgetAlerts` + dismiss)
- [ ] **7.9** Skeleton loader granular (per card) menggantikan ActivityIndicator full screen
- [ ] **7.10** Animasi entry per card (Reanimated `FadeInUp`)

---

## Phase 8 — Invoices Pemasukkan & Pengeluaran (basic done, full sprint berikutnya)

- [x] **8.1** [`InvoicesScreen`](./src/screens/InvoicesScreen.tsx) generic untuk dua tipe
- [x] **8.2** Tambah cepat (collapsible form): amount + category + note + simpan
- [x] **8.3** List bulan ini dengan kategori, tanggal, note, tombol hapus + confirm
- [x] **8.4** Empty state + pull-to-refresh + haptic
- [ ] **8.5** **Calendar view bulanan** — grid tanggal dengan total per hari, swipe ganti bulan (Reanimated)
- [ ] **8.6** **`DayDetailModal`** — bottom sheet list transaksi tanggal X + tombol tambah
- [ ] **8.7** **`InvoiceFormModal`** lengkap — RHF + Zod: amount (CurrencyInput), date (DateTimePicker), category sheet picker, account picker, target picker (pemasukkan), catering menu picker (jika kategori penjualan), attachment foto (`react-native-image-picker`)
- [ ] **8.8** **Edit transaksi** — pre-fill form + PATCH endpoint
- [ ] **8.9** **Filter** — date range + search note/kategori
- [ ] **8.10** Tag/label di field note
- [ ] **8.11** Transaksi berulang — definisi rutin + pengingat

---

## Phase 9 — Budget penuh (basic done)

- [x] **9.1** [`BudgetScreen`](./src/screens/BudgetScreen.tsx) — list per kategori + scope switcher monthly/weekly + progress bar visual
- [x] **9.2** Empty state
- [ ] **9.3** **Form edit limit** per kategori (bottom sheet)
- [ ] **9.4** Hitung realisasi per kategori → fill progress bar (sync dengan invoices bulan ini)
- [ ] **9.5** Filter: all / set / unset / warning (>80%) / over (>100%)
- [ ] **9.6** Badge "Lokal" jika pakai fallback `budget-storage` (sync ke API offline-first)

---

## Phase 10 — Goals + Wishlist CRUD (read-only done)

- [x] **10.1** [`GoalsScreen`](./src/screens/GoalsScreen.tsx) — tabs Goals/Wishlist + list dengan progress
- [ ] **10.2** **CRUD target** — dialog tambah/edit/hapus (deadline date picker, term value/unit)
- [ ] **10.3** **CRUD wishlist** — priority, status, link ke target
- [ ] **10.4** Link wishlist → target (dropdown)
- [ ] **10.5** Timeline visual (deadline countdown)

---

## Phase 11 — Accounts CRUD (read-only done)

- [x] **11.1** [`AccountsScreen`](./src/screens/AccountsScreen.tsx) — list grouped by type (bank/ewallet/cash/lainnya) + saldo + income/expense badges
- [ ] **11.2** **CRUD rekening** — form tambah/edit/hapus
- [ ] **11.3** Expand row untuk lihat initial/income/expense detail
- [ ] **11.4** **Transfer antar rekening** — pasangan invoice expense+income otomatis

---

## Phase 12 — Reports + Charts + Export (basic done)

- [x] **12.1** [`ReportsScreen`](./src/screens/ReportsScreen.tsx) — summary cards + 2 bar chart (6 bulan in/out) + detail table per bulan
- [ ] **12.2** Picker rentang bulan custom (from–to)
- [ ] **12.3** Line chart tren (alternatif tampilan)
- [ ] **12.4** Pie chart kategori per periode
- [ ] **12.5** Perbandingan bulan ini vs lalu (delta %)
- [ ] **12.6** **Export CSV** — `react-native-fs` + `react-native-share`

---

## Phase 13 — Catering tabs (list done)

- [x] **13.1** [`CateringScreen`](./src/screens/CateringScreen.tsx) — list menu + status aktif
- [ ] **13.2** Tabs: Ringkasan / Harian / Menu (seperti web)
- [ ] **13.3** **CRUD menu** — tambah/edit/hapus dengan dialog
- [ ] **13.4** **Entri penjualan harian** — baris per menu + qty
- [ ] **13.5** Kalender / ringkasan bulanan
- [ ] **13.6** Status lunas / belum lunas

---

## Phase 14 — Settings + Profile (basic done)

- [x] **14.1** [`SettingsScreen`](./src/screens/SettingsScreen.tsx) — theme toggle, color theme picker visual, push toggle, sync ke server
- [x] **14.2** [`ProfileScreen`](./src/screens/ProfileScreen.tsx) — avatar placeholder + edit name/phone/bio
- [ ] **14.3** Sync penuh: email/push/SMS, privasi (`profile_visibility`), data sharing
- [ ] **14.4** Avatar upload (image picker → upload ke backend)
- [ ] **14.5** Export data / hapus akun (placeholder seperti web)
- [ ] **14.6** Bahasa (i18n) — opsional

---

## Phase 15 — AI Assistant (basic done)

- [x] **15.1** [`AssistantScreen`](./src/screens/AssistantScreen.tsx) — chat bubbles + input bar + send + KAV
- [ ] **15.2** Bearer token dikirim ke chat endpoint (sesuai kontrak backend)
- [ ] **15.3** **Markdown render** balasan assistant (`react-native-markdown-display`)
- [ ] **15.4** **Floating FAB draggable** — Reanimated + `Pan` gesture, akses dari semua screen
- [ ] **15.5** History persisted (MMKV) per session
- [ ] **15.6** Streaming response (SSE/chunked)

---

## Phase 16 — Push Notifications end-to-end (NOT STARTED — P0 mobile)

- [ ] **16.1** Setup Firebase project + download `google-services.json` → `android/app/`
- [ ] **16.2** Install `@react-native-firebase/app` + `@react-native-firebase/messaging` + `@notifee/react-native`
- [ ] **16.3** Apply `com.google.gms.google-services` plugin di `android/build.gradle` + `android/app/build.gradle`
- [ ] **16.4** Add `POST_NOTIFICATIONS` permission di AndroidManifest (Android 13+)
- [ ] **16.5** `src/features/notifications/registerForPush.ts` — request permission, ambil FCM token
- [ ] **16.6** Backend endpoint: `POST /api/v1/devices/register` simpan token per user (kontrak shared dengan web)
- [ ] **16.7** Foreground handler: display banner via Notifee
- [ ] **16.8** Background handler di `index.js` (registerBackgroundMessageHandler)
- [ ] **16.9** Budget alert push: `scheduleBudgetAlert(category, percent)` saat sync `syncBudgetAlerts`
- [ ] **16.10** Deep link: tap notif → React Navigation `linking` config → buka Budget screen
- [ ] **16.11** Hormati flag `notify_push` dari Settings (kalau false, jangan register)

---

## Phase 17 — Biometric + PIN + Auto-lock (NOT STARTED — P1)

- [ ] **17.1** PIN setup di Settings (4-6 digit, store via Keychain)
- [ ] **17.2** Biometric unlock — `react-native-keychain` `accessControl: BIOMETRY_CURRENT_SET`
- [ ] **17.3** Auto-lock setelah N menit background — AppState listener
- [ ] **17.4** Lock screen overlay sebelum auth ulang
- [ ] **17.5** Fallback PIN kalau biometric gagal/tidak tersedia

---

## Phase 18 — Polish (PARTIAL)

- [x] **18.1** Pull-to-refresh di Dashboard, Invoices, Budget, Goals, Accounts, Reports, Catering
- [x] **18.2** Empty state ilustrasi pada list kosong
- [x] **18.3** Haptic feedback pada tombol & navigasi
- [ ] **18.4** Skeleton loading granular menggantikan `ActivityIndicator` di setiap screen
- [ ] **18.5** Empty state SVG ilustrasi (bukan icon Ionicons)
- [ ] **18.6** Error boundary global + Crashlytics/Sentry
- [ ] **18.7** Accessibility labels lengkap (a11y audit)
- [ ] **18.8** Animasi list (FadeInUp per item dengan stagger)
- [ ] **18.9** Optimasi bundle (Hermes optimizations, drop tamagui jika tidak benar-benar dipakai)

---

## Phase 19 — Release build (NOT STARTED — P1)

- [ ] **19.1** Generate keystore upload `release.keystore` (jaga di luar repo)
- [ ] **19.2** Configure `signingConfigs.release` di `android/app/build.gradle` (path keystore via gradle.properties)
- [ ] **19.3** ProGuard rules untuk libs (Reanimated, Tamagui, Firebase)
- [ ] **19.4** `enableProguardInReleaseBuilds = true`
- [ ] **19.5** `./gradlew assembleRelease` — APK production
- [ ] **19.6** `./gradlew bundleRelease` — AAB untuk Play Store
- [ ] **19.7** (Opsional) OTA: `react-native-code-push` atau `expo-updates` bare workflow
- [ ] **19.8** Store listing (Play Store): screenshot, ikon, deskripsi, privacy policy

---

## Quick status summary

| Phase | Status | Catatan |
|-------|--------|---------|
| 1     | ⏳ Manual | Eksekusi sekali oleh user (instruksi di README) |
| 2     | ✅ Done | Project bootstrapped, deps installed, configs ready |
| 3     | ✅ Done | Foundation lib + storage + theme + API |
| 4     | ✅ Done | 8/10 UI primitives (Sheet & Dialog pending Phase 8) |
| 5     | ✅ Done | Auth screens, RHF migration pending |
| 6     | ✅ Done | Drawer shell + branding |
| 7     | ✅ Done | Dashboard dengan donut chart, budget alerts card pending |
| 8     | 🟡 Basic | List + quick add jalan; calendar/form modal/edit pending |
| 9     | 🟡 Basic | List read jalan; CRUD edit limit pending |
| 10    | 🟡 Basic | List jalan; CRUD pending |
| 11    | 🟡 Basic | List grouped jalan; CRUD + transfer pending |
| 12    | 🟡 Basic | Charts + summary jalan; export & picker pending |
| 13    | 🟡 Basic | List menu jalan; tabs + entri harian pending |
| 14    | 🟡 Basic | Theme + push toggle + profile edit jalan; sync penuh pending |
| 15    | 🟡 Basic | Chat dasar jalan; markdown + FAB pending |
| 16    | ⏸️ NotStarted | Firebase + Notifee + budget alert push |
| 17    | ⏸️ NotStarted | Biometric + PIN + auto-lock |
| 18    | 🟡 Partial | Pull-to-refresh + haptic + empty state done; skeleton/anim/a11y pending |
| 19    | ⏸️ NotStarted | Release build + ProGuard + Play Store |
