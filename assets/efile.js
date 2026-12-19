/* Halaman e-File: kumpul baris tab eFile ikut Bahagian → Item → Dokumen */
(function () {
  const { muat, el, pautan, urlGambar, nampakGambar } = window.HubData;
  const $ = s => document.querySelector(s);
  const ANAK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
  let KUMPULAN = [];

  function ikonFail(url, nama) {
    const s = (nama + " " + url).toLowerCase();
    if (/\.pdf\b/.test(s)) return "📄";
    if (/folders|drive\/folders/.test(s)) return "📁";
    if (/spreadsheets|\.xlsx?\b/.test(s)) return "📊";
    if (/presentation|\.pptx?\b|slides/.test(s)) return "📽️";
    if (/document\/d|\.docx?\b/.test(s)) return "📝";
    if (/youtube|youtu\.be|\.mp4\b/.test(s)) return "🎬";
    if (/\.(png|jpe?g|webp)\b/.test(s)) return "🖼️";
    return "🔗";
  }

  function kumpul(efile) {
    const bah = new Map();
    efile.forEach(r => {
      if (!bah.has(r.bahagian)) bah.set(r.bahagian, new Map());
      const items = bah.get(r.bahagian);
      if (!items.has(r.item)) items.set(r.item, []);
      if (r.dokumen || r.pautan) items.get(r.item).push({ nama: r.dokumen || r.pautan, pautan: r.pautan });
    });
    return [...bah].map(([nama, items]) => ({ nama, items: [...items].map(([nama, docs]) => ({ nama, docs })) }));
  }

  function papar(tapis) {
    const q = (tapis || "").trim().toLowerCase();
    const box = $("#senarai"); box.replaceChildren();
    let ada = 0;
    KUMPULAN.forEach((b, bi) => {
      const m = b.nama.match(/^(\d+(?:\.\d+)?)\s+(.*)$/);
      const no = m ? m[1] : String(bi + 1);
      const tajuk = m ? m[2] : b.nama;
      const items = b.items.map(it => {
        if (!q) return it;
        const padanItem = (it.nama + " " + b.nama).toLowerCase().includes(q);
        const docs = padanItem ? it.docs : it.docs.filter(d => d.nama.toLowerCase().includes(q));
        return (padanItem || docs.length) ? { ...it, docs } : null;
      }).filter(Boolean);
      if (!items.length) return;
      ada++;
      const det = el("details", "bah glass");
      if (q || bi === 0) det.open = true;
      const sum = el("summary");
      const jum = items.reduce((n, it) => n + it.docs.length, 0);
      const t = el("span"); t.append(el("b", null, tajuk), el("small", null, `${items.length} item · ${jum} dokumen`));
      const an = el("span", "anak"); an.innerHTML = ANAK;
      sum.append(el("span", "no", no), t, an);
      det.append(sum);
      const wrap = el("div", "items");
      items.forEach(it => {
        const box = el("div", "item");
        const k = el("div", "item-k");
        k.append(el("span", null, it.nama), el("span", "chip" + (it.docs.length ? "" : " kosong"), it.docs.length ? it.docs.length + " dokumen" : "Akan dikemas kini"));
        box.append(k);
        if (it.docs.length) {
          const ul = el("ul", "docs");
          it.docs.forEach(d => {
            const li = el("li");
            const a = pautan(el("a"), d.pautan);
            a.append(el("span", "fi", ikonFail(d.pautan || "", d.nama)), el("span", null, d.nama));
            li.append(a); ul.append(li);
          });
          box.append(ul);
        }
        wrap.append(box);
      });
      det.append(wrap);
      box.append(det);
    });
    if (!ada) box.append(el("p", "tiada-hasil", "Tiada dokumen sepadan dengan carian."));
  }

  function lukis(data) {
    const t = data.tetapan;
    document.title = (t.tajuk_efile || "e-File DELIMa") + " | " + (t.nama_portal || "Hub DELIMa");
    $("#namaPortal").textContent = t.nama_portal || "Hub DELIMa";
    $("#slogan").textContent = [t.nama_sekolah, t.kod_sekolah].filter(Boolean).join(" · ");
    $("#logo").src = t.logo && nampakGambar(t.logo) ? urlGambar(t.logo) : "assets/logo.png";
    $("#efTajuk").textContent = t.tajuk_efile || "e-File DELIMa";
    $("#efSub").textContent = "Sesi " + (t.tahun || new Date().getFullYear()) + " · Dokumen pengurusan dan pelaksanaan DELIMa";
    $("#tekskaki").textContent = t.teks_kaki || "";
    $("#hakcipta").textContent = `© ${t.tahun || new Date().getFullYear()} ${t.nama_sekolah || ""}`;
    KUMPULAN = kumpul(data.efile);
    const items = KUMPULAN.reduce((n, b) => n + b.items.length, 0);
    const docs = KUMPULAN.reduce((n, b) => n + b.items.reduce((m, it) => m + it.docs.length, 0), 0);
    $("#statDok").textContent = docs + " dokumen";
    $("#statItem").textContent = items + " item";
    $("#statBah").textContent = KUMPULAN.length + " bahagian";
    papar($("#cari").value);
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#cari").addEventListener("input", e => papar(e.target.value));
    muat(lukis);
  });
})();
