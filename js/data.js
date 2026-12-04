// ==========================================================================
// data.js - Data Katalog 16 Produk Gaming Gear Asli (Referensi: Noir Gear)
// 4 Kategori x 4 Produk = 16 Produk (Semua Stok = 25)
// ==========================================================================

const PRODUK_GAMING = [
  // Kategori: Mouse (4 produk)
  {
    id: 1,
    kode: "MS-01",
    nama: "Noir M2 Mg - Magnesium Alloy",
    kategori: "Mouse",
    harga: 1499000,
    diskon: 10,
    stok: 25,
    rating: 5,
    unggulan: true,
    gambar: "img/mouse-1.jpg",
    deskripsi: "Bodi magnesium ultra-ringan dengan sensor flagship PAW3395 yang presisi."
  },
  {
    id: 2,
    kode: "MS-02",
    nama: "Noir E1 Mouse + Charging Dock",
    kategori: "Mouse",
    harga: 319000,
    diskon: 0,
    stok: 25,
    rating: 5,
    unggulan: false,
    gambar: "img/mouse-2.jpg",
    deskripsi: "Mouse ergonomis wireless dengan sensor PAW3311 dan dock pengisi daya."
  },
  {
    id: 3,
    kode: "MS-03",
    nama: "Noir M2-NEX Symmetric",
    kategori: "Mouse",
    harga: 289000,
    diskon: 15,
    stok: 25,
    rating: 4,
    unggulan: false,
    gambar: "img/mouse-3.jpg",
    deskripsi: "Mouse gaming simetris ringan dengan sensor PAW3311 dan koneksi tri-mode."
  },
  {
    id: 13,
    kode: "MS-04",
    nama: "Noir S1 Symmetric + Dock",
    kategori: "Mouse",
    harga: 319000,
    diskon: 5,
    stok: 25,
    rating: 5,
    unggulan: false,
    gambar: "img/mouse-4.jpg",
    deskripsi: "Mouse wireless simetris putih bersih dengan PAW3311 dan charging dock RGB."
  },

  // Kategori: Keyboard (4 produk)
  {
    id: 4,
    kode: "KB-01",
    nama: "Noir Spade65 QMK/VIA Aluminum",
    kategori: "Keyboard",
    harga: 1199000,
    diskon: 15,
    stok: 25,
    rating: 5,
    unggulan: true,
    gambar: "img/keyboard-1.jpg",
    deskripsi: "Keyboard mekanikal 65% CNC aluminum dengan dukungan QMK/VIA & gasket mount."
  },
  {
    id: 5,
    kode: "KB-02",
    nama: "Noir Timeless82 V2 Wireless",
    kategori: "Keyboard",
    harga: 1079000,
    diskon: 0,
    stok: 25,
    rating: 5,
    unggulan: false,
    gambar: "img/keyboard-2.jpg",
    deskripsi: "Layout 75% multi-layout wireless mechanical keyboard dengan kenop putar."
  },
  {
    id: 6,
    kode: "KB-03",
    nama: "Noir Oddity75 Dan Da Dan Edition",
    kategori: "Keyboard",
    harga: 899000,
    diskon: 10,
    stok: 25,
    rating: 5,
    unggulan: false,
    gambar: "img/keyboard-3.jpg",
    deskripsi: "Keyboard wireless 75% gasket mount edisi kolaborasi resmi Dan Da Dan."
  },
  {
    id: 14,
    kode: "KB-04",
    nama: "Noir Timeless HE Hall Effect",
    kategori: "Keyboard",
    harga: 699000,
    diskon: 0,
    stok: 25,
    rating: 5,
    unggulan: false,
    gambar: "img/keyboard-4.jpg",
    deskripsi: "Keyboard 75% magnetic switch Hall Effect dengan fitur Rapid Trigger presisi."
  },

  // Kategori: Audio (4 produk)
  {
    id: 7,
    kode: "AU-01",
    nama: "Noir Resonance Wireless ANC",
    kategori: "Audio",
    harga: 629000,
    diskon: 10,
    stok: 25,
    rating: 5,
    unggulan: true,
    gambar: "img/audio-1.jpg",
    deskripsi: "Headset gaming wireless ANC dengan koneksi 2.4GHz low-latency & Bluetooth 5.4."
  },
  {
    id: 8,
    kode: "AU-02",
    nama: "Neo Melo Bluetooth Headset",
    kategori: "Audio",
    harga: 199000,
    diskon: 0,
    stok: 25,
    rating: 4,
    unggulan: false,
    gambar: "img/audio-2.jpg",
    deskripsi: "Headphone Bluetooth ringan dan stylish untuk gaming santai dan musik harian."
  },
  {
    id: 9,
    kode: "AU-03",
    nama: "Noir Voix Condenser Microphone",
    kategori: "Audio",
    harga: 469000,
    diskon: 5,
    stok: 25,
    rating: 4,
    unggulan: false,
    gambar: "img/audio-3.jpg",
    deskripsi: "Mikrofon kondensor USB dengan suara jernih untuk streaming dan komunikasi tim."
  },
  {
    id: 15,
    kode: "AU-04",
    nama: "Neo Melo Buds Bluetooth TWS",
    kategori: "Audio",
    harga: 159000,
    diskon: 10,
    stok: 25,
    rating: 4,
    unggulan: false,
    gambar: "img/audio-4.jpg",
    deskripsi: "Earphone TWS Bluetooth ringkas dengan latensi rendah untuk gaming mobile & PC."
  },

  // Kategori: Desk Gear (4 produk)
  {
    id: 10,
    kode: "DG-01",
    nama: "Neo DeskShelf+ Monitor Riser",
    kategori: "Desk Gear",
    harga: 549000,
    diskon: 12,
    stok: 25,
    rating: 5,
    unggulan: true,
    gambar: "img/desk-1.jpg",
    deskripsi: "Rak peninggi monitor modular berbahan kokoh untuk meja setup yang rapi."
  },
  {
    id: 11,
    kode: "DG-02",
    nama: "Noir One Gaming Mousepad",
    kategori: "Desk Gear",
    harga: 269000,
    diskon: 0,
    stok: 25,
    rating: 5,
    unggulan: false,
    gambar: "img/desk-2.jpg",
    deskripsi: "Mousepad esports permukaan presisi tinggi untuk kontrol & kecepatan optimal."
  },
  {
    id: 12,
    kode: "DG-03",
    nama: "Noir Zen Garden Black Deskmat",
    kategori: "Desk Gear",
    harga: 199000,
    diskon: 15,
    stok: 25,
    rating: 5,
    unggulan: false,
    gambar: "img/desk-3.jpg",
    deskripsi: "Deskmat ukuran luas dengan jahitan tepi rapi dan alas karet anti-selip."
  },
  {
    id: 16,
    kode: "DG-04",
    nama: "Noir Metro Edge Deskmat",
    kategori: "Desk Gear",
    harga: 199000,
    diskon: 0,
    stok: 25,
    rating: 5,
    unggulan: false,
    gambar: "img/desk-4.jpg",
    deskripsi: "Deskmat desain minimalis urban dengan permukaan kain halus dan jahitan tepi."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PRODUK_GAMING };
}
