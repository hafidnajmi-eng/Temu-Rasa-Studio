# Product Requirements Document (PRD)
## Temu Rasa Studio | Interactive Cooking & Baking Booking Dashboard

| Atribut Proyek | Detail & Kepemilikan |
| :--- | :--- |
| **Nama Produk** | Temu Rasa Studio Interactive Booking & Loyalty Dashboard |
| **Versi Dokumen** | v2.0 (Production-Ready Blueprint + Visual Assets Guide) |
| **Product Owner (PO)** | Amanda W Darmawijaya (Business Needs, Feature Approval & Acceptance Criteria) |
| **Lead Developer** | Hafid Najmi (Google Sheets DB, Apps Script API & Frontend HTML/JS) |
| **Lokasi Operasional** | Jalan Margonda Raya, Depok, Jawa Barat (Dekat Kampus Universitas Indonesia) |
| **Target Rilis** | 14-Day Sprint (Mobile-First Responsive Web App + PWA Ready) |

---

## 1. Latar Belakang & Permasalahan Bisnis

**Temu Rasa Studio** adalah studio kursus memasak dan membuat kue (*hands-on cooking & baking studio*) yang berlokasi di kawasan gaya hidup Jalan Margonda Raya, Depok. Studio ini melayani sekitar 80 member reguler (mahasiswa, profesional muda, dan hobiis akhir pekan) dengan dukungan 5 resident instructor serta peralatan dapur profesional. Operasional berjalan setiap hari **Selasa hingga Minggu pukul 10:00 sampai 21:00 WIB**, dan **tutup setiap hari Senin** untuk sterilisasi dapur menyeluruh (*deep kitchen sanitization*).

### Permasalahan Utama yang Diselesaikan
1. **Ketidakpastian Ketersediaan Slot**: Pelanggan harus menunggu balasan chat WhatsApp manual untuk mengetahui jam dan meja dapur yang kosong.
2. **Risiko Bentrok Jadwal (*Double-Booking*)**: Pencatatan manual berisiko menjadwalkan dua peserta pada instruktur dan meja dapur yang sama di jam yang beririsan.
3. **Minimnya Laporan Keuangan & Bahan Baku**: Pemilik studio tidak memiliki rekap otomatis pendapatan harian/bulanan maupun peringkat kelas terlaris untuk perencanaan belanja bahan baku.
4. **Pelacakan Loyalti Manual**: Member reguler belum memiliki kartu stempel digital untuk memantau progres kunjungan menuju hadiah gratis kelas reguler (`S01`).

---

## 2. Tujuan & Metrik Keberhasilan (*Goals & Success Metrics*)

| Sasaran Utama | Metrik Keberhasilan (KPI) | Target |
| :--- | :--- | :--- |
| **Zero Station Double-Booking** | Jumlah bentrok jadwal instruktur/meja dapur per minggu | **0 konflik** (dijamin via `LockService` dan pemblokiran slot berurutan) |
| **Akselerasi Self-Service** | Waktu rata-rata pelanggan dari memilih kelas hingga konfirmasi | **Di bawah 2 menit** tanpa menunggu balasan chat manual |
| **Otomasi Laporan Keuangan** | Akurasi rekap pendapatan harian, tingkat pembatalan, dan top 5 kelas | **100% otomatis** berdasarkan booking berstatus `Done` |
| **Retensi Member Loyalti** | Pelacakan stempel berbasis nomor WhatsApp tanpa registrasi akun | **100% sinkron** setiap perubahan status menjadi `Done` |

---

## 3. Profil Pengguna & Kebutuhan (*User Personas*)

1. **Pelanggan (Mahasiswa, Profesional Muda & Hobiis)**:
   * Menjelajahi 10 katalog workshop (`S01` hingga `S10`) berdasarkan kategori atau kata kunci.
   * Melihat ketersediaan slot 30 menit secara *real-time* lintas 5 instruktur dalam rentang hari ini hingga 14 hari ke depan.
   * Memesan meja dapur cukup menggunakan nama dan nomor WhatsApp tanpa membuat kata sandi.
   * Memantau kartu loyalti 10 stempel dan memberikan ulasan terverifikasi setelah kelas berstatus `Done`.
