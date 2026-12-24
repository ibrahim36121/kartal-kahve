---
name: Kartal Kahve
description: Kartal sahilinde, kahvesini kendi kavuran mahalle kafesinin tezgâh kartonları.
colors:
  kraft: "#b98d5f"
  karton: "#d4ab7b"
  murekkep: "#1b1a18"
  kahve: "#4a3420"
  kagit: "#ffffff"
  fosfor: "#ff2e88"
typography:
  display:
    fontFamily: "Caveat Brush, Archivo, cursive"
    fontSize: "4rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Caveat Brush, Archivo, cursive"
    fontSize: "2.375rem"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Caveat Brush, Archivo, cursive"
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.625
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    letterSpacing: "0.08em"
spacing:
  karton-x: "20px"
  karton-x-wide: "36px"
  karton-top: "32px"
  bolum: "40px"
components:
  button-primary:
    backgroundColor: "{colors.fosfor}"
    textColor: "{colors.murekkep}"
    typography: "{typography.body}"
    padding: "12px 20px"
    height: "52px"
  button-secondary:
    backgroundColor: "{colors.kagit}"
    textColor: "{colors.murekkep}"
    typography: "{typography.body}"
    padding: "12px 20px"
    height: "52px"
  karton:
    backgroundColor: "{colors.karton}"
    textColor: "{colors.murekkep}"
    padding: "32px 20px 24px"
  kart:
    backgroundColor: "{colors.kagit}"
    textColor: "{colors.murekkep}"
    padding: "24px"
  nav-link-active:
    backgroundColor: "{colors.murekkep}"
    textColor: "{colors.kagit}"
---

# Design System: Kartal Kahve

## Overview

**Creative North Star: "Tezgâh Kartonu"**

Site, kafenin tezgâhına bantlanmış elle yazılmış fiyat kartonlarıdır. Her sayfa oluklu mukavva bir zemin üzerine tutturulmuş kesik kartonlardan ve beyaz kart notlardan oluşur; başlıklar, ürün adları ve fiyatlar kalın siyah marker ile yazılır. Mahallenin kendi dükkânı konuşuyormuş gibi okunur.

Zincir kafe görüntüsü (beyaz ızgara, büyük fotoğraf, kibar eşit kartlar) bilerek reddedilir. Fotoğraf yoktur; kimliği malzeme (karton, bant, marker, fosforlu çıkartma) taşır.

**Key Characteristics:**
- Oluklu kraft zemin, üzerinde hafif eğik kesik kartonlar.
- Marker yazı (Caveat Brush) başlık ve fiyatlar için; Archivo okunan metin için.
- Koli bandı ve çıkartma gerçek bağlantı elemanı gibi taşar.
- Tek fosforlu pembe, ekrandaki en önemli tek şeye ayrılır.

## Colors

Tezgâhın kendi malzemeleri: kraft, karton, marker mürekkebi, beyaz kart ve tek bir fosforlu çıkartma.

