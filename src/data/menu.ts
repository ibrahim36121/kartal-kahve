// Menü: fiyat ya da ürün değişikliği yalnızca bu dosyada yapılır. Fiyatlar Türk lirasıdır.

export type Urun = { ad: string; aciklama: string; fiyat: number };
export type Kategori = { ad: string; urunler: Urun[] };

export const menu: Kategori[] = [
  {
    ad: "Sıcak Kahveler",
    urunler: [
      { ad: "Espresso", aciklama: "Haftanın taze kavrumundan tek shot.", fiyat: 90 },
      { ad: "Americano", aciklama: "Espresso ve sıcak su, sade ve dolgun.", fiyat: 120 },
      { ad: "Latte", aciklama: "Espresso ve kadifemsi süt köpüğü.", fiyat: 150 },
      { ad: "Cappuccino", aciklama: "Eşit ölçü espresso, süt ve köpük.", fiyat: 145 },
      { ad: "Türk Kahvesi", aciklama: "Közde pişmiş, yanında lokumla.", fiyat: 100 },
    ],
  },
  {
    ad: "Soğuk Kahveler",
    urunler: [
      { ad: "Iced Latte", aciklama: "Buz, espresso ve soğuk süt.", fiyat: 160 },
      { ad: "Cold Brew", aciklama: "16 saat soğuk demlenmiş, yumuşak içim.", fiyat: 165 },
      { ad: "Iced Americano", aciklama: "Buz üstüne espresso ve soğuk su.", fiyat: 130 },
      { ad: "Affogato", aciklama: "Vanilyalı dondurma üstüne sıcak espresso.", fiyat: 170 },
    ],
  },
  {
    ad: "Çay ve Diğer İçecekler",
    urunler: [
      { ad: "Demleme Çay", aciklama: "İnce belli bardakta, taze demlenmiş.", fiyat: 40 },
      { ad: "Bitki Çayı", aciklama: "Ihlamur, adaçayı ya da nane-limon.", fiyat: 90 },
      { ad: "Sıcak Çikolata", aciklama: "Bitter çikolata ve sıcak süt.", fiyat: 150 },
      { ad: "Ev Yapımı Limonata", aciklama: "Taze sıkılmış limon ve nane.", fiyat: 120 },
      { ad: "Su", aciklama: "500 ml.", fiyat: 25 },
    ],
  },
  {
    ad: "Ev Yapımı Tatlılar",
    urunler: [
      { ad: "San Sebastian", aciklama: "Yanık yüzlü, kremamsı cheesecake.", fiyat: 220 },
      { ad: "Brownie", aciklama: "Bol çikolatalı, ılık servis.", fiyat: 160 },
      { ad: "Havuçlu Kek", aciklama: "Tarçınlı, krem peynir kaplı.", fiyat: 150 },
      { ad: "Elmalı Turta", aciklama: "Tereyağlı hamur, tarçınlı elma.", fiyat: 170 },
      { ad: "Günün Kurabiyesi", aciklama: "Her sabah değişen tek kurabiye.", fiyat: 70 },
    ],
  },
];
