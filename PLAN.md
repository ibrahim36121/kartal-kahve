# Kartal Kahve – Site Planı

Bu dosya `/implement` için iş emridir (spec). Terimler için bkz. [GLOSSARY.md](GLOSSARY.md).

## Amaç ve hedef ziyaretçi

- **İşletme:** Kartal Kahve – Kartal (İstanbul) sahilinde mahalle kafesi. Kendi kavurduğu taze kahve ve her sabah yapılan ev tatlıları.
- **Ziyaretçi:** Mahalle sakinleri ve sahilde telefondan kafe arayanlar. Çoğu ziyaret telefondan gelir.
- **Amaç:** Ziyaretçi menüyü görüp uğramaya karar versin ve kafeyi kolayca bulsun.
- **Dil:** Yalnızca Türkçe (`<html lang="tr">`).
- **Fotoğraf:** Yok. Stok fotoğraf kullanılmaz.

## Ortak öğeler (her sayfada)

### Üst menü
- Solda "Kartal Kahve" yazısı (ana sayfaya bağlantı).
- Sağda bağlantılar: Ana Sayfa (`/`), Menü (`/menu`), İletişim (`/iletisim`). Bulunulan sayfa belirgin olur.
- Telefonda bağlantılar açılıp kapanan küçük bir menüye dönüşür.

### Alt bilgi
- Adres: Kartal Sahil Yolu, Kartal / İstanbul
- Saatler: Her gün 08:00–23:00
- Instagram: @kartalkahve
- "© 2026 Kartal Kahve"

### Sayfa başlıkları ve açıklamalar (SEO)
- Varsayılan başlık: "Kartal Kahve – Kartal sahilinde mahalle kafesi"
- Varsayılan açıklama: "Kendi kavurduğumuz taze kahve ve her sabah yapılan ev tatlıları. Kartal sahilinde, her gün 08:00–23:00."
- Diğer sayfalar: "Menü – Kartal Kahve", "İletişim – Kartal Kahve", "Sayfa bulunamadı – Kartal Kahve".

### İletişim bilgileri (tek kaynak)
Bilgiler tek bir dosyada tutulur (ör. `src/data/isletme.ts`) ve tüm sayfalar oradan okur; gerçek bilgiye geçerken tek yer değişir.

| Alan | Değer | Not |
|---|---|---|
| Adres | Kartal Sahil Yolu, Kartal / İstanbul | örnek |
| Telefon | 0216 000 00 00 → `tel:+902160000000` | örnek, gerçek numara değil |
| Instagram | @kartalkahve → `https://www.instagram.com/` | örnek; gerçek hesap verilene kadar belirli bir hesaba bağlanmaz |
| Saatler | Her gün 08:00–23:00 | örnek |
| Yol tarifi | `https://www.google.com/maps/search/?api=1&query=Kartal+Sahil+Yolu+Kartal+%C4%B0stanbul` | Google Haritalar |

## Sayfalar

### 1. Ana Sayfa (`/`)
- **Başlık (h1):** "Kartal sahilinde taze kavrum, ev yapımı tatlı."
- **Alt metin:** "Mahallenin kahvecisi. Çekirdeğimizi kendimiz kavuruyor, tatlılarımızı her sabah kendimiz yapıyoruz."
- **Butonlar:** "Menüyü görüntüleyin" → `/menu`; "Yol tarifi alın" → Google Haritalar (yeni sekmede).
- **3 özellik kartı:**
  1. **Taze kavrum** – Haftada iki kez kendi kavurduğumuz çekirdekler.
  2. **Ev yapımı tatlılar** – Her sabah taze hazırlanır.
  3. **Sahile iki adım** – Kahvenizi alın, denize karşı için.

### 2. Menü (`/menu`)
- **Başlık (h1):** "Menü"
- **Alt metin:** "Fiyatlar Türk lirasıdır."
- Menü verisi tek bir dosyada tutulur (ör. `src/data/menu.ts`): kategori → ürün (ad, kısa açıklama, fiyat). Fiyat değişikliği yalnızca bu dosyada yapılır.

**Sıcak Kahveler**
| Ürün | Açıklama | Fiyat |
|---|---|---|
| Espresso | Haftanın taze kavrumundan tek shot. | 90 ₺ |
| Americano | Espresso ve sıcak su, sade ve dolgun. | 120 ₺ |
| Latte | Espresso ve kadifemsi süt köpüğü. | 150 ₺ |
| Cappuccino | Eşit ölçü espresso, süt ve köpük. | 145 ₺ |
| Türk Kahvesi | Közde pişmiş, yanında lokumla. | 100 ₺ |