2. **Resident Instructors (5 Chef Spesialis)**:
   * **Chef Hafid** (Studio Founder | Japanese Pastry & Cake Specialist)
   * **Chef Amanda** (Head Baker | Artisan Bread & Croissant Specialist)
   * **Chef Fathur** (Savory Lead | Savory Ramen & Bento Specialist)
   * **Chef Andra** (Pastry & Beverage | Indonesian Modern Dessert & Beverage Specialist)
   * **Chef Anna** (Wellness Chef | Healthy Meal Prep & Vegan Baking Specialist)
   * Membutuhkan jadwal harian yang jelas beserta catatan alergi atau preferensi diet peserta.
3. **Studio Owner / Admin**:
   * Mengakses panel terlindungi PIN (`1234` pada mode prototipe) untuk mengelola status reservasi (`Pending` -> `Confirmed` -> `Done` / `Cancelled`).
   * Mengirim konfirmasi atau pengingat WhatsApp 1 klik (`https://wa.me/`).
   * Memantau grafik pendapatan harian, top 5 kelas terlaris, performa 5 chef, dan mengekspor data ke CSV.

---

## 4. Katalog Layanan & Harga (10 Workshop)

| Kode | Nama Workshop | Durasi | Kebutuhan Slot (30m) | Harga (IDR) | Kategori |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **S01** | Express Cupcake Decorating | 30 menit | 1 slot | Rp 75.000 | Pastry |
| **S02** | Japanese Strawberry Shortcake | 60 menit | 2 slot berurutan | Rp 165.000 | Pastry |
| **S03** | Matcha Roll Cake Workshop | 60 menit | 2 slot berurutan | Rp 150.000 | Pastry |
| **S04** | Artisan Sourdough & Milk Bun Bake | 60 menit | 2 slot berurutan | Rp 145.000 | Bread |
| **S05** | Butter Croissant Rolling & Bake | 90 menit | 3 slot berurutan | Rp 185.000 | Bread |
| **S06** | Homemade Chicken Ramen & Gyoza | 90 menit | 3 slot berurutan | Rp 175.000 | Cooking |
| **S07** | Japanese Curry Katsu & Bento Set | 60 menit | 2 slot berurutan | Rp 140.000 | Cooking |
| **S08** | Klepon Cake & Pandan Latte Workshop | 45 menit | 2 slot berurutan | Rp 120.000 | Dessert |
| **S09** | Vegan Oat Cookies & Energy Bowl | 45 menit | 2 slot berurutan | Rp 115.000 | Healthy |
| **S10** | Bestie / Couple Cake + Ramen Combo (S02 + S06) | 90 menit | 3 slot berurutan | Rp 295.000 | Package |

---

## 5. Aturan Bisnis & Tata Kelola PO (*Business Rules & Governance*)

