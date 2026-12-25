{
const $ = i => document.getElementById(i), m = $("m"), q = $("q");
const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const ANAHTAR = "firin-defteri";

/* ---------- kayıt ---------- */
let D = { fav: ["ekmek"], my: [], not: {}, foto: {}, son: {} };
const taslakAl = () => { try { return JSON.parse(localStorage.getItem(ANAHTAR + "-taslak")); } catch { return null; } };
const taslakYaz = t => { try { t ? localStorage.setItem(ANAHTAR + "-taslak", JSON.stringify(t)) : localStorage.removeItem(ANAHTAR + "-taslak"); } catch {} };
// D ekranda kullanılan hali; Defter ise GitHub'a giden kayıtlar: r: tarif, n: not, k: kategori fotoğrafı, f: favori
const duz = () => { const o = {}; D.my.forEach(r => o["r:" + r.id] = r); D.fav.forEach(i => o["f:" + i] = 1); for (const k in D.not) if (D.not[k]) o["n:" + k] = D.not[k]; for (const k in D.foto) o["k:" + k] = D.foto[k]; return o; };
const kur2 = () => { const S = Defter.kayit(), l = t => Object.keys(S).filter(k => k.startsWith(t) && S[k].d !== null), a = k => k.slice(2);
  D.my = l("r:").map(k => S[k].d).sort((x, y) => x.id < y.id ? 1 : -1); D.fav = l("f:").sort((x, y) => S[y].z - S[x].z).map(a);
  D.not = Object.fromEntries(l("n:").map(k => [a(k), S[k].d])); D.foto = Object.fromEntries(l("k:").map(k => [a(k), S[k].d])); };
const oku = () => {
  let e = {}; try { e = JSON.parse(localStorage.getItem(ANAHTAR) || "{}"); } catch {}
  D.son = e.son || {};
  if (!Defter.yukle()) { Defter.tohum({ "f:ekmek": { z: 1, d: 1 } }); if (e.my) { Object.assign(D, e); Defter.isle(duz()); } } // ilk sürümdeki kayıtları taşı
  kur2();
};
const sonYaz = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify({ son: D.son })); } catch {} };
const yaz = () => { if (!Defter.isle(duz())) { mesaj("Kaydedilemedi. Telefonda yer kalmamış olabilir."); return false; } Defter.sonra(); durumYaz(); return true; };
const durumYaz = () => { const d = $("durum"); if (d) d.textContent = Defter.yazi(); };
oku(); sonYaz();
addEventListener("storage", x => { if (x.key === ANAHTAR + "-kayit") { oku(); if (!m.querySelector("form")) ciz(false); } });
let tt; const mesaj = s => { $("toast").textContent = s; $("toast").hidden = false; clearTimeout(tt); tt = setTimeout(() => $("toast").hidden = true, 3200); };

/* ---------- biçim ---------- */
const num = (v, a, b) => { v = Math.round(+v); return v >= a && v <= b ? v : 0; };
const ar = (a, b) => !a ? (b ? "" + b : "") : !b || a === b ? "" + a : a + "–" + b;
const oku1 = o => ({ ad: o[0], kap: o[1], raf: o[2], mod: o[3], t: [o[4], o[5]], s: [o[6], o[7]], ...(o[8] || {}) });
const RIM = ["", "I", "II", "III"];
const derece = o => o.izgara ? "Kademe " + RIM[o.izgara] : o.t[0] || o.t[1] ? ar(...o.t) + " °C" : o.mod === "buz" ? "Kapalı" : "Yazmıyor";
const sure = o => o.s[0] || o.s[1] ? ar(...o.s) + (o.saat ? " saat" : " dk") : "";

/* ---------- semboller ---------- */
const FAN = '<g fill="currentColor"><ellipse cx="12" cy="8.6" rx="1.7" ry="2.3"/><ellipse cx="8.9" cy="13.9" rx="1.7" ry="2.3" transform="rotate(60 8.9 13.9)"/><ellipse cx="15.1" cy="13.9" rx="1.7" ry="2.3" transform="rotate(-60 15.1 13.9)"/></g>';
const SEM = {
  hizli: '<path d="M8 6c-2 3 2 4 0 7s1 3 0 5M12 6c-2 3 2 4 0 7s1 3 0 5M16 6c-2 3 2 4 0 7s1 3 0 5"/>',
  "3d": '<circle cx="12" cy="12" r="7"/>' + FAN,
  hassas: '<path d="M6.2 7.8a7.2 7.2 0 0 0 0 8.4M17.8 7.8a7.2 7.2 0 0 1 0 8.4M9.5 5.2a7.4 7.4 0 0 1 5 0M9.5 18.8a7.4 7.4 0 0 0 5 0"/>' + FAN,
  pizza: '<path d="M11 6.5a6 6 0 1 0 6.5 6.5H11zM14 5.5V10h4.5A5 5 0 0 0 14 5.5z"/>',
  alt: '<path d="M6 17.5h12"/>',
  izgara: '<path d="M6 6.5l1.5 2L9 6.5l1.5 2 1.5-2 1.5 2 1.5-2 1.5 2 1.5-2"/>',
  hava: '<path d="M6 5l1.5 1.8L9 5l1.5 1.8L12 5l1.5 1.8L15 5l1.5 1.8L18 5"/><g transform="translate(0 2.2)">' + FAN + "</g>",
  ustalt: '<path d="M6 6.5h12M6 17.5h12"/>',
  buz: '<path d="M9.5 8c-5 6-3.6 10 0 10s5-4 0-10zM16.5 5v6M14 6.5l5 3M19 6.5l-5 3"/>'
};
const sem = (k, b = 24, x = "") => `<svg ${x} width="${b}" height="${b}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3"/>${SEM[k] || ""}</svg>`;

