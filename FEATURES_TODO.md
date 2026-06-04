# Sinity Finance Mobile — Daftar Fitur (Todo / Roadmap)

Dokumen ini untuk **sinity-finance-mobile** (React Native / Expo).  
Referensi fitur lengkap di web: [`sinity-finance-app/FEATURES_TODO.md`](../sinity-finance-app/FEATURES_TODO.md).

Project web **tidak diubah**. Mobile memakai `lib/api` dan logic yang sama; checklist ini fokus pada **parity UI native** dan **fitur khusus mobile** (push notification, dll.).

---

## Sudah ada (MVP native — Mei 2026)

### Fondasi

- [x] **Expo Router** — auth stack `(auth)` + app drawer `(app)`
- [x] **Port `lib/api`** — client, services, types, hooks (`useInvoicesData`)
- [x] **Env `EXPO_PUBLIC_*`** — padanan `NEXT_PUBLIC_*` web
- [x] **Auth** — login/register, token di **SecureStore**
- [x] **Persisted storage** — AsyncStorage untuk tema, mock auth, budget/accounts lokal
- [x] **Tema** — light/dark + color theme (pink/sky/indigo/green)
- [x] **Timezone Asia/Jakarta** — `lib/date-time.ts` (port dari web)
- [x] **Drawer navigasi** — mirror menu sidebar web
- [x] **Proteksi route** — redirect ke login jika belum auth
- [x] **Bundle ID** — `com.sinity.finance` (selaras Capacitor web)

### Layar (versi ringkas)

- [x] **Login & Register**
- [x] **Dashboard** — saldo bersih, pemasukan/pengeluaran, top kategori, ringkasan target & rekening
- [x] **Pemasukkan** — list bulan ini + tambah cepat + hapus
- [x] **Pengeluaran** — list bulan ini + tambah cepat + hapus
- [x] **Budget** — list progress per kategori (read + fallback lokal)
- [x] **Target (Goals)** — list target & wishlist dari API
- [x] **Rekening** — list saldo dari `getAccountsAsync`
- [x] **Reports** — tren 6 bulan terakhir (list)
- [x] **Catering** — list menu dari API
- [x] **Settings** — tema, warna aksen, toggle push (izin OS), simpan ke backend
- [x] **Profil** — tampil & edit dasar (nama, telepon, bio)
- [x] **AI Assistant** — chat dasar jika `EXPO_PUBLIC_CHAT_API_URL` di-set
- [x] **Placeholder notifikasi** — `expo-notifications` + `lib/notifications.ts`

---

## Parity dengan web — belum / partial

Centang saat UI & UX native sudah setara [`sinity-finance-app`](../sinity-finance-app).

### Transaksi & catatan

- [ ] **Kalender bulanan** — grid tanggal + total harian seperti `InvoicesComponent`
- [ ] **Modal hari** — list transaksi per tanggal + tambah dari sel tanggal
- [ ] **Filter tanggal** — range dari–sampai
- [ ] **Pencarian transaksi** — note / kategori
- [ ] **Edit transaksi** — ubah nominal, tanggal, catatan, kategori
- [x] **Hapus transaksi** — konfirmasi (versi dasar sudah ada)
- [ ] **Tag/label** — di field note
- [ ] **Form transaksi lengkap** — modal seperti `InvoiceFormDialog` (akun, target, catering menu)
- [x] **Formatter nominal** — `currency-input` (tambah cepat sudah pakai)
- [ ] **Date picker custom** — setara `DatePickerDialog` web
- [x] **Relasi pemasukkan → target** — belum di form mobile (API/lib siap)
- [ ] **Relasi transaksi → rekening** — pilih account saat input
- [ ] **Integrasi catering di form pemasukkan** — kategori penjualan + pilih menu + qty
- [ ] **Lampiran bukti** — foto struk (kamera / galeri)
- [ ] **Transaksi berulang** — definisi rutin + pengingat

### Budget & anggaran

- [x] **List budget + progress** — versi read-only/list
- [ ] **Atur / edit limit** — form per kategori
- [ ] **Switcher bulanan / mingguan** — seperti halaman Budget web
- [ ] **Filter & pagination** — all/set/unset/warning
- [ ] **Progress bar visual** — per kategori
- [ ] **Badge “Lokal”** — jika pakai fallback storage

### Dashboard

- [x] **Metrik utama** — pemasukan, pengeluaran, saldo
- [ ] **Chart donut kategori** — toggle pemasukkan/pengeluaran (`victory-native` / SVG)
- [ ] **Budget alerts card** — sync `budget-notifications` + dismiss
- [ ] **Quick links** — kartu navigasi seperti web
- [ ] **Animasi** — setara framer-motion (Reanimated)

### Target & wishlist

- [x] **List target & wishlist**
- [ ] **CRUD dialog** — tambah/edit/hapus target & wishlist
- [ ] **Timeline term/date** — form deadline
- [ ] **Priority & status wishlist**
- [ ] **Link wishlist ke target**

### Rekening

- [x] **List rekening + saldo**
- [ ] **CRUD rekening** — grouped by type (bank/ewallet/cash)
- [ ] **Expand row** — initial/income/expense
- [ ] **Transfer antar rekening** — pasangan invoice (seperti web)
- [ ] **On hold** — ikuti keputusan produk web (lihat web FEATURES_TODO)

### Laporan

