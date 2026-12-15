# Undangan Pernikahan — Rifgi & Idni (konsep profil)

Undangan berbentuk halaman profil media sosial, bernuansa romantis: putih, aksen coklat susu (#A38966),
mawar blush yang bergerak parallax. Murni HTML, CSS, dan JavaScript — tanpa build, tanpa backend.

## Alur & fitur

| Bagian profil | Fitur undangan |
|---|---|
| Layar pembuka | Hati tergambar, nama akun muncul, nama tamu, tombol **Buka Undangan** (musik mulai) |
| Story pembuka | 5 slide otomatis: sapaan tamu, kisah singkat, ayat, nama & tanggal, hitung mundur. Ketuk kanan/kiri, tahan untuk jeda, geser ke bawah untuk tutup |
| Foto profil | Ketuk untuk memutar ulang story (cincin berubah setelah ditonton) |
| Angka statistik | Tanggal & sisa hari (berjalan langsung) |
| Bio | Nama, ayat, lokasi (link Maps) |
| Tombol **Hadir** | RSVP berbentuk DM: nama → hadir/berhalangan → 1 atau 2 orang |
| Tombol **Kirim Ucapan** | Lembar komentar doa & ucapan, bisa disukai, "Lihat ucapan lainnya" |
| Tombol kalender | Simpan ke Google Calendar |
| Highlight | Kisah · Akad · Resepsi · Hadiah (rekening + Salin + konfirmasi WhatsApp) · Lokasi |
| Tab foto | Grid 3 kolom → buka sebagai postingan, ketuk dua kali = hati, suka & simpan |
| Tab video | Video prewedding layar penuh (musik latar dijeda otomatis) |
| Tab mempelai | Profil Rifgi & Idni, orang tua, Instagram |
| Menu (☰) | Kalender, salin tautan, musik, putar ulang story |
| Navigasi bawah | Beranda · Acara · Ucapan · Hadiah · Story |
| Parallax | Mawar di latar desktop, header profil, story (ikut waktu & sentuhan), isi tiap kotak grid, kelopak jatuh berlapis |

## File

```
index.html   ← struktur & teks tetap
style.css    ← tampilan (warna di bagian :root)
script.js    ← SEMUA data undangan ada di blok CONFIG paling atas
assets/
  music.mp3                 ← lagu latar
  avatar.jpg                ← foto profil (persegi)
  groom.jpg, bride.jpg      ← foto mempelai (potret)
  story/1.jpg … 5.jpg       ← latar slide story pembuka (potret 9:16)
  gallery/1.jpg … 9.jpg     ← foto postingan (potret 4:5)
  reels/1.mp4 … 3.mp4       ← video prewedding (vertikal 9:16)
  reels/1.jpg … 3.jpg       ← sampul video
```

Semua aset opsional. Jika file belum ada, halaman memakai ilustrasi mawar bawaan dan melodi kotak musik.
Kompres foto (lebar ±1080px, < 300 KB) dan video (< 15 MB) agar cepat dibuka di HP.

## Yang perlu diisi (di `script.js` → `CONFIG`)

- `WEDDING_DATE`, `DATE_LABEL`, `DATE_SHORT`
- `AKAD`, `RESEPSI`: jam, nama tempat, alamat, link maps, jam kalender (UTC = WIB − 7)
- `BANKS`: bank, nomor, atas nama
- `WA_NUMBER`: nomor WhatsApp konfirmasi hadiah (format 62…)
- `GROOM`, `BRIDE`: nama lengkap, orang tua (ganti `…`), username Instagram
- `LOVE_STORY`: tahun, judul, cerita
- `POSTS`: keterangan tiap foto; `REELS`: judul tiap video
- `RSVP_DEADLINE`

Di `index.html`: bio ("Two souls, one story."), hashtag `#RifgiIdniForever`, teks penutup.

## Nama tamu personal

```
https://wedding-rifgi.pages.dev/?to=Bapak%20Budi%20%26%20Keluarga
```
Spasi = `%20`, `&` = `%26`. Nama tamu tampil di layar pembuka, story, dan DM.

## Deploy ke Cloudflare Pages

Framework preset **None**, Build command kosong, Build output directory `/`.
`index.html` harus berada di folder paling atas repo.

## Catatan

RSVP, ucapan, suka, dan simpan tersimpan di browser masing-masing tamu (tidak terkirim ke mempelai).
Ikon dan logo digambar khusus — bukan logo aplikasi asli.