/* ---------- fırın paneli ---------- */
const nokta = (a, r) => [100 + r * Math.sin(a * Math.PI / 180), 100 - r * Math.cos(a * Math.PI / 180)].map(v => +v.toFixed(1));
const dugme = a => { const [x, y] = nokta(a, 40), [z, w] = nokta(a, 22); return `<circle cx="100" cy="104" r="48" fill="#0002"/><circle cx="100" cy="100" r="47" fill="#a9a5a2"/><circle cx="100" cy="100" r="43" fill="#f7f6f4"/><path d="M${z} ${w}L${x} ${y}" stroke="#8c1236" stroke-width="5" stroke-linecap="round"/>`; };
const SIRA = ["", "hizli", "3d", "hassas", "pizza", "alt", "izgara", "hava", "ustalt", "buz"];
const dugmeMod = k => `<svg viewBox="0 0 200 200" role="img" aria-label="Fonksiyon düğmesi: ${ISITMA[k]}">` + dugme(SIRA.indexOf(k) * 36) + '<circle cx="100" cy="24" r="4" fill="none" stroke="#6b6163" stroke-width="2"/>' +
  SIRA.map((s, i) => { if (!s) return ""; const [x, y] = nokta(i * 36, 78), on = s === k, b = on ? 32 : 25; return (on ? `<circle cx="${x}" cy="${y}" r="21" fill="#ffd15c"/>` : "") + `<g color="${on ? "#2b0d17" : "#6b6163"}">${sem(s, b, `x="${x - b / 2}" y="${y - b / 2}"`)}</g>`; }).join("") + "</svg>";
const aci = t => t <= 50 ? 45 * t / 50 : 45 + (t - 50) * 1.1;
const dugmeIsi = o => {
  const a = o.izgara ? [0, 225, 255, 288][o.izgara] : o.t[0] || o.t[1] ? aci((o.t[0] + (o.t[1] || o.t[0])) / 2) : 0;
  let y = "";
  if (!o.izgara && o.t[0]) { const p = aci(o.t[0]) - 3, r = aci(o.t[1] || o.t[0]) + 3, [x1, y1] = nokta(p, 56), [x2, y2] = nokta(r, 56); y = `<path d="M${x1} ${y1}A56 56 0 0 1 ${x2} ${y2}" fill="none" stroke="#ffb400" stroke-width="10"/>`; }
  const et = o.izgara ? [["I", 225], ["II", 255], ["III", 288]] : [50, 100, 150, 200, 250].map(t => [t, aci(t)]);
  return `<svg viewBox="0 0 200 200" role="img" aria-label="Sıcaklık düğmesi: ${derece(o)}">` + y + dugme(a) + '<circle cx="100" cy="24" r="4" fill="#6b6163"/>' + et.map(([t, g]) => { const [x, z] = nokta(g, 80), on = o.izgara && RIM[o.izgara] === t; return (on ? `<circle cx="${x}" cy="${z}" r="17" fill="#ffd15c"/>` : "") + `<text x="${x}" y="${z + 6}" text-anchor="middle" font-size="17" font-weight="${on ? 700 : 500}" fill="#3a3032">${t}</text>`; }).join("") + "</svg>";
};
const kabin = raf => {
  const y = r => r ? 122 - (r - 1) * 24 : 141;
  return `<svg viewBox="0 0 340 152" role="img" aria-label="${rafYaz(raf)}"><path d="M40 6h260v140H40z" fill="#4a3a3c" stroke="#75666a" stroke-width="2"/>` +
    [5, 4, 3, 2, 1].map(r => { const on = raf.includes(r); return `<path d="M40 ${y(r)}h260" stroke="#7d6d71" stroke-width="2"/><text x="22" y="${y(r) + 6}" text-anchor="middle" font-size="17" font-weight="600" fill="${on ? "#ffd15c" : "#9d8d91"}">${r}</text>` + (on ? `<path d="M58 ${y(r) - 11}h224l-8 12H66z" fill="#ffd15c"/>` : ""); }).join("") +
    (raf.includes(0) ? [90, 150, 210].map(x => `<path d="M${x} 122h40l-4 23h-32z" fill="#ffd15c"/>`).join("") : "") + "</svg>";
};
const rafYaz = r => r.includes(0) ? "Fırın tabanı" : r.length ? [...r].sort().map(x => x + ".").join(" ve ").replace(/ ve (?=.* ve )/g, ", ") + " raf" : "";
// Kitapçık yemekleri için ön ısıtma: [süre kutusunun altındaki kısa not, listedeki uzun hali]
const isitma = y => { const o = y.o; return y.k === "diger" ? ["", ""] : !o.on ? ["Soğuk fırına koy, süre hemen başlar", "Yok. Yemeği soğuk fırına koy, süre koyunca başlar."]
  : o.on === "var" ? ["Önce fırını ısıt, süre koyunca başlar", "Gerekli. Ekrandaki sıcaklık sembolü ilk kez sönünce yemeği koy. Süre koyunca başlar."]
  : [`Önce ${o.on} ısıt, süre koyunca başlar`, `Önce ${o.on} ısıt. Süre yemeği koyunca başlar.`]; };
