# Prompt Log | Final Project AI for IS - IS Batch 20261

**Project**: Temu Rasa Studio - Interactive Cooking & Baking Booking Dashboard  
**Course**: AI for Information Systems (IS Batch 20261)  
**Team Members**:
- **Amanda W Darmawiya** (`012202505018`) - Product Owner (PO)
- **Hafid Najmi** (`012202505014`) - Lead Developer

---

## Stage 1: Planning, Brainstorming & System Requirements Prompt Log
*(Reference: `Final Project AI for IS - Temu Rasa` Pages 13 to 19)*

### Prompt 1.1 - Understanding the Project Runbook
> **Prompt**:
> hi act like youre the expert of ai development system idea
>
> so i have a project assognment that is require to develop something with ai, The dashboard is a web page made with HTML and JavaScript. You write it by giving prompts to Claude AI. The data is stored in Google Sheets and connected through Google Apps Script. The focus is how to guide AI (prompt engineering) and how to manage an AI-based project, not memorizing code syntax.
>
> i also had the example from my lecture for this project maybe you can read and understand it the project first before i had another question to ask `Project Runbook Barbershop Dashboard (EN).docx` please read it carefully

![Stage 1 Prompt 1](docs/prompt-log/stage1-prompt-01.webp)

---

### Prompt 1.2 - Brainstorming Fun Project Topics
> **Prompt**:
> now after you understand the project i want we brainstorm about the topic that we will had, can you give us the fun topic idea for this project

![Stage 1 Prompt 2](docs/prompt-log/stage1-prompt-02.webp)

---

### Prompt 1.3 - Focusing on Real-Life Business Problems
> **Prompt**:
> maybe the bussines problem that is can be apply into real life problem

![Stage 1 Prompt 3](docs/prompt-log/stage1-prompt-03.webp)

---

### Prompt 1.4 - Selecting the Hands-On Cooking & Baking Studio Concept
> **Prompt**:
> ohhh i see do you know abc cooking studio? i wanna make the bussiness exacity like that but, i can also create The dashboard is a web page made with HTML and JavaScript. You write it by giving prompts to Claude AI. The data is stored in Google Sheets and connected through Google Apps Script. The focus is how to guide AI (prompt engineering) and how to manage an AI-based project, not memorizing code syntax.

![Stage 1 Prompt 4](docs/prompt-log/stage1-prompt-04.webp)

---

### Prompt 1.5 - Step-by-Step Business Profile Structuring
> **Prompt**:
> nono, make it step by step , i will make the prd ect in word so my friend will easy to analyze also develop the web first please idea of the bussines

![Stage 1 Prompt 5](docs/prompt-log/stage1-prompt-05.webp)

---

### Prompt 1.6 - Finalizing Brand Name ("Temu Rasa Studio") & Moving to PRD
> **Prompt**:
> okey ill take the temu rasa studio title
>
> before that i need to Write system requirements (PRD, user stories, acceptance criteria) for this case

![Stage 1 Prompt 6](docs/prompt-log/stage1-prompt-06.webp)

---

### Prompt 1.7 - Matching Lecturer's Exact Case Study Template
> **Prompt**:
> hmm please cerate one by one the first i need you to create the exact tampale with this one image ill sahre you, just 3 point of that after that wait for my next instuction

![Stage 1 Prompt 7](docs/prompt-log/stage1-prompt-07.webp)

---

### Prompt 1.8 - Customizing the Studio Background Story
> **Prompt**:
> noooo i mean make the point exact like the 3 example i gave you, but what inside is you have to create new again like for the case study ect, create like the backgroud of abc cooking studio

![Stage 1 Prompt 8](docs/prompt-log/stage1-prompt-08.webp)

---

### Prompt 1.9 - Generating All 3 Case Study Points
> **Prompt**:
> okey now create the 3 point i have sahred you about

![Stage 1 Prompt 9](docs/prompt-log/stage1-prompt-09.webp)

---

