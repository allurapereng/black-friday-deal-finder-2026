# TEST_LOG — PriceProof (black-friday-deal-finder-01, Versi C Hybrid)

Entry: PriceProof — "PriceProof: 54 Black Friday deals checked 27 Nov, new-low verdicts
with evidence, cross-store prices, search + filters" (v2; v1: 44 deals). Repo tujuan:
allurapereng/black-friday-deal-finder-2026. Builder: subagent (tanpa API key,
riset deal hanya lewat web publik).

## 1. Deal check log (27 Nov 2026, UTC)

Setiap deal dibaca dari sumber bernama yang menyebut toko + harga. `checked`
adalah jam UTC saat harga dibaca dari sumber itu. Tidak ada harga karangan:
deal yang tidak terverifikasi tidak masuk (yang dicoret saat riset: TCL 55"
Roku TV Walmart $168 tanpa harga biasa; Insignia 40" Fire TV Best Buy $89.99
tanpa harga biasa; NBA 2K27 PS5 $29.99 tanpa toko bernama; Samsung Galaxy S26
FE $499.99 tanpa toko bernama; Ello Duraglass $36 tanpa harga biasa).
**v2 membalikkan satu penolakan:** NBA 2K27 kini punya toko bernama (Amazon,
9to5Toys + Deku Deals + Consequence) dan masuk sebagai deal #52 — lihat §8.

Verdict rules: NEW LOW = sumber menyebut lowest ever / all-time low / best
price ever; STRONG = diskon >=25%, atau >=15% dengan hemat >=$100, atau
diskon pertama pada flagship baru; ROUTINE = potongan kecil tanpa klaim rekor;
INFLATED = harga "sale" = harga biasa (0% off). Skor = % diskon + bonus
verdict (NEW LOW +30, STRONG +10, ROUTINE 0, INFLATED -50), clamp 0-100 —
dihitung dari harga, bukan diketik (lihat data.js: dealScore()).