const panel = (o, alt = "") => `<div class="panel"><div class="kn"><div>${dugmeMod(o.mod)}<b>${ISITMA[o.mod]}</b></div><div>${dugmeIsi(o)}<b class="${o.t[0] || o.t[1] || o.izgara ? "c" : ""}">${derece(o)}</b></div></div>` +
  (sure(o) ? `<div class="led">${sure(o)}</div>` + (alt ? `<p class="alt">${e(alt)}</p>` : "") : "") + (o.raf.length ? `<div class="cav">${kabin(o.raf)}</div>` : "") + "</div>";
const bilgi = (o, on = o.on ? (o.on === "var" ? "Gerekli" : o.on) : "Belirtilmemiş") => "<dl>" + [["Raf", rafYaz(o.raf)], ["Kap", o.kap], ["Ön ısıtma", on], ["Not", o.not]].filter(x => x[1]).map(x => `<dt>${x[0]}</dt><dd>${e(x[1])}</dd>`).join("") + "</dl>";

/* ---------- fotoğraflar ---------- */
const cerceve = (f, ic = "") => f.startsWith("data:") ? `<span class="pic"><img src="${e(f)}" alt=""></span>` : `<span class="pic" data-yol="${e(f)}">${ic}</span>`;
const resim = k => D.foto[k] ? cerceve(D.foto[k], CIZIM[k]) : `<span class="pic" data-k="${k}">${CIZIM[k]}</span>`;
const yok = new Set();
// Sitede foto-<kategori>.jpg varsa çizimin yerine onu göster
const fotoBak = () => { m.querySelectorAll(".pic[data-yol]").forEach(p => Defter.foto(p.dataset.yol).then(u => { const i = new Image(); i.alt = ""; i.src = u; p.replaceChildren(i); }, () => {}));
  m.querySelectorAll(".pic[data-k]").forEach(p => { const k = p.dataset.k; if (yok.has(k)) return; const i = new Image(); i.alt = ""; i.onload = () => p.replaceChildren(i); i.onerror = () => yok.add(k); i.src = "foto-" + k + ".jpg"; }); };
