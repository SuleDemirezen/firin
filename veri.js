// Fırın ayarları. Her satır kitapçıktaki tablolardan alındı.
// Ölçü satırı: [etiket, kap, raflar, ısıtma, °C en az, °C en çok, süre en az, süre en çok, ek bilgiler]
// Ek bilgiler: on = ön ısıtma, not = kısa not, izgara = ızgara kademesi, saat = süre saat cinsinden

const ISITMA = {
  hizli:  "Hızlı ısıtma",
  "3d":   "3D sıcak hava",
  hassas: "Hassas sıcak hava",
  pizza:  "Pizza fonksiyonu",
  alt:    "Alttan ısıtma",
  izgara: "Izgara, geniş yüzey",
  hava:   "Sıcak hava dolaşımlı ızgara",
  ustalt: "Üst/alt ısıtma",
  buz:    "Buz çözme"
};

const KATEGORI = [
  ["kek", "Kek ve muffin"], ["borek", "Börek ve poğaça"], ["kurabiye", "Kurabiye"],
  ["ekmek", "Ekmek ve pide"], ["pizza", "Pizza ve kiş"], ["tatli", "Tatlı ve tart"],
  ["firin", "Fırın yemekleri"], ["tavuk", "Tavuk ve hindi"], ["et", "Et ve köfte"],
  ["balik", "Balık"], ["sebze", "Sebze ve patates"], ["diger", "Yoğurt, maya, kurutma"]
];

const UT = "Üniversal tava", FT = "Fırın tepsisi", TEL = "Tel ızgara", CAM = "Isıya dayanıklı cam fırın kabı";
const TEPSI2 = "Fırın tepsisi + üniversal tava", TEPSI3 = "2 fırın tepsisi + üniversal tava";
const ORTA = "Kabı tel ızgaranın ortasına koyun.";
const TAVA1 = "Üniversal tavayı 1. rafa sürün.";

