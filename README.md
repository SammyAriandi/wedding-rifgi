# Undangan Pernikahan — Elizabeth & William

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
- Nama: `Elizabeth`, `William`, `Elizabeth Grace`, `William Arthur`, nama orang tua
- Tanggal: `5 April 2027`, `05.04.2027`, `05 · 04 · 2027`
- Countdown (`script.js`): `2027-04-05T16:00:00+07:00`
- Kalender Google: `dates=20270405T090000Z/20270405T160000Z` (jam dalam UTC = WIB − 7)
- Kalender bulan: diisi untuk April 2027 (tanggal 5 ditandai hati). Jika tanggal berubah, minta dibuatkan ulang.
- Lokasi: `The Crystal Horizon Villa`, alamat, dan link `maps.google.com/?q=...`
- Rekening: `BCA`, `1234 5678 90`, `a.n. Elizabeth Grace`
- Batas RSVP: `29 Maret 2027`
- Hashtag: `#ElizabethWilliam`
- Hapus baris catatan kecil `class="note"` setelah data asli dimasukkan.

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