<!-- DEAL TABLE -->
| # | Deal | Store | Sale | Was | % off | Verdict | Score | Source | Checked UTC |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Apple AirPods Pro 3 | Amazon | $149 | $249 | 40% | NEW LOW | 70 | The Verge Black Friday deals, 27 Nov 2026; 9to5Toys | 12:02 |
| 2 | Sony WH-1000XM5 noise-cancelling headphones | Best Buy | $169 | $398 | 58% | STRONG | 68 | Bee Bulletin Black Friday deals, checked 27 Nov 2026 | 11:58 |
| 3 | Sony WH-1000XM4C noise-cancelling headphones | Amazon | $198 | $299.99 | 34% | STRONG | 44 | The Verge Black Friday deals, 27 Nov 2026 | 12:04 |
| 4 | Beats Studio Pro headphones | Walmart | $99 | $299 | 67% | STRONG | 77 | TradingView / Benzinga Black Friday tech deals, 27 Nov 2026 | 11:59 |
| 5 | Beats Solo 4 on-ear headphones | Target | $79.99 | $199.99 | 60% | STRONG | 70 | TradingView / Benzinga Black Friday tech deals, 27 Nov 2026 | 11:59 |
| 6 | Bose QC Headphones | Amazon | $169 | $359 | 53% | STRONG | 63 | Tom's Guide Amazon Black Friday deals, 27 Nov 2026 | 12:05 |
| 7 | Sonos Play portable speaker | Amazon | $239 | $299 | 20% | ROUTINE | 20 | The Verge Black Friday deals, 27 Nov 2026 | 12:06 |
| 8 | TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026) | Best Buy | $229.99 | $469.99 | 51% | STRONG | 61 | Bee Bulletin Black Friday deals, checked 27 Nov 2026 | 11:58 |
| 9 | Hisense 65-inch H5R1 4K Roku TV | Walmart | $228 | $398 | 43% | STRONG | 53 | TradingView / Benzinga Black Friday tech deals, 27 Nov 2026 | 11:59 |
| 10 | Sonos Arc Ultra Soundbar Bundle | Costco | $849.99 | $1099.99 | 23% | STRONG | 33 | Bee Bulletin Black Friday deals, checked 27 Nov 2026 | 12:00 |
| 11 | Apple MacBook Air 13-inch (M5, 16GB/512GB) | Best Buy | $1049 | $1299 | 19% | STRONG | 29 | Bee Bulletin Black Friday deals, checked 27 Nov 2026 | 11:58 |
| 12 | Apple MacBook Air 13-inch (M5, 16GB/512GB) | Apple | $1299 | $1299 | 0% | INFLATED | 0 | Bee Bulletin Black Friday deals, checked 27 Nov 2026 | 12:00 |
| 13 | HP OmniBook 5 14-inch 2K OLED Touch laptop | Best Buy | $449.99 | $799.99 | 44% | STRONG | 54 | Bee Bulletin Black Friday deals, checked 27 Nov 2026 | 11:58 |
| 14 | Apple MacBook Neo | Amazon | $599.99 | $699 | 14% | ROUTINE | 14 | TradingView / Benzinga Black Friday tech deals, 27 Nov 2026 | 12:01 |
| 15 | Apple iPad 11th generation 128GB Wi-Fi | Amazon | $379 | $449 | 16% | ROUTINE | 16 | The Verge Black Friday deals, 27 Nov 2026 | 12:07 |
| 16 | Apple iPad mini (A20 Pro, OLED) 128GB | Amazon | $599 | $699 | 14% | ROUTINE | 14 | Bee Bulletin Black Friday deals, checked 27 Nov 2026 | 12:00 |
| 17 | Apple iPad mini (A17 Pro) | Amazon | $499 | $599 | 17% | STRONG | 27 | Tom's Guide Amazon Black Friday deals, 27 Nov 2026 | 12:05 |
| 18 | Samsung 9100 Pro 2TB solid-state drive | Amazon | $349.99 | $679.97 | 49% | STRONG | 59 | TradingView / Benzinga Black Friday tech deals, 27 Nov 2026 | 12:01 |
| 19 | Samsung P9 microSD Express Card 256GB | Amazon | $44.99 | $79.99 | 44% | STRONG | 54 | The Verge Black Friday deals, 27 Nov 2026 | 12:08 |
| 20 | Gigabyte Z890 Aorus Master motherboard | Newegg | $289.99 | $499.99 | 42% | STRONG | 52 | TradingView / Benzinga Black Friday tech deals, 27 Nov 2026 | 12:01 |
| 21 | Nintendo Switch 2 + Mario Kart World Bundle | Amazon | $499 | $549.99 | 9% | STRONG | 19 | The Verge Black Friday deals, 27 Nov 2026 | 12:03 |
| 22 | Sony DualSense Wireless Controller (PS5) | Amazon | $54 | $74.99 | 28% | NEW LOW | 58 | 9to5Toys PlayStation Black Friday deals, 27 Nov 2026 | 12:09 |
| 23 | Shark PowerDetect Speed Cordless Stick Vacuum | Best Buy | $199.99 | $499.99 | 60% | STRONG | 70 | Bee Bulletin Black Friday deals, checked 27 Nov 2026 | 11:58 |
| 24 | LEGO Pokémon Iconic Trainer Moments Poké Ball (2,386 pieces) | Amazon | $225 | $300 | 25% | STRONG | 35 | Bee Bulletin Black Friday deals, checked 27 Nov 2026 | 12:00 |
| 25 | HexClad 10-Inch Hybrid Nonstick Frying Pan | Amazon | $110 | $149 | 26% | NEW LOW | 56 | CNN Underscored Black Friday deals, 27 Nov 2026 | 12:10 |
| 26 | Amazon Fire TV Stick 4K Plus | Amazon | $29.99 | $69.99 | 57% | STRONG | 67 | The Verge Black Friday deals, 27 Nov 2026 | 12:04 |
| 27 | SwitchBot Bot (rechargeable button pusher) | Amazon | $23.99 | $33.99 | 29% | STRONG | 39 | The Verge Black Friday deals, 27 Nov 2026 | 12:04 |
| 28 | Anker Universal Charger (100W) | Amazon | $59.99 | $79.99 | 25% | STRONG | 35 | The Verge Black Friday deals, 27 Nov 2026 | 12:03 |
| 29 | Belkin Portable Charger | Amazon | $43 | $54 | 20% | ROUTINE | 20 | Tom's Guide Amazon Black Friday deals, 27 Nov 2026 | 12:05 |
| 30 | Philips Screen Sync Smart Lighting | Amazon | $83 | $109 | 24% | ROUTINE | 24 | Tom's Guide Amazon Black Friday deals, 27 Nov 2026 | 12:05 |
| 31 | Disney+ and Hulu Bundle (ad-supported, monthly) | Hulu | $4.99 | $12.99 | 62% | STRONG | 72 | The Verge Black Friday deals, 27 Nov 2026 | 12:03 |
| 32 | HBO Max Basic (monthly, with ads) | HBO Max | $5.49 | $10.99 | 50% | STRONG | 60 | The Verge Black Friday deals, 27 Nov 2026 | 12:03 |
| 33 | Peacock Select (monthly) | Peacock | $2.99 | $8.99 | 67% | STRONG | 77 | The Verge Black Friday deals, 27 Nov 2026 | 12:07 |
| 34 | Paramount+ Premium (monthly) | Paramount+ | $2.99 | $13.99 | 79% | STRONG | 89 | Tom's Guide Black Friday streaming deals, 27 Nov 2026 | 12:06 |
| 35 | Apple TV (monthly) | Apple | $6.99 | $14.99 | 53% | STRONG | 63 | Tom's Guide Black Friday streaming deals, 27 Nov 2026 | 12:06 |
| 36 | YouTube TV (monthly) | YouTube TV | $59.99 | $82.99 | 28% | STRONG | 38 | Tom's Guide Black Friday streaming deals, 27 Nov 2026 | 12:06 |
| 37 | Frndly TV (monthly) | Frndly TV | $0.99 | $12.99 | 92% | STRONG | 100 | Tom's Guide Black Friday streaming deals, 27 Nov 2026 | 12:06 |
| 38 | Crunchyroll Fan (monthly) | Crunchyroll | $3.99 | $9.99 | 60% | STRONG | 70 | Tom's Guide Black Friday streaming deals, 27 Nov 2026 | 12:06 |
| 39 | Apple iPhone Air | Best Buy | $799 | $1099 | 27% | NEW LOW | 57 | Tom's Guide Black Friday iPhone deals, 27 Nov 2026 | 12:05 |
| 40 | Apple iPhone 17 Pro | Best Buy | $999 | $1099 | 9% | ROUTINE | 9 | Tom's Guide Black Friday iPhone deals, 27 Nov 2026 | 12:05 |
| 41 | Apple iPhone 17 Pro Max | Best Buy | $1099 | $1199 | 8% | ROUTINE | 8 | Tom's Guide Black Friday iPhone deals, 27 Nov 2026 | 12:05 |
| 42 | Apple Watch Series 12 (GPS, 42mm) | Amazon | $299 | $399 | 25% | STRONG | 35 | Bee Bulletin Black Friday deals, checked 27 Nov 2026 | 12:00 |
| 43 | Oura Ring 5 | Walmart | $299 | $399 | 25% | STRONG | 35 | The Verge Black Friday deals, 27 Nov 2026 | 12:07 |
| 44 | Apple AirTag (2nd generation) | Amazon | $18 | $29 | 38% | NEW LOW | 68 | The Verge Black Friday deals, 27 Nov 2026; CNN Underscored | 12:04 |

