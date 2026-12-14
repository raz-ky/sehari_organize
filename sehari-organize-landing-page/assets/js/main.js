/* ============================================================
   SCRIPT BERSAMA — Sehari Organize
   Dipakai semua halaman: suntik komponen header/footer/overlay,
   menu aktif, data layanan & galeri, modal, lightbox, cek
   tanggal, form konsultasi WhatsApp, animasi scroll.
   Data yang sering diubah: SERVICES, FOLIO, BOOKED di bawah.
   ============================================================ */
(function(){
  "use strict";
  var $ = function(s, c){ return (c||document).querySelector(s); };
  var $$ = function(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };

  /* ============ KOMPONEN BERSAMA (header, footer, overlay) ============
     Markup-nya hanya ditulis satu kali di folder components/
     (header.js, footer.js, overlays.js). Setiap halaman cukup
     memasang placeholder <div data-component="footer"></div> dan
     memuat script komponennya sebelum main.js; di sini placeholder
     itu diganti markup aslinya. Dimuat lewat <script>, bukan fetch,
     supaya tetap jalan saat file dibuka lokal (file://). */
  var COMPONENTS = window.SO_COMPONENTS || {};
  $$("[data-component]").forEach(function(el){
    var html = COMPONENTS[el.getAttribute("data-component")];
    if(html) el.outerHTML = html;
  });
  var rp = function(n){ return "Rp" + n.toLocaleString("id-ID"); };
  var esc = function(s){
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c];
    });
  };
  var toastTimer = null;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function toast(msg){
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 3200);
  }
  function fmtDate(iso){
    var d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("id-ID", { weekday:"long", day:"numeric", month:"long", year:"numeric" });
  }

  /* ============ DATA LANDING PAGE ============
     Landing page ini hanya menampilkan data publik (galeri, layanan,
     form konsultasi). Pengelolaan data dilakukan dari Sistem Internal
     Sehari Organize; pada versi terintegrasi nanti keduanya membaca
     database yang sama, jadi tidak ada dashboard di halaman ini. */
  var FORMCFG = {
    intro: "Isi form ini sebisanya dulu, lalu kirim ke admin lewat WhatsApp \u2014 isianmu otomatis tersusun jadi pesan chat.",
    sub: "Tanggal yang kamu pilih di halaman Cek Tanggal otomatis terbawa ke form ini.",
    labels: { nama:"Nama calon pengantin", wa:"Nomor WhatsApp", tanggal:"Tanggal acara",
      venue:"Venue / kota", tamu:"Perkiraan jumlah tamu", paket:"Paket yang diminati", catatan:"Catatan" },
    show: { tanggal:true, venue:true, tamu:true, paket:true, catatan:true },
    options: null
  };

  /* ============ NAVIGASI ANTAR HALAMAN ============
     Setiap halaman adalah file HTML sendiri; menu di header adalah
     tautan ke file tersebut. Di sini hanya menandai menu aktif
     mengikuti atribut data-page pada <body> halaman ini. */
  var PAGE = document.body.getAttribute("data-page") || "home";
  $$("[data-nav]").forEach(function(b){
    if(b.classList.contains("brand")) return;
    var on = b.getAttribute("data-nav") === PAGE;
    b.classList.toggle("active", on);
    if(on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  /* Indikator pill desktop bergeser ke menu aktif */
  function moveNavInd(){
    var ind = $("#navInd"); if(!ind) return;
    var act = $(".pillnav .navlink.active");
    if(window.innerWidth < 900 || !act || !act.offsetParent){ ind.style.opacity = "0"; return; }
    ind.style.left = act.offsetLeft + "px";
    ind.style.width = act.offsetWidth + "px";
    ind.style.opacity = "1";
  }
  window.addEventListener("resize", moveNavInd);

  /* ============ NAVBAR MOBILE: HAMBURGER + SIDEBAR + BACKDROP BLUR ============
     Klik hamburger membuka sidebar dari kanan, halaman di belakang blur.
     Klik area blur, tombol tutup, tombol Escape, atau pilih menu
     menutup sidebar dan blur hilang. Desktop tidak berubah. */
  (function(){
    var toggle = $("#navToggle"), sidebar = $("#mobileSidebar"),
        backdrop = $("#sidebarBackdrop"), closeBtn = $("#sidebarClose");
    if(!toggle || !sidebar || !backdrop) return;
    var open = false;
    function setOpen(on, refocus){
      open = !!on && window.innerWidth < 900;
      sidebar.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      document.body.classList.toggle("sidebar-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      sidebar.setAttribute("aria-hidden", open ? "false" : "true");
      if(open && closeBtn){
        setTimeout(function(){ closeBtn.focus(); }, reduceMotion ? 0 : 320);
      } else if(!open && refocus){
        toggle.focus();
      }
    }
    toggle.addEventListener("click", function(){ setOpen(!open, false); });
    backdrop.addEventListener("click", function(){ setOpen(false, true); });
    if(closeBtn) closeBtn.addEventListener("click", function(){ setOpen(false, true); });
    $$(".mobile-sidebar [data-nav]").forEach(function(b){
      b.addEventListener("click", function(){ setOpen(false, false); });
    });
    document.addEventListener("keydown", function(e){
      if(open && (e.key === "Escape" || e.key === "Esc")) setOpen(false, true);
    });
    window.addEventListener("resize", function(){
      if(window.innerWidth >= 900 && open) setOpen(false, false);
      moveNavInd();
    });
  })();
  /* ============ DATA LAYANAN ============ */
  var SERVICES = [
    { name:"All In Package", category:"Paket lengkap", price:"Rp57,5 jt untuk 1.000 tamu",
      img:"assets/img/wedding1.jpg", alt:"Dekorasi pernikahan hijau dan emas khas acara All In Sehari Organize",
      badge:"Promo berjalan",
      desc:"Satu paket untuk seluruh kebutuhan pernikahan dalam satu hari, dipersiapkan dan dikoordinasikan bersama Sehari Organize — seperti acara Dewi & Ivano di Novotel Pontianak.",
      foot:"Promo berjalan: Rp57,5 jt untuk 1.000 tamu.",
      list:["Tim organizer penuh: PIC, bride assistant, runner, dan penjaga tamu",
        "Dekorasi pelaminan (The Royal Mantiko)",
        "Catering untuk tamu undangan (Radjo Mantiko Catering)",
        "Makeup pengantin perempuan & laki-laki, hairdo, busana akad dan resepsi (Evi Fauzil Makeup)",
        "Foto & video serta wedding content creator (Demilovia, To Everafter)",
        "Entertainment, lighting, dan sound system (Keys Music, Qilau Project, Iwan Sound System)",
        "MC acara, hantaran/seserahan (Kikin Seserahan), dan henna pengantin (Dewi Henna)"],
      fit:"Pasangan yang ingin semua kebutuhan acara diurus satu tim dari persiapan sampai hari H, tanpa membooking vendor satu per satu sendiri." },
    { name:"Planner", category:"Pendampingan persiapan", price:"Harga lewat konsultasi",
      img:"assets/img/stage2.jpg", alt:"Pelaminan dengan tirai hijau dan kursi pengantin krem",
      badge:"Pendampingan persiapan",
      desc:"Pendampingan persiapan acara sejak jauh hari sebelum hari H: dari konsep, susunan vendor, sampai rundown final.",
      foot:"Rincian dan harga lewat konsultasi.",
      list:["Konsultasi konsep acara, venue, dan perkiraan jumlah tamu",
        "Rekomendasi dan koordinasi vendor kolaborasi sesuai kebutuhanmu",
        "Penyusunan checklist persiapan mundur dari hari H",
        "Technical meeting bersama vendor dan keluarga",
        "Penyusunan rundown acara final",
        "Layanan pendamping Bride Assistant dan Runner bisa ditambahkan sesuai kebutuhan"],
      fit:"Pasangan yang sudah punya gambaran acara dan vendor pilihan sendiri, tetapi butuh pendamping berpengalaman agar persiapan rapi dan tidak ada yang terlewat." },
    { name:"On The Day", category:"Koordinasi hari H", price:"Harga lewat konsultasi",
      img:"assets/img/couple1.jpg", alt:"Pasangan pengantin berbusana adat emas dan merah di hari acara",
      badge:"Koordinasi hari H",
      desc:"Tim yang menjalankan acaramu di hari H sesuai rundown, supaya kamu dan keluarga cukup hadir dan menikmati harinya.",
      foot:"Rincian dan harga lewat konsultasi.",
      list:["PIC memegang rundown dan alur acara sepanjang hari",
        "Bride assistant mendampingi pengantin dari persiapan makeup sampai acara selesai",
        "Runner siap untuk kebutuhan mendadak di lapangan",
        "Koordinasi kedatangan dan kesiapan vendor di venue",
        "Penjaga tamu mencatat kehadiran tamu di meja penerima",
        "Briefing crew dan gladi alur prosesi sebelum acara dimulai"],
      fit:"Pasangan yang persiapannya sudah beres sendiri, tetapi tidak ingin direpotkan urusan teknis dan koordinasi pada hari acara." }
  ];
  function svcCard(s, idx){
    var pill = s.badge ? '<span class="badge' + (idx === 0 ? " badge-warn" : "") + '">' + esc(s.badge) + '</span>' : "";
    return '<article class="svc-photo-card rv" style="--rd:' + (idx * 0.08).toFixed(2) + 's" data-svc="' + idx + '" tabindex="0" role="button" aria-haspopup="dialog" aria-label="Lihat detail ' + esc(s.name) + '">' +
      '<div class="sp-img"><img src="' + esc(s.img || "assets/img/wedding1.jpg") + '" alt="' + esc(s.alt || s.name) + '" loading="lazy" data-plx /></div>' +
      '<div class="sp-body"><div class="svc-top"><h3>' + esc(s.name) + '</h3>' + pill + '</div>' +
      (s.category && String(s.category).toLowerCase() !== String(s.badge || "").toLowerCase() ? '<p class="svc-cat">' + esc(s.category) + '</p>' : "") +
      '<p>' + esc(s.desc || "") + '</p>' +
      (s.price ? '<p class="svc-price">' + esc(s.price) + '</p>' : "") +
      '<span class="sp-cta">Lihat detail layanan <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></div></article>';
  }
  function renderServices(initial){
    var html = SERVICES.length ? SERVICES.map(svcCard).join("")
      : '<p class="muted">Paket sedang diperbarui. Hubungi kami lewat WhatsApp untuk info layanan terbaru.</p>';
    var homeSvc = $("#home-services"); if(homeSvc) homeSvc.innerHTML = html;
    var catalog = $("#catalog"); if(catalog) catalog.innerHTML = html;
    if(!initial) $$("#home-services .rv, #catalog .rv").forEach(function(el){ el.classList.add("in"); });
    syncPaketOptions();
  }
  function syncPaketOptions(){
    var extras = ["Bride Assistant", "Runner", "Belum tahu, minta saran"];
    var names = SERVICES.map(function(s){ return s.name; });
    extras.forEach(function(x){ if(names.indexOf(x) === -1) names.push(x); });
    ["#fPaket", "#ckPaket"].forEach(function(sel){
      var el = $(sel); if(!el) return;
      var cur = el.value;
      var opts = (FORMCFG.options && FORMCFG.options.length) ? FORMCFG.options.slice() : names;
      if(!opts.length) opts = ["Belum tahu, minta saran"];
      el.innerHTML = opts.map(function(n){ return '<option' + (n === cur ? " selected" : "") + '>' + esc(n) + '</option>'; }).join("");
      if(opts.indexOf(cur) === -1) el.selectedIndex = 0;
    });
  }
  renderServices(true);

  /* ============ PORTOFOLIO & VENDOR ============ */
  var FOLIO = [
    { n:"Dewi & Ivano", m:"All In Package · Novotel Pontianak", img:"assets/img/wedding1.jpg", pos:"center 42%", alt:"Dekorasi pernikahan hijau tua dengan bunga warna-warni" },
    { n:"Budi & Mariani", m:"Lumen Coffee, Pontianak", img:"assets/img/stage2.jpg", pos:"center 45%", alt:"Pelaminan dengan tirai hijau dan kursi pengantin krem" },
    { n:"Ricky & Dini", m:"Hotel Patoka, Sungai Pinyuh", img:"assets/img/couple1.jpg", pos:"center 16%", alt:"Pasangan pengantin berbusana adat emas dan merah" },
    { n:"Beni & Putri", m:"Akad nikah · 6 November 2026", img:"assets/img/couple2.webp", pos:"center 16%", alt:"Pengantin berbusana adat marun dan emas" },
    { n:"Tasya & Murtadho", m:"Resepsi · Pontianak", img:"assets/img/hero.jpg", pos:"center 46%", alt:"Pelaminan hijau dan emas dengan lampu kristal" },
    { n:"Endah & Romel", m:"Resepsi · Pontianak", img:"assets/img/wedding1.jpg", pos:"center 78%", alt:"Dekorasi panggung pernikahan dengan tirai hijau" },
    { n:"Monica & Fadzlur", m:"Resepsi · Pontianak", img:"assets/img/stage2.jpg", pos:"center 24%", alt:"Pelaminan hijau dengan rangkaian bunga putih" },
    { n:"Ridho & Riri", m:"Resepsi · Pontianak", img:"assets/img/couple1.jpg", pos:"center 38%", alt:"Potret pasangan pengantin adat" }
  ];
  function folioCat(f){
    if(f.cat) return f.cat;
    var m = String(f.m || "");
    return m.indexOf("·") > -1 ? m.split("·")[0].trim() : m;
  }
  function renderGallery(initial){
    var home = $("#home-folio");
    if(home){
      home.innerHTML = FOLIO.length ? FOLIO.map(function(f, i){
        return '<article class="folio rv' + (initial ? "" : " in") + '" style="--rd:' + (i * 0.05).toFixed(2) + 's" data-folio="' + i + '" tabindex="0" role="button" aria-label="Perbesar foto ' + esc(f.n) + '"><div class="f-img"><img src="' + esc(f.img) + '" alt="' + esc(f.alt || f.n) + '" loading="lazy" data-plx style="object-position:' + esc(f.pos || "center") + '" /></div><div class="f-body"><h3>' + esc(f.n) + '</h3><p class="f-meta">' + esc(f.m || "") + '</p></div></article>';
      }).join("") : '<p class="muted" style="padding:12px">Galeri sedang diperbarui.</p>';
      var dotsBox = $("#folioDots");
      if(dotsBox){
        dotsBox.innerHTML = FOLIO.map(function(_, i){ return '<button data-dot="' + i + '" aria-label="Ke portofolio ' + (i+1) + '"></button>'; }).join("");
        $$("[data-dot]", dotsBox).forEach(function(d){
          d.addEventListener("click", function(){
            var c = $$(".folio", home)[parseInt(d.getAttribute("data-dot"), 10)];
            if(c) home.scrollTo({ left: c.offsetLeft - home.offsetLeft - 8, behavior: reduceMotion ? "auto" : "smooth" });
          });
        });
      }
    }
    var galleryGrid = $("#galleryGrid");
    if(galleryGrid){
      galleryGrid.innerHTML = FOLIO.length ? FOLIO.map(function(f, i){
        return '<button type="button" class="gallery-card rv' + (initial ? "" : " in") + '" style="--rd:' + (i * 0.05).toFixed(2) + 's" data-folio="' + i + '" aria-label="Perbesar foto ' + esc(f.n) + '">' +
          '<span class="g-img"><img src="' + esc(f.img) + '" alt="' + esc(f.alt || f.n) + '" loading="lazy" style="object-position:' + esc(f.pos || "center") + '" /></span>' +
          '<span class="g-body"><h3>' + esc(f.n) + '</h3><p class="g-meta">' + esc(f.m || "") + '</p></span></button>';
      }).join("") : '<p class="muted">Galeri sedang diperbarui.</p>';
      var gc = $("#galleryCount");
      if(gc) gc.textContent = FOLIO.length + " acara ditampilkan";
    }
  }
  renderGallery(true);

  /* ============ HALAMAN GALERI + LIGHTBOX ============ */
  var lightbox = $("#lightbox"), lbIndex = 0, lbLastFocus = null;
  function lbShow(i){
    if(!FOLIO.length) return;
    lbIndex = (i + FOLIO.length) % FOLIO.length;
    var f = FOLIO[lbIndex];
    var img = $("#lbImg"); img.src = f.img; img.alt = f.alt;
    $("#lbTitle").textContent = f.n;
    $("#lbMeta").textContent = f.m;
    $("#lbCount").textContent = (lbIndex + 1) + " / " + FOLIO.length;
  }
  function openLightbox(i){
    if(!lightbox || !FOLIO.length) return;
    lbLastFocus = document.activeElement;
    lbShow(i);
    lightbox.classList.add("open");
    document.body.classList.add("modal-open");
    var c = $("#lbClose"); if(c) c.focus();
  }
  function closeLightbox(){
    if(!lightbox) return;
    lightbox.classList.remove("open");
    document.body.classList.remove("modal-open");
    if(lbLastFocus && lbLastFocus.focus) lbLastFocus.focus();
  }
  if(lightbox){
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", function(){ lbShow(lbIndex - 1); });
    $("#lbNext").addEventListener("click", function(){ lbShow(lbIndex + 1); });
    lightbox.addEventListener("click", function(e){ if(e.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", function(e){
      if(!lightbox.classList.contains("open")) return;
      if(e.key === "Escape") closeLightbox();
      else if(e.key === "ArrowLeft") lbShow(lbIndex - 1);
      else if(e.key === "ArrowRight") lbShow(lbIndex + 1);
    });
    var lbTouchX = null;
    lightbox.addEventListener("touchstart", function(e){ lbTouchX = e.changedTouches[0].clientX; }, { passive:true });
    lightbox.addEventListener("touchend", function(e){
      if(lbTouchX === null) return;
      var dx = e.changedTouches[0].clientX - lbTouchX; lbTouchX = null;
      if(Math.abs(dx) > 48) lbShow(lbIndex + (dx < 0 ? 1 : -1));
    }, { passive:true });
  }
  document.addEventListener("click", function(e){
    var card = e.target.closest ? e.target.closest("[data-folio]") : null;
    if(!card || window.__folioDragged) return;
    openLightbox(parseInt(card.getAttribute("data-folio"), 10));
  });
  document.addEventListener("keydown", function(e){
    if((e.key === "Enter" || e.key === " ") && e.target && e.target.hasAttribute && e.target.hasAttribute("data-folio") && e.target.tagName !== "BUTTON"){
      e.preventDefault();
      openLightbox(parseInt(e.target.getAttribute("data-folio"), 10));
    }
  });

  /* ============ MODAL DETAIL LAYANAN ============ */
  var svcModal = $("#svcModal"), lastSvcFocus = null;
  function openSvcModal(idx){
    var s = SERVICES[idx]; if(!s || !svcModal) return;
    lastSvcFocus = document.activeElement;
    $("#svcModalImg").src = s.img; $("#svcModalImg").alt = s.alt;
    $("#svcModalBadge").textContent = s.badge;
    $("#svcModalTitle").textContent = s.name;
    $("#svcModalDesc").textContent = s.desc;
    $("#svcModalList").innerHTML = s.list.map(function(li){
      return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg><span>' + esc(li) + '</span></li>';
    }).join("");
    $("#svcModalFit").textContent = s.fit;
    $("#svcModalFoot").textContent = s.foot;
    $("#svcModalWa").href = "https://wa.me/6285167557525?text=" + encodeURIComponent("Halo Sehari Organize, saya mau konsultasi layanan " + s.name + ". Boleh info rincian dan harganya? Terima kasih.");
    svcModal.classList.add("open");
    document.body.classList.add("modal-open");
    var c = $("#svcModalClose"); if(c) c.focus();
  }
  function closeSvcModal(){
    if(!svcModal) return;
    svcModal.classList.remove("open");
    document.body.classList.remove("modal-open");
    if(lastSvcFocus && lastSvcFocus.focus) lastSvcFocus.focus();
  }
  if(svcModal){
    svcModal.addEventListener("click", function(e){ if(e.target === svcModal) closeSvcModal(); });
    $("#svcModalClose").addEventListener("click", closeSvcModal);
    $("#svcModalDate").addEventListener("click", function(){ closeSvcModal(); });
    document.addEventListener("keydown", function(e){ if(e.key === "Escape" && svcModal.classList.contains("open")) closeSvcModal(); });
  }
  document.addEventListener("click", function(e){
    var card = e.target.closest ? e.target.closest("[data-svc]") : null;
    if(card) openSvcModal(parseInt(card.getAttribute("data-svc"), 10));
  });
  document.addEventListener("keydown", function(e){
    if((e.key === "Enter" || e.key === " ") && e.target && e.target.hasAttribute && e.target.hasAttribute("data-svc")){
      e.preventDefault(); openSvcModal(parseInt(e.target.getAttribute("data-svc"), 10));
    }
  });

  /* ============ CEK TANGGAL ============ */
  var BOOKED = { "2026-12-19":1, "2026-12-27":1, "2027-01-10":1, "2027-01-17":1, "2027-02-07":1 };
  function isWeekdayPromo(iso){
    var d = new Date(iso + "T00:00:00").getDay();
    return d >= 1 && d <= 4;
  }
  function checkDate(iso){
    var box = $("#dateResult");
    if(!iso){ box.className = "result-box"; box.innerHTML = ""; toast("Pilih tanggal dulu ya."); return; }
    var toConsult = $("#btnToConsult");
    if(toConsult) toConsult.href = "form-konsultasi.html?tanggal=" + encodeURIComponent(iso);
    if(BOOKED[iso]){
      var alts = [];
      for(var off = -10; off <= 14 && alts.length < 3; off++){
        if(off === 0) continue;
        var d = new Date(iso + "T00:00:00"); d.setDate(d.getDate() + off);
        var s = d.toISOString().slice(0,10);
        if(!BOOKED[s] && d > new Date()) alts.push(s);
      }
      box.className = "result-box show result-full";
      box.innerHTML = "<b>" + fmtDate(iso) + " sudah penuh.</b><p class='small' style='margin-top:4px'>Tanggal itu sudah terkunci acara lain. Ini tanggal kosong terdekat yang bisa kamu pertimbangkan:</p>" +
        "<div class='alt-dates'>" + alts.map(function(a){ return '<button type="button" data-alt="' + a + '">' + fmtDate(a) + (isWeekdayPromo(a) ? " · tanggal sepi" : "") + '</button>'; }).join("") + "</div>";
      $$("#dateResult [data-alt]").forEach(function(b){
        b.addEventListener("click", function(){ $("#dateInput").value = b.getAttribute("data-alt"); checkDate(b.getAttribute("data-alt")); });
      });
    } else {
      box.className = "result-box show result-ok";
      box.innerHTML = "<b>" + fmtDate(iso) + " masih tersedia.</b>" +
        (isWeekdayPromo(iso) ? "<p class='small' style='margin-top:4px'>Ini hari kerja — termasuk tanggal sepi, biasanya lebih longgar dan kadang ada penawaran khusus. Tanya admin saat konsultasi.</p>" : "<p class='small' style='margin-top:4px'>Lanjut ke Form Konsultasi lewat tombol di bawah kartu ini supaya tanggal ini kami catat untukmu. Tanggal resmi terkunci setelah DP masuk.</p>");
    }
  }
  var btnCheckDate = $("#btnCheckDate");
  if(btnCheckDate) btnCheckDate.addEventListener("click", function(){ checkDate($("#dateInput").value); });
  /* Tombol di bawah luar card: tautan ke form-konsultasi.html,
     tanggal yang sedang dipilih ikut dibawa sebagai ?tanggal=... */
  var btnToConsult = $("#btnToConsult");
  if(btnToConsult) btnToConsult.addEventListener("click", function(){
    var iso = $("#dateInput").value;
    if(iso) btnToConsult.href = "form-konsultasi.html?tanggal=" + encodeURIComponent(iso);
  });

  /* ============ FORM KONSULTASI ============ */
  function currentPaketOptions(){
    if(FORMCFG.options && FORMCFG.options.length) return FORMCFG.options.slice();
    var names = SERVICES.map(function(s){ return s.name; });
    ["Bride Assistant", "Runner", "Belum tahu, minta saran"].forEach(function(x){
      if(names.indexOf(x) === -1) names.push(x);
    });
    return names;
  }
  function applyFormCfg(){
    var intro = $("#consultIntro"); if(intro) intro.textContent = FORMCFG.intro;
    var sub = $("#consultSub"); if(sub) sub.textContent = FORMCFG.sub;
    var map = { nama:"fNama", wa:"fWa", tanggal:"fTanggal", venue:"fVenue", tamu:"fTamu", paket:"fPaket", catatan:"fCatatan" };
    Object.keys(map).forEach(function(k){
      var lbl = $("#lbl-" + map[k]);
      if(lbl) lbl.textContent = FORMCFG.labels[k];
      if(k in FORMCFG.show){
        var on = FORMCFG.show[k];
        if(lbl) lbl.style.display = on ? "" : "none";
        var ctl = $("#" + map[k]); if(ctl) ctl.style.display = on ? "" : "none";
      }
    });
    syncPaketOptions();
  }
  applyFormCfg();
  var consultForm = $("#consultForm");
  if(consultForm){
    var qTanggal = new URLSearchParams(window.location.search).get("tanggal");
    if(qTanggal && /^\d{4}-\d{2}-\d{2}$/.test(qTanggal)) $("#fTanggal").value = qTanggal;
  }
  if(consultForm) consultForm.addEventListener("submit", function(e){
    e.preventDefault();
    var nama = $("#fNama").value.trim(), wa = $("#fWa").value.trim();
    if(!nama || !wa){ toast("Nama dan nomor WhatsApp wajib diisi."); return; }
    var tanggal = $("#fTanggal").value, venue = $("#fVenue").value.trim(),
        tamu = parseInt($("#fTamu").value, 10) || 0, paket = $("#fPaket").value,
        catatan = $("#fCatatan").value.trim();
    var lines = ["Halo Sehari Organize, saya mau konsultasi pernikahan.", "",
      "Nama: " + nama,
      "Nomor WhatsApp: " + wa,
      "Tanggal acara: " + (tanggal ? fmtDate(tanggal) : "belum ditentukan"),
      "Venue / kota: " + (venue || "belum ditentukan"),
      "Perkiraan jumlah tamu: " + (tamu ? tamu.toLocaleString("id-ID") + " tamu" : "belum ditentukan"),
      "Paket yang diminati: " + paket];
    if(catatan) lines.push("Catatan: " + catatan);
    lines.push("", "Mohon info ketersediaan tanggal dan rincian paketnya. Terima kasih.");
    var box = $("#consultSuccess");
    box.classList.add("show");
    box.innerHTML = "<b>Tinggal satu langkah lagi, " + esc(nama) + ".</b>" +
      "<p class='small' style='margin-top:4px'>Tekan tombol di bawah untuk mengirim isian form ini ke admin Sehari Organize lewat WhatsApp.</p>" +
      "<div class='btnrow'><a class='btn btn-forest btn-sm' target='_blank' rel='noopener' href='https://wa.me/6285167557525?text=" +
      encodeURIComponent(lines.join("\n")) + "'>Kirim ke WhatsApp admin</a></div>";
    box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    toast("Isian siap dikirim lewat WhatsApp.");
  });

  /* ============ Reveal saat scroll (halus) ============ */
  if("IntersectionObserver" in window && !reduceMotion){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.01, rootMargin: "0px 0px 10% 0px" });
    $$(".rv, .rv-line").forEach(function(el){ io.observe(el); });
    setTimeout(function(){ $$(".rv:not(.in), .rv-line:not(.in)").forEach(function(el){ el.classList.add("in"); }); }, 1150);
  } else {
    $$(".rv, .rv-line").forEach(function(el){ el.classList.add("in"); });
  }

  /* ============ Counter statistik Instagram (angka asli akun mereka) ============ */
  $$("[data-count]").forEach(function(el){
    var target = parseInt(el.getAttribute("data-count"), 10);
    var fmtId = el.getAttribute("data-fmt") === "id";
    function renderVal(v){ el.textContent = fmtId ? v.toLocaleString("id-ID") : String(v); }
    if(reduceMotion){ renderVal(target); return; }
    var start = null;
    function step(ts){
      if(!start) start = ts;
      var k = Math.min(1, (ts - start) / 1400);
      renderVal(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if(k < 1) requestAnimationFrame(step);
    }
    setTimeout(function(){ requestAnimationFrame(step); }, 950);
  });

  /* ============ Tombol gulir hero ============ */
  var cue = $("#scrollCue");
  if(cue) cue.addEventListener("click", function(){
    var target = $("#home-services");
    if(target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block:"start" });
  });

  /* ============ Galeri portofolio: drag desktop + kartu aktif ============ */
  var folioEl = $("#home-folio");
  if(folioEl){
    var dragOn = false, dragX = 0, dragScroll = 0, dragMoved = false;
    folioEl.addEventListener("pointerdown", function(e){
      if(e.pointerType === "touch") return;
      dragOn = true; dragMoved = false; dragX = e.clientX; dragScroll = folioEl.scrollLeft;
      folioEl.classList.add("dragging");
    });
    window.addEventListener("pointermove", function(e){
      if(!dragOn) return;
      var dx = e.clientX - dragX;
      if(Math.abs(dx) > 4){ dragMoved = true; window.__folioDragged = true; }
      folioEl.scrollLeft = dragScroll - dx;
    });
    window.addEventListener("pointerup", function(){
      dragOn = false; folioEl.classList.remove("dragging");
      if(window.__folioDragged) setTimeout(function(){ window.__folioDragged = false; }, 80);
    });
    var folioTick = false;
    function folioActive(){
      folioTick = false;
      var mid = folioEl.getBoundingClientRect().left + folioEl.clientWidth / 2;
      var best = null, bestDist = 1e9;
      $$(".folio", folioEl).forEach(function(card){
        var r = card.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - mid);
        if(d < bestDist){ bestDist = d; best = card; }
      });
      $$(".folio", folioEl).forEach(function(card){ card.classList.toggle("active", card === best); });
    }
    folioEl.addEventListener("scroll", function(){ if(!folioTick){ folioTick = true; requestAnimationFrame(folioActive); } }, { passive:true });
    setTimeout(folioActive, 400);
    /* Panah + indikator posisi galeri */
    var dotsBox = $("#folioDots");
    var cards = $$(".folio", folioEl);
    if(dotsBox){
      dotsBox.innerHTML = cards.map(function(_, i){ return '<button data-dot="' + i + '" aria-label="Ke portofolio ' + (i+1) + '"></button>'; }).join("");
      $$("[data-dot]", dotsBox).forEach(function(d){
        d.addEventListener("click", function(){
          var c = cards[parseInt(d.getAttribute("data-dot"), 10)];
          if(c) folioEl.scrollTo({ left: c.offsetLeft - folioEl.offsetLeft - 8, behavior: reduceMotion ? "auto" : "smooth" });
        });
      });
    }
    function folioDotsUpdate(){
      if(!dotsBox) return;
      var bestI = 0, bestDist = 1e9;
      var mid = folioEl.getBoundingClientRect().left + folioEl.clientWidth / 2;
      cards.forEach(function(card, i){
        var r = card.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - mid);
        if(d < bestDist){ bestDist = d; bestI = i; }
      });
      $$("[data-dot]", dotsBox).forEach(function(d, i){ d.classList.toggle("active", i === bestI); });
    }
    folioEl.addEventListener("scroll", function(){ requestAnimationFrame(folioDotsUpdate); }, { passive:true });
    setTimeout(folioDotsUpdate, 450);
    function folioStep(dir){
      var w = cards.length ? cards[0].offsetWidth + 20 : 320;
      folioEl.scrollBy({ left: dir * w, behavior: reduceMotion ? "auto" : "smooth" });
    }
    var fp = $("#folioPrev"), fn = $("#folioNext");
    if(fp) fp.addEventListener("click", function(){ folioStep(-1); });
    if(fn) fn.addEventListener("click", function(){ folioStep(1); });
  }


  /* ============ CARA KERJA 3D: putar otomatis, klik, geser ============ */
  (function(){
    var stage = document.getElementById("flowStage");
    if(!stage) return;
    var cards = $$(".flow-card", stage);
    var names = ["Konsultasi & Cek Tanggal","Persiapan Vendor, Crew & Rundown","Hari H Didampingi","Selesai & Pelunasan"];
    var active = 0, timer = null;
    var dotsBox = document.getElementById("flowDots");
    if(dotsBox){
      dotsBox.innerHTML = cards.map(function(_, i){ return '<button data-fdot="' + i + '" aria-label="Ke langkah ' + (i+1) + '"></button>'; }).join("");
      $$("[data-fdot]", dotsBox).forEach(function(d){
        d.addEventListener("click", function(){ scrollToFlow(parseInt(d.getAttribute("data-fdot"), 10)); });
      });
    }
    function layout(){
      /* Mobile sama seperti desktop: kartu sebelum & sesudah tetap
         terlihat mengintip di samping kartu aktif, hanya jarak dan
         putarannya sedikit dirapatkan supaya muat di layar HP. */
      var compact = stage.clientWidth > 0 && stage.clientWidth < 640;
      var step = compact ? 54 : 62, depth = compact ? 135 : 175, tilt = compact ? 24 : 27;
      cards.forEach(function(c, i){
        var off = i - active;
        c.style.display = "";
        c.tabIndex = 0;
        if(off > 2) off -= cards.length;
        if(off < -2) off += cards.length;
        var ao = Math.abs(off);
        c.style.transform = "translate(-50%,-50%) translateX(" + (off * step) + "%) translateZ(" + (-ao * depth) + "px) rotateY(" + (off * -tilt) + "deg)";
        c.style.opacity = off === 0 ? "1" : (ao === 1 ? ".62" : ".3");
        c.style.filter = off === 0 ? "none" : "saturate(.75)";
        c.style.zIndex = String(20 - ao);
        c.style.pointerEvents = "auto";
        c.classList.toggle("is-active", off === 0);
      });
      if(dotsBox) $$("[data-fdot]", dotsBox).forEach(function(d, i){ d.classList.toggle("active", i === active); });
      var cap = document.getElementById("flowCaption");
      if(cap) cap.textContent = "Langkah " + (active + 1) + " dari 4 — " + names[active];
    }
    function setFlow(i){ active = (i + cards.length) % cards.length; layout(); }
    /* Pinned scroll: langkah mengikuti guliran selama section tertahan */
    var pinWrapEl = document.getElementById("flowPinWrap");
    function pinMode(){ return !!pinWrapEl && !reduceMotion; }
    function scrollToFlow(i){
      i = (i + cards.length) % cards.length;
      if(!pinMode()){ setFlow(i); restart(); return; }
      var total = pinWrapEl.offsetHeight - window.innerHeight;
      if(total <= 0){ setFlow(i); return; }
      var top = pinWrapEl.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + total * ((i + 0.5) / cards.length), behavior: "auto" });
    }
    function pinUpdate(){
      if(!pinMode()) return;
      var total = pinWrapEl.offsetHeight - window.innerHeight;
      if(total <= 0) return;
      var r = pinWrapEl.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, -r.top / total));
      var idx = Math.min(cards.length - 1, Math.floor(p * cards.length));
      if(idx !== active) setFlow(idx);
      var fill = document.getElementById("flowProgressFill");
      if(fill) fill.style.width = (p * 100).toFixed(1) + "%";
    }
    var pinTick = false;
    window.addEventListener("scroll", function(){
      if(!pinTick){ pinTick = true; requestAnimationFrame(function(){ pinTick = false; pinUpdate(); }); }
    }, { passive:true });
    function restart(){ if(timer) clearInterval(timer); timer = null; if(pinMode()) return; if(!reduceMotion){ timer = setInterval(function(){ setFlow(active + 1); }, 3600); } }
    cards.forEach(function(c, i){
      c.addEventListener("click", function(){ scrollToFlow(i); });
      c.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); setFlow(i); restart(); } });
    });
    var fp = document.getElementById("flowPrev"), fn = document.getElementById("flowNext");
    if(fp) fp.addEventListener("click", function(){ scrollToFlow(active - 1); });
    if(fn) fn.addEventListener("click", function(){ scrollToFlow(active + 1); });
    var sx = null;
    stage.addEventListener("pointerdown", function(e){ sx = e.clientX; });
    stage.addEventListener("pointerup", function(e){
      if(sx === null) return;
      var dx = e.clientX - sx; sx = null;
      if(Math.abs(dx) > 42){ setFlow(active + (dx < 0 ? 1 : -1)); restart(); }
    });
    var f3d = document.getElementById("flow3d");
    if(f3d){
      f3d.addEventListener("mouseenter", function(){ if(timer) clearInterval(timer); });
      f3d.addEventListener("mouseleave", restart);
    }
    var flowResizeT = null;
    window.addEventListener("resize", function(){
      if(flowResizeT) clearTimeout(flowResizeT);
      flowResizeT = setTimeout(layout, 120);
    }, { passive:true });
    layout(); restart(); pinUpdate();
  })();

  /* Footer: tautan Portofolio menggulir ke galeri di beranda */
  $$("[data-scrollto]").forEach(function(b){
    b.addEventListener("click", function(){
      setTimeout(function(){
        var el = document.getElementById(b.getAttribute("data-scrollto"));
        if(el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }, 120);
    });
  });

  /* ============ Parallax hero + foto portofolio (rAF) ============ */
  var heroBg = $("#heroBg"); var ticking = false;
  function doParallax(){
    ticking = false;
    if(reduceMotion) return;
    var y = window.scrollY || 0;
    if(heroBg && y < window.innerHeight * 1.4) heroBg.style.transform = "translateY(" + (y * 0.28) + "px)";
    var vh = window.innerHeight;
    $$("img[data-plx]").forEach(function(img){
      var wrap = img.parentElement; if(!wrap) return;
      var r = wrap.getBoundingClientRect();
      if(r.bottom < -80 || r.top > vh + 80) return;
      var prog = (r.top + r.height / 2 - vh / 2) / vh;
      var ty = Math.max(-14, Math.min(14, prog * -22));
      img.style.transform = "translateY(" + ty.toFixed(1) + "px)";
    });
    $$("[data-plx-el]").forEach(function(el){
      var r = el.getBoundingClientRect();
      if(!r.height || r.bottom < -140 || r.top > vh + 140) return;
      var speed = parseFloat(el.getAttribute("data-plx-el")) || 12;
      var pr = (r.top + r.height / 2 - vh / 2) / vh;
      var ty2 = Math.max(-speed, Math.min(speed, pr * -speed));
      el.style.transform = "translateY(" + ty2.toFixed(1) + "px)";
    });
  }
  window.addEventListener("scroll", function(){ if(!ticking){ ticking = true; requestAnimationFrame(doParallax); } }, { passive:true });
  doParallax(); moveNavInd();
})();