const kucult = async f => {
  const u = URL.createObjectURL(f), i = new Image(); i.src = u;
  try { await i.decode(); } finally { URL.revokeObjectURL(u); }
  const o = Math.min(1, 640 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement("canvas");
  c.width = i.naturalWidth * o; c.height = i.naturalHeight * o; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", .78);
};

/* ---------- arama ---------- */
const sade = s => String(s).toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const uzak = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
// 0 en iyi; -1 eşleşmedi. Yazım hatası toleransı yalnızca doğrudan sonuç yoksa açılır.
let hata = false;
const kel = (t, ws) => {
  if (ws.includes(t)) return 0;
  if (ws.some(w => w.startsWith(t))) return 1;
  const y = { k: "g", p: "b", t: "d" }[t.at(-1)]; // börek / böreği, kebap / kebabı
  if (y && t.length > 3 && ws.some(w => w.startsWith(t.slice(0, -1) + y))) return 1;
  if (t.length > 3 && ws.some(w => w.length > 3 && t.startsWith(w.slice(0, -1)) && t.length - w.length < 4)) return 2; // böreği / börek
  if (hata && t.length > 3) { const h = t.length > 6 ? 2 : 1; if (ws.some(w => w.length > 3 && (uzak(t, w) <= h || uzak(t, w.slice(0, t.length)) <= 1))) return 3; }
  return -1;
};
const DUR = new Set(["firinda", "tarifi", "tarif", "evde", "ev", "yapimi", "usulu", "nasil", "yapilir", "icin", "ve", "ile"]);
const puan = (ts, ad, ara, hepsi) => {
  const A = sade(ad).split(" "), B = sade(ara || "").split(" "); let s = 0, n = 0;
  for (const t of ts) { const a = kel(t, A), b = kel(t, B); if (a < 0 && b < 0) { if (hepsi) return -1; s += 20; continue; } n++; s += a < 0 ? b + .8 : b < 0 ? a : Math.min(a, b + .8); }
  return n ? s + (A[0].startsWith(ts[0]) ? 0 : 1) + A.length * .1 : -1;
};
const sirala = (l, f) => l.map(x => [f(x), x]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).map(x => x[1]);

/* ---------- listeler ---------- */
const ILK = y => oku1(y.o[D.son[y.id] ?? y.v ?? 0] || y.o[0]);
const satir = (h, ad, alt, o) => `<li><a href="#${h}">${sem(o.mod, 34)}<span><b>${e(ad)}</b><small>${e(alt)}</small></span><span class="n">${derece(o)}<small>${sure(o)}</small></span></a></li>`;
const ySatir = y => { const o = ILK(y); return satir("y-" + y.id, y.ad, (y.o.length > 1 ? o.ad + ", " : "") + ISITMA[o.mod], o); };
const rSatir = r => satir("r-" + r.id, r.ad, "Tarifim, " + ISITMA[r.mod], r);
const ul = s => `<ul class="ls">${s}</ul>`;

const ev = () => {
  const f = D.fav.map(id => { const y = YEMEK.find(y => y.id === id), r = D.my.find(r => r.id === id); return y ? ["y-" + id, y.ad, ILK(y)] : r ? ["r-" + id, r.ad, r] : 0; }).filter(Boolean);
  return (f.length ? `<h2>Sık yaptıklarım</h2><div class="fav">${f.map(([h, a, o]) => `<a href="#${h}"><b>${e(a)}</b><span>${sem(o.mod, 22)}${derece(o)}</span><span>${sure(o)}</span></a>`).join("")}</div>` : "") +
    `<h2>Kategoriler</h2><div class="kat">${KATEGORI.map(([k, a]) => `<a href="#k-${k}">${resim(k)}${a}</a>`).join("")}</div>` +
    `<h2>Tariflerim</h2>${D.my.length ? ul(D.my.map(rSatir).join("")) : '<p class="soft" style="margin-top:0">İnternette bulduğun tarifleri ayarları ve linkiyle buraya kaydedebilirsin.</p>'}<p><a class="btn" href="#ekle">Tarif ekle</a></p>` +
    `<footer><p id="durum" role="status" style="margin-top:0">${e(Defter.yazi())}</p><div class="row"><button class="btn" id="kur" ${kurma ? "" : "hidden"}>Ana ekrana ekle</button>${Defter.yer ? `<a class="btn b" href="#anahtar">${Defter.anahtarVar() ? "GitHub anahtarını değiştir" : "GitHub anahtarını gir"}</a>` : ""}</div></footer>`;
};
const anahtarSayfa = () => `<form id="af" autocomplete="off"><h2>GitHub anahtarı</h2><p style="margin:0">Anahtar girilen telefon ortak deftere yazabilir. Her telefonda bir kez girmek yeterli. Anahtarı siteye yükleme, kimseyle açık bir yerde paylaşma.</p><div class="f"><label for="gt">Anahtar</label><input id="gt" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…" required></div><div class="row"><button class="btn">Kaydet ve dene</button>${Defter.anahtarVar() ? '<button type="button" class="btn b" id="akaldir">Bu telefondan kaldır</button>' : ""}</div><p id="durum" role="status" class="soft" style="margin:0"></p></form>`;
const katSayfa = k => {
  const K = KATEGORI.find(x => x[0] === k); if (!K) return ev();
  const r = D.my.filter(r => r.kat === k);
  return `<div class="kapak">${resim(k)}<label>Fotoğrafı değiştir<input type="file" accept="image/*" data-foto="${k}"></label></div><h2>${K[1]}</h2>` +
    ul(r.map(rSatir).join("") + YEMEK.filter(y => y.k === k).map(ySatir).join("")) + (D.foto[k] ? `<p><button class="btn b" data-fotosil="${k}">İlk resme dön</button></p>` : "");
};
const yildiz = id => `<button class="ic star" data-fav="${e(id)}" aria-pressed="${D.fav.includes(id)}" aria-label="Sık yaptıklarıma ekle"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17.1l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/></svg></button>`;
const yemekSayfa = id => {
  const y = YEMEK.find(y => y.id === id); if (!y) return ev();
  const i = y.o[D.son[id] ?? y.v ?? 0] ? D.son[id] ?? y.v ?? 0 : 0, o = oku1(y.o[i]), isi = isitma({ k: y.k, o });
  const ben = YEMEK.filter(x => x.k === y.k && x.id !== id);
  return `<div class="bas"><h2>${e(y.ad)}</h2>${yildiz(id)}</div>` +
    (y.o.length > 1 ? `<div class="seg">${y.o.map((v, j) => `<button data-sec="${id},${j}" aria-pressed="${i === j}">${v[0]}</button>`).join("")}</div>` : "") +
    panel(o, isi[0]) + bilgi(o, isi[1]) +
    `<p class="f" style="margin:22px 0"><label for="not">Benim notum</label><textarea id="not" data-not="${id}" placeholder="Örneğin: 190 derecede 30 dakika yetti">${e(D.not[id])}</textarea></p>` +
    `<button class="btn b" data-temel="${id},${i}">Bu ayarla yeni tarif kaydet</button>` +
    `<h2>${KATEGORI.find(k => k[0] === y.k)[1]}: diğerleri</h2>` + ul(ben.map(ySatir).join(""));
};
const guvenliLink = l => /^https?:\/\/[^\s"<>]+$/i.test(l || "") ? l : "";
const cevrim = o => { const f = o.mod === "ustalt" ? -20 : o.mod === "3d" ? 20 : 0; return !f || !o.t[0] ? null : { mod: f < 0 ? "3d" : "ustalt", t: o.t.map(x => x ? Math.max(50, Math.min(275, x + f)) : 0) }; };
const tarifGovde = r => { const c = cevrim(r); return (r.foto ? `<div class="kapak" style="margin-top:0;height:210px">${cerceve(r.foto)}</div>` : "") + `<div class="bas"><h2>${e(r.ad)}</h2>${r.id ? yildiz(r.id) : ""}</div>` + panel(r) + bilgi({ ...r, not: "" }) +
  (c ? `<p class="soft">${ISITMA[c.mod]} kullanırsan yaklaşık ${ar(...c.t)} °C ile başla.</p>` : "") +
  (r.not ? `<h2>Notlar</h2><p style="white-space:pre-wrap;overflow-wrap:anywhere;margin:0">${e(r.not)}</p>` : "") +
  (guvenliLink(r.link) ? `<p><a class="btn b" href="${e(r.link)}" target="_blank" rel="noopener noreferrer">Tarifin linkini aç</a></p>` : ""); };
const tarifSayfa = id => { const r = D.my.find(r => r.id === id); return r ? tarifGovde(r) + `<div class="row" style="margin-top:24px"><button class="btn" data-paylas="${e(id)}">Paylaş</button><a class="btn b" href="#duzenle-${e(id)}">Düzenle</a><button class="btn b" data-sil="${e(id)}">Sil</button></div>` : ev(); };

/* ---------- tarif formu ---------- */
let F = null, formFoto = "";
const bos = () => ({ ad: "", link: "", kat: "kek", mod: "ustalt", t: [180, 0], s: [0, 0], raf: [2], kap: "", on: "", not: "", izgara: 0 });
const form = (r, bas) => { formFoto = r.foto || ""; return `<form id="tf" autocomplete="off"><h2>${bas}</h2>
<div class="f"><label for="ad">Tarifin adı</label><input id="ad" required maxlength="80" value="${e(r.ad)}"></div>
<div class="f"><label for="link">Tarifin linki</label><input id="link" type="url" inputmode="url" maxlength="500" placeholder="https://" value="${e(r.link)}"></div>
<fieldset class="f"><legend>Isıtma türü</legend><div class="mods">${["ustalt", "3d", "hassas", "pizza", "hava", "izgara", "alt"].map(k => `<label class="chk"><input type="radio" name="mod" value="${k}" ${r.mod === k ? "checked" : ""}>${sem(k, 28)}${ISITMA[k]}</label>`).join("")}</div></fieldset>
<div class="f" id="isi"><label for="t1">Sıcaklık (°C)</label><div class="two"><input id="t1" type="number" inputmode="numeric" min="50" max="275" value="${r.t[0] || ""}" aria-label="Sıcaklık, en az"><input id="t2" type="number" inputmode="numeric" min="50" max="275" placeholder="en çok" value="${r.t[1] && r.t[1] !== r.t[0] ? r.t[1] : ""}" aria-label="Sıcaklık, en çok"></div><button type="button" class="btn b" id="cev"></button></div>
<div class="f" id="kad"><label for="ig">Izgara kademesi</label><select id="ig">${["I, zayıf", "II, orta", "III, güçlü"].map((a, i) => `<option value="${i + 1}" ${(r.izgara || 3) === i + 1 ? "selected" : ""}>${a}</option>`).join("")}</select></div>
<div class="f"><label for="s1">Süre (dakika)</label><div class="two"><input id="s1" type="number" inputmode="numeric" min="1" max="1440" value="${r.s[0] || ""}" aria-label="Süre, en az"><input id="s2" type="number" inputmode="numeric" min="1" max="1440" placeholder="en çok" value="${r.s[1] && r.s[1] !== r.s[0] ? r.s[1] : ""}" aria-label="Süre, en çok"></div></div>
<fieldset class="f"><legend>Raf (1 en alt)</legend><div class="row">${[1, 2, 3, 4, 5].map(i => `<label class="chk" style="min-width:50px;justify-content:center"><input type="checkbox" name="raf" value="${i}" ${r.raf.includes(i) ? "checked" : ""}>${i}</label>`).join("")}</div></fieldset>
<div class="f"><label for="kap">Kap</label><input id="kap" maxlength="80" value="${e(r.kap)}"></div>
<div class="f"><label for="on">Ön ısıtma</label><input id="on" maxlength="60" placeholder="Örneğin: 10 dakika" value="${e(r.on === "var" ? "Gerekli" : r.on)}"></div>
<div class="f"><label for="kat">Kategori</label><select id="kat">${KATEGORI.map(k => `<option value="${k[0]}" ${r.kat === k[0] ? "selected" : ""}>${k[1]}</option>`).join("")}</select></div>
<div class="f"><label for="nt">Notlar</label><textarea id="nt" maxlength="4000">${e(r.not)}</textarea></div>
<div class="row"><label class="btn b"><span id="fy">${formFoto ? "Fotoğrafı değiştir" : "Fotoğraf ekle"}</span><input type="file" accept="image/*" id="ff"></label><button class="btn">Kaydet</button></div></form>`; };
const formOku = () => { const f = $("tf"), mod = f.elements.mod.value, a = (x, y, l, u) => { const p = num($(x).value, l, u), r = num($(y).value, l, u); return p && r ? [Math.min(p, r), Math.max(p, r)] : [p || r, p || r]; };
  return { id: F?.id, ad: $("ad").value.trim(), link: $("link").value.trim(), kat: $("kat").value, mod, t: mod === "izgara" ? [0, 0] : a("t1", "t2", 50, 275), izgara: mod === "izgara" ? +$("ig").value : 0, s: a("s1", "s2", 1, 1440), raf: [...f.querySelectorAll("[name=raf]:checked")].map(x => +x.value), kap: $("kap").value.trim(), on: $("on").value.trim(), not: $("nt").value.trim(), foto: formFoto }; };
const formAyar = () => { if (!$("tf")) return; const r = formOku(), c = cevrim(r); $("isi").hidden = r.mod === "izgara"; $("kad").hidden = r.mod !== "izgara"; $("cev").hidden = !c; if (c) $("cev").textContent = `${ISITMA[c.mod]} ayarına çevir (${ar(...c.t)} °C)`; };

// Dışarıdan gelen tarifi (link, yedek) temizle
const temiz = r => { if (!r || typeof r !== "object" || !String(r.ad || "").trim()) return null; const cift = (x, a, b) => [0, 1].map(i => num(x?.[i], a, b)), s = (x, n) => String(x ?? "").slice(0, n);
  const mod = Object.hasOwn(ISITMA, r.mod) ? r.mod : "ustalt";
  return { ad: s(r.ad, 80), link: guvenliLink(s(r.link, 500)), kat: KATEGORI.some(k => k[0] === r.kat) ? r.kat : "kek", mod, t: cift(r.t, 50, 275), izgara: mod === "izgara" ? num(r.izgara, 1, 3) || 3 : 0, s: cift(r.s, 1, 1440), raf: (Array.isArray(r.raf) ? r.raf : []).map(x => num(x, 1, 5)).filter(Boolean).slice(0, 5), kap: s(r.kap, 80), on: s(r.on, 60), not: s(r.not, 4000), foto: fotoMu(r.foto) }; };
const fotoMu = f => typeof f === "string" && /^(data:image\/jpeg;base64,[A-Za-z0-9+/=]+|foto\/[a-z0-9-]+\.jpg)$/.test(f) ? f : "";
const yeniId = () => "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const kodla = r => { const { foto, id, ...x } = r; return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(x)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const coz = s => { try { return temiz(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))))); } catch { return null; } };

/* ---------- arama sayfası ---------- */
const araSayfa = s => {
  let ts = sade(s).split(" ").filter(Boolean); const az = ts.filter(t => !DUR.has(t)); if (az.length) ts = az; if (!ts.length) return ev();
  hata = false;
  if (![[D.my, r => [r.ad, r.not]], [YEMEK, y => [y.ad, y.ara]], [BENZER, b => b]].some(([l, f]) => l.some(x => { const [a, c] = f(x); return puan(ts, a, c, true) >= 0; }))) hata = true;
  const my = sirala(D.my, r => puan(ts, r.ad, r.not, true)), y = sirala(YEMEK, y => puan(ts, y.ad, y.ara, true));
  const b = sirala(BENZER, b => puan(ts, b[0], b[1], true)).slice(0, 2);
  const ekle = `<p style="margin-top:22px"><a class="btn b" href="#ekle" data-ad="${e(s.trim())}">“${e(s.trim())}” için kendi tarifini ekle</a></p>`;
  let h = my.length ? "<h2>Tariflerim</h2>" + ul(my.map(rSatir).join("")) : "";
  const oneri = b.map(x => `<div class="oneri"><b>${e(x[0])}</b> kitapçıkta yok. En yakın ayar:${ul(x[2].map(i => ySatir(YEMEK.find(y => y.id === i))).join(""))}</div>`).join("");
  if (y.length) h += (b.length && puan(ts, b[0][0], b[0][1], true) < puan(ts, y[0].ad, y[0].ara, true) ? oneri + "<h2>Kitapçıktan</h2>" : "<h2>Kitapçıktan</h2>") + ul(y.map(ySatir).join(""));
  else if (oneri) h += oneri;
  else {
    const z = sirala(YEMEK, y => puan(ts, y.ad, y.ara, false)).slice(0, 6);
    h += z.length ? `<h2>Tam karşılığı yok, benzerleri</h2>` + ul(z.map(ySatir).join("")) : `<h2>Kitapçıkta bulamadım</h2><p class="soft">En yakın kategoriye bakıp oradaki ayarları karşılaştırabilirsin.</p><div class="kat">${KATEGORI.map(([k, a]) => `<a href="#k-${k}">${resim(k)}${a}</a>`).join("")}</div>`;
  }
  return h + ekle;
};

/* ---------- yönlendirme ---------- */
let kurma = null, gelen = null, derin = 0;
const hash = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ""; } };
const ciz = (kay = true) => {
  const h = hash(), s = q.value; let anaSayfa = false; $("sil").hidden = !s;
  if (s.trim()) m.innerHTML = araSayfa(s);
  else if (h.startsWith("k-")) m.innerHTML = katSayfa(h.slice(2));
  else if (h.startsWith("y-")) m.innerHTML = yemekSayfa(h.slice(2));
  else if (h.startsWith("r-")) m.innerHTML = tarifSayfa(h.slice(2));
  else if (h === "ekle") { const t = taslakAl(); if (!F && t && !t.id) F = t; F = Object.assign(bos(), F, { id: undefined }); m.innerHTML = form(F, "Yeni tarif"); formAyar(); }
  else if (h.startsWith("duzenle-") && D.my.some(r => r.id === h.slice(8))) { const t = taslakAl(), r = D.my.find(r => r.id === h.slice(8)); F = Object.assign(bos(), t?.id === r.id ? t : r); m.innerHTML = form(F, "Tarifi düzenle"); formAyar(); }
  else if (h === "anahtar" && Defter.yer) m.innerHTML = anahtarSayfa();
  else if (h.startsWith("t-")) { gelen = coz(h.slice(2)); m.innerHTML = gelen ? tarifGovde(gelen) + '<p><button class="btn" id="al">Tariflerime ekle</button></p>' : "<h2>Bu tarif linki eksik ya da bozuk</h2><p>Gönderenden linki yeniden paylaşmasını iste.</p>"; }
  else { m.innerHTML = ev(); anaSayfa = true; }
  document.body.classList.toggle("home", anaSayfa || !!s.trim());
  fotoBak(); if (kay) scrollTo(0, 0);
};
const git = h => { q.value = ""; if (hash() === h) ciz(); else location.hash = h; };
addEventListener("hashchange", () => { q.value = ""; if (!["ekle"].includes(hash()) && !hash().startsWith("duzenle-")) F = null; ciz(); });
q.addEventListener("input", () => ciz());
q.addEventListener("keydown", x => { if (x.key === "Enter") q.blur(); });
$("sil").onclick = () => { q.value = ""; ciz(); q.focus(); };
$("geri").onclick = () => { if (derin > 0) { derin -= 2; history.back(); } else git(""); };
addEventListener("hashchange", () => derin++);

