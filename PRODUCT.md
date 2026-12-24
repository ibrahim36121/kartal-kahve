# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Mahalle sakinleri:** Kartal'da oturan, kafeyi bilen ya da yeni duyan kişiler; menüye ve fiyatlara bakmak, saatleri kontrol etmek için gelir.
- **Sahilde kafe arayanlar:** Kartal sahilinde yürürken telefondan "yakında kafe" arayan kişiler; birkaç saniyede "burası bana uyar mı, nerede?" sorusuna cevap ister.
- Ziyaretlerin çoğu telefondan, çoğu zaman dışarıda ve ayakta yapılır.

## Product Purpose

Kartal Kahve'nin tanıtım sitesi. Ziyaretçinin menüyü ve fiyatları görüp kafeye uğramaya karar vermesini ve kafeyi kolayca bulmasını sağlar. Başarı: ziyaretçi menüye bakar ve "Yol tarifi" ya da telefonla kafeye yönelir.

## Positioning

Kartal sahilinde, kahvesini kendisi kavuran (haftada iki kez) ve tatlılarını her sabah kendisi yapan bir mahalle kafesi. Zincir kafelerin taklit edemeyeceği şey: kendi kavrumu, ev yapımı tatlıları ve sahile iki adım mesafesi.

## Operating Context

- Ziyaretçi siteyi genellikle Google araması ya da Instagram üzerinden, telefonda açar.
- Sitenin bitişindeki eylemler: Google Haritalar'da yol tarifi, telefonla arama, Instagram.
- Site sahibi değişiklikleri Claude'a söyleyerek yapar; GitHub'a gönderilen her değişiklik Cloudflare'de otomatik yayınlanır.

## Capabilities and Constraints

- Statik site: Ana Sayfa, Menü, İletişim, 404. Form, sipariş, rezervasyon yok.
- Yalnızca Türkçe.
- Menü verisi `src/data/menu.ts`, işletme bilgileri `src/data/isletme.ts` içinde; içerik değişikliği yalnızca bu dosyalardan yapılır.
- Teknik: Astro (statik) + Tailwind CSS v4, Cloudflare Workers.
- Terimler: bkz. `GLOSSARY.md`.

## Brand Commitments

- Ad: **Kartal Kahve**. Mevcut logo, renk ya da yazı tipi yok.
- **Ses:** Kibar ve resmi; ziyaretçiye "siz" diye hitap edilir. Kısa ve sıcak, ama laubali değil.

## Evidence on Hand

- **Kartal Kahve örnek (kurgusal) bir işletmedir.** Bu rehberi uygulamak için kullanılır.
- Gerçek fotoğraf yok; stok fotoğraf kullanılmaz.
- Adres, telefon, Instagram ve saatler örnek değerlerdir.
- Yorum, puan, ödül, kuruluş yılı, basın ya da müşteri sayısı yok; uydurulmaz.
- Menü (19 ürün, fiyatlarıyla) `src/data/menu.ts` içinde; fiyatlar tahmini örnek değerlerdir.

## Product Principles

1. **Önce menü, sonra yol.** Her sayfa ziyaretçiyi menüye ya da kafeye yönlendirir.
2. **Telefonda, dışarıda, birkaç saniyede.** İçerik ayakta ve güneş altında okunabilir olmalı.
3. **Sadece doğru olanı söyle.** Örnek işletme olduğu için iddia, yorum ya da rakam eklenmez.
4. **Sahibi kolayca güncelleyebilmeli.** İçerik veri dosyalarında kalır; tasarım bu yapıyı bozmaz.