1. **Pemblokiran Slot Berurutan (*Consecutive Slot Blocking*)**: Satu instruktur dan meja dapur hanya melayani satu reservasi pada slot waktu yang sama. Workshop berdurasi 45 atau 60 menit memblokir **2 slot 30 menit berurutan**, sedangkan 90 menit memblokir **3 slot 30 menit berurutan** sebelum jam tutup pukul `21:00 WIB`.
2. **Jendela Pemesanan 14 Hari**: Pelanggan dapat memesan mulai hari ini hingga 14 hari ke depan. Hari Senin dinonaktifkan sepenuhnya pada kalender maupun validasi API.
3. **Identitas Berbasis WhatsApp**: Nomor telepon pelanggan dinormalisasi otomatis dari awalan `08...` atau `+628...` menjadi `628...` sebagai kunci unik tanpa login password.
4. **Integritas Loyalti & Pendapatan (*PO Protection*)**: Stempel loyalti (`+1`) dan pendapatan studio hanya dihitung ketika Admin mengubah status booking menjadi `Done`. Menyimpan ulang booking yang sudah berstatus `Done` tidak boleh menggandakan stempel. Setelah mencapai `10` stempel, pelanggan berhak atas kelas gratis **S01 (Express Cupcake Decorating)**.
5. **Ulasan Terverifikasi**: Rating `1` sampai `5` bintang dan komentar maksimal `200 karakter` hanya dapat dikirim satu kali untuk reservasi yang telah berstatus `Done`.
6. **Alur Status Reservasi**: `Pending` -> `Confirmed` -> `Done`, atau `Cancelled`.

---

## 6. Prioritas Fitur (MoSCoW) & Peningkatan Teknis Baru

| Prioritas | Fitur | Spesifikasi Fungsional & Teknis |
| :--- | :--- | :--- |
| **Must** | Katalog Kelas & Modal Silabus | Menampilkan 10 workshop (`S01` hingga `S10`) dengan foto asli hidangan, filter kategori, pencarian kata kunci, dan modal detail silabus. |
| **Must** | 5-Step Customer Booking Wizard | Alur terpandu: (1) Pilih Kelas, (2) Pilih Chef atau *Anyone Available*, (3) Pilih Tanggal (Senin nonaktif), (4) Pilih Slot Waktu 30m, (5) Isi Nama, WA, dan Catatan. |
| **Must** | Server-Side Clash & Multi-Slot Check | Validasi `LockService.getScriptLock()` pada `Code.gs` untuk mencegah *race condition* dan bentrok slot berurutan. |
| **Must** | PIN-Protected Admin Panel | Login PIN tervalidasi server untuk melihat jadwal stasiun hari ini, tabel semua reservasi, dan pembaruan status. |
| **Should** | Profil Resident Chefs & Live Timeline | Menampilkan foto potret 5 chef, spesialisasi, rating, serta batang ketersediaan 22 slot dari `10:00` hingga `21:00 WIB`. |
| **Should** | Integrasi WhatsApp 1 Klik (`wa.me`) | Tautan terisi otomatis (*pre-filled*) untuk pelanggan mengirim ringkasan ke Admin (`6282118219225`) dan Admin mengirim konfirmasi ke pelanggan. |
| **Should** | Kartu Loyalti Digital 10 Stempel | Tampilan visual 10 lingkaran stempel berbasis nomor WhatsApp beserta riwayat kelas pribadi. |
| **Should** | Laporan Keuangan Owner | Kartu KPI bulanan, grafik garis pendapatan harian, diagram batang Top 5 kelas, dan tabel performa 5 chef. |
| **Could** | Ulasan Terverifikasi & Ekspor CSV | Form ulasan khusus status `Done`, ekspor laporan `.csv`, serta tombol mode Terang/Gelap (*Light/Dark Mode*). |
| **New (V2)** | **PWA Manifest & Local Caching** | Dukungan instalasi ke layar utama ponsel serta caching daftar layanan/chef untuk akses cepat di jaringan seluler. |
| **New (V2)** | **Smart Chef Load Balancing** | Saat opsi *Anyone Available* dipilih, sistem mendistribusikan booking secara merata berdasarkan spesialisasi chef dan beban meja dapur. |

---

## 7. Identitas Visual & Standar UI/UX

* **Palet Warna Utama**:
  * *Primary Accent*: Warm Terracotta (`#C86D51`) untuk tombol utama CTA, tab navigasi aktif, dan stempel loyalti.
  * *Secondary Accent*: Matcha Sage Green (`#4A6B5D`) untuk lencana status `Done`, header bagian, dan indikator slot terbuka.
  * *Background Canvas*: Warm Cream (`#FAF7F2`) dengan kartu putih bersih (`#FFFFFF`) dan garis tepi hangat (`#EAE2D6`).
  * *Typography*: Dark Espresso (`#2C2420`) menggunakan font **Fraunces** untuk judul editorial dan **Plus Jakarta Sans** untuk antarmuka pengguna.
