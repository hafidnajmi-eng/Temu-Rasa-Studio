# Temu Rasa Studio | Interactive Cooking & Baking Booking Dashboard

Aplikasi web dan mobile-first untuk **Temu Rasa Studio** (Jalan Margonda Raya, Depok) yang menghubungkan katalog workshop, reservasi meja dapur 5 langkah secara real-time, profil 5 resident chef, kartu loyalti digital 10 stempel, dan dashboard admin + laporan keuangan ke **Google Sheets (6 tab)** melalui **Google Apps Script**.

- **Live Website**: https://hafidnajmi-eng.github.io/Temu-Rasa-Studio/
- **Product Owner**: Amanda W Darmawijaya
- **Lead Developer**: Hafid Najmi

---

## Dokumentasi Proyek
- [PRD.md](PRD.md) - Product Requirements Document lengkap (bisnis, katalog 10 workshop, aturan slot 30 menit, skema 6 tab Google Sheets).
- [PROMPTS.md](PROMPTS.md) - Seluruh prompt yang digunakan dalam pembuatan backend, frontend, aset visual, iterasi UI/UX, dan perbaikan bug.

---

## Fitur Utama
1. **Classes (`S01` - `S10`)**: Katalog 10 workshop kuliner dengan filter kategori, pencarian instan, slide-over syllabus drawer, ulasan terverifikasi, dan FAQ studio.
2. **Book (5-Step Booking Wizard)**: Pilih kelas -> pilih chef (atau *Anyone Available*) -> kalender 14 hari WIB (hari Senin tutup) -> grid slot 30 menit berurutan dengan hover preview -> data peserta (normalisasi WA `08` ke `628`) + Studio Booking Pass & tombol konfirmasi WhatsApp 1 klik.
3. **Chefs**: Direktori 5 Resident Chefs (`Chef Hafid`, `Chef Amanda`, `Chef Fathur`, `Chef Andra`, `Chef Anna`) dengan ketersediaan slot harian.
4. **Loyalty**: Pencarian berbasis nomor WhatsApp, kartu 10 stempel digital, reward otomatis gratis `S01` pada stempel ke-10, riwayat booking, dan modal ulasan terverifikasi khusus status `Done`.
5. **Admin Panel (PIN Protected)**: Timeline 5 stasiun dapur harian, manajemen status reservasi (`Pending` -> `Confirmed` -> `Done` / `Cancelled`) dengan sinkronisasi stempel aktual, tombol `Chat WA`, ekspor CSV, serta Laporan Keuangan (KPI bulanan, grafik SVG pendapatan harian, Top 5 kelas, dan performa 5 chef).

---

## Struktur File
```text
Temu-Rasa-Studio/
├── index.html          # Single-page web & mobile app (HTML, CSS, JS)
├── Code.gs             # Backend Google Apps Script + setupDatabase() 6 tab
├── PRD.md              # Product Requirements Document v2.0
├── PROMPTS.md          # Kumpulan seluruh prompt pengembangan & aset visual
├── README.md           # Ringkasan & panduan setup proyek
├── logo-baru-tr.webp   # Logo utama Temu Rasa Studio (WebP)
├── .nojekyll           # Konfigurasi static asset GitHub Pages
└── assets/             # Foto studio, 4 kategori hidangan, dan 5 potret chef (WebP)
```

---

## Setup Database (Google Sheets + Apps Script)
1. Buat Google Spreadsheet baru, lalu buka **Extensions -> Apps Script**.
2. Salin seluruh kode dari `Code.gs` ke editor Apps Script dan simpan.
3. Pilih fungsi `setupDatabase` lalu klik **Run** satu kali untuk membuat 6 tab (`Services`, `Baker`, `Bookings`, `Customers`, `Reviews`, `Settings`) beserta data awal secara otomatis.
4. Klik **Deploy -> New deployment -> Web app** (`Execute as: Me`, `Who has access: Anyone`) lalu salin Web App URL.
5. Tempel URL tersebut pada konstanta `API_URL` di `index.html`.