### Primary
- **Fosforlu Pembe** (#ff2e88): Yalnızca "Haftada iki kez kavrum" yıldızı ve sayfanın birincil eylemi (ör. "Menüyü görüntüleyin", "Yol tarifi alın"). Metin seçimi vurgusu.

### Neutral
- **Tezgâh Kraftı** (#b98d5f): Sayfa zemini, oluklu çizgi deseniyle.
- **Kesik Karton** (#d4ab7b): Bölümleri taşıyan kartonların yüzeyi.
- **Marker Mürekkebi** (#1b1a18): Tüm ana metin, çizgiler, aktif menü bağlantısı.
- **Kavrum Kahvesi** (#4a3420): Karton ve kart üzerindeki ikincil metin; gri yerine kartondan türetilmiş koyu kahve.
- **Beyaz Kart** (#ffffff): Logo, notlar, alt bilgi, ikincil buton.

### Named Rules
**The Tek Çıkartma Rule.** Fosforlu pembe bir ekranda en fazla iki yerde görünür: yıldız ve birincil eylem. Vurgu, uyarı ya da süs için kullanılmaz.

## Typography

**Display Font:** Caveat Brush (Archivo, cursive) — kalın uçlu marker; Türkçe karakterleri destekler, yerelde barındırılır (`public/fonts/`).
**Body Font:** Archivo (ui-sans-serif, system-ui) — sağlam, okunaklı grotesk; değişken ağırlık 400–800.

### Hierarchy
- **Display** (400, 46px telefon / 64px geniş, 0.95, -0.01em): Sayfa başlıkları (h1).
- **Headline** (400, 38–42px, 1): Menü kategori başlıkları, kart başlıkları.
- **Title** (400, 26–32px, 1.25): Ürün adları, fiyatlar (tabular rakamlar), adres ve telefon.
- **Body** (500, 17px, 1.625, en fazla ~36ch): Tanıtım metinleri ve açıklamalar; açıklamalar 15–16px.
- **Label** (700, 13px, 0.08em, büyük harf): İletişim alan etiketleri (Adres, Telefon, Instagram).

### Named Rules
**The Marker Konuşur Rule.** Ziyaretçinin aradığı her bilgi (ürün, fiyat, saat, adres, telefon) marker ile yazılır; açıklayıcı metin Archivo ile.

## Layout

Tek sütun, telefon öncelikli. Geniş ekranda 12 sütunlu ızgara: ana karton 7 sütun, notlar ve butonlar 5 sütun. İçerik en fazla 1024px (max-w-5xl). Sayfa kenar boşluğu 16px telefon / 28px geniş. Bölümler arası 40px; karton içi 32px üst, 20–36px yan. Kartonlar ve kartlar -1.2° ile +1.6° arasında eğilir; aynı sayfadaki komşular zıt yönlere eğilir.

## Elevation & Depth

Kartonlar tezgâha bantlıdır; derinlik yumuşak, ofsetli gölgelerle verilir, kenar parlaması yoktur.

**Shadow Vocabulary**
- Karton: `drop-shadow(0 10px 14px rgb(40 22 6 / 0.28))` — kesik kenarları izler.
- Kart: `0 6px 12px rgb(40 22 6 / 0.22)`.
- Buton: `0 6px 12px rgb(40 22 6 / 0.25)`, üzerine gelince `0 10px 16px rgb(40 22 6 / 0.28)` ve 2px yukarı.

## Shapes

Köşe yuvarlaması yok: karton, kart ve butonlar düz kesimdir. Kartonların kenarları 10 noktalı hafif düzensiz `clip-path` ile kesilmiş görünür. Koli bandı yarı saydam (rgb(238 228 196 / 0.78)) şeritlerdir. Yıldız çıkartma 12 köşeli. Ayırıcılar: 3px düz marker çizgisi (liste başı), 2px kesikli çizgi (satır arası).

## Components

### Buttons
Kesik kart parçası gibi: köşesiz, hafif eğik (±1°), yumuşak gölgeli.
- **Birincil:** Fosforlu pembe zemin, marker mürekkebi metin, 800 ağırlık, en az 52px yükseklik.
- **İkincil:** Beyaz kart zemin, aynı ölçüler.
- **Durumlar:** Üzerine gelince 2px kalkar ve gölge büyür; basınca geri iner; odakta 3px marker mürekkebi çerçeve (3px boşluk).

### Karton (Signature Component)
Bölümü taşıyan kesik karton: iki köşesinde bant, üstünde taşabilen çıkartma yuvası. İçinde marker başlık, 3px çizgiyle başlayan liste ve kesikli satırlar.

### Kart
Beyaz not: logo, "hakkında" notları, çalışma saatleri, alt bilgi. Hafif eğik, yumuşak gölgeli.

### Navigation
Geniş ekranda beyaz kart etiketleri; bulunulan sayfa mürekkep zeminli beyaz yazı. Telefonda "Menü" düğmesi (SVG üç çizgi) beyaz bir kart açar.

### Yıldız Çıkartma
Fosforlu pembe 12 köşeli yıldız, marker yazı; sayfa açılışında bir kez "yapışır" (520ms, cubic-bezier(0.16, 1, 0.3, 1)). Hareket azaltma tercihinde animasyonsuz.

## Do's and Don'ts

### Do:
- **Do** her yeni bölümü bir karton (#d4ab7b) ya da beyaz kart (#ffffff) üzerine koyun; zemine doğrudan metin yazmayın, sayfa başlığı kartı hariç.
- **Do** fiyatları marker ile, sağa hizalı ve tabular rakamlarla yazın.
- **Do** ikincil metinde Kavrum Kahvesi (#4a3420) kullanın.
- **Do** komşu kartonları zıt yönlere, en fazla 1.6° eğin.

### Don't:
- **Don't** fosforlu pembeyi (#ff2e88) yıldız ve birincil eylem dışında kullanmayın.
- **Don't** köşeleri yuvarlamayın, gradyan ya da cam efekti eklemeyin.
- **Don't** stok fotoğraf, emoji ya da Unicode simgesi kullanmayın; simgeler SVG çizgidir.
- **Don't** başlığın üstüne küçük etiket (kicker) koymayın.
- **Don't** yorum, puan, kuruluş yılı gibi doğrulanmamış iddialar eklemeyin.