* **Standar Komponen & Ikonografi**:
  * Menggunakan **Bootstrap Icons** (`bi-*`) untuk seluruh elemen navigasi, filter, indikator waktu, dan status tanpa ikon generik.
  * Menggunakan pemisah vertikal (`|`) atau tanda hubung standar (`-`) tanpa karakter *em-dash* maupun *en-dash*.
  * Area sentuh tombol minimal `44px` untuk kenyamanan pengguna perangkat seluler.

---

## 8. Skema Database Google Sheets (6 Tab) & Kontrak API (`Code.gs`)

1. **`Services`**: `code, name, duration_min, price, category, active`
2. **`Baker`**: `baker_id, name, specialty, photo_url, active` (`B01` Chef Hafid, `B02` Chef Amanda, `B03` Chef Fathur, `B04` Chef Andra, `B05` Chef Anna)
3. **`Bookings`**: `booking_id, created_at, date, start_time, end_time, barber_id, service_code, customer_name, wa_number, price, status, notes`
4. **`Customers`**: `wa_number, name, total_visits, stamps, joined_date`
5. **`Reviews`**: `review_id, booking_id, wa_number, barber_id, rating, comment, date`
6. **`Settings`**: `key, value` (`open_time: 10:00`, `close_time: 21:00`, `day_off: Monday`, `slot_minutes: 30`, `admin_pin: 1234`, `admin_wa: 6282118219225`)

---

## 9. Panduan Prompt Eksekusi Bertahap (Siap Pakai)

Gunakan prompt di bawah ini secara berurutan agar proses pengembangan aplikasi berjalan presisi dan bebas pemotongan kode.

### Prompt 1: Pembuatan Backend Google Apps Script (`Code.gs`)
```text
Act as a Senior Google Apps Script & Information Systems Developer. Build the complete `Code.gs` backend for "Temu Rasa Studio" connected to a 6-tab Google Spreadsheet (`Services`, `Baker`, `Bookings`, `Customers`, `Reviews`, `Settings`).

Requirements:
1. Implement `doGet(e)` supporting actions: `getServices`, `getBarbers`, `getSlots` (params: `date`, `barber_id`, `duration_min`), and `getLoyalty` (param: `wa_number`).
2. Implement `doPost(e)` parsing `JSON.parse(e.postData.contents)` supporting actions: `createBooking`, `createReview`, `adminLogin`, `getAdminBookings`, `updateStatus`, and `getReport`.
3. Inside `createBooking`, use `LockService.getScriptLock()` (wait up to 10000ms) to prevent race conditions. Normalize `wa_number` starting with `08` or `+628` into `628`. Reject Monday dates, past times in WIB (GMT+7), or overlapping 30-minute consecutive slots before `21:00`. Save new booking IDs as `BK-yyyyMMdd-XXX` with status `Pending`.
4. Inside `updateStatus`, enforce idempotency: only increment `total_visits` (+1) and `stamps` (+1) in the `Customers` tab when a booking transitions into `Done` for the first time. Return `reward: true` when `stamps == 10`.
5. Return clean JSON responses with `{ ok: true, data: ... }` or `{ ok: false, error: "..." }`. Output only clean, well-structured `Code.gs` code.
```

