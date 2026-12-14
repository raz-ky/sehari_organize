/* ============================================================
   HEADER BERSAMA (navbar + sidebar mobile) — Sehari Organize
   Satu-satunya tempat mengubah navbar & menu mobile.
   Dipakai semua halaman lewat <div data-component="header"></div>.
   Menu aktif ditandai otomatis dari data-page di <body>.
   ============================================================ */
window.SO_COMPONENTS = window.SO_COMPONENTS || {};
window.SO_COMPONENTS.header = `
<!-- Navbar: desktop floating pill satu baris (brand + menu); mobile
     rapat di tepi atas, hanya logo + Sehari Organize + hamburger
     (menu navigasi dibuka lewat sidebar hamburger). -->
<nav class="pillnav" id="pillNav" aria-label="Navigasi utama">
  <span class="nav-ind" id="navInd" aria-hidden="true"></span>
  <div class="pill-inner">
    <div class="brand-row">
      <a class="brand" href="index.html" data-nav="home" aria-label="Sehari Organize — kembali ke Beranda">
        <img src="assets/img/logo.jpg" alt="Logo Sehari Organize" />
        <span class="brand-txt"><span class="b-name">Sehari Organize</span><span class="b-sub">ONE DAY, DONE RIGHT</span></span>
      </a>
      <button class="nav-toggle" id="navToggle" type="button" aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="mobileSidebar">
        <span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>
      </button>
    </div>
    <div class="pill-menu">
      <a class="navlink" data-nav="home" href="index.html">Beranda</a>
      <a class="navlink" data-nav="paket" href="paket.html">Paket</a>
      <a class="navlink" data-nav="galeri" href="galeri.html">Galeri</a>
      <a class="navlink" data-nav="tanggal" href="cek-tanggal.html"><span class="lbl-full">Cek Tanggal</span><span class="lbl-short">Tanggal</span></a>
      <a class="navlink" data-nav="konsultasi" href="form-konsultasi.html"><span class="lbl-full">Form Konsultasi</span><span class="lbl-short">Konsultasi</span></a>
    </div>
  </div>
  <button class="pill-handle" id="pillHandle" type="button" aria-label="Buka menu navigasi" aria-expanded="false"></button>
</nav>

<!-- Mobile: backdrop blur + sidebar meluncur dari kanan (hamburger navbar) -->
<div class="sidebar-backdrop" id="sidebarBackdrop" aria-hidden="true"></div>
<aside class="mobile-sidebar" id="mobileSidebar" aria-label="Menu navigasi" aria-hidden="true">
  <div class="sidebar-head">
    <img src="assets/img/logo.jpg" alt="Logo Sehari Organize" />
    <span class="sb-txt"><span class="sb-name">Sehari Organize</span><span class="sb-sub">ONE DAY, DONE RIGHT</span></span>
    <button class="sidebar-close" id="sidebarClose" type="button" aria-label="Tutup menu navigasi">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
    </button>
  </div>
  <nav class="sidebar-menu" aria-label="Menu utama">
    <a class="side-link" data-nav="home" href="index.html">Beranda</a>
    <a class="side-link" data-nav="paket" href="paket.html">Paket</a>
    <a class="side-link" data-nav="galeri" href="galeri.html">Galeri</a>
    <a class="side-link" data-nav="tanggal" href="cek-tanggal.html">Cek Tanggal</a>
    <a class="side-link" data-nav="konsultasi" href="form-konsultasi.html">Form Konsultasi</a>
  </nav>
  <div class="sidebar-foot">
    <p class="sidebar-tag">Sehari Tanpa Ribet</p>
  </div>
</aside>
`;
