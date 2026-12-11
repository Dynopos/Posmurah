# KaunterFix – Fix & Train

Laman jualan (landing page) KaunterFix: servis pemasangan software POS RM450 / lokasi menggunakan hardware sedia ada pelanggan yang serasi.

## Struktur

- `index.html` – laman utama (12 bahagian, 10 butang CTA WhatsApp, borang ke WhatsApp)
- `privasi.html`, `terma.html` – Dasar Privasi dan Terma & Syarat (draf, perlu disemak)
- `assets/` – logo, foto pemasangan, logo marketplace, video, imej Open Graph
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`

## Sebelum dilancarkan

1. Tukar `https://www.kaunterfix.my` (canonical, Open Graph, JSON-LD) kepada domain sebenar.
2. Isi bahagian bertanda `KEMASKINI` dalam footer: kawasan liputan, media sosial, e-mel/alamat.
3. Tampal kod GA4 dan Meta Pixel di tempat yang ditanda dalam `<head>`. Klik WhatsApp menghantar event `Contact`, borang menghantar `Lead`.
4. Lengkapkan draf `privasi.html` dan `terma.html`.

Laman statik: boleh dihoskan terus di GitHub Pages, Netlify atau mana-mana hosting.

## SEO, GEO & blog

- `sitemap.xml` – semua halaman (laman utama, blog, 5 artikel, privasi, terma)
- `robots.txt` – berkuat kuasa apabila laman dipindah ke domain sendiri (di GitHub Pages subfolder, crawler hanya baca robots.txt di akar domain)
- `llms.txt` – ringkasan fakta KaunterFix untuk enjin carian AI (ChatGPT, Perplexity, Gemini, Copilot)
- `blog/` – hub blog, 5 artikel bertema "POS system murah", `feed.xml` (RSS)
- `84e1bab4754b4d74af4f021da6403e68.txt` – kunci IndexNow (Bing, Yandex dll.). Jangan padam.
- Tag pengesahan Bing (`msvalidate.01`) dan Google (`google-site-verification`): tampal dalam `<head>` index.html di tempat yang ditanda.

URL asas sekarang: `https://dynopos.github.io/Posmurah/`. Jika guna domain sendiri, tukar URL ini dalam semua fail HTML, `sitemap.xml`, `robots.txt`, `llms.txt` dan `blog/feed.xml`.