### Prompt 2: Pembuatan Frontend Mobile-First & Web App (`index.html`)
```text
Act as a Senior Mobile & Frontend UI/UX Developer. Create a single-file responsive web dashboard (`index.html`) for "Temu Rasa Studio" that connects to my Google Apps Script Web App URL via `fetch()`.

Design & Technical Rules:
1. Visual Identity: Warm Cream canvas (`#FAF7F2`), Pure White cards (`#FFFFFF`), Warm Terracotta primary accent (`#C86D51`), Matcha Sage secondary accent (`#4A6B5D`), Dark Espresso text (`#2C2420`), Google Fonts `Fraunces` for headings and `Plus Jakarta Sans` for UI.
2. Icons & Typography: Use Bootstrap Icons (`https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css`) for all icons. Never use em-dashes or en-dashes anywhere in the text or UI labels; use `|` or standard hyphens instead.
3. Views & Navigation: Include a 5-tab sticky bottom navigation bar (`Classes`, `Book`, `Chefs`, `My Card`, `Admin`) plus a Light/Dark theme toggle.
4. Features:
   - `Classes`: Hero banner, search input, category pills (`All`, `Pastry`, `Bread`, `Cooking`, `Dessert`, `Healthy`, `Package`), 10 workshop cards (`S01` to `S10`) with dish photos and syllabus modal, plus verified `Done` reviews.
   - `Book`: 5-step guided booking wizard (Class -> Chef/Anyone -> 14-day calendar with Mondays disabled -> 30-min consecutive slot grid -> Name/WA/Notes) with pre-filled `https://wa.me/6282118219225` confirmation button.
   - `Chefs`: 5 resident chef cards (`Chef Hafid`, `Chef Amanda`, `Chef Fathur`, `Chef Andra`, `Chef Anna`) with live 22-slot availability timelines.
   - `My Card`: WhatsApp lookup displaying a 10-stamp visual card, free `S01` reward banner at 10 stamps, booking history, and verified review modal for `Done` classes.
   - `Admin`: PIN login gate (`1234`), Today's 5-station schedule board, filterable booking actions (`Confirm`, `Mark Done +1 Stamp`, `Cancel`, `WhatsApp`), CSV export, and Owner Financial Reports (KPI cards, daily income SVG line chart, top 5 classes bar chart, and chef performance table).
