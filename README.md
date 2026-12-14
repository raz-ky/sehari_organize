# Landing Page Sehari Organize

Versi multi-file dari landing page Sehari Organize. Isi dan tampilan sama
seperti versi live: krem dominan, Spruce Velvet, Cherry Tomato #EF3E2A.

## Struktur

```
index.html              Beranda (hero, layanan, cara kerja, portofolio, kontak)
paket.html              Katalog paket
galeri.html             Galeri acara
cek-tanggal.html        Cek ketersediaan tanggal
form-konsultasi.html    Form konsultasi (kirim via WhatsApp)
components/
  header.js             Navbar + sidebar mobile — SATU untuk semua halaman
  footer.js             Footer — SATU untuk semua halaman
  overlays.js           Modal detail layanan, lightbox galeri, toast
assets/
  css/style.css         Style bersama semua halaman
  js/main.js            Script bersama + data layanan, galeri, tanggal penuh
  img/                  Semua gambar
```

## Footer & header satu kesatuan

Markup footer hanya ditulis satu kali di `components/footer.js`, header di
`components/header.js`. Setiap halaman cukup memasang placeholder:

```html
<div data-component="header"></div>
<div data-component="footer"></div>
```

lalu memuat script komponennya sebelum `assets/js/main.js`. Saat halaman
dibuka, `main.js` mengganti placeholder itu dengan markup aslinya. Jadi
mengubah footer/header cukup di satu file komponen, semua halaman ikut
berubah — tidak ada tulis ulang per halaman.

Komponen dimuat lewat `<script>`, bukan `fetch()`, supaya halaman tetap
berfungsi saat dibuka langsung dari file lokal (`file://`) maupun saat
di-deploy statis (fetch file lokal diblokir browser).

## Cara membuka / deploy

- Lokal: klik dua kali `index.html`.
- Deploy: unggah seluruh folder ini ke hosting statis apa pun
  (Netlify, Vercel, GitHub Pages, shared hosting). Tidak ada proses build.

## Mengubah data

Di `assets/js/main.js`:

- `SERVICES` — layanan/paket (nama, harga, isi, foto).
- `FOLIO` — foto galeri/portofolio.
- `BOOKED` — tanggal yang sudah penuh, format `"YYYY-MM-DD":1`.
- Nomor WhatsApp admin ada di tautan `wa.me/6285167557525`.

Tanggal yang dipilih di `cek-tanggal.html` otomatis terbawa ke
`form-konsultasi.html` sebagai `?tanggal=YYYY-MM-DD`.
