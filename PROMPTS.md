# Prompt Engineering & Development Log | Temu Rasa Studio

Dokumen ini berisi seluruh daftar prompt yang digunakan dalam perancangan, pembuatan backend, frontend, aset visual, iterasi UI/UX, perbaikan bug, dan optimasi performa proyek **Temu Rasa Studio**.

---

## 1. Prompt Utama (Master Build Prompts)

### 1.1 Backend Google Apps Script (`Code.gs`)
```text
Act as a Senior Google Apps Script & Information Systems Developer. Build the complete `Code.gs` backend for "Temu Rasa Studio" connected to a 6-tab Google Spreadsheet (`Services`, `Baker`, `Bookings`, `Customers`, `Reviews`, `Settings`).

Requirements:
1. Implement `doGet(e)` supporting actions: `getServices`, `getBarbers`, `getSlots` (params: `date`, `barber_id`, `duration_min`), and `getLoyalty` (param: `wa_number`).
2. Implement `doPost(e)` parsing `JSON.parse(e.postData.contents)` supporting actions: `createBooking`, `createReview`, `adminLogin`, `getAdminBookings`, `updateStatus`, and `getReport`.
3. Inside `createBooking`, use `LockService.getScriptLock()` (wait up to 10000ms) to prevent race conditions. Normalize `wa_number` starting with `08` or `+628` into `628`. Reject Monday dates, past times in WIB (GMT+7), or overlapping 30-minute consecutive slots before `21:00`. Save new booking IDs as `BK-yyyyMMdd-XXX` with status `Pending`.
4. Inside `updateStatus`, enforce idempotency: only increment `total_visits` (+1) and `stamps` (+1) in the `Customers` tab when a booking transitions into `Done` for the first time. Return `reward: true` when `stamps == 10`.
5. Return clean JSON responses with `{ ok: true, data: ... }` or `{ ok: false, error: "..." }`. Output only clean, well-structured `Code.gs` code.
```

### 1.2 Frontend Single-Page Web & Mobile App (`index.html`)
```text
Role: Senior Frontend Architect & Mobile-First UI/UX Engineer.
Task: Build a complete, responsive, single-page web and mobile application (`index.html`) for "Temu Rasa Studio" connected to our Google Apps Script Web App (`Code.gs`), matching our editorial UI mockup and using the local images in `assets/`.

1. Visual Design System & Strict Rules:
- Color Palette:
  - Primary Accent: Warm Terracotta `#C86D51` (buttons, active pills, loyalty stamps)
  - Secondary Accent: Matcha Sage Green `#4A6B5D` (section accents, Confirmed badges)
  - Canvas & Cards: Warm Cream `#FAF7F2` background, Pure White `#FFFFFF` elevated cards, subtle `#EAE2D6` borders
  - Typography Color: Dark Espresso `#2C2420`
- Fonts: Google Fonts `Fraunces` (headings) and `Plus Jakarta Sans` (UI controls, tables, forms).
- Icons: Use Bootstrap Icons CDN (`bootstrap-icons@1.11.3/font/bootstrap-icons.min.css`) exclusively for every single icon across navigation, buttons, stars, stamps, WhatsApp actions, and admin metrics. Do NOT use emojis anywhere.
- Punctuation Rule: Do NOT use em-dashes or en-dashes anywhere in UI copy or code comments.
- Theme Toggle: Include a Light/Dark mode toggle in the top header.

2. Navigation & Core Views (Mobile Bottom Nav + Desktop Top Nav):
- Tab 1 (`Classes`): Hero Showcase card, search bar + category filter pills (`All`, `Pastry`, `Bread`, `Cooking`, `Dessert`, `Healthy`, `Package`), grid of 10 workshops (`S01` to `S10`), syllabus Details modal, and Verified Student Reviews feed.
- Tab 2 (`Book` - 5-Step Guided Booking Wizard): Select Workshop -> Select Instructor (`Anyone Available` or 5 Resident Chefs) -> Pick Date (14-day WIB calendar, Mondays Closed) -> Pick Free 30-Minute Time Slot (consecutive blocked spans) -> Customer Details (`08` to `628` WA normalization) + Booking Summary + 1-click WhatsApp confirmation (`https://wa.me/6282118219225`).
- Tab 3 (`Chefs`): Directory cards for Chef Hafid, Chef Amanda, Chef Fathur, Chef Andra, and Chef Anna with 1:1 portraits, bio, rating, and available time pills for today.
- Tab 4 (`Loyalty`): WhatsApp lookup + demo quick-fill chips, Terracotta Digital 10-Stamp Loyalty Card, Free `S01` unlocked banner at 10 stamps, booking history, and inline Write Review modal strictly for unreviewed `Done` bookings.
- Tab 5 (`Admin` - PIN Protected): PIN Login gate (`1234`), Schedule & Bookings (station timeline, status filters, 1-click status dropdown, 1-click Chat WA, Export CSV), and Financial Reports (month selector, 4 KPI cards, SVG Daily Income Trend line chart, Top 5 Best-Selling Classes bar chart, 5-Chef Performance breakdown table).

3. API Connection & Resilience:
- Configure a single `const API_URL = "YOUR_APPS_SCRIPT_WEB_APP_URL";` constant at the top of `<script>`.
- Include automatic fallback to local demo data when `API_URL` is not yet configured.
```

---

## 2. Prompt Aset Visual (10 Fotografi Editorial)

### 2.1 Studio Hero Banner (`16:9` | `assets/hero-studio.webp`)
```text
Editorial architectural and lifestyle photography of an intimate modern hands-on cooking and baking studio in Depok Indonesia, warm cream plaster walls, large black-framed industrial windows with soft natural morning sunlight, sturdy teak wood central kitchen islands with marble pastry boards, stand mixers, cooling racks filled with golden croissants and Japanese strawberry shortcakes, terracotta and sage green ceramic bowls, small group of Indonesian young adults in linen aprons baking in the background, warm inviting atmosphere, shot on 35mm lens, shallow depth of field, high resolution natural lighting, no text overlays.
```

### 2.2 Kategori Pastry (`4:3` | `assets/dish-pastry.webp`)
```text
Overhead and 45-degree editorial food photography on a warm cream linen tablecloth featuring a slice of Japanese strawberry shortcake with fluffy sponge and chantilly cream, sliced Uji matcha roll cake with red bean cream, and four pastel floral buttercream cupcakes on speckled stoneware ceramic plates, accompanied by a ceramic bowl of matcha tea and brass dessert forks, soft natural window lighting, warm terracotta and sage green color harmony, ultra-clean commercial food styling.
```

### 2.3 Kategori Bread (`4:3` | `assets/dish-bread.webp`)
```text
Artisanal bakery food photography on a rustic teak wood board next to a sunlit window, showcasing freshly baked golden flaky French butter croissants, crusty scored country sourdough boules, and a pull-apart tray of glossy Hokkaido milk buns, light dusting of white flour, stainless dough scraper, warm cream and terracotta kitchen tones, crisp texture, natural daylight, editorial magazine quality.
```

### 2.4 Kategori Cooking & Package (`4:3` | `assets/dish-cooking.webp`)
```text
Appetizing Japanese comfort food photography on a dark wooden table, featuring a handcrafted ceramic bowl of steaming homemade chicken ramen with chashu slices, marinated soft-boiled ajitama egg, nori, and scallions, alongside a black bento tray of crispy golden panko chicken curry katsu with steamed rice and cabbage slaw, plus a slate plate of pan-seared crispy gyoza dumplings with dipping sauce, warm studio lighting, authentic culinary presentation.
```

### 2.5 Kategori Dessert & Healthy (`4:3` | `assets/dish-dessert-healthy.webp`)
```text
Modern Indonesian cafe dessert and healthy wellness food photography on a warm wooden tabletop, featuring a slice of green pandan klepon layer cake drizzled with palm sugar syrup and grated coconut, a tall glass of iced pandan espresso latte, a speckled ceramic bowl of vibrant dragonfruit smoothie bowl topped with berries and seeds, and two chewy dark chocolate rolled oat cookies on a small plate, bright natural morning light, warm cream and sage aesthetic.
```

### 2.6 Potret 5 Resident Chefs (`1:1` | `assets/chef-*.webp`)
- **Chef Hafid (`B01`)**: `Warm editorial portrait photography of a friendly 30-year-old Indonesian male pastry chef smiling warmly at the camera inside a sunlit modern baking studio, wearing a crisp white linen shirt under a sage green canvas apron, holding a stainless steel balloon whisk, wooden workbench with ceramic mixing bowls and warm terracotta tile backsplash in soft-focus background, natural daylight, authentic approachable expression, 85mm portrait lens.`
- **Chef Amanda (`B02`)**: `Warm editorial portrait photography of a cheerful 28-year-old Indonesian female artisan baker smiling naturally inside a bright bakery studio, wearing a warm terracotta linen shirt and cream canvas apron, holding a wooden baker peel, rustic wooden table with proofing baskets and baked sourdough loaves on cooling racks softly blurred behind her, soft morning window light, 85mm portrait lens.`
- **Chef Fathur (`B03`)**: `Warm editorial portrait photography of a confident 31-year-old Indonesian male culinary chef smiling warmly in a modern open kitchen studio, wearing a dark espresso brown canvas apron over a casual grey henley shirt, standing behind a wooden prep counter with ceramic ramen bowls, bamboo steamer, and fresh herbs, warm natural lighting, clean editorial composition, 85mm portrait lens.`
- **Chef Andra (`B04`)**: `Warm editorial portrait photography of an approachable 27-year-old Indonesian male pastry and beverage specialist smiling brightly in a cozy contemporary cafe kitchen, wearing a warm cinnamon terracotta apron over a beige linen shirt, standing by a wooden counter with iced pandan latte in a glass, pandan leaves, and palm sugar jars, warm cream walls and indoor plants softly blurred, natural daylight, 85mm portrait lens.`
- **Chef Anna (`B05`)**: `Warm editorial portrait photography of a radiant 29-year-old Indonesian female wellness and vegan pastry chef smiling warmly in a sunlit natural kitchen studio, wearing an olive sage green apron over an oatmeal linen shirt, holding a ceramic bowl of colorful smoothie bowl topped with fresh berries and oats, glass jars of grains and potted herbs in soft background, natural window light, 85mm portrait lens.`

---

## 3. Log Prompt Iterasi UI/UX, Bug Fix & Deployment

| Tahap | Prompt / Instruksi Pengguna | Hasil Implementasi |
| :--- | :--- | :--- |
| **Iterasi 1** | *please make not like ai everi text or other pasti always using card i want no like that and please make sure the font is cocok and enak dilihat profesioanl dan pastikan web ny interaktif juga dengan componenet yang biasa diguanakn web dev profesional dan untuk logo dari file logo-temu-rasa.png* | Menghapus tampilan serba kartu, menambah slide-over syllabus drawer, hover preview slot 30 menit, FAQ accordion, dan tooltip interaktif grafik pendapatan. |
| **Iterasi 2** | *ini masih terlihat sperti ai, dan untuk UI nya jujur saya masih bingung baca nya jadi kaya ga easy to see gtu* | Menghapus ikon sparkle (`bi-stars`), judul hero italic, dan label kecil berlebihan; mengganti dengan daftar radio button standar, kontras tinggi, dan hirarki baca yang jelas. |
| **Iterasi 3** | *ganti logo nya dari file logo-baru-tr.png , dan hapus title ini* + *logo nya gedein lagi* | Memasang logo horizontal `logo-baru-tr` tanpa teks judul tambahan di sampingnya serta memperbesar proporsi logo di header & login admin. |
| **Iterasi 4** | *drop this feature please* (Demo Mode badge & Dark/Light toggle) | Menghapus badge Demo Mode dan tombol tema di pojok kanan header agar navbar lebih bersih. |
| **Iterasi 5** | *make all of this text same font like font for this text Japanese Strawberry Shortcake* | Menyeragamkan seluruh font baris tabel Admin Bookings menjadi `Plus Jakarta Sans` regular (`400`, `0.86rem`) dan menambah `white-space: nowrap` pada ID & harga. |
| **Iterasi 6** | *rapihkan tampilan ini* (Step 3 Pick a Date + Booking Summary) | Memperbaiki grid booking menjadi `minmax(0, 1fr) 340px` agar Booking Summary tidak tergencet dan kalender 14 hari menjadi grid 7 kolom x 2 minggu. |
| **Iterasi 7** | *change this UI make not like ai too much improve this* (Booking Confirmation) | Merombak halaman konfirmasi menjadi **Studio Booking Pass** dengan tombol Copy ID, grid detail 2x2, panduan 2 langkah, dan 1 tombol CTA WhatsApp utama. |
| **Iterasi 8** | *okayy now for the database using what? make sure setup with instruction on PRD* | Membuat `Code.gs` lengkap dengan fungsi `setupDatabase()` untuk inisialisasi 6 tab Google Sheets otomatis sesuai PRD. |
| **Iterasi 9** | *masih ada bug ketika admin update status dari confirmed ke done stamp nambah 1 dan kalau di set ke confirm lagi trus done lagi stamp masih nambah* | Mengubah perhitungan stamp di `Code.gs` dan `index.html` agar dihitung ulang langsung dari jumlah aktual booking berstatus `Done`, plus perbaikan format teks jam Google Sheets. |
| **Iterasi 10** | *sekarang coba push ke github dan juga publish dan online kan* | Inisialisasi Git, push ke `https://github.com/hafidnajmi-eng/Temu-Rasa-Studio.git`, dan publikasi online via GitHub Pages. |
| **Iterasi 11** | *ketika open gambar nya render nya lama apa karna file nya .png? coba ubah ke WebP biar smooth dan terlihat ringan* | Mengonversi seluruh 11 gambar ke `.webp` teroptimasi (total turun dari **15.18 MB menjadi 507.3 KB**, 96.7% lebih ringan) + `<link rel="preload">`. |
| **Iterasi 12** | *please make all UI is clear on mobile view not only good on desktop view but on mobile view also* + *ini rapihkan dan buat enak dilihat satu baris* + *foto chef di financial report ga ke load* | Menambahkan mobile bottom sheet drawer, kalender 4 kolom mobile, kartu Admin mobile berlabel sejajar rata kanan, serta normalisasi universal path `.jpg` -> `.webp` di seluruh tampilan termasuk Financial Reports. |
