/* Lapisan data: baca Panel Kawalan (Google Sheet), simpan salinan, dan sediakan pembantu paparan.
   Semua teks dari Sheet dimasukkan dengan textContent sahaja (tiada HTML mentah). */
(function () {
  const TAB = { tetapan: "Tetapan", slaid: "Slaid", butang: "Butang", juara: "Juara", efile: "eFile" };
  const CACHE = "hubdelima_data_v1";

  function normKunci(h) {
    return String(h || "").toLowerCase().replace(/\(.*?\)/g, "").trim()
      .replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  }

  function barisCSV(teks) {
    const baris = []; let r = [], f = "", q = false;
    for (let i = 0; i < teks.length; i++) {
      const c = teks[i];
      if (q) {
        if (c === '"') { if (teks[i + 1] === '"') { f += '"'; i++; } else q = false; }
        else f += c;
      } else if (c === '"') q = true;
      else if (c === ",") { r.push(f); f = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && teks[i + 1] === "\n") i++;
        r.push(f); baris.push(r); r = []; f = "";
      } else f += c;
    }
    if (f !== "" || r.length) { r.push(f); baris.push(r); }
    return baris;
  }

  function parseCSV(teks) {
    const baris = barisCSV(teks);
    if (!baris.length) return [];
    const kepala = baris[0].map(normKunci);
    return baris.slice(1)
      .filter(b => b.some(x => String(x).trim() !== ""))
      .map(b => Object.fromEntries(kepala.map((k, i) => [k, String(b[i] ?? "").trim()])));
  }

  /* Lajur wajib setiap tab. Jika tab tiada, Google pulangkan tab pertama: semakan ini menolaknya. */
  const WAJIB = { Tetapan: ["kunci", "nilai"], Slaid: ["id", "tajuk"], Butang: ["slaid", "nama", "pautan"], Juara: ["kelas"], eFile: ["bahagian", "item"] };

  async function ambilTab(sheetId, nama) {
    const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(nama)}&_=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(nama + " " + res.status);
    const teks = await res.text();
    if (/^\s*</.test(teks)) throw new Error(nama + " bukan CSV (Sheet belum dikongsi?)");
    const kepala = (barisCSV(teks)[0] || []).map(normKunci);
    const perlu = WAJIB[nama] || [];
    if (perlu.some(k => !kepala.includes(k))) throw new Error("Tab " + nama + " tiada atau tajuk lajur berubah");
    return parseCSV(teks);
  }

  async function ambilSemua(sheetId, sandaran) {
    const kunci = Object.keys(TAB);
    const hasil = await Promise.allSettled(kunci.map(k => ambilTab(sheetId, TAB[k])));
    if (hasil.every(h => h.status === "rejected")) throw hasil[0].reason;
    const data = {};
    kunci.forEach((k, i) => {
      data[k] = hasil[i].status === "fulfilled" ? hasil[i].value : (sandaran[k] || []);
      if (hasil[i].status === "rejected") console.warn("Tab gagal dibaca:", TAB[k], hasil[i].reason);
    });
    return data;
  }

  const ya = v => !/^(tidak|no|x|0|sorok)$/i.test(String(v || "").trim());
  const nombor = v => { const n = parseFloat(String(v).replace(",", ".")); return isNaN(n) ? 9999 : n; };

  function susun(mentah) {
    const t = {};
    (mentah.tetapan || []).forEach(r => { if (r.kunci) t[normKunci(r.kunci)] = r.nilai || ""; });
    const slaid = (mentah.slaid || []).filter(s => ya(s.papar) && (s.tajuk || s.id))
      .map((s, i) => ({ ...s, id: normKunci(s.id) || "slaid" + (i + 1) }))
      .sort((a, b) => nombor(a.susunan) - nombor(b.susunan));
    const butang = {};
    (mentah.butang || []).filter(b => ya(b.papar) && b.nama)
      .sort((a, b) => nombor(a.susunan) - nombor(b.susunan))
      .forEach(b => { const k = normKunci(b.slaid); (butang[k] = butang[k] || []).push(b); });
    const juara = (mentah.juara || []).filter(j => j.kelas)
      .sort((a, b) => nombor(a.kedudukan) - nombor(b.kedudukan));
    const efile = (mentah.efile || []).filter(e => ya(e.papar) && e.bahagian && e.item);
    return { tetapan: t, slaid, butang, juara, efile };
  }

  /* Papar data segera (salinan terakhir atau lalai), kemudian kemas kini dari Sheet. */
  async function muat(padam) {
    const lalai = window.DATA_LALAI || {};
    let simpan = null;
    try { simpan = JSON.parse(localStorage.getItem(CACHE) || "null"); } catch (e) {}
    const awal = (simpan && simpan.data) || lalai;
    padam(susun(awal), simpan ? "salinan" : "lalai");
    const id = (window.PORTAL_CONFIG || {}).sheetId;
    if (!id) return;
    try {
      const baru = await ambilSemua(id, awal);
      try { localStorage.setItem(CACHE, JSON.stringify({ t: Date.now(), data: baru })); } catch (e) {}
      if (JSON.stringify(baru) !== JSON.stringify(awal)) padam(susun(baru), "sheet");
    } catch (e) {
      console.warn("Panel Kawalan tidak dapat dibaca, guna salinan:", e);
    }
  }

  /* ---------- pembantu paparan ---------- */
  function urlSelamat(u) {
    u = String(u || "").trim();
    if (!u) return "";
    if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return ""; // javascript:, data: dan lain-lain ditolak
    return u; // pautan relatif
  }
  function urlGambar(u) {
    u = urlSelamat(u);
    const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]{20,})/);
    return m ? `https://lh3.googleusercontent.com/d/${m[1]}=w1000` : u;
  }
  const nampakGambar = v => /^https?:\/\//i.test(String(v || "").trim()) || /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(String(v || "").trim());
  function warna(v, lalai) { return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(v || "").trim()) ? v.trim() : lalai; }
  function el(tag, kelas, teks) {
    const e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks != null) e.textContent = teks;
    return e;
  }
  /* Ikon: emoji/teks, atau gambar jika nilai ialah link */
  function ikon(v, kelas) {
    if (nampakGambar(v)) {
      const i = el("img", kelas); i.src = urlGambar(v); i.alt = ""; i.loading = "lazy"; i.decoding = "async";
      i.referrerPolicy = "no-referrer";
      return i;
    }
    return el("span", kelas, v || "");
  }
  function pautan(a, href) {
    const u = urlSelamat(href);
    if (!u) { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); return a; }
    a.href = u;
    if (/^https?:/i.test(u) && !u.startsWith(location.origin)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  window.HubData = { muat, el, ikon, pautan, urlGambar, nampakGambar, warna, normKunci, parseCSV, susun };
})();