const kopyala = async s => { try { await navigator.clipboard.writeText(s); mesaj("Link kopyalandı"); } catch { mesaj("Link paylaşılamadı"); } };
m.addEventListener("click", async x => {
  const b = x.target.closest("button,a"); if (!b) return; const d = b.dataset;
  if (b.tagName === "A") { const h = b.getAttribute("href"); if (h[0] === "#") { if (d.ad) { taslakYaz(null); F = { ad: d.ad }; } if (q.value) { x.preventDefault(); git(h.slice(1)); } } return; }
  if (d.fav) { D.fav = D.fav.includes(d.fav) ? D.fav.filter(i => i !== d.fav) : [d.fav, ...D.fav]; yaz(); b.setAttribute("aria-pressed", D.fav.includes(d.fav)); mesaj(D.fav.includes(d.fav) ? "Ana sayfaya eklendi" : "Ana sayfadan çıkarıldı"); }
  else if (d.sec) { const [i, j] = d.sec.split(","); D.son[i] = +j; sonYaz(); ciz(false); m.querySelector(`[data-sec="${d.sec}"]`)?.focus({ preventScroll: true }); }
  else if (d.temel) { const [i, j] = d.temel.split(","), y = YEMEK.find(y => y.id === i), o = oku1(y.o[j]); taslakYaz(null); F = { ...o, ad: "", kat: y.k, mod: o.mod === "buz" ? "3d" : o.mod, s: o.saat ? o.s.map(v => v * 60) : o.s, raf: o.raf.filter(Boolean), not: D.not[i] || "" }; delete F.saat; git("ekle"); }
  else if (d.sil) { if (b.textContent === "Sil") { b.textContent = "Silinsin mi? Evet"; return; } D.my = D.my.filter(r => r.id !== d.sil); D.fav = D.fav.filter(i => i !== d.sil); yaz(); history.replaceState(null, "", "#"); ciz(); mesaj("Tarif silindi"); }
  else if (d.fotosil) { delete D.foto[d.fotosil]; yaz(); ciz(); }
  else if (d.paylas) { const r = D.my.find(r => r.id === d.paylas), url = location.origin + location.pathname + "#t-" + kodla(r); if (navigator.share) { try { await navigator.share({ title: r.ad, text: r.ad, url }); } catch (er) { if (er.name !== "AbortError") kopyala(url); } } else kopyala(url); }
  else if (b.id === "cev") { const c = cevrim(formOku()); if (!c) return; $("t1").value = c.t[0]; $("t2").value = c.t[1] !== c.t[0] ? c.t[1] : ""; $("tf").elements.mod.value = c.mod; formAyar(); taslakYaz(formOku()); }
  else if (b.id === "al") { const r = { ...gelen, id: yeniId() }; D.my.unshift(r); if (yaz()) { history.replaceState(null, "", "#r-" + r.id); ciz(); mesaj("Tariflerine eklendi"); } }
  else if (b.id === "kur") { kurma?.prompt(); kurma = null; b.hidden = true; }
  else if (b.id === "akaldir") { Defter.anahtarYaz(""); git(""); mesaj("Anahtar bu telefondan kaldırıldı"); }
});
let nt; m.addEventListener("input", x => {
  if (x.target.dataset.not) { D.not[x.target.dataset.not] = x.target.value; clearTimeout(nt); nt = setTimeout(yaz, 250); }
  else if (x.target.closest("#tf") && x.target.type !== "file") { formAyar(); taslakYaz(formOku()); }
});
m.addEventListener("change", async x => {
  const t = x.target, f = t.files?.[0]; if (!f) return;
  let r; try { r = await kucult(f); } catch { mesaj("Bu fotoğraf açılamadı"); return; }
  if (t.dataset.foto) { const k = t.dataset.foto, es = D.foto[k]; D.foto[k] = r; if (yaz()) ciz(); else { es ? D.foto[k] = es : delete D.foto[k]; } }
  else if (t.id === "ff") { formFoto = r; $("fy").textContent = "Fotoğraf eklendi, değiştir"; taslakYaz(formOku()); }
});
m.addEventListener("submit", async x => {
  x.preventDefault();
  if (x.target.id === "af") {
    const t = $("gt").value.trim(); if (!/^[A-Za-z0-9_]{20,}$/.test(t)) { $("durum").textContent = "Bu bir GitHub anahtarına benzemiyor."; return; }
    Defter.anahtarYaz(t); const v = await Defter.dene();
    if (v) { git(""); mesaj("Anahtar çalışıyor, defter bağlı"); } else { durumYaz(); if (["gecersiz", "izin"].includes(Defter.durum())) Defter.anahtarYaz(""); }
    return;
  }
  const r = formOku(); if (!r.ad) return $("ad").focus();
  if (r.link && !/^https?:/i.test(r.link)) r.link = "https://" + r.link; r.link = guvenliLink(r.link);
  const i = D.my.findIndex(a => a.id === r.id), es = [...D.my]; if (i < 0) { r.id = yeniId(); D.my.unshift(r); } else D.my[i] = r;
  if (!yaz()) { D.my = es; return; }
  taslakYaz(null); F = null; history.replaceState(null, "", "#r-" + r.id); ciz(); mesaj(Defter.yer && !Defter.anahtarVar() ? "Kaydedildi. GitHub’a gitmesi için ana sayfadan anahtarı gir." : "Kaydedildi");
});
addEventListener("pagehide", () => { clearTimeout(nt); if (m.querySelector("[data-not]")) yaz(); });
addEventListener("beforeinstallprompt", x => { x.preventDefault(); kurma = x; const b = $("kur"); if (b) b.hidden = false; });
Defter.kur({
  topla: () => Defter.isle(duz()),
  degisti: ekran => { const n = m.querySelector("#not"); kur2(); if (ekran && !m.querySelector("form") && !(n && n === document.activeElement)) ciz(false); },
  durum: durumYaz,
  // GitHub'dan gelen kaydı denetle; undefined = tanınmadı
  temiz: (k, d) => { const i = k.slice(2), t = k.slice(0, 2);
    if (t === "r:") { const r = temiz(d); return r && /^t[a-z0-9]+$/.test(i) ? { ...r, id: i } : undefined; }
    if (t === "f:") return /^[a-z0-9-]+$/.test(i) ? 1 : undefined;
    if (t === "n:") return YEMEK.some(y => y.id === i) && typeof d === "string" ? d.slice(0, 4000) : undefined;
    if (t === "k:") return KATEGORI.some(x => x[0] === i) && fotoMu(d) ? d : undefined; }
});
ciz(); Defter.esitle();
try { if (/github\.io$|^localhost$/.test(location.hostname)) navigator.serviceWorker?.register("sw.js"); } catch {}
}
