/* Portal carousel Hub DELIMa SKPI */
(function () {
  const { muat, el, ikon, pautan, urlGambar, nampakGambar, warna } = window.HubData;
  const $ = s => document.querySelector(s);
  const SVG_ANAK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>';

  let DATA = null, aktif = 0, slaidEl = [], tabEl = [], kunci = null, kunciT = 0;

  /* Ilustrasi vektor sekolah (lalai untuk slaid utama) */
  function sekolahSVG(nama) {
    let tingkap = "";
    for (let lantai = 0; lantai < 3; lantai++) {
      const y = 128 + lantai * 42;
      for (let i = 0; i < 9; i++) {
        const x = 88 + i * 28;
        if (lantai === 2 && i >= 3 && i <= 5) continue; // ruang pintu
        tingkap += `<rect x="${x}" y="${y}" width="18" height="24" rx="3" fill="url(#kaca)"/><rect x="${x}" y="${y}" width="18" height="5" rx="2" fill="#fff" opacity=".35"/>`;
      }
    }
    const jalur = Array.from({ length: 7 }, (_, i) => `<rect x="34" y="${46 + i * 4}" width="46" height="4" fill="${i % 2 ? '#fff' : '#dc2626'}"/>`).join("");
    const svg = `<svg class="sekolah" viewBox="0 0 440 300" role="img" aria-label="Ilustrasi bangunan sekolah">
<defs>
 <linearGradient id="dinding" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dbeafe"/></linearGradient>
 <linearGradient id="bumbung" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fb923c"/><stop offset="1" stop-color="#c2410c"/></linearGradient>
 <linearGradient id="kaca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#93c5fd"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient>
 <radialGradient id="pokok" cx=".35" cy=".3"><stop offset="0" stop-color="#4ade80"/><stop offset="1" stop-color="#15803d"/></radialGradient>
</defs>
<g fill="#fff" opacity=".92"><ellipse cx="110" cy="40" rx="34" ry="13"/><ellipse cx="134" cy="32" rx="22" ry="14"/><ellipse cx="330" cy="54" rx="38" ry="13"/><ellipse cx="352" cy="45" rx="22" ry="13"/></g>
<ellipse cx="220" cy="284" rx="210" ry="12" fill="#000" opacity=".25"/>
<rect x="8" y="266" width="424" height="18" rx="9" fill="#22c55e"/>
<rect x="8" y="266" width="424" height="5" rx="2.5" fill="#86efac"/>
<rect x="31" y="44" width="3" height="224" fill="#e2e8f0"/><circle cx="32.5" cy="42" r="3.5" fill="#facc15"/>
${jalur}<rect x="34" y="46" width="22" height="16" fill="#1e3a8a"/><circle cx="43" cy="54" r="5" fill="#facc15"/><circle cx="45" cy="54" r="4.2" fill="#1e3a8a"/><circle cx="51" cy="54" r="2" fill="#facc15"/>
<rect x="74" y="114" width="292" height="154" rx="5" fill="url(#dinding)"/>
<rect x="74" y="160" width="292" height="5" fill="#1e40af"/><rect x="74" y="202" width="292" height="5" fill="#1e40af"/>
<path d="M62 118 L220 74 L378 118 Z" fill="url(#bumbung)"/><rect x="62" y="114" width="316" height="8" rx="3" fill="#9a3412"/>
${tingkap}
<rect x="186" y="214" width="68" height="54" rx="4" fill="#1e3a8a"/><rect x="194" y="222" width="24" height="46" rx="2" fill="url(#kaca)"/><rect x="222" y="222" width="24" height="46" rx="2" fill="url(#kaca)"/>
<rect x="150" y="84" width="140" height="24" rx="6" fill="#1e3a8a" stroke="#fff" stroke-width="2"/>
<text x="220" y="101" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="12" fill="#fff" class="papan-nama"></text>
<rect x="384" y="232" width="8" height="36" fill="#92400e"/><circle cx="388" cy="214" r="26" fill="url(#pokok)"/><circle cx="404" cy="232" r="16" fill="url(#pokok)"/>
<rect x="96" y="246" width="6" height="22" fill="#92400e"/><circle cx="99" cy="236" r="16" fill="url(#pokok)"/>
<g fill="#facc15"><circle cx="160" cy="262" r="3"/><circle cx="170" cy="264" r="2.5"/><circle cx="270" cy="263" r="3"/><circle cx="281" cy="261" r="2.5"/></g>
</svg>`;
    const t = document.createElement("template");
    t.innerHTML = svg;
    const node = t.content.firstElementChild;
    node.querySelector(".papan-nama").textContent = String(nama || "").toUpperCase().slice(0, 22);
    return node;
  }

  function salam() {
    const j = new Date().getHours();
    return j < 12 ? "Selamat pagi! ☀️" : j < 14 ? "Selamat tengah hari! 🌤️" : j < 19 ? "Selamat petang! 🌇" : "Selamat malam! 🌙";
  }

  function papanJuara(senarai) {
    const p = el("div", "papan glass");
    p.append(el("h3", null, "🏆 Kedudukan Semasa"));
    if (!senarai.length) {
      p.append(el("p", "kosong", "Kedudukan kelas akan diumumkan tidak lama lagi. Teruskan aktif!"));
      return p;
    }
    const ol = el("ol");
    const pingat = ["🥇", "🥈", "🥉"];
    senarai.slice(0, 5).forEach((j, i) => {
      const li = el("li");
      li.append(el("span", "rank", pingat[i] || String(j.kedudukan || i + 1)), el("span", null, j.kelas), el("span", "mata", j.mata ? j.mata + " mata" : ""));
      ol.append(li);
    });
    p.append(ol);
    return p;
  }

  function binaSlaid(s) {
    const sc = warna(s.warna, "#3b82f6");
    const art = el("article", "slide");
    art.dataset.id = s.id;
    art.style.setProperty("--sc", sc);
    art.setAttribute("role", "group");
    art.setAttribute("aria-roledescription", "slaid");
    art.setAttribute("aria-label", s.tajuk || s.id);
    const stage = el("div", "stage");
    stage.append(el("div", "halo"), el("div", "ring"));
    const vis = el("div", "visual");
    if (s.id === "juara") vis.append(papanJuara(DATA.juara));
    else if (s.gambar && nampakGambar(s.gambar)) {
      const img = el("img", "gambar-besar"); img.src = urlGambar(s.gambar); img.alt = s.tajuk || ""; img.referrerPolicy = "no-referrer"; vis.append(img);
    } else if (s.id === "utama") vis.append(sekolahSVG(DATA.tetapan.nama_sekolah || "Sekolah"));
    else { const orb = el("div", "orb"); orb.append(ikon(s.ikon || "✨")); vis.append(orb); }
    stage.append(vis);
    ["sticker_1", "sticker_2", "sticker_3", "sticker_4"].forEach((k, i) => {
      if (!s[k]) return;
      const w = el("span", "sticker-wrap p" + (i + 1));
      w.setAttribute("aria-hidden", "true");
      w.append(ikon(s[k], "sticker"));
      stage.append(w);
    });
    art.append(stage);
    return art;
  }

  function lukis(data) {
    DATA = data;
    const t = data.tetapan;
    const idLama = slaidEl[aktif] && slaidEl[aktif].dataset.id;
    document.title = (t.nama_portal || "Hub DELIMa") + " | " + (t.nama_sekolah || "");
    $("#namaPortal").textContent = t.nama_portal || "Hub DELIMa";
    $("#slogan").textContent = [t.nama_sekolah, t.kod_sekolah].filter(Boolean).join(" · ") + (t.slogan ? " — " + t.slogan : "");
    $("#logo").src = t.logo && nampakGambar(t.logo) ? urlGambar(t.logo) : "assets/logo.png";

    const tk = $("#ticker");
    if (t.pengumuman) { $("#tickerText").textContent = t.pengumuman; pautan(tk, t.pautan_pengumuman); tk.hidden = false; }
    else tk.hidden = true;

    $("#tekskaki").textContent = t.teks_kaki || "";
    $("#hakcipta").textContent = `© ${t.tahun || new Date().getFullYear()} ${t.nama_sekolah || ""}${t.kod_sekolah ? " (" + t.kod_sekolah + ")" : ""}`;

    const track = $("#track"), tabs = $("#tabs");
    track.replaceChildren(); tabs.querySelectorAll(".tab").forEach(x => x.remove());
    slaidEl = []; tabEl = [];
    data.slaid.forEach((s, i) => {
      const art = binaSlaid(s);
      art.id = "slaid-" + s.id;
      track.append(art); slaidEl.push(art);
      const b = el("button", "tab", s.label_tab || s.tajuk || s.id);
      b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-controls", art.id);
      b.addEventListener("click", () => pergi(i));
      tabs.append(b); tabEl.push(b);
    });

    // menu laci
    const ls = $("#laciSlaid"); ls.replaceChildren();
    data.slaid.forEach((s, i) => {
      const b = el("button", "item"); b.type = "button";
      const em = ikon(s.ikon || "•", "em"); b.append(em, document.createTextNode(s.tajuk || s.id));
      b.addEventListener("click", () => { tutupLaci(); pergi(i); });
      ls.append(b);
    });

    let mula = 0;
    const hash = decodeURIComponent(location.hash.slice(1));
    const cari = idLama || hash;
    if (cari) { const k = data.slaid.findIndex(s => s.id === cari); if (k >= 0) mula = k; }
    aktif = -1;
    requestAnimationFrame(() => { track.scrollTo({ left: mula * track.clientWidth, behavior: "instant" }); tetapAktif(mula, true); });
  }

  function tetapAktif(i, paksa) {
    if (!DATA || !DATA.slaid.length) return;
    i = Math.max(0, Math.min(DATA.slaid.length - 1, i));
    if (i === aktif && !paksa) return;
    aktif = i;
    const s = DATA.slaid[i];
    const c = warna(s.warna, "#3b82f6");
    document.body.style.setProperty("--c", c);
    document.querySelector('meta[name="theme-color"]').content = c;

    const ey = $("#eyebrow"), ti = $("#title");
    ey.textContent = s.id === "utama" ? salam() : (s.subtajuk || "");
    ti.textContent = s.tajuk || "";
    [ey, ti].forEach(n => { n.classList.remove("tukar"); void n.offsetWidth; n.classList.add("tukar"); });

    tabEl.forEach((b, k) => { b.setAttribute("aria-selected", k === i ? "true" : "false"); b.tabIndex = k === i ? 0 : -1; });
    letakInd(paksa);

    $("#prev").disabled = i === 0; $("#next").disabled = i === DATA.slaid.length - 1;

    const pi = $("#panelIkon"); pi.replaceChildren(ikon(s.ikon || "✨"));
    $("#panelTajuk").textContent = s.tajuk || "";
    $("#panelSub").textContent = s.subtajuk || "";
    $("#panelDesc").textContent = s.penerangan || "";
    const apps = $("#apps"); apps.replaceChildren();
    const senarai = DATA.butang[s.id] || [];
    senarai.forEach(b => {
      const a = pautan(el("a", "app"), b.pautan);
      const ai = el("span", "ai"); ai.append(ikon(b.ikon || "🔗"));
      const tx = el("span"); tx.append(el("b", null, b.nama)); if (b.keterangan) tx.append(el("small", null, b.keterangan));
      const an = el("span", "anak"); an.innerHTML = SVG_ANAK;
      a.append(ai, tx, an); apps.append(a);
    });
    if (!senarai.length && s.id !== "juara") apps.append(el("p", "tiada", "Pautan akan ditambah tidak lama lagi."));
    const panel = $("#panel"); panel.classList.remove("tukar"); void panel.offsetWidth; panel.classList.add("tukar");
    history.replaceState(null, "", "#" + s.id);
  }

  function letakInd(segera) {
    const tb = tabEl[aktif], ind = $("#tabInd"), tabs = $("#tabs");
    if (!tb) return;
    ind.style.left = tb.offsetLeft + "px"; ind.style.width = tb.offsetWidth + "px";
    const tengah = tb.offsetLeft - (tabs.clientWidth - tb.offsetWidth) / 2;
    tabs.scrollTo({ left: tengah, behavior: segera ? "instant" : "smooth" });
  }

  function pergi(i) {
    const track = $("#track");
    if (!DATA) return;
    i = Math.max(0, Math.min(DATA.slaid.length - 1, i));
    kunci = i; clearTimeout(kunciT); kunciT = setTimeout(() => { kunci = null; }, 900);
    track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
    tetapAktif(i);
  }

  function bukaLaci() { $("#laci").classList.add("buka"); $("#menuBtn").setAttribute("aria-expanded", "true"); $("#laci .tutup").focus(); }
  function tutupLaci() { $("#laci").classList.remove("buka"); $("#menuBtn").setAttribute("aria-expanded", "false"); }

  document.addEventListener("DOMContentLoaded", () => {
    const track = $("#track");
    let rafId = 0;
    track.addEventListener("scroll", () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        if (kunci !== null) { if (i !== kunci) return; kunci = null; }
        tetapAktif(i);
      });
    }, { passive: true });
    $("#prev").addEventListener("click", () => pergi(aktif - 1));
    $("#next").addEventListener("click", () => pergi(aktif + 1));
    $("#tabs").addEventListener("keydown", e => {
      if (e.key === "ArrowRight") { pergi(aktif + 1); tabEl[aktif] && tabEl[aktif].focus(); }
      if (e.key === "ArrowLeft") { pergi(aktif - 1); tabEl[aktif] && tabEl[aktif].focus(); }
    });
    track.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") { e.preventDefault(); pergi(aktif + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); pergi(aktif - 1); }
    });
    window.addEventListener("resize", () => {
      if (!DATA) return;
      track.scrollTo({ left: aktif * track.clientWidth, behavior: "instant" });
      letakInd(true);
    });
    $("#homeBtn").addEventListener("click", e => { e.preventDefault(); pergi(0); });
    $("#menuBtn").addEventListener("click", bukaLaci);
    $("#laci .tirai").addEventListener("click", tutupLaci);
    $("#laci .tutup").addEventListener("click", tutupLaci);
    document.addEventListener("keydown", e => { if (e.key === "Escape") tutupLaci(); });
    muat(lukis);
    if (document.fonts) document.fonts.ready.then(() => letakInd(true));
  });
})();