**Soğuk Kahveler**
| Ürün | Açıklama | Fiyat |
|---|---|---|
| Iced Latte | Buz, espresso ve soğuk süt. | 160 ₺ |
| Cold Brew | 16 saat soğuk demlenmiş, yumuşak içim. | 165 ₺ |
| Iced Americano | Buz üstüne espresso ve soğuk su. | 130 ₺ |
| Affogato | Vanilyalı dondurma üstüne sıcak espresso. | 170 ₺ |

**Çay ve Diğer İçecekler**
| Ürün | Açıklama | Fiyat |
|---|---|---|
| Demleme Çay | İnce belli bardakta, taze demlenmiş. | 40 ₺ |
| Bitki Çayı | Ihlamur, adaçayı ya da nane-limon. | 90 ₺ |
| Sıcak Çikolata | Bitter çikolata ve sıcak süt. | 150 ₺ |
| Ev Yapımı Limonata | Taze sıkılmış limon ve nane. | 120 ₺ |
| Su | 500 ml. | 25 ₺ |

**Ev Yapımı Tatlılar**
| Ürün | Açıklama | Fiyat |
|---|---|---|
| San Sebastian | Yanık yüzlü, kremamsı cheesecake. | 220 ₺ |
| Brownie | Bol çikolatalı, ılık servis. | 160 ₺ |
| Havuçlu Kek | Tarçınlı, krem peynir kaplı. | 150 ₺ |
| Elmalı Turta | Tereyağlı hamur, tarçınlı elma. | 170 ₺ |
| Günün Kurabiyesi | Her sabah değişen tek kurabiye. | 70 ₺ |

### 3. İletişim (`/iletisim`)
- **Başlık (h1):** "İletişim"
- **Alt metin:** "Kartal sahilindeyiz, her gün açığız. Uğrayın, birlikte bir kahve içelim."
- Adres, çalışma saatleri, telefon (tıklayınca arar), Instagram bağlantısı.
- **Buton:** "Yol tarifi alın" → Google Haritalar (yeni sekmede).
- Form yok.

### 4. 404 (`/404`)
- **Başlık (h1):** "Bu fincan boş çıktı."
- **Metin:** "Aradığınız sayfayı bulamadık."
- **Butonlar:** "Ana sayfaya dönün" → `/`; "Menüye göz atın" → `/menu`.

## Tasarım

- Görsel dil: "Tezgâh kartonları" (Adım 5'te /impeccable ile seçildi). Kurallar için bkz. [DESIGN.md](DESIGN.md).
- Metinler ziyaretçiye "siz" diye hitap eder (bkz. [PRODUCT.md](PRODUCT.md)).

## Teknik kararlar

- **Astro** – en son kararlı sürüm (`npm create astro@latest`, beta/alpha değil), tamamen statik çıktı (`dist/`).
- **Tailwind CSS v4** – `npx astro add tailwind` ile.
- **Kod:** GitHub'da public `kartal-kahve` reposu. `.gitignore`: `node_modules`, `dist`, `.astro`.
- **Yayın:** Cloudflare Workers, statik dosyalar. Proje kökünde `wrangler.jsonc`:
  ```jsonc
  {
    "name": "kartal-kahve",
    "compatibility_date": "2026-12-01",
    "assets": { "directory": "./dist", "not_found_handling": "404-page" }
  }
  ```
  Cloudflare'de Build: `npm run build`, Deploy: `npx wrangler deploy`.
- **Adres:** İlk yayın `kartal-kahve.<hesap>.workers.dev`. Alan adı sonra eklenecek; site kodunda değişiklik gerektirmez.
- **Testler:** Minimum; `npm run build` hatasız geçmesi ve her sayfanın üretilmesi yeterli.

## Kabul kriterleri

- [x] `npm run build` hatasız geçiyor ve 4 sayfa üretiliyor (`/`, `/menu`, `/iletisim`, `/404`).
- [x] Üst menüden her sayfaya gidilebiliyor; bulunulan sayfa belirgin.
- [x] Telefon genişliğinde (375 px) hiçbir sayfada yatay kaydırma yok; üst menü telefonda açılır menüye dönüşüyor.
- [x] Ana sayfadaki başlık, alt metin, 2 buton ve 3 kart plandaki metinlerle aynı.
- [x] Menü sayfasında 4 kategori ve plandaki ürünler, açıklamaları ve fiyatlarıyla görünüyor; veriler tek dosyadan geliyor.
- [x] İletişim sayfasında adres, saatler, `tel:` bağlantılı telefon, Instagram ve "Yol tarifi al" butonu var; form yok.
- [x] İletişim bilgileri tek dosyadan geliyor ve alt bilgi de aynı kaynağı kullanıyor.
- [x] 404 sayfası plandaki metin ve iki butonla görünüyor.
- [x] Her sayfanın kendi `<title>`'ı ve `<meta name="description">`'ı var; `<html lang="tr">`.
- [x] Projede fotoğraf ya da stok görsel yok.
- [x] `wrangler.jsonc` mevcut ve `assets.directory` değeri `./dist`.
