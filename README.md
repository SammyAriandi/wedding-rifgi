# Undangan Pernikahan — Rifgi & Idni

Gaya: Ivory line-art — gading, coklat susu (#A38966), ornamen garis dengan parallax.

Website undangan statis — murni HTML, CSS, dan JavaScript, tanpa build dan tanpa backend. Siap di-deploy ke Cloudflare Pages.

## Struktur

```
index.html          ← struktur halaman & teks undangan
style.css           ← seluruh tampilan
script.js           ← parallax, sampul, musik, countdown, galeri, RSVP, ucapan
assets/
  music.mp3         ← (tambahkan) lagu latar
  bride.jpg         ← (tambahkan) foto mempelai wanita, potret
  groom.jpg         ← (tambahkan) foto mempelai pria, potret
  gallery/1.jpg … 8.jpg  ← (tambahkan) foto prewedding
```

Semua aset bersifat opsional. Jika file tidak ada, halaman memakai ilustrasi bawaan,
dan musik memakai melodi kotak musik yang dibuat otomatis.
Tips: kompres foto (lebar ±1200px, < 300 KB) agar cepat dibuka di HP.

## Mengubah isi

Teks ada di `index.html`; countdown & lokasi file aset ada di `script.js` (blok `CONFIG`). Cari teks berikut untuk diganti:
- Nama orang tua: ganti tanda `…` pada bagian Mempelai
- Tanggal: `5 April 2027`, `05.04.2027`, `05 · 04 · 2027`
- Countdown & kalender (`script.js`, blok `CONFIG`): `WEDDING_DATE`, `CAL_YEAR`, `CAL_MONTH`, `CAL_DAY` — kalender dibuat otomatis
- Kalender Google: `dates=20270405T090000Z/20270405T160000Z` (jam dalam UTC = WIB − 7)
- Lokasi: `The Crystal Horizon Villa`, alamat, dan link `maps.google.com/?q=...`
- Rekening: `BCA`, `1234 5678 90`, `a.n. Idni`
- Batas RSVP: `29 Maret 2027`
- Hashtag: `#RifgiIdni`
- Warna utama: ubah `--milk` di `style.css`

## Nama tamu personal

Tambahkan `?to=` di akhir link:

```
https://nama-proyek.pages.dev/?to=Bapak%20Budi%20%26%20Keluarga
```

Spasi = `%20`, `&` = `%26`.

## Deploy ke Cloudflare Pages

1. Push folder ini ke repository GitHub.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git → pilih repo.
3. Framework preset: **None**. Build command: *(kosong)*. Build output directory: `/`.
4. Save and Deploy.

## Catatan RSVP & ucapan

RSVP dan ucapan disimpan di browser tamu (localStorage): tamu melihat jawabannya sendiri
saat membuka ulang, tetapi data tidak terkirim ke mempelai.