const YEMEK = [
  // Kek ve muffin
  { id: "kek", k: "kek", ad: "Kek", ara: "sade kek limonlu portakalli havuclu mermer kakaolu yogurtlu baton", o: [
    ["1 kat", "Ortası delikli derin kek kalıbı", [2], "3d", 160, 180, 60, 70, { not: ORTA }],
    ["2 kat", "Delikli / baton kek kalıbı", [3, 1], "3d", 140, 160, 60, 80, { not: ORTA }]] },
  { id: "pandispanya", k: "kek", ad: "Pandispanya", ara: "yas pasta tabani pasta keki", o: [
    ["3 yumurta", "Kelepçeli kek kalıbı Ø 26 cm", [2], "hassas", 170, 170, 30, 40, { not: ORTA }],
    ["6 yumurta", "Kelepçeli kek kalıbı Ø 28 cm", [2], "hassas", 160, 170, 35, 45, { not: ORTA }]] },
  { id: "rulo", k: "kek", ad: "Rulo pasta pandispanyası", ara: "rulo kek", o: [
    ["1 tepsi", UT, [2], "ustalt", 170, 190, 15, 25, { on: "10 dakika" }]] },
  { id: "meyveli-kek", k: "kek", ad: "Meyveli kek", ara: "elmali kek visneli", o: [
    ["1 kat", "Kelepçeli kek kalıbı Ø 26 cm", [2], "ustalt", 160, 180, 50, 60, { not: ORTA }]] },
  { id: "muffin", k: "kek", ad: "Muffin", ara: "cupcake kap kek", o: [
    ["1 tepsi", "Muffin tepsisi", [2], "ustalt", 170, 190, 20, 40],
    ["2 tepsi", "Muffin tepsileri", [3, 1], "3d", 160, 170, 30, 40]] },
  { id: "mayali-kucuk-kek", k: "kek", ad: "Mayalı hamurdan küçük kekler", ara: "", o: [
    ["1 tepsi", UT, [3], "hassas", 150, 170, 25, 35],
    ["2 tepsi", "Üniversal tava + fırın tepsisi", [3, 1], "3d", 150, 170, 25, 40]] },
  { id: "browni", k: "kek", ad: "Browni", ara: "brownie", o: [
    ["1 kap", CAM, [2], "ustalt", 180, 200, 35, 45, { not: ORTA }]] },

  // Börek ve poğaça
  { id: "yufka-boregi", k: "borek", ad: "Yufka böreği", ara: "tepsi boregi peynirli ispanakli kiymali patatesli borek", o: [
    ["1 tepsi", UT, [3], "pizza", 190, 210, 25, 35, { not: "Ayar 1 kg hazır yufkaya göredir." }],
    ["2 tepsi", TEPSI2, [3, 1], "pizza", 170, 180, 35, 45]] },
  { id: "gul-boregi", k: "borek", ad: "Gül böreği", ara: "kol boregi", o: [
    ["1 tepsi", UT, [3], "pizza", 180, 200, 25, 35],
    ["2 tepsi", TEPSI2, [3, 1], "pizza", 170, 180, 35, 45]] },
  { id: "donmus-tepsi-boregi", k: "borek", ad: "Dondurulmuş tepsi böreği", ara: "hazir donmus", o: [
    ["1 tepsi", UT, [3], "pizza", 180, 210, 30, 40, { not: "Kitapçık bunu fırın tepsisiyle pişirmenizi söylüyor." }]] },
  { id: "donmus-mini-borek", k: "borek", ad: "Dondurulmuş mini börekler", ara: "hazir donmus", o: [
    ["1 tepsi", UT, [3], "pizza", 180, 200, 25, 35, { not: "Kitapçık bunu fırın tepsisiyle pişirmenizi söylüyor." }]] },
  { id: "pogaca", k: "borek", ad: "Mayalı poğaça", ara: "acma peynirli zeytinli dereotlu", o: [
    ["1 tepsi", UT, [2], "ustalt", 170, 190, 25, 35],
    ["2 tepsi", TEPSI2, [3, 1], "3d", 160, 180, 25, 40]] },
  { id: "kandil-simidi", k: "borek", ad: "Kandil simidi", ara: "tuzlu simit susamli", o: [
    ["1 tepsi", UT, [2], "ustalt", 190, 210, 35, 45],
    ["2 tepsi", TEPSI2, [3, 1], "3d", 160, 180, 45, 55],
    ["3 tepsi", TEPSI3, [5, 3, 1], "3d", 160, 180, 50, 60]] },
  { id: "milfoy", k: "borek", ad: "Milföy", ara: "milfoy hamurlu urun borek", o: [
    ["1 tepsi", UT, [3], "3d", 180, 200, 20, 30],
    ["2 tepsi", "Üniversal tava + fırın tepsisi", [3, 1], "3d", 180, 200, 25, 35],
    ["3 tepsi", TEPSI3, [5, 3, 1], "3d", 170, 190, 30, 45]] },
  { id: "paskalya", k: "borek", ad: "Paskalya çöreği", ara: "corek mayali tatli", o: [
    ["1 tepsi", UT, [2], "ustalt", 160, 180, 35, 40]] },

  // Kurabiye
  { id: "kurabiye", k: "kurabiye", ad: "Kurabiye", ara: "un kurabiyesi elmali cookie kuru pasta", o: [
    ["1 tepsi", UT, [3], "3d", 170, 180, 25, 35],
    ["2 tepsi", "Üniversal tava + fırın tepsisi", [3, 1], "3d", 160, 180, 25, 40],
    ["3 tepsi", TEPSI3, [5, 3, 1], "3d", 160, 180, 25, 40]] },
  { id: "biskuvi", k: "kurabiye", ad: "Bisküvi", ara: "", o: [
    ["1 tepsi", UT, [3], "ustalt", 150, 170, 10, 20],
    ["2 tepsi", "Üniversal tava + fırın tepsisi", [3, 1], "3d", 130, 150, 25, 35],
    ["3 tepsi", TEPSI3, [5, 3, 1], "3d", 130, 150, 25, 35]] },
  { id: "beze", k: "kurabiye", ad: "Beze", ara: "mereng", o: [
    ["1 tepsi", UT, [3], "3d", 80, 100, 100, 150],
    ["2 tepsi", "Üniversal tava + fırın tepsisi", [3, 1], "3d", 90, 100, 100, 150, { on: "var" }]] },
  { id: "hindistan-cevizli", k: "kurabiye", ad: "Hindistan cevizli toplar", ara: "kokostar kurabiye", o: [
    ["1 tepsi", UT, [2], "ustalt", 100, 120, 30, 40],
    ["2 tepsi", "Üniversal tava + fırın tepsisi", [3, 1], "3d", 100, 120, 35, 45],
    ["3 tepsi", TEPSI3, [5, 3, 1], "3d", 100, 120, 40, 50]] },

  // Ekmek ve pide
  { id: "ekmek", k: "ekmek", ad: "Ekmek", ara: "ev ekmegi tam bugday cavdar somun", v: 1, o: [
    ["750 g", "Üniversal tava veya baton kek kalıbı", [2], "hassas", 180, 200, 50, 60],
    ["1000 g", "Üniversal tava veya baton kek kalıbı", [2], "hassas", 200, 220, 35, 50],
    ["1500 g", "Üniversal tava veya baton kek kalıbı", [2], "hassas", 180, 200, 60, 70]] },
  { id: "pide", k: "ekmek", ad: "Pide", ara: "ramazan kiymali kasarli", o: [
    ["1 tepsi", UT, [3], "3d", 240, 250, 25, 30]] },
  { id: "donmus-pide", k: "ekmek", ad: "Dondurulmuş pide", ara: "hazir donmus", o: [
    ["1 tepsi", UT, [2], "ustalt", 200, 220, 10, 25, { on: "var", not: "Kitapçık bunu fırın tepsisiyle pişirmenizi söylüyor." }]] },
  { id: "sandvic-ekmegi", k: "ekmek", ad: "Sandviç ekmeği", ara: "hamburger ekmegi rol", o: [
    ["1 tepsi", UT, [3], "ustalt", 170, 180, 20, 30, { on: "var" }],
    ["2 tepsi", "Üniversal tava + fırın tepsisi", [3, 1], "3d", 160, 180, 15, 25, { on: "var" }]] },
  { id: "tost", k: "ekmek", ad: "Tost, kızartılmış", ara: "kizarmis ekmek", o: [
    ["4 adet", TEL, [3], "ustalt", 200, 220, 15, 20],
    ["12 adet", TEL, [3], "ustalt", 220, 240, 15, 25]] },

  // Pizza ve kiş
  { id: "pizza", k: "pizza", ad: "Pizza, taze", ara: "ev pizzasi", o: [
    ["1 tepsi", UT, [3], "pizza", 170, 190, 20, 30],
    ["2 tepsi", "Üniversal tava + fırın tepsisi", [3, 1], "3d", 160, 180, 35, 45]] },
  { id: "etli-ekmek", k: "pizza", ad: "Etli ekmek, ince tabanlı", ara: "", o: [
    ["1 tepsi", UT, [3], "pizza", 230, 250, 10, 20, { on: "var" }]] },
  { id: "donmus-pizza-ince", k: "pizza", ad: "Dondurulmuş pizza, ince hamur", ara: "hazir donmus", o: [
    ["1 adet", TEL, [2], "pizza", 190, 210, 15, 20],
    ["2 adet", "Üniversal tava + tel ızgara", [3, 1], "3d", 190, 210, 20, 25]] },
  { id: "donmus-pizza-kalin", k: "pizza", ad: "Dondurulmuş pizza, kalın hamur", ara: "hazir donmus", o: [
    ["1 adet", TEL, [3], "pizza", 180, 200, 20, 25],
    ["2 adet", "Üniversal tava + tel ızgara", [3, 1], "3d", 170, 190, 20, 30]] },
  { id: "mini-pizza", k: "pizza", ad: "Dondurulmuş mini pizzalar", ara: "hazir donmus", o: [
    ["1 tepsi", UT, [3], "pizza", 190, 210, 10, 20]] },
  { id: "kis", k: "pizza", ad: "Kiş", ara: "quiche tuzlu tart", o: [
    ["1 kap", "Tart kalıbı", [2], "pizza", 190, 210, 35, 45]] },
  { id: "baharatli-kek", k: "pizza", ad: "Baharatlı kek, kalıpta", ara: "tuzlu kek", o: [
    ["1 kap", "Kelepçeli kek kalıbı Ø 28 cm", [2], "pizza", 170, 190, 40, 50]] },
  { id: "turta", k: "pizza", ad: "Turta", ara: "pay pie", o: [
    ["1 kap", "Sufle tepsisi", [2], "3d", 170, 190, 55, 65]] },

  // Tatlı ve tart
  { id: "revani", k: "tatli", ad: "Revani", ara: "irmik tatlisi", o: [
    ["1 kap", CAM, [2], "ustalt", 160, 180, 30, 40, { not: ORTA }]] },
  { id: "sekerpare", k: "tatli", ad: "Şekerpare", ara: "serbetli", o: [
    ["1 tepsi", UT, [3], "ustalt", 180, 200, 25, 35]] },
  { id: "tart", k: "tatli", ad: "Tart hamuru", ara: "meyveli tart limonlu", o: [
    ["1 kap", "Yuvarlak yapışmaz tart kalıbı Ø 30 cm", [2], "ustalt", 150, 170, 25, 35, { not: ORTA }]] },
  { id: "ekler", k: "tatli", ad: "Ekler ve profiterol", ara: "pisirilen hamur su hamuru", o: [
    ["1 tepsi", UT, [3], "ustalt", 190, 210, 35, 50],
    ["2 tepsi", "Üniversal tava + fırın tepsisi", [3, 1], "3d", 190, 210, 35, 45]] },
  { id: "sufle", k: "tatli", ad: "Sufle, tatlı", ara: "cikolatali", o: [
    ["1 kap", CAM, [2], "ustalt", 180, 200, 50, 60]] },

  // Fırın yemekleri
  { id: "firin-makarna", k: "firin", ad: "Fırın makarna", ara: "besamelli makarna", o: [
    ["1 kap", CAM, [2], "ustalt", 210, 230, 30, 40]] },
  { id: "sulu-kofte", k: "firin", ad: "Fırında sulu köfte", ara: "patatesli kofte izmir kofte", o: [
    ["1 kap", CAM, [2], "ustalt", 200, 220, 45, 70]] },
  { id: "sebzeli-tavuk", k: "firin", ad: "Fırında sebzeli tavuk", ara: "patatesli tavuk", o: [
    ["1 kap", CAM, [2], "ustalt", 200, 220, 60, 80]] },
  { id: "guvec", k: "firin", ad: "Sebze güveç", ara: "", o: [
    ["1 kap", "Kapaklı güveç tenceresi", [1], "3d", 190, 210, 90, 100]] },
  { id: "graten", k: "firin", ad: "Patates graten", ara: "kremali patates", o: [
    ["1 kat", CAM, [2], "3d", 150, 170, 60, 80, { not: "Çiğ malzeme, 4 cm yükseklik." }],
    ["2 kat", CAM, [3, 1], "3d", 150, 160, 70, 80, { not: "Çiğ malzeme, 4 cm yükseklik." }]] },
  { id: "menu", k: "firin", ad: "Üç yemek bir arada", ara: "menu balik muffin makarna ayni anda", o: [
    ["Balık", FT, [5], "3d", 160, 160, 60, 60, { not: "Üçü birlikte girer. Süresi dolan yemeği çıkarın." }],
    ["12 muffin", UT, [3], "3d", 160, 160, 30, 40, { not: "Üçü birlikte girer. Süresi dolan yemeği çıkarın." }],
    ["Fırın makarna", "Tel ızgara + cam fırın kabı", [1], "3d", 160, 160, 50, 60, { not: "Üçü birlikte girer. Süresi dolan yemeği çıkarın." }]] },

  // Tavuk ve hindi
  { id: "tavuk", k: "tavuk", ad: "Bütün tavuk, 1,3 kg", ara: "pilic", o: [
    ["1 adet", TEL, [2], "hava", 200, 220, 60, 70]] },
  { id: "tavuk-parca", k: "tavuk", ad: "Tavuk parçaları, 250 g", ara: "but baget pirzola kanat", o: [
    ["Parça", TEL, [3], "hava", 220, 230, 30, 35]] },
  { id: "nugget", k: "tavuk", ad: "Tavuk stick, nugget, donmuş", ara: "citir dondurulmus", o: [
    ["1 tepsi", UT, [3], "ustalt", 190, 210, 20, 25]] },
  { id: "hindi", k: "tavuk", ad: "Yavru hindi, 2,5 kg", ara: "butun yilbasi", o: [
    ["1 adet", TEL, [2], "hava", 180, 200, 80, 100]] },
  { id: "hindi-gogsu", k: "tavuk", ad: "Hindi göğsü, kemiksiz, 1 kg", ara: "", o: [
    ["1 kap", "Kapalı kap", [2], "ustalt", 240, 260, 80, 100]] },
  { id: "hindi-budu", k: "tavuk", ad: "Hindi üst budu, kemikli, 1 kg", ara: "", o: [
    ["1 adet", TEL, [2], "hava", 180, 200, 90, 100]] },
  { id: "ordek", k: "tavuk", ad: "Ördek, 2 kg", ara: "", o: [
    ["1 adet", TEL, [2], "hava", 190, 210, 100, 110]] },
  { id: "ordek-gogsu", k: "tavuk", ad: "Ördek göğsü, 300 g", ara: "", o: [
    ["Parça", TEL, [3], "hava", 240, 260, 30, 40]] },
  { id: "kaz", k: "tavuk", ad: "Kaz, 3 kg", ara: "", o: [
    ["1 adet", TEL, [2], "hava", 170, 190, 120, 140]] },
  { id: "kaz-budu", k: "tavuk", ad: "Kaz budu, 350 g", ara: "", o: [
    ["Parça", TEL, [3], "hava", 220, 240, 40, 50]] },

  // Et ve köfte
  { id: "dalyan", k: "et", ad: "Dalyan köfte, 1 kg", ara: "rulo kofte", o: [
    ["1 kap", "Açık kap", [2], "ustalt", 200, 210, 50, 70]] },
  { id: "burger", k: "et", ad: "Burger, 3-4 cm", ara: "hamburger koftesi izgara kofte", o: [
    ["Izgara", TEL, [4], "izgara", 0, 0, 25, 30, { izgara: 3, not: TAVA1 }]] },
  { id: "sosis", k: "et", ad: "Izgara sosis", ara: "sucuk", o: [
    ["Izgara", TEL, [3], "izgara", 0, 0, 20, 25, { izgara: 3, not: TAVA1 }]] },
  { id: "kuzu-but", k: "et", ad: "Kuzu budu, kemiksiz, 1,5 kg", ara: "orta", o: [
    ["Orta pişmiş", "Açık kap", [2], "hava", 170, 190, 70, 80, { not: "Çevirmeden pişirin." }]] },
  { id: "kuzu-sirt", k: "et", ad: "Kuzu sırtı, kemikli, 1,5 kg", ara: "orta pirzola", o: [
    ["Orta pişmiş", TEL, [2], "hava", 180, 190, 45, 55, { not: "Çevirmeden pişirin. " + TAVA1 }]] },
  { id: "dana-kizartma", k: "et", ad: "Dana kızartması, 1,5 kg", ara: "rosto", o: [
    ["1 kap", "Açık kap", [2], "ustalt", 180, 200, 120, 140]] },
  { id: "dana-paca", k: "et", ad: "Dana paça, 1,5 kg", ara: "incik", o: [
    ["1 kap", "Açık kap", [2], "ustalt", 210, 230, 130, 150]] },
  { id: "sigir-fileto", k: "et", ad: "Sığır filetosu, orta, 1 kg", ara: "bonfile", o: [
    ["Orta pişmiş", "Açık kap", [3], "ustalt", 210, 220, 45, 55]] },
  { id: "sigir-kizartma", k: "et", ad: "Sığır kızartması, 1,5 kg", ara: "rosto", o: [
    ["1 kap", "Açık kap", [2], "hassas", 200, 220, 100, 120]] },
  { id: "rozbif", k: "et", ad: "Rozbif, iyi pişmiş, 1,5 kg", ara: "roast beef", o: [
    ["1 kap", "Kapalı kap", [2], "ustalt", 200, 220, 100, 120]] },

  // Balık
  { id: "balik", k: "balik", ad: "Bütün balık", ara: "cipura levrek palamut izgara", o: [
    ["300 g", TEL, [2], "izgara", 0, 0, 20, 25, { izgara: 2 }],
    ["1 kg", TEL, [2], "hava", 180, 200, 45, 50],
    ["1,5 kg", TEL, [2], "hava", 170, 190, 50, 60]] },
  { id: "balik-bugulama", k: "balik", ad: "Balık buğulama", ara: "", o: [
    ["1 tepsi", UT, [2], "ustalt", 190, 210, 30, 60]] },
  { id: "balik-pirzola", k: "balik", ad: "Balık pirzolası, 3 cm", ara: "dilim balik", o: [
    ["Izgara", TEL, [3], "izgara", 0, 0, 20, 25, { izgara: 2 }]] },

  // Sebze ve patates
  { id: "firin-patates", k: "sebze", ad: "Fırınlanmış patates, ikiye bölünmüş", ara: "elma dilim baharatli", o: [
    ["1 tepsi", UT, [3], "3d", 160, 180, 45, 60]] },
  { id: "patates-kizartmasi", k: "sebze", ad: "Patates kızartması, 2 tepsi", ara: "", o: [
    ["2 tepsi", "Üniversal tava + fırın tepsisi", [3, 1], "3d", 190, 210, 30, 40]] },
  { id: "donmus-patates", k: "sebze", ad: "Dondurulmuş patates, kroket, rösti", ara: "patates kizartmasi koftesi hazir donmus", o: [
    ["1 tepsi", UT, [3], "ustalt", 200, 220, 25, 35]] },
  { id: "sebze-izgara", k: "sebze", ad: "Sebze ızgara", ara: "patlican kabak biber kozleme", o: [
    ["Izgara", UT, [5], "izgara", 0, 0, 10, 20, { izgara: 3 }]] },

  // Diğer
  { id: "yogurt", k: "diger", ad: "Yoğurt", ara: "mayalama", o: [
    ["1 litre süt", "Kase veya kavanoz", [0], "ustalt", 0, 0, 4, 5, { saat: 1, not: "Fırın boş olsun, kaseleri doğrudan tabana koyun. Kitapçıkta sıcaklık yazmıyor." }]] },
  { id: "hamur", k: "diger", ad: "Mayalı hamur kabartma", ara: "mayalama mayalandirma hamur mayalama", o: [
    ["Hafif, 1.", "Isıya dayanıklı kap", [2], "ustalt", 50, 50, 25, 30, { not: "Fırını 50 °C’ye kadar ısıtın. Hamurun üstünü örtmeyin, kapıyı açmayın." }],
    ["Hafif, 2.", "Üniversal tava veya baton kek kalıbı", [2], "ustalt", 50, 50, 10, 20, { not: "Şekil verdikten sonraki kabartma." }],
    ["Yağlı, 1.", "Isıya dayanıklı kap", [2], "ustalt", 50, 50, 60, 75, { not: "Ağır ve çok yağlı hamur. Fırını 50 °C’ye kadar ısıtın. Üstünü örtmeyin." }],
    ["Yağlı, 2.", "Üniversal tava veya baton kek kalıbı", [2], "ustalt", 50, 50, 45, 60, { not: "Şekil verdikten sonraki kabartma." }]] },
  { id: "kurutma", k: "diger", ad: "Meyve ve sebze kurutma", ara: "elma cipsi havuc mantar nane yesillik ot kurutmak", o: [
    ["Elma", "1-2 tel ızgara, pişirme kağıdı serili", [3], "3d", 80, 80, 4, 8, { saat: 1, not: "3 mm halkalar, ızgara başına 200 g. İki ızgarada 3. ve 1. raf." }],
    ["Havuç", "1-2 tel ızgara, pişirme kağıdı serili", [3], "3d", 80, 80, 4, 7, { saat: 1, not: "Rendelenmiş ve haşlanmış. İki ızgarada 3. ve 1. raf." }],
    ["Mantar", "1-2 tel ızgara, pişirme kağıdı serili", [3], "3d", 80, 80, 5, 8, { saat: 1, not: "Dilimlenmiş. İki ızgarada 3. ve 1. raf." }],
    ["Yeşillik", "1-2 tel ızgara, pişirme kağıdı serili", [3], "3d", 60, 60, 2, 5, { saat: 1, not: "İki ızgarada 3. ve 1. raf." }]] },
  { id: "buz-cozme", k: "diger", ad: "Buz çözme", ara: "donmus cozdurme", o: [
    ["1 ızgara", TEL, [2], "buz", 0, 0, 0, 0, { not: "Sıcaklık düğmesi kapalı kalır. Et, tavuk ve balığı buzdolabında çözün." }]] }
];

