// Ortak defter: kayıtlar bu sitenin GitHub deposunda, "veri" dalında durur.
//   defter.json      tarifler, notlar, favoriler
//   foto/….jpg       eklenen fotoğraflar
// Telefondaki kopya yalnızca internetsiz kullanım ve bekleyen değişiklikler içindir.
// Her kaydın bir zamanı vardır; iki telefon aynı şeyi değiştirirse son yazılan kalır.
const Defter = (() => {
  const AD = "firin-defteri", DAL = "veri";
  const h = /^([a-z0-9-]+)\.github\.io$/i.exec(location.hostname), p = location.pathname.split("/")[1];
  const yer = h ? { o: h[1], r: p && !p.endsWith(".html") ? p : h[0] } : null;
  const al = (k, v) => { try { return JSON.parse(localStorage.getItem(AD + k)) ?? v; } catch { return v; } };
  const koy = (k, v) => { try { v === null ? localStorage.removeItem(AD + k) : localStorage.setItem(AD + k, JSON.stringify(v)); return true; } catch { return false; } };

  let S = {};               // anahtar -> { z: zaman, d: değer ya da null }
  let R = al("-uzak", {});  // GitHub'daki kayıtların zamanları
  let durum = "", saat = null, isler = {};
  const kur = i => { isler = i; };
  const yukle = () => { S = al("-kayit", null) || {}; return Object.keys(S).length > 0; };
  const bekleyen = () => Object.keys(S).filter(k => S[k].z > 1 && S[k].z !== R[k]).length;

  // Ekrandaki değerleri kayıtlarla karşılaştır, değişenlere zaman ver
  const isle = duz => {
    const eski = { ...S };
    for (const k of new Set([...Object.keys(S), ...Object.keys(duz)])) {
      const y = duz[k] ?? null, e = S[k];
      if (e ? JSON.stringify(e.d) !== JSON.stringify(y) : y !== null) S[k] = { z: Math.max(Date.now(), (e?.z || 0) + 1), d: y };
    }
    if (!koy("-kayit", S)) { S = eski; return false; }
    return true;
  };

  const gh = async (yol, o = {}) => {
    const t = al("-gh", ""), c = await fetch(`https://api.github.com/repos/${yer.o}/${yer.r}${yol}`, { cache: "no-store", ...o, headers: { Accept: "application/vnd.github+json", ...(t ? { Authorization: "Bearer " + t } : {}), ...o.headers } });
    if (!c.ok && !o.sessiz?.includes(c.status)) throw Object.assign(new Error("GitHub " + c.status), { kod: c.status, yaz: !!o.method });
    return c;
  };
  const b64 = s => { let r = ""; for (const b of new TextEncoder().encode(s)) r += String.fromCharCode(b); return btoa(r); };
  const coz = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, "")), c => c.charCodeAt(0)));

  const uzakOku = async () => {
    const c = await gh(`/contents/defter.json?ref=${DAL}`, { sessiz: [404] });
    if (c.status === 404) return { sha: null, k: {} };
    const j = await c.json();
    const m = j.content ? coz(j.content) : coz((await (await gh("/git/blobs/" + j.sha)).json()).content);
    return { sha: j.sha, k: JSON.parse(m).kayitlar || {} };
  };
  const dalAc = async () => {
    if ((await gh(`/git/ref/heads/${DAL}`, { sessiz: [404] })).ok) return;
    const ana = (await (await gh("")).json()).default_branch, sha = (await (await gh(`/git/ref/heads/${ana}`)).json()).object.sha;
    await gh("/git/refs", { method: "POST", body: JSON.stringify({ ref: "refs/heads/" + DAL, sha }), sessiz: [422] });
  };

  /* fotoğraflar */
  const bellek = {}, kasa = () => caches.open("defter-foto"), adres = y => new URL("__" + y, location.href.split("#")[0]).href;
  const foto = yol => bellek[yol] ||= (async () => {
    let r; try { r = await (await kasa()).match(adres(yol)); } catch {}
    if (!r) { if (!yer) throw 0; r = await gh(`/contents/${yol}?ref=${DAL}`, { headers: { Accept: "application/vnd.github.raw+json" } }); const b = await r.blob(); r = new Response(b, { headers: { "Content-Type": "image/jpeg" } }); try { await (await kasa()).put(adres(yol), r.clone()); } catch {} }
    return URL.createObjectURL(await r.blob());
  })().catch(e => { delete bellek[yol]; throw e; });
  const yeniFoto = d => typeof d === "string" ? (d.startsWith("data:") ? d : "") : d?.foto?.startsWith("data:") ? d.foto : "";
  const fotoGonder = async () => {
    for (const k of Object.keys(S)) {
      const v = yeniFoto(S[k].d); if (!v || k.startsWith("n:")) continue;
      const yol = "foto/" + k.slice(2).toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36) + ".jpg", ic = v.split(",")[1];
      await gh("/contents/" + yol, { method: "PUT", body: JSON.stringify({ message: "Fotoğraf eklendi", branch: DAL, content: ic }) });
      try { await (await kasa()).put(adres(yol), new Response(Uint8Array.from(atob(ic), c => c.charCodeAt(0)), { headers: { "Content-Type": "image/jpeg" } })); } catch {}
      isler.topla();
      if (yeniFoto(S[k].d) === v) { S[k] = { z: S[k].z, d: typeof S[k].d === "string" ? yol : { ...S[k].d, foto: yol } }; koy("-kayit", S); isler.degisti(false); }
    }
  };

  const birlestir = uzak => {
    isler.topla(); let d = false;
    for (const [k, v] of Object.entries(uzak)) {
      if (!v || !(v.z > (S[k]?.z || 0))) continue;
      const t = v.d === null ? null : isler.temiz(k, v.d); if (t === undefined) continue;
      S[k] = { z: v.z, d: t }; d = true;
    }
    if (d) koy("-kayit", S);
    return d;
  };
  const soyle = s => { durum = s; isler.durum?.(); };
  const tur = async () => {
    for (let i = 0; ; i++) {
      const u = await uzakOku();
      if (birlestir(u.k)) isler.degisti(true);
      R = Object.fromEntries(Object.entries(u.k).map(([k, v]) => [k, v.z])); koy("-uzak", R);
      if (!bekleyen() || !al("-gh", "")) return;
      if (!u.sha) await dalAc();
      await fotoGonder();
      const g = JSON.parse(JSON.stringify(S)), y = { ...u.k, ...g };
      const c = await gh("/contents/defter.json", { method: "PUT", sessiz: [409, 422], body: JSON.stringify({ message: "Defter güncellendi", branch: DAL, content: b64(JSON.stringify({ kayitlar: y }, null, 1)), ...(u.sha ? { sha: u.sha } : {}) }) });
      if (c.ok) { R = Object.fromEntries(Object.entries(y).map(([k, v]) => [k, v.z])); koy("-uzak", R); if (!bekleyen()) return; }
      else if (i > 3) throw new Error("çakışma");
      else await new Promise(r => setTimeout(r, 400 + Math.random() * 900)); // başka telefon araya girdi, yeniden oku
    }
  };
  let calisan = null, tekrar = false;
  const esitle = () => {
    if (!yer) return Promise.resolve(false);
    clearTimeout(saat);
    if (calisan) { tekrar = true; return calisan; }
    soyle("suruyor");
    return calisan = tur().then(() => { soyle("tamam"); return true; }, e => { soyle(e.kod === 401 ? "gecersiz" : e.yaz && (e.kod === 403 || e.kod === 404) ? "izin" : "olmadi"); if (durum === "olmadi" && bekleyen()) sonra(30000); return false; })
      .finally(() => { calisan = null; if (tekrar) { tekrar = false; sonra(500); } });
  };
  const sonra = (ms = 2500) => { if (!yer) return; clearTimeout(saat); saat = setTimeout(esitle, ms); };
  addEventListener("online", () => esitle());
  document.addEventListener("visibilitychange", () => { if (!document.hidden || bekleyen()) esitle(); });

  // Yeni girilen anahtarı gerçek bir yazmayla sına
  const dene = async () => {
    if (calisan) await calisan;
    try { await dalAc(); const c = await gh(`/contents/anahtar-denemesi.txt?ref=${DAL}`, { sessiz: [404] }), sha = c.ok ? (await c.json()).sha : undefined;
      await gh("/contents/anahtar-denemesi.txt", { method: "PUT", body: JSON.stringify({ message: "Anahtar denendi", branch: DAL, content: b64(new Date().toISOString()), sha }) });
    } catch (e) { soyle(e.kod === 401 ? "gecersiz" : e.kod === 403 || e.kod === 404 ? "izin" : "olmadi"); return false; }
    return esitle();
  };
  const yazi = () => {
    const n = bekleyen(), b = n ? `${n} değişiklik GitHub’a gönderilmeyi bekliyor. ` : "";
    if (!yer) return "Bu bir önizleme. Kayıtlar, site GitHub’dan açıldığında GitHub’a gider.";
    if (durum === "gecersiz") return b + "GitHub anahtarı geçersiz ya da süresi dolmuş. Yenisini gir.";
    if (durum === "izin") return b + "Anahtarın bu depoya yazma izni yok.";
    if (!al("-gh", "")) return b + "Kaydedebilmek için bu telefona bir kez GitHub anahtarı gir.";
    if (durum === "suruyor") return "GitHub ile eşitleniyor…";
    if (durum === "olmadi") return b + "GitHub’a şu an ulaşılamıyor, bağlantı gelince yeniden denenecek.";
    return b || "Her şey GitHub’da kayıtlı.";
  };
  return { yer, kur, yukle, isle, esitle, dene, sonra, foto, yazi, bekleyen, kayit: () => S, tohum: s => { S = s; }, anahtarVar: () => !!al("-gh", ""), anahtarYaz: t => koy("-gh", t || null), durum: () => durum };
})();