## 2. Build & determinism

### v2 (27 Nov 2026 ~16:55 UTC)

- `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` dijalankan 2x
  (out dan out2): agregat md5 seluruh file output IDENTIK
  `ebe984ef26fad796e888818a50bf1b85`; dossier.json md5 IDENTIK
  `ed48aad2eff8971ffde320b58994f69` di kedua run. **Berbeda dari v1**
  (agregat 4d46a4b1…, dossier 790fa0f6…) — benar, karena data.js berubah.
- Ukuran: app/ total 48.408 byte (index.html 1.085, style.css ~7,4 KB,
  app.js 4.331, data.js 28.500, views.js 7.926) — jauh di bawah cap 16 MiB.
  dossier.json 658.337 byte (< 1,5 MiB). Screenshots: 1-board.jpg 155.661,
  2-detail.jpg 77.989, 3-filtered.jpg 160.102, 4-phone.jpg 58.526 byte —
  semua < 256 KiB, sisi panjang 1280/390, pendek 800/844.
- First load gzip -9: index.html 597 + style.css 2.159 + app.js 1.802 +
  data.js 5.936 + views.js 2.832 = 13.326 byte total per file; 5 file,
  jauh di bawah target <40 KB.

### v1 (27 Nov 2026 ~12:00 UTC)
  (out dan out2): agregat md5 seluruh file output IDENTIK
  `4d46a4b19ae4d39044983b89c6a3e603`; dossier.json md5 IDENTIK
  `790fa0f6a64ad255f8d5ab13ea6f7562` di kedua run.
