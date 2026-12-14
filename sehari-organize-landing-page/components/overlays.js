/* ============================================================
   OVERLAY BERSAMA (modal layanan, lightbox, toast) — Sehari Organize
   Dipakai semua halaman lewat <div data-component="overlays"></div>.
   ============================================================ */
window.SO_COMPONENTS = window.SO_COMPONENTS || {};
window.SO_COMPONENTS.overlays = `
<!-- Pop-up detail layanan -->
<div class="modal-backdrop" id="svcModal" role="dialog" aria-modal="true" aria-labelledby="svcModalTitle">
  <div class="modal-card">
    <div class="m-img">
      <img id="svcModalImg" src="assets/img/wedding1.jpg" alt="Foto layanan Sehari Organize" />
      <button class="modal-close" id="svcModalClose" aria-label="Tutup detail layanan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    </div>
    <div class="modal-body">
      <span class="badge" id="svcModalBadge">Layanan</span>
      <h3 id="svcModalTitle">—</h3>
      <p class="muted" id="svcModalDesc" style="margin-top:8px"></p>
      <p class="m-sec">Isi layanan</p>
      <ul class="m-list" id="svcModalList"></ul>
      <p class="m-sec">Cocok untuk</p>
      <p id="svcModalFit" style="margin-top:8px; font-size:.94rem; color:#5C5344"></p>
      <p class="small" id="svcModalFoot" style="margin-top:18px; font-weight:700; color:var(--bronze2)"></p>
      <div class="btnrow">
        <a class="btn btn-forest" id="svcModalWa" href="https://wa.me/6285167557525?text=Halo%20Sehari%20Organize%2C%20saya%20mau%20konsultasi%20paket%20pernikahan." target="_blank" rel="noopener">Konsultasi via WhatsApp</a>
        <a class="btn btn-ghost" id="svcModalDate" href="cek-tanggal.html">Cek tanggal acara</a>
      </div>
    </div>
  </div>
</div>

<!-- Lightbox galeri -->
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-labelledby="lbTitle">
  <button class="lightbox-btn lb-close" id="lbClose" aria-label="Tutup foto"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
  <button class="lightbox-btn lb-prev" id="lbPrev" aria-label="Foto sebelumnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg></button>
  <button class="lightbox-btn lb-next" id="lbNext" aria-label="Foto berikutnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></button>
  <figure class="lightbox-fig">
    <img id="lbImg" src="assets/img/wedding1.jpg" alt="" />
    <figcaption class="lightbox-cap">
      <div><h3 id="lbTitle">—</h3><p id="lbMeta"></p></div>
      <span class="lightbox-count" id="lbCount"></span>
    </figcaption>
  </figure>
</div>

<div id="toast" role="status" aria-live="polite"></div>
`;