// Kitapçıkta olmayan yemekler için öneri: [ad, aranacak kelimeler, en yakın yemekler]
// Bunlar kitapçıktan değil, benzerliğe göre seçildi.
const BENZER = [
  ["Lazanya", "lasagna", ["firin-makarna"]],
  ["Karnıyarık", "", ["sulu-kofte"]],
  ["Musakka", "", ["sulu-kofte"]],
  ["Patlıcan kebabı", "patlican oturtma", ["sulu-kofte", "sebze-izgara"]],
  ["Hasanpaşa köfte", "", ["sulu-kofte"]],
  ["Beşamelli tavuk", "kremali mantarli tavuk", ["sebzeli-tavuk", "firin-makarna"]],
  ["Su böreği", "", ["yufka-boregi"]],
  ["Sigara böreği", "pacanga cin boregi avci boregi", ["gul-boregi", "donmus-mini-borek"]],
  ["Boşnak böreği", "", ["gul-boregi"]],
  ["Çatal", "tuzlu kurabiye kraker", ["kurabiye", "kandil-simidi"]],
  ["Simit", "sokak simidi", ["kandil-simidi"]],
  ["Bazlama", "focaccia lavas naan", ["pide"]],
  ["Lahmacun", "", ["etli-ekmek"]],
  ["Baget ekmek", "ciabatta eksi maya", ["ekmek"]],
  ["Tarçınlı rulo", "cinnamon roll tarcinli corek hashasli", ["paskalya", "mayali-kucuk-kek"]],
  ["Kruvasan", "croissant", ["milfoy"]],
  ["Islak kek", "sufle kek", ["browni", "kek"]],
  ["Trileçe", "", ["pandispanya"]],
  ["Mozaik kurabiye", "acibadem damla cikolatali", ["kurabiye"]],
  ["Elmalı turta", "apple pie", ["turta"]],
  ["Somon", "somon fileto alabalik", ["balik-pirzola", "balik-bugulama"]],
  ["Kumpir", "", ["firin-patates"]],
  ["Karnabahar", "brokoli kereviz", ["graten", "sebze-izgara"]],
  ["Mücver", "firinda mucver", ["graten"]],
  ["Kuzu tandır", "firin kebabi incik", ["dana-paca", "kuzu-but"]]
];