- Ukuran: app/ total 43.119 byte (index.html 1.050, style.css ~7,4 KB,
  app.js 4.331, data.js 22.311, views.js 7.926) — jauh di bawah cap 16 MiB.
  dossier.json 624.558 byte (< 1,5 MiB). Screenshots: 1-board.jpg 159.905,
  2-detail.jpg 77.974, 3-filtered.jpg 137.305, 4-phone.jpg 56.351 byte —
  semua < 256 KiB, sisi panjang 1280/390, pendek 800/844.
- First load gzip -9: index.html 585 + style.css 2.159 + app.js 1.802 +
  data.js 4.822 + views.js 2.832 = 12.200 byte total per file (11.313 byte
  bila digabung); 5 file, jauh di bawah target <40 KB.

## 3. Functional tests (Playwright + Chromium headless, 27 Nov 2026 ~12:00 UTC)

### v2 (27 Nov 2026 ~16:55 UTC) — 22/22 checks PASS, 0 console error, 0 page error, 0 failed request, 0 external request

Skrip: /tmp/bf-pw/test.mjs (Playwright 1.65.1, Chromium headless dari
~/.cache/ms-playwright/chromium-1148, server `node serve.ts --port 8081` —
port 8080 dipakai server game lain saat itu). 22 cek, semua lewat UI nyata
(form search/select + hash routing):
- Board: 54 kartu; strip Top 5 new lows = 5 item (pertama AC Black Flag);
  count "54 of 54".
- Search "airpods" -> 1 kartu. Filter category Audio -> 7; Gaming -> 10;
  TVs -> 5. Store Best Buy -> 9; Amazon -> 29; Samsung -> 1.
  Discount >=50% -> 18. Verdict NEW LOW -> 8. Verdict INFLATED -> 1.
- Sort low-high pertama = Frndly TV ($0.99); sort best pertama = Frndly TV
  (score 100). Sort biggest-% pertama = Frndly TV (92%); sort high-low
  pertama = MacBook Air M5 di Apple ($1.299).
- Detail AirPods Pro 3: tabel compare 3 baris + note "save $30.99 vs Best Buy".
  Detail Sony XM5: tanpa compare (benar, tidak ada data pembanding).
  Deal tidak dikenal -> "Deal not found".
- Overflow horizontal: 0px di desktop 1280 (board + detail), 0px di ponsel
  390 (board + detail). Ponsel menampilkan 54 kartu.
- Tidak ada request eksternal saat reload (hanya localhost:8081).
- Dua run pertama test: 22/22 PASS tapi 1 console error — favicon.ico 404
  (browser meminta /favicon.ico, serve.ts 404). Diperbaiki dengan
  `<link rel="icon" href="data:,">` di index.html (tanpa network), lalu
  run ketiga: 22/22 PASS, 0 error. Favicon 404 ini juga ada di v1 (tidak
  tercatat karena skrip v1 tidak mendengarkan console dengan cara yang sama).

### v1 (27 Nov 2026 ~12:00 UTC)
- Board: 44 kartu; strip Top 5 new lows = 5 item; count "44 of 44".
- Search "airpods" -> 1 kartu. Filter category Audio -> 7. Store Best Buy -> 8.
  Discount >=50% -> 14. Verdict NEW LOW -> 5. Verdict INFLATED -> 1.