- [x] **Tren bulanan** — list 6 bulan
- [ ] **Picker rentang bulan**
- [ ] **Summary cards** — total per periode
- [ ] **Perbandingan bulan ini vs lalu**
- [ ] **Chart line & pie** — native charts
- [ ] **Export CSV** — share sheet / simpan file

### Catering

- [x] **List menu**
- [ ] **CRUD menu** — dialog tambah/edit/hapus
- [ ] **Tab: ringkasan / harian / menu** — seperti `CateringPage` web
- [ ] **Entri penjualan harian** — baris per menu + qty
- [ ] **Kalender / ringkasan bulanan**
- [ ] **Status lunas / belum lunas**

### Settings & profil

- [x] **Tema & color theme** — lokal + sync backend
- [x] **Toggle izin push** — request permission OS
- [ ] **Sync penuh Settings** — email/push/SMS, privasi, data sharing (UI web)
- [ ] **ThemeSelector** — komponen visual pilih warna
- [ ] **Export / hapus akun** — placeholder seperti web

### AI Assistant

- [x] **Halaman chat**
- [ ] **Floating assistant (FAB)** — draggable seperti web
- [ ] **Markdown render** — balasan assistant
- [ ] **Bearer token** — jika backend minta auth pada chat

### UX & komponen UI

- [ ] **Logo & branding** — asset konsisten web
- [ ] **Komponen UI lengkap** — setara shadcn (dialog, sheet, select, badge)
- [ ] **Pull-to-refresh** — di list transaksi & dashboard
- [ ] **Skeleton loading** — state loading halaman
- [ ] **Empty state ilustrasi** — per halaman
- [ ] **Haptic feedback** — saat simpan/hapus (opsional)

---

## Khusus mobile (prioritas tinggi)

### Push notification — P0

- [x] **Package & plugin** — `expo-notifications`, config `app.json`
- [x] **Request permission** — dari Settings
- [ ] **EAS project** — credentials FCM (Android) + APNs (iOS)
- [ ] **Kirim Expo push token ke backend** — endpoint simpan device token per user
- [ ] **Budget alert push** — panggil `scheduleBudgetAlert()` saat sync `budget-notifications` (80% / 100%)
- [ ] **Background fetch / sync** — cek budget periodic (opsional)
- [ ] **Deep link** — tap notifikasi → buka halaman Budget / kategori terkait
- [ ] **Preferensi `notify_push`** — hormati flag dari Settings backend

### Keamanan perangkat — P1

- [ ] **PIN / biometric** — kunci app (`expo-local-authentication`)
- [ ] **Auto-lock** — setelah background N menit

### Build & distribusi — P1

- [ ] **EAS Build** — profile dev / preview / production
- [ ] **OTA updates** — `expo-updates` (opsional)
- [ ] **Splash & icon** — branding Sinity Finance (ganti template Expo)
- [ ] **Store listing** — Play Store / App Store (opsional)

### Native affordances — P2

- [ ] **Share transaksi** — export / bagikan ringkasan
- [ ] **Widget home screen** — saldo / budget (iOS/Android advanced)
- [ ] **Shortcuts** — quick action “tambah pengeluaran”
- [ ] **Offline mode** — queue write saat tidak ada jaringan (opsional)

---

## Backend & sinkron (shared dengan web)

Mobile memanggil API yang sama. Item backend mengacu ke `sinity-finance-backend` / web TODO — tidak diduplikasi penuh di sini.

- [x] **Auth JWT** — login/register
- [x] **Invoices CRUD** — via `invoicesService`
- [ ] **Push token API** — simpan `expo_push_token` per user (baru, untuk mobile)
- [ ] **Catering** — pastikan kontrak API selaras jika extend (lihat section Catering di web TODO)

---

## Prioritas rekomendasi (mobile)

### Sprint 1 — Parity transaksi (P0)

1. [ ] Kalender + modal hari pemasukkan/pengeluaran  
2. [ ] Form transaksi lengkap (edit, kategori, date picker)  
3. [ ] Chart donut di dashboard  

### Sprint 2 — Notifikasi (P0)

1. [ ] EAS + FCM/APNs  
2. [ ] Endpoint backend push token  
3. [ ] Budget alert push end-to-end  

### Sprint 3 — Budget & goals CRUD (P1)

1. [ ] Halaman Budget penuh (edit limit, switcher scope)  
2. [ ] CRUD target & wishlist  
3. [ ] Catering tabs (harian + CRUD menu)  

### Sprint 4 — Polish & release (P1–P2)

1. [ ] Reports charts + export CSV  
2. [ ] Floating assistant + markdown  
3. [ ] Biometric lock  
4. [ ] EAS production build  

---

## Cara pakai dokumen ini

- Centang `[ ]` → `[x]` saat fitur **mobile** selesai (bukan hanya port `lib/`).
- Tambah item baru di section yang sesuai.
- Label prioritas: `(P0)` wajib, `(P1)` tinggi, `(P2)` opsional, `(Hold)` ikut keputusan web.

---

## Status sekarang

- **MVP native** sudah jalan: auth, drawer, dashboard ringkas, transaksi tambah/hapus cepat, list screen utama, settings/profil/assistant dasar.
- **`lib/`** sebagian besar port dari web; yang belum = **UI parity** dan **push notification production**.
- **Web + Capacitor** tetap jalur hybrid; repo ini jalur **native** untuk notifikasi OS & UX jangka panjang.
- **Next paling masuk akal:** kalender invoice + form lengkap, lalu **push budget alert** dengan backend token.

---

*Terakhir diperbarui: 19 Mei 2026*
