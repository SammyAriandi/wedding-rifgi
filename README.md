# Undangan Pernikahan — Rifgi & Idni

Gaya **Arch line-art**: gading, coklat susu (#A38966), bingkai lengkung bergaris ganda dengan sulur merambat.
Semua ornamen adalah gambar vektor (SVG) di dalam `index.html`, bergerak parallax dan "tergambar" saat muncul.

Murni HTML, CSS, dan JavaScript — tanpa build, tanpa backend. Siap untuk Cloudflare Pages.

## Tampilan responsif

- **HP (< 700px):** satu kolom penuh.
- **Tablet (700–1023px):** kartu melebar hingga 720px; mempelai, Akad/Resepsi, dan rekening tampil berdampingan.
- **Desktop (≥ 1024px):** layar terbagi — panel nama mempelai diam di kiri (ornamennya tetap parallax), undangan bergulir di kanan.

Batas ukuran bisa diubah di bagian `RESPONSIVE` paling bawah `style.css`.

## Struktur halaman

1. Sampul · nama tamu · Open Invitation
2. Nama mempelai · hashtag · QS. Ar-Rum : 21
3. Mempelai · orang tua · Instagram
4. Save the Date · kalender · countdown · Add to Calendar
5. Our Gallery (9 foto, bisa diperbesar)
6. Tanggal dalam bingkai lengkung
7. Akad Nikah · View Maps
8. Resepsi · View Maps
9. Wedding Gift · 2 rekening · Copy · konfirmasi via WhatsApp
10. Wedding Filter
11. Konfirmasi kehadiran (1–2 orang)
12. Wedding Wish · Send · Show more comments
13. Thank You

## File

```
index.html   ← struktur & semua teks
style.css    ← tampilan (warna utama: --milk)
script.js    ← pengaturan (blok CONFIG) & semua interaksi
assets/
  music.mp3          ← (tambahkan) lagu latar
  groom.jpg          ← (tambahkan) foto Rifgi, potret
  bride.jpg          ← (tambahkan) foto Idni, potret
  gallery/1.jpg … 9.jpg  ← (tambahkan) foto prewedding
```

Aset bersifat opsional: tanpa file, halaman memakai ilustrasi bawaan dan melodi kotak musik.
Kompres foto (lebar ±1200px, < 300 KB) agar cepat dibuka di HP. Foto 1 tampil lebar dengan atas melengkung.

## Yang perlu diisi

Di `script.js` (blok `CONFIG`):
- `WEDDING_DATE`, `CAL_YEAR`, `CAL_MONTH`, `CAL_DAY` — countdown & kalender
- `CAL_START`, `CAL_END`, `CAL_PLACE` — Add to Calendar (jam UTC = WIB − 7)
- `WA_NUMBER` — nomor WhatsApp untuk konfirmasi hadiah (format 62…)
- `FILTER_LINK` — link filter Instagram

Di `index.html`, cari dan ganti:
- `…` — nama orang tua dan username Instagram (ganti juga `href="https://instagram.com/"` di bagian Mempelai)
- `16.00 – 17.00 WIB`, `18.00 – 21.00 WIB` — jam acara
- `The Crystal Horizon Villa`, `Jl. Contoh Raya No. 12…` dan link `maps.google.com/?q=…`
- Nomor rekening `1234 5678 90`, `1230 0045 6789` dan nama pemiliknya
- `Senin`, `05`, `April`, `2027`, `05 · 04 · 2027` — tanggal yang tampil
- `29 Maret 2027` — batas konfirmasi
- `#RifgiIdniForever` — hashtag

## Nama tamu personal

```
https://wedding-rifgi.pages.dev/?to=Bapak%20Budi%20%26%20Keluarga
```
Spasi = `%20`, `&` = `%26`.

## Deploy ke Cloudflare Pages

Framework preset **None**, Build command kosong, Build output directory `/`.
File `index.html` harus berada di folder paling atas repo.

## Catatan

Konfirmasi kehadiran dan ucapan tersimpan di browser masing-masing tamu (tidak terkirim ke mempelai).
Konfirmasi hadiah membuka WhatsApp dengan pesan terisi; bukti transfer dilampirkan tamu di sana.