- Sort low-high pertama = Frndly TV ($0.99); sort best pertama = Frndly TV
  (score 100). Sort biggest-% dan high-low juga jalan (dicek via UI).
- Detail AirPods Pro 3: tabel compare 3 baris + note "save $30.99 vs Best Buy".
  Detail Sony XM5: tanpa compare (benar, tidak ada data pembanding).
  Deal tidak dikenal -> "Deal not found".
- Overflow horizontal: 0px di desktop 1280, 0px di ponsel 390 (board dan
  detail). Ponsel menampilkan 44 kartu.
- Tidak ada request eksternal saat reload (hanya localhost:8080).

## 4. Network-load audit

grep atas src=/href=/@import/url(/import di app/: hanya referensi lokal
(style.css, app.js) + hash link (#/...) + link <a href> ke toko (boleh,
bukan load). Tidak ada font/gambar/script eksternal. Semua URL https:// di
app/ hanya ada sebagai string data `url:` di data.js (link keluar saat
diklik), bukan sebagai load — pola yang sama dipakai starter kit.

## 5. URL check (curl, 27 Nov 2026 ~12:05 UTC)

### v2 (27 Nov 2026 ~16:57 UTC) — 16 pola (tambah samsung.com)

Pass pertama (tanpa -L, UA default curl): 200 untuk Walmart, Target,
HBO Max, Peacock, Paramount+, tv.apple.com, apple.com, dan pencarian Amazon;
301/302/303 untuk Costco, Hulu, tv.youtube.com, Frndly TV, Samsung;
Best Buy 000 (timeout, sama seperti v1); Newegg 403, Crunchyroll 403
(bot-protection, sama seperti v1).
Pass kedua (dengan `-L` + `-A "Mozilla/5.0"`): Costco, Hulu, tv.youtube.com,
Frndly TV, Samsung semua 200. **Koreksi atas catatan v1/draft:** Amazon
BUKAN selalu 503 ke curl — 503 itu dengan UA default curl. Dengan UA browser,
URL pencarian Amazon 200, dan **kedua URL direct dp/ yang di-curl juga 200**:
Donkey Kong Bananza dp/B0F66KLYVH 200, AC Black Flag dp/B0GY5YZC4P 200.
Jadi 6 URL direct v2 terverifikasi lewat curl (dengan UA browser), bukan
hanya lewat browser — catatan draft yang menyebut "browser-verified, bukan
curl-verified" sudah tidak berlaku untuk 2 ASIN yang di-curl; 4 ASIN direct
lainnya (Kirby B0FN13VMCC, Mario Party B0F66JNF9W, Spider-Man 2 B0C7WQRCPB,
GoW B0B61YDF5V) tetap browser-verified dari sumber yang dibaca.

### v1 (27 Nov 2026 ~12:05 UTC)
HBO Max, Peacock, Paramount+, tv.apple.com, tv.youtube.com, frndlytv.com,
apple.com. Amazon 503, Best Buy 000 (timeout), Newegg 000,
Crunchyroll 403 — semuanya konsisten dengan bot-protection terhadap curl,
bukan URL salah: polanya adalah URL pencarian resmi tiap toko (sama seperti
pola yang dipakai starter kit untuk Amazon). Finalist review membuka link
di browser, bukan curl.

## 6. Revisi nyata (thinking_revised)

v1 ditulis, dites (22/22 PASS), lalu app.js dan data.js DITULIS ULANG penuh
(overwrite, bukan patch) berdasarkan temuan visual dari screenshot v1:
- data.js: skor tidak lagi diketik per deal — dealScore() menghitung dari
  harga + verdict (menangkap 2 skor tangan yang keliru di v1); field
  diurutkan ulang; helper newLows() dan relatedDeals() ditambahkan.
- app.js: toolbar pindah ke views.js; state dibaca/ditulis lewat satu tabel
  PARAMS; filter dipecah jadi predikat bernama; sort memakai dealScore().
- views.js: toolbar dipindah ke sini; topStrip memakai newLows(); detail
  mendapat discount bar + seksi "More <category> deals" (3 kartu terkait).
- style.css: top strip satu baris dengan ellipsis (v1 membungkus tidak rapi);
  gaya .related ditambahkan.
- Setelah revisi: validasi data 0 error, test 22/22 PASS lagi, screenshot
  diambil ulang, main.ts 2x byte-identik.

## 7. Masalah yang tersisa (untuk parent)

1. Jumlah toko: 14 nilai store (retail inti 6: Amazon, Best Buy, Walmart,
   Target, Costco, Newegg + Apple + 7 layanan streaming). Target awal 6-8
   toko; layanan streaming masing-masing adalah tokonya sendiri, jadi tidak
   bisa digabung tanpa membuang deal terverifikasi. Filter store tetap
   bekerja dengan 14 nilai.
2. Link deal: v2 menambah 6 URL produk langsung (amazon.com/dp/<ASIN>)
   dari 54 deal — Kirby B0FN13VMCC, Mario Party B0F66JNF9W, Spider-Man 2
   B0C7WQRCPB, GoW B0B61YDF5V (browser-verified dari sumber), DKB B0F66KLYVH
   dan AC Black Flag B0GY5YZC4P (curl 200 dengan UA browser, lihat §5).
   Sisanya tetap pola search/homepage v1 — Metroid Prime 4 dan NBA 2K27
   tidak punya ASIN yang dipublikasikan di sumber yang dibaca.
3. Kategori Gaming 2 -> 10 deal di v2 (teratasi); TVs 3 -> 5.
4. out/ dan out2/ (hasil main.ts lokal) DIHAPUS dari build/ sebelum
   penyerahan supaya repo bersih; parent bisa regenerate dengan main.ts.
5. Screenshot diambil dengan Chromium headless (Playwright, terinstal di
   /tmp/pwshot — BUKAN bagian dari repo). Screenshot adalah render asli
   dari kode sendiri, tanpa edit.

## 8. Revisi v2 (27 Nov 2026 ~16:52–16:57 UTC)

Draft diterapkan dari /tmp/bf-v2-draft/ (v2-draft.md + new_deals_data.js).
10 deal baru, semua dibaca 27 Nov 2026 dari sumber bernama (9to5Toys
"Our favorite PS5 and Switch 2 Black Friday game deals", crawl 16:21 UTC;
MacRumors "The 60+ Best Black Friday Accessory Deals", crawl 16:22 UTC).

| # | Deal | Store | Sale | Was | % off | Verdict | Score | Link | Checked UTC |
|---|---|---|---|---|---|---|---|---|---|
| 45 | Donkey Kong Bananza (Switch 2) | Amazon | $49.99 | $69.99 | 29% | NEW LOW | 59 | DIRECT dp/B0F66KLYVH | 16:21 |
| 46 | Kirby Air Riders (Switch 2) | Amazon | $49.99 | $69.99 | 29% | STRONG | 39 | DIRECT dp/B0FN13VMCC | 16:25 |
| 47 | Metroid Prime 4: Beyond — Switch 2 Edition | Amazon | $49 | $69.99 | 30% | STRONG | 40 | search | 16:21 |
| 48 | Super Mario Party Jamboree — Switch 2 Ed. + Jamboree TV | Amazon | $60 | $79.99 | 25% | STRONG | 35 | DIRECT dp/B0F66JNF9W | 16:25 |
| 49 | Marvel's Spider-Man 2 (PS5) | Amazon | $30 | $69.99 | 57% | STRONG | 67 | DIRECT dp/B0C7WQRCPB | 16:25 |
| 50 | God of War Ragnarök (PS5) | Amazon | $30 | $69.99 | 57% | STRONG | 67 | DIRECT dp/B0B61YDF5V | 16:25 |
| 51 | Assassin's Creed Black Flag Resynced (PS5) | Amazon | $30 | $59.99 | 50% | NEW LOW | 80 | DIRECT dp/B0GY5YZC4P | 16:25 |
| 52 | NBA 2K27 (PS5) | Amazon | $29.99 | $69.99 | 57% | STRONG | 67 | search | 16:21 |
| 53 | Samsung 65-inch The Frame TV (2026) | Samsung | $999.99 | $1,499.99 | 33% | NEW LOW | 63 | homepage samsung.com | 16:22 |
| 54 | TCL 55-inch Mini LED Smart TV | Best Buy | $449.99 | $769.99 | 42% | STRONG | 52 | search | 16:22 |

Perubahan v1 -> v2: deal 44 -> 54; Gaming 2 -> 10; TVs 3 -> 5; toko
14 -> 15 (baru Samsung); NEW LOW 5 -> 8; STRONG 30 -> 37; ROUTINE 8;
INFLATED 1; Amazon 21 -> 29 deal; Best Buy 8 -> 9; diskon >=50% 14 -> 18.
Top 5 NEW LOW strip: AC Black Flag 80, AirPods Pro 3 70, AirTag 68,
Frame 63, DKB 59 (DualSense 58 keluar). Top skor keseluruhan: Frndly TV
100, Paramount+ 89, AC Black Flag 80, Beats Studio Pro 77, Peacock 77.
Compare tetap 10 produk (tidak ada compare baru).

Keputusan yang dicatat:
- Store baru 'Samsung' (Frame TV 2026 $999.99 adalah harga sale Samsung
  sendiri; daftar Amazon hanya memuat Frame 2025, Best Buy tidak memuat
  65" 2026 $999.99) — preseden Apple di v1 (brand store + homepage).
- NBA 2K27: pembalikan dari v1 (§1) — sekarang ada toko bernama (Amazon).
- Kirby dan Metroid BUKAN new low (Kirby $49.99 sejak 21 Nov; Metroid
  pernah $44.99 di Prime Day) — keduanya STRONG.
- Harga yang diputuskan: Mario Party $60 (bukan $59), NBA 2K27 $29.99
  (bukan $29.97), DKB $49.99, Kirby $49.99 — lihat draft §9.
- Ditolak: Ghost of Yōtei $35 ("was" tidak jelas), Saros $41.99 (harga
  biasa tidak jelas), Turtle Beach, Sonos Ace (di luar fokus Gaming+TVs).

File yang berubah (8): app/data.js (10 deal + STORES 'Samsung' + header
54 + paragraf link), app/index.html (3 tempat 44 -> 54 + favicon data:),
app/app.js (judul runtime 44 -> 54 — ini TERLEWAT di draft: app.js menimpa
`<title>` saat render, jadi tanpa edit ini tab browser tetap "44"),
README.md (44 -> 54), 4 screenshot baru. TIDAK berubah:
vendor/makefun-frontend.ts (cmp vs kit: identik), main.ts, serve.ts,
shots.json, views.js, style.css.

Verifikasi v2 (semua dari run nyata, 27 Nov 2026 ~16:55 UTC):
- Validasi data.js: 54 deal, 15 toko, 7 kategori, 0 baris buruk; verdict
  NEW LOW 8 / STRONG 37 / ROUTINE 8 / INFLATED 1; 0 duplikat id.
- Test Playwright 22/22 PASS, 0 console/page/network error (skrip di
  /tmp/bf-pw/test.mjs; server port 8081 — 8080 dipakai server game lain).
- main.ts 2 run byte-identik: agregat ebe984ef…, dossier ed48aad2…
  (keduanya beda dari v1, sesuai harapan).
- 4 screenshot baru, dilihat langsung oleh builder: 1-board (cover kini
  menampilkan AC Black Flag di top-3 skor), 2-detail (AirPods, compare
  3 baris), 3-filtered (NEW LOW, 8 kartu, "Showing 8 of 54 deals"),
  4-phone (54 kartu, tanpa overflow). Semua <=256 KiB.
- Audit offline: hanya referensi lokal + URL toko di data.js; tanpa
  @import/url()/import eksternal.
- curl 16 pola: lihat §5 (termasuk koreksi 503 Amazon -> 200 dengan UA
  browser; 2 URL dp/ langsung 200).
- out/ dan out2/ dihapus sebelum serah ke parent; repo bersih (8 file
  berubah, tanpa file baru di build/).