### Prompt 1.10 - Making the Business Identity Original & Independent
> **Prompt**:
> i want to you create the different amount of all the data for example the amount of the mmeber ect and do not mention this inspired from the abc cooking right away we have to cerate like ourself idea but the system like them

![Stage 1 Prompt 10](docs/prompt-log/stage1-prompt-10.webp)

---

### Prompt 1.11 - Setting 5 Resident Instructors & Loyalty Reward Problem
> **Prompt**:
> mkae it again but i want theres 5 instucture and add the bussiness problem where the member need to get reward os something on this case

![Stage 1 Prompt 11](docs/prompt-log/stage1-prompt-11.webp)

---

### Prompt 1.12 - Refining Copy Tone While Keeping 5 Instructors
> **Prompt**:
> sorry, i prefer the frist one but still make it 5 instructure hehhe

![Stage 1 Prompt 12](docs/prompt-log/stage1-prompt-12.webp)

---

### Prompt 1.13 - Locking 80 Members & Generating Full PRD, User Stories, and Acceptance Criteria
> **Prompt**:
> okey fyi i made the member is 80, now lets move on to Write system requirements (PRD, user stories and acceptance criteria) , ill add the image for example of the acceptence criteria

![Stage 1 Prompt 13](docs/prompt-log/stage1-prompt-13.webp)

---

## Stage 2: Backend Development (`Code.gs` & 6-Tab Google Sheets Database)

### Prompt 2.1 - Building `Code.gs` Backend API & `setupDatabase()`
```text
Act as a Senior Google Apps Script & Information Systems Developer. Build the complete `Code.gs` backend for "Temu Rasa Studio" connected to a 6-tab Google Spreadsheet (`Services`, `Baker`, `Bookings`, `Customers`, `Reviews`, `Settings`).

Requirements:
1. Implement `doGet(e)` supporting actions: `getServices`, `getBarbers`, `getSlots` (params: `date`, `barber_id`, `duration_min`), `getLoyalty` (param: `wa_number`), and `getReviews`.
2. Implement `doPost(e)` parsing `JSON.parse(e.postData.contents)` supporting actions: `createBooking`, `createReview`, `adminLogin`, `getAdminBookings`, `updateStatus`, and `getReport`.
3. Inside `createBooking`, use `LockService.getScriptLock()` (wait up to 10000ms) to prevent race conditions. Normalize `wa_number` starting with `08` or `+628` into `628`. Reject Monday dates, past times in WIB (GMT+7), or overlapping 30-minute consecutive slots before `21:00`. Save new booking IDs as `BK-yyyyMMdd-XXX` with status `Pending`.
4. Inside `updateStatus`, enforce idempotency: recalculate `total_visits` and `stamps` directly from actual `Done` bookings in the `Bookings` tab so toggling status never duplicates stamps. Return `reward: true` when `stamps == 10`.
5. Include `setupDatabase()` to initialize all 6 tabs with headers and seed data automatically.
```

---

## Stage 3: Frontend Web & Mobile App (`index.html`) & Visual Assets

### Prompt 3.1 - Building Single-Page Responsive App (`index.html`)
```text
Role: Senior Frontend Architect & Mobile-First UI/UX Engineer.
Task: Build a complete, responsive, single-page web and mobile application (`index.html`) for "Temu Rasa Studio" connected to our Google Apps Script Web App (`Code.gs`), matching our editorial UI mockup and using the local images in `assets/`.

1. Visual Design System & Strict Rules:
- Color Palette: Warm Terracotta `#C86D51`, Matcha Sage Green `#4A6B5D`, Warm Cream `#FAF7F2`, Pure White `#FFFFFF`, Borders `#EAE2D6`, Dark Espresso `#2C2420`.
- Fonts: Google Fonts `Fraunces` (headings) and `Plus Jakarta Sans` (UI controls, tables, forms).
- Icons: Bootstrap Icons CDN (`bootstrap-icons@1.11.3/font/bootstrap-icons.min.css`) exclusively. No emojis, no em-dashes, no en-dashes.

2. Navigation & Core Views (Mobile Bottom Nav + Desktop Top Nav):
- Tab 1 (`Classes`): Hero showcase, search + category filters (`All`, `Pastry`, `Bread`, `Cooking`, `Dessert`, `Healthy`, `Package`), 10 workshops (`S01` to `S10`), syllabus details drawer, verified reviews, and FAQ.
- Tab 2 (`Book`): 5-Step Guided Booking Wizard with live summary, 14-day WIB calendar (Mondays Closed), consecutive 30-minute slot blocking, WhatsApp `08` to `628` normalization, and 1-click WhatsApp confirmation (`https://wa.me/6282118219225`).
- Tab 3 (`Chefs`): Directory for Chef Hafid, Chef Amanda, Chef Fathur, Chef Andra, and Chef Anna with live open slots.
- Tab 4 (`Loyalty`): WhatsApp lookup, Terracotta 10-Stamp Digital Loyalty Card, Free `S01` unlocked banner, booking history, and verified review modal for `Done` bookings.
- Tab 5 (`Admin`): PIN-protected gate (`1234`), Schedule & Bookings (5-station timeline, status filters, 1-click status dropdown, Chat WA, CSV export), and Financial Reports (4 KPIs, SVG daily income line chart, Top 5 classes bar chart, 5-chef performance table).
```

### Prompt 3.2 - Visual Asset Generation Prompts (10 Editorial Photos)
1. **Studio Hero (`assets/hero-studio.webp`)**: `Editorial architectural and lifestyle photography of an intimate modern hands-on cooking and baking studio in Depok Indonesia, warm cream plaster walls, large black-framed industrial windows with soft natural morning sunlight, sturdy teak wood central kitchen islands with marble pastry boards, stand mixers, cooling racks filled with golden croissants and Japanese strawberry shortcakes, terracotta and sage green ceramic bowls, small group of Indonesian young adults in linen aprons baking in the background, warm inviting atmosphere, shot on 35mm lens, shallow depth of field, high resolution natural lighting, no text overlays.`
2. **Pastry Category (`assets/dish-pastry.webp`)**: `Overhead and 45-degree editorial food photography on a warm cream linen tablecloth featuring a slice of Japanese strawberry shortcake with fluffy sponge and chantilly cream, sliced Uji matcha roll cake with red bean cream, and four pastel floral buttercream cupcakes on speckled stoneware ceramic plates, accompanied by a ceramic bowl of matcha tea and brass dessert forks, soft natural window lighting, warm terracotta and sage green color harmony, ultra-clean commercial food styling.`
3. **Bread Category (`assets/dish-bread.webp`)**: `Artisanal bakery food photography on a rustic teak wood board next to a sunlit window, showcasing freshly baked golden flaky French butter croissants, crusty scored country sourdough boules, and a pull-apart tray of glossy Hokkaido milk buns, light dusting of white flour, stainless dough scraper, warm cream and terracotta kitchen tones, crisp texture, natural daylight, editorial magazine quality.`
4. **Cooking & Package Category (`assets/dish-cooking.webp`)**: `Appetizing Japanese comfort food photography on a dark wooden table, featuring a handcrafted ceramic bowl of steaming homemade chicken ramen with chashu slices, marinated soft-boiled ajitama egg, nori, and scallions, alongside a black bento tray of crispy golden panko chicken curry katsu with steamed rice and cabbage slaw, plus a slate plate of pan-seared crispy gyoza dumplings with dipping sauce, warm studio lighting, authentic culinary presentation.`
5. **Dessert & Healthy Category (`assets/dish-dessert-healthy.webp`)**: `Modern Indonesian cafe dessert and healthy wellness food photography on a warm wooden tabletop, featuring a slice of green pandan klepon layer cake drizzled with palm sugar syrup and grated coconut, a tall glass of iced pandan espresso latte, a speckled ceramic bowl of vibrant dragonfruit smoothie bowl topped with berries and seeds, and two chewy dark chocolate rolled oat cookies on a small plate, bright natural morning light, warm cream and sage aesthetic.`
6. **5 Resident Chef Portraits (`assets/chef-*.webp`)**: Warm 85mm editorial studio portraits for Chef Hafid (`B01`), Chef Amanda (`B02`), Chef Fathur (`B03`), Chef Andra (`B04`), and Chef Anna (`B05`) wearing linen/canvas aprons in natural morning window light.

---

## Stage 4: Iterative UI/UX Refinement, Bug Fixes, Performance & Deployment Log

| Step | User Prompt | Action & Engineering Fix |
| :--- | :--- | :--- |
| **4.1** | *please make not like ai everi text or other pasti always using card i want no like that and please make sure the font is cocok and enak dilihat profesioanl dan pastikan web ny interaktif juga dengan componenet yang biasa diguanakn web dev profesional dan untuk logo dari file logo-temu-rasa.png* | Removed card-ception layout; added slide-over syllabus drawer, hover slot-span preview, FAQ accordion, and SVG chart hover tooltips. |
| **4.2** | *ini masih terlihat sperti ai, dan untuk UI nya jujur saya masih bingung baca nya jadi kaya ga easy to see gtu* | Removed sparkle icon (`bi-stars`), italic hero word gimmicks, and noisy eyebrows; replaced with high-contrast scannable radio lists and clean visual hierarchy. |
| **4.3** | *ganti logo nya dari file logo-baru-tr.png , dan hapus title ini* + *logo nya gedein lagi* | Replaced header & admin logo with horizontal `logo-baru-tr` artwork, removed redundant text title, and scaled logo cleanly. |
| **4.4** | *drop this feature please* (Demo Mode badge & Theme toggle) | Removed header Demo Mode pill and Dark/Light theme toggle for a cleaner navigation bar. |
| **4.5** | *make all of this text same font like font for this text Japanese Strawberry Shortcake* | Unified Admin Bookings table typography (`Plus Jakarta Sans`, regular `400`, `0.86rem`) and added `white-space: nowrap` on ID and price columns. |
| **4.6** | *rapihkan tampilan ini* (Step 3 Pick a Date + Booking Summary) | Fixed CSS Grid overflow with `minmax(0, 1fr) 340px` and `min-width: 0`, and formatted the 14-day calendar into a clean 7-column x 2-week grid. |
| **4.7** | *change this UI make not like ai too much improve this* (Booking Confirmation) | Redesigned confirmation screen into a structured **Studio Booking Pass** with 1-click Copy Booking ID, 2x2 pass details, 2-step host guide, and 1 prominent WhatsApp CTA. |
| **4.8** | *okayy now for the database using what? make sure setup with instruction on PRD* | Built complete `Code.gs` with 6-tab `setupDatabase()` initializer and connected live Google Apps Script Web App URL. |
| **4.9** | *masih ada bug ketika admin update status dari confirmed ke done stamp nambah 1 dan kalau di set ke confirm lagi trus done lagi stamp masih nambah* | Fixed stamp integrity bug by recalculating `total_visits` and `stamps` directly from actual `Done` rows in `Bookings`, plus plain-text prefixing (`'`) for Google Sheets times/dates. |
| **4.10** | *sekarang coba push ke github dan juga publish dan online kan* | Initialized Git, pushed to `https://github.com/hafidnajmi-eng/Temu-Rasa-Studio`, added `.nojekyll`, fixed instant catalog render, and published live on GitHub Pages. |
| **4.11** | *ketika open gambar nya render nya lama apa karna file nya .png? coba ubah ke WebP biar smooth dan terlihat ringan* | Converted all 11 images to optimized `.webp` (reducing total payload from **15.18 MB to 507.3 KB**, 96.7% smaller) and added `<link rel="preload">` for logo and hero. |
| **4.12** | *please make all UI is clear on mobile view* + *ini rapihkan dan buat enak dilihat satu baris* + *foto chef di financial report ga ke load* | Added mobile bottom sheet drawer, 4-column mobile calendar, 3-column mobile time slots, aligned single-row mobile Admin cards, and universal `.jpg` -> `.webp` asset path resolution across all views including Financial Reports. |