```

---

## 10. Prompt Detail Asset Image untuk Antigravity (Identik dengan Mockup)

Gunakan 10 prompt fotografi di bawah ini di **Antigravity** (atau generator gambar pilihan Anda) untuk menghasilkan seluruh aset visual yang selaras dengan nuansa hangat, pencahayaan alami, dan palet warna **Temu Rasa Studio**.

### A. Studio Hero & 4 Kategori Kuliner

#### 1. Studio Hero Banner (`16:9` | `hero-studio.jpg`)
```text
Editorial architectural and lifestyle photography of an intimate modern hands-on cooking and baking studio in Depok Indonesia, warm cream plaster walls, large black-framed industrial windows with soft natural morning sunlight, sturdy teak wood central kitchen islands with marble pastry boards, stand mixers, cooling racks filled with golden croissants and Japanese strawberry shortcakes, terracotta and sage green ceramic bowls, small group of Indonesian young adults in linen aprons baking in the background, warm inviting atmosphere, shot on 35mm lens, shallow depth of field, high resolution natural lighting, no text overlays.
```

#### 2. Kategori Pastry: S01, S02, S03 (`4:3` | `menu-pastry.jpg`)
```text
Overhead and 45-degree editorial food photography on a warm cream linen tablecloth featuring a slice of Japanese strawberry shortcake with fluffy sponge and chantilly cream, sliced Uji matcha roll cake with red bean cream, and four pastel floral buttercream cupcakes on speckled stoneware ceramic plates, accompanied by a ceramic bowl of matcha tea and brass dessert forks, soft natural window lighting, warm terracotta and sage green color harmony, ultra-clean commercial food styling.
```

#### 3. Kategori Bread: S04, S05 (`4:3` | `menu-bread.jpg`)
```text
Artisanal bakery food photography on a rustic teak wood board next to a sunlit window, showcasing freshly baked golden flaky French butter croissants, crusty scored country sourdough boules, and a pull-apart tray of glossy Hokkaido milk buns, light dusting of white flour, stainless dough scraper, warm cream and terracotta kitchen tones, crisp texture, natural daylight, editorial magazine quality.
```

#### 4. Kategori Cooking & Package: S06, S07, S10 (`4:3` | `menu-savory.jpg`)
```text
Appetizing Japanese comfort food photography on a dark wooden table, featuring a handcrafted ceramic bowl of steaming homemade chicken ramen with chashu slices, marinated soft-boiled ajitama egg, nori, and scallions, alongside a black bento tray of crispy golden panko chicken curry katsu with steamed rice and cabbage slaw, plus a slate plate of pan-seared crispy gyoza dumplings with dipping sauce, warm studio lighting, authentic culinary presentation.
```

#### 5. Kategori Dessert & Healthy: S08, S09 (`4:3` | `menu-dessert-healthy.jpg`)
```text
Modern Indonesian cafe dessert and healthy wellness food photography on a warm wooden tabletop, featuring a slice of green pandan klepon layer cake drizzled with palm sugar syrup and grated coconut, a tall glass of iced pandan espresso latte, a speckled ceramic bowl of vibrant dragonfruit smoothie bowl topped with berries and seeds, and two chewy dark chocolate rolled oat cookies on a small plate, bright natural morning light, warm cream and sage aesthetic.
```

---

### B. Potret 5 Resident Chefs (`1:1` Square Portrait)

#### 6. Chef Hafid (`B01` | Studio Founder & Japanese Pastry Specialist)
```text
Warm editorial portrait photography of a friendly 30-year-old Indonesian male pastry chef smiling warmly at the camera inside a sunlit modern baking studio, wearing a crisp white linen shirt under a sage green canvas apron, holding a stainless steel balloon whisk, wooden workbench with ceramic mixing bowls and warm terracotta tile backsplash in soft-focus background, natural daylight, authentic approachable expression, 85mm portrait lens.
```

#### 7. Chef Amanda (`B02` | Head Baker & Artisan Bread Specialist)
```text
Warm editorial portrait photography of a cheerful 28-year-old Indonesian female artisan baker smiling naturally inside a bright bakery studio, wearing a warm terracotta linen shirt and cream canvas apron, holding a wooden baker peel, rustic wooden table with proofing baskets and baked sourdough loaves on cooling racks softly blurred behind her, soft morning window light, 85mm portrait lens.
```

#### 8. Chef Fathur (`B03` | Savory Lead & Japanese Ramen/Bento Specialist)
```text
Warm editorial portrait photography of a confident 31-year-old Indonesian male culinary chef smiling warmly in a modern open kitchen studio, wearing a dark espresso brown canvas apron over a casual grey henley shirt, standing behind a wooden prep counter with ceramic ramen bowls, bamboo steamer, and fresh herbs, warm natural lighting, clean editorial composition, 85mm portrait lens.
```

#### 9. Chef Andra (`B04` | Indonesian Modern Dessert & Beverage Specialist)
```text
Warm editorial portrait photography of an approachable 27-year-old Indonesian male pastry and beverage specialist smiling brightly in a cozy contemporary cafe kitchen, wearing a warm cinnamon terracotta apron over a beige linen shirt, standing by a wooden counter with iced pandan latte in a glass, pandan leaves, and palm sugar jars, warm cream walls and indoor plants softly blurred, natural daylight, 85mm portrait lens.
```

#### 10. Chef Anna (`B05` | Wellness Chef & Healthy/Vegan Baking Specialist)
```text
Warm editorial portrait photography of a radiant 29-year-old Indonesian female wellness and vegan pastry chef smiling warmly in a sunlit natural kitchen studio, wearing an olive sage green apron over an oatmeal linen shirt, holding a ceramic bowl of colorful smoothie bowl topped with fresh berries and oats, glass jars of grains and potted herbs in soft background, natural window light, 85mm portrait lens.
```