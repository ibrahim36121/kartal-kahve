// İşletme bilgileri: tüm sayfalar ve alt bilgi buradan okur.
// Şu anki değerler ÖRNEKTİR; gerçek bilgilere geçerken yalnızca bu dosyayı değiştir.

export const isletme = {
  ad: "Kartal Kahve",
  adres: "Kartal Sahil Yolu, Kartal / İstanbul",
  saatler: "Her gün 08:00–23:00",
  telefon: {
    gorunen: "0216 000 00 00",
    link: "tel:+902160000000",
  },
  instagram: {
    kullanici: "@kartalkahve",
    // Gerçek hesap verilene kadar belirli bir hesaba bağlanmaz.
    link: "https://www.instagram.com/",
  },
  yolTarifi:
    "https://www.google.com/maps/search/?api=1&query=Kartal+Sahil+Yolu+Kartal+%C4%B0stanbul",
} as const;

export const varsayilanBaslik = "Kartal Kahve – Kartal sahilinde mahalle kafesi";
export const varsayilanAciklama =
  "Kendi kavurduğumuz taze kahve ve her sabah yapılan ev tatlıları. Kartal sahilinde, her gün 08:00–23:00.";
