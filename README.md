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
