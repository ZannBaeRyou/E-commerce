// ==========================================================================
// app.js - Logika Utama Toko Online NEXUS Gear
// Memuat: Keranjang (localStorage + fallback array), Filter/Pencarian,
// Perhitungan Pajak/Diskon (Math), Sapaan & Promo Hari (Date),
// Validasi Form (String & if/else), Kurir & Pembayaran (switch..case),
// Perulangan (for, while, do-while), Popup Modal & alert().
// ==========================================================================

const STORAGE_KEY = "nexus_gear_keranjang";
let keranjangMemori = []; // Fallback array di memori jika localStorage tidak tersedia

// --------------------------------------------------------------------------
// Manajemen Keranjang (localStorage + Array)
// --------------------------------------------------------------------------
function ambilKeranjang() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        keranjangMemori = parsed;
        return parsed;
      }
    }
  } catch (e) {
    // Fallback ke array memori jika akses localStorage diblokir
  }
  return keranjangMemori;
}

function simpanKeranjang(keranjang) {
  keranjangMemori = keranjang;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(keranjang));
  } catch (e) {
    // Abaikan jika localStorage tidak tersedia
  }
  perbaruiBadgeKeranjang();
}

function perbaruiBadgeKeranjang() {
  const keranjang = ambilKeranjang();
  let totalItem = 0;

  // Perulangan for untuk menjumlahkan qty keranjang
  for (let i = 0; i < keranjang.length; i++) {
    totalItem += keranjang[i].jumlah;
  }

  const badgeEls = document.querySelectorAll(".cart-count-badge");
  for (let i = 0; i < badgeEls.length; i++) {
    badgeEls[i].textContent = totalItem;
  }

  const cartBtnEls = document.querySelectorAll(".nexus-cart-btn");
  for (let i = 0; i < cartBtnEls.length; i++) {
    cartBtnEls[i].setAttribute("aria-label", "Keranjang belanja, " + totalItem + " item");
  }
}

// --------------------------------------------------------------------------
// Format & Perhitungan Harga (Math: round, ceil, floor, pow, sqrt)
// --------------------------------------------------------------------------
function formatRupiah(angka) {
  const nilaiBulat = Math.round(angka);
  return "Rp " + nilaiBulat.toLocaleString("id-ID");
}

function hitungHargaDiskon(harga, diskonPersen) {
  if (diskonPersen > 0) {
    const potongan = Math.floor((harga * diskonPersen) / 100);
    return harga - potongan;
  }
  return harga;
}

function hitungTotal(keranjang, kodeKurir = "") {
  let subtotal = 0;
  for (let i = 0; i < keranjang.length; i++) {
    const item = keranjang[i];
    subtotal += item.hargaFinal * item.jumlah;
  }

  // Pajak PPN 11% dibulatkan ke atas dengan Math.ceil
  const pajak = Math.ceil(subtotal * 0.11);
  const ongkir = kodeKurir ? hitungBiayaKurir(kodeKurir) : 0;

  // Bonus poin loyalitas menggunakan Math.floor & Math.sqrt
  const poinDidapat = subtotal > 0 ? Math.floor(Math.sqrt(subtotal / 1000)) : 0;

  // Promo hari tertentu menggunakan Date.getDay()
  const infoPromo = cekPromoHariIni();
  let diskonHari = 0;
  if (infoPromo.aktif && subtotal > 0) {
    diskonHari = Math.round(subtotal * (infoPromo.persen / 100));
  }

  const grandTotal = Math.max(0, subtotal + pajak + ongkir - diskonHari);

  return {
    subtotal: subtotal,
    pajak: pajak,
    ongkir: ongkir,
    diskonHari: diskonHari,
    grandTotal: grandTotal,
    poinDidapat: poinDidapat,
    infoPromo: infoPromo
  };
}

// --------------------------------------------------------------------------
// switch ... case untuk Kurir dan Metode Pembayaran
// --------------------------------------------------------------------------
function hitungBiayaKurir(kurir) {
  switch (kurir) {
    case "jne":
      return 20000;
    case "jnt":
      return 22000;
    case "sicepat":
      return 18000;
    case "instant":
      return 45000;
    default:
      return 0;
  }
}

function namaMetodePembayaran(metode) {
  switch (metode) {
    case "transfer":
      return "Transfer Bank (BCA / Mandiri)";
    case "ewallet":
      return "E-Wallet (GoPay / OVO / DANA)";
    case "cod":
      return "Bayar di Tempat (COD)";
    case "kartu":
      return "Kartu Kredit / Debit";
    default:
      return "Belum Dipilih";
  }
}

// --------------------------------------------------------------------------
// Date: Sapaan sesuai jam & getDay() untuk promo hari tertentu
// --------------------------------------------------------------------------
function dapatkanSapaanJam(tanggal = new Date()) {
  const jam = tanggal.getHours();
  if (jam >= 5 && jam < 11) {
    return "Selamat Pagi, Gamer!";
  } else if (jam >= 11 && jam < 15) {
    return "Selamat Siang, Gamer!";
  } else if (jam >= 15 && jam < 18) {
    return "Selamat Sore, Gamer!";
  } else {
    return "Selamat Malam, Gamer!";
  }
}

function cekPromoHariIni(tanggal = new Date()) {
  const hari = tanggal.getDay(); // 0 = Minggu, 5 = Jumat, 6 = Sabtu
  if (hari === 5 || hari === 6 || hari === 0) {
    return {
      aktif: true,
      persen: 5,
      pesan: "Promo Akhir Pekan: Ekstra Diskon 5% otomatis di keranjang!"
    };
  }
  return {
    aktif: false,
    persen: 0,
    pesan: "Gratis poin NEXUS untuk setiap transaksi hari ini."
  };
}

// --------------------------------------------------------------------------
// while & do-while: Rating Bintang & Nomor Pesanan Acak
// --------------------------------------------------------------------------
function buatBintangRating(rating) {
  let hasil = "";
  let i = 1;
  // Perulangan while untuk mencetak 5 bintang rating
  while (i <= 5) {
    if (i <= rating) {
      hasil += "★";
    } else {
      hasil += "☆";
    }
    i++;
  }
  return hasil;
}

function buatNomorPesanan() {
  // Menggunakan Math.pow dan do-while untuk menghasilkan 4 digit acak
  const min = Math.pow(10, 3); // 1000
  const max = Math.pow(10, 4) - 1; // 9999
  let kodeAcak = 0;
  let percobaan = 0;

  do {
    kodeAcak = Math.floor(Math.random() * (max - min + 1)) + min;
    percobaan++;
  } while (kodeAcak < 1000 && percobaan < 3);

  const tanggal = new Date();
  const tahun = String(tanggal.getFullYear()).substring(2, 4); // String.substring
  return "NXG-" + tahun + "-" + kodeAcak;
}

// --------------------------------------------------------------------------
// Popup Notifikasi (Bootstrap Modal)
// --------------------------------------------------------------------------
function tampilkanPopup(judul, pesanHtml) {
  const modalEl = document.getElementById("notifModal");
  if (!modalEl) {
    alert(judul + "\n\n" + pesanHtml.replace(/<[^>]+>/g, ""));
    return;
  }

  const titleEl = document.getElementById("notifModalTitle");
  const bodyEl = document.getElementById("notifModalBody");
  if (titleEl) titleEl.textContent = judul;
  if (bodyEl) bodyEl.innerHTML = pesanHtml;

  if (typeof bootstrap !== "undefined" && bootstrap.Modal) {
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();
  }
}

// --------------------------------------------------------------------------
// Operasi Keranjang: Tambah, Ubah Jumlah, Hapus, Kosongkan
// --------------------------------------------------------------------------
function cariProdukById(idProduk) {
  for (let i = 0; i < PRODUK_GAMING.length; i++) {
    if (PRODUK_GAMING[i].id === idProduk) {
      return PRODUK_GAMING[i];
    }
  }
  return null;
}

function tambahKeKeranjang(idProduk, tampilkanModal = true) {
  const produk = cariProdukById(idProduk);
  if (!produk) return false;

  if (produk.stok <= 0) {
    tampilkanPopup("Stok Habis", "Maaf, <strong>" + produk.nama + "</strong> sedang habis.");
    return false;
  }

  const keranjang = ambilKeranjang();
  const hargaFinal = hitungHargaDiskon(produk.harga, produk.diskon);
  let ditemukan = false;

  for (let i = 0; i < keranjang.length; i++) {
    if (keranjang[i].id === idProduk) {
      if (keranjang[i].jumlah < produk.stok) {
        keranjang[i].jumlah += 1;
      } else {
        tampilkanPopup(
          "Batas Stok",
          "Jumlah <strong>" + produk.nama + "</strong> di keranjang sudah mencapai batas stok (" + produk.stok + ")."
        );
        return false;
      }
      ditemukan = true;
      break;
    }
  }

  if (!ditemukan) {
    keranjang.push({
      id: produk.id,
      kode: produk.kode,
      nama: produk.nama,
      kategori: produk.kategori,
      hargaAsli: produk.harga,
      hargaFinal: hargaFinal,
      gambar: produk.gambar,
      jumlah: 1,
      stokMaks: produk.stok
    });
  }

  simpanKeranjang(keranjang);
  if (tampilkanModal) {
    tampilkanPopup(
      "Berhasil Ditambahkan",
      "<strong>" + produk.nama + "</strong> (" + formatRupiah(hargaFinal) + ") telah masuk ke keranjang belanja Anda."
    );
  }
  return true;
}

function beliSekarang(idProduk) {
  const berhasil = tambahKeKeranjang(idProduk, false);
  if (berhasil && typeof window !== "undefined") {
    window.location.href = "checkout.html";
  }
}

function ubahJumlahItem(idProduk, delta) {
  const keranjang = ambilKeranjang();
  for (let i = 0; i < keranjang.length; i++) {
    if (keranjang[i].id === idProduk) {
      const jumlahBaru = keranjang[i].jumlah + delta;
      if (jumlahBaru <= 0) {
        keranjang.splice(i, 1);
      } else if (jumlahBaru <= keranjang[i].stokMaks) {
        keranjang[i].jumlah = jumlahBaru;
      } else {
        tampilkanPopup("Batas Stok", "Stok maksimal untuk produk ini adalah " + keranjang[i].stokMaks + ".");
        return;
      }
      break;
    }
  }
  simpanKeranjang(keranjang);
  renderHalamanKeranjang();
}

function hapusItemKeranjang(idProduk) {
  const keranjang = ambilKeranjang();
  const keranjangBaru = [];
  for (let i = 0; i < keranjang.length; i++) {
    if (keranjang[i].id !== idProduk) {
      keranjangBaru.push(keranjang[i]);
    }
  }
  simpanKeranjang(keranjangBaru);
  renderHalamanKeranjang();
}

function kosongkanKeranjangDenganAlert() {
  const keranjang = ambilKeranjang();
  if (keranjang.length === 0) {
    alert("Keranjang belanja Anda sudah kosong!");
    return;
  }
  simpanKeranjang([]);
  renderHalamanKeranjang();
  // Satu notifikasi sederhana memakai alert() sesuai pemetaan materi modul
  alert("Seluruh isi keranjang belanja telah dikosongkan.");
}

// --------------------------------------------------------------------------
// Render Kartu Produk (for loop, if/else if/else, inline style, div/span)
// --------------------------------------------------------------------------
function buatHtmlKartuProduk(produk) {
  const hargaFinal = hitungHargaDiskon(produk.harga, produk.diskon);

  // if / else if / else untuk status stok
  let badgeStokHtml = "";
  if (produk.stok === 0) {
    badgeStokHtml = '<span class="badge bg-danger" style="font-size: 0.72rem;">Stok Habis</span>';
  } else if (produk.stok <= 3) {
    badgeStokHtml = '<span class="badge bg-warning text-dark" style="font-size: 0.72rem;">Stok Terbatas (' + produk.stok + ')</span>';
  } else {
    badgeStokHtml = '<span class="badge bg-success" style="font-size: 0.72rem;">Tersedia (' + produk.stok + ')</span>';
  }

  let badgeDiskonHtml = "";
  if (produk.diskon > 0) {
    badgeDiskonHtml = '<span class="badge-promo position-absolute top-0 end-0 m-2">-' + produk.diskon + '%</span>';
  }

  const hargaCoretHtml = produk.diskon > 0
    ? '<span class="price-old me-2">' + formatRupiah(produk.harga) + "</span>"
    : "";

  const tombolDisabled = produk.stok === 0 ? "disabled" : "";
  const labelTombol = produk.stok === 0 ? "Habis" : "+ Keranjang";
  const bintang = buatBintangRating(produk.rating);
  const kategoriUpper = produk.kategori.toUpperCase(); // String.toUpperCase

  return (
    '<div class="col-sm-6 col-lg-3">' +
      '<div class="gaming-card">' +
        '<div class="card-img-wrap">' +
          badgeDiskonHtml +
          '<img src="' + produk.gambar + '" alt="' + produk.nama + '" style="border-radius: 8px;">' +
        "</div>" +
        '<div class="card-body">' +
          '<div class="d-flex justify-content-between align-items-center mb-2">' +
            '<span class="text-uppercase small fw-semibold" style="color: #e0b878;">' + kategoriUpper + "</span>" +
            badgeStokHtml +
          "</div>" +
          '<h5 class="card-title fs-6 fw-bold mb-1">' + produk.nama + "</h5>" +
          '<div class="rating-stars mb-2" title="Rating ' + produk.rating + '/5">' + bintang + "</div>" +
          '<p class="small text-secondary mb-3 flex-grow-1">' + produk.deskripsi + "</p>" +
          '<div class="mb-3">' +
            hargaCoretHtml +
            '<span class="price-tag">' + formatRupiah(hargaFinal) + "</span>" +
          "</div>" +
          '<div class="d-grid gap-2">' +
            '<button class="btn btn-outline-neon w-100" onclick="tambahKeKeranjang(' + produk.id + ')" ' + tombolDisabled + ">" +
              labelTombol +
            "</button>" +
            '<button class="btn btn-neon w-100" onclick="beliSekarang(' + produk.id + ')" ' + tombolDisabled + ">" +
              (produk.stok === 0 ? "Stok Habis" : "Beli Sekarang") +
            "</button>" +
          "</div>" +
        "</div>" +
      "</div>" +
    "</div>"
  );
}

// --------------------------------------------------------------------------
// Filter & Pencarian Produk (Array.concat, String.toLowerCase, substring)
// --------------------------------------------------------------------------
function filterDanUrutkanProduk(daftarProduk, kataKunci, kategoriDipilih, urutanHarga) {
  const query = (kataKunci || "").toLowerCase().trim();
  const grupDiskon = [];
  const grupReguler = [];

  for (let i = 0; i < daftarProduk.length; i++) {
    const p = daftarProduk[i];
    const cocokKategori = !kategoriDipilih || kategoriDipilih === "Semua" || p.kategori === kategoriDipilih;
    const namaLower = p.nama.toLowerCase();
    const deskripsiLower = p.deskripsi.toLowerCase();
    const cocokCari = query.length === 0 || namaLower.indexOf(query) !== -1 || deskripsiLower.indexOf(query) !== -1;

    if (cocokKategori && cocokCari) {
      if (p.diskon > 0) {
        grupDiskon.push(p);
      } else {
        grupReguler.push(p);
      }
    }
  }

  // Menggunakan Array.concat() untuk menggabungkan produk promo dan reguler
  let hasil = grupDiskon.concat(grupReguler);

  if (urutanHarga === "termurah") {
    hasil.sort(function (a, b) {
      return hitungHargaDiskon(a.harga, a.diskon) - hitungHargaDiskon(b.harga, b.diskon);
    });
  } else if (urutanHarga === "termahal") {
    hasil.sort(function (a, b) {
      return hitungHargaDiskon(b.harga, b.diskon) - hitungHargaDiskon(a.harga, a.diskon);
    });
  }

  return hasil;
}

// --------------------------------------------------------------------------
// Validasi Form (if / else if / else, String.length, String.substring)
// --------------------------------------------------------------------------
function validasiForm(data, tipe) {
  if (tipe === "checkout") {
    if (!data.nama || data.nama.trim().length < 3) {
      return { valid: false, pesan: "Nama lengkap wajib diisi minimal 3 karakter." };
    } else if (!data.email || data.email.indexOf("@") === -1 || data.email.indexOf(".") === -1) {
      return { valid: false, pesan: "Masukkan alamat email yang valid (mengandung @ dan titik)." };
    } else if (!data.telepon || data.telepon.trim().length < 10 || data.telepon.trim().length > 14) {
      return { valid: false, pesan: "Nomor telepon harus terdiri dari 10 hingga 14 digit." };
    } else if (data.telepon.trim().substring(0, 2) !== "08") {
      return { valid: false, pesan: "Nomor telepon harus diawali dengan '08'." };
    } else if (!data.alamat || data.alamat.trim().length < 10) {
      return { valid: false, pesan: "Alamat pengiriman wajib diisi lengkap (minimal 10 karakter)." };
    } else if (!data.kurir) {
      return { valid: false, pesan: "Pilih salah satu jasa kurir pengiriman." };
    } else if (!data.pembayaran) {
      return { valid: false, pesan: "Pilih salah satu metode pembayaran." };
    }
    return { valid: true, pesan: "Data checkout valid." };
  }

  if (tipe === "kontak") {
    if (!data.nama || data.nama.trim().length < 2) {
      return { valid: false, pesan: "Nama pengirim wajib diisi." };
    } else if (!data.email || data.email.indexOf("@") === -1) {
      return { valid: false, pesan: "Format email tidak valid." };
    } else if (!data.subjek || data.subjek.trim().length < 3) {
      return { valid: false, pesan: "Subjek pesan minimal 3 karakter." };
    } else if (!data.pesan || data.pesan.trim().length < 10) {
      return { valid: false, pesan: "Isi pesan minimal 10 karakter." };
    }
    return { valid: true, pesan: "Pesan siap dikirim." };
  }

  return { valid: false, pesan: "Tipe form tidak dikenali." };
}

// --------------------------------------------------------------------------
// Inisialisasi Halaman
// --------------------------------------------------------------------------
function renderHalamanBeranda() {
  const sapaanEl = document.getElementById("sapaanJam");
  const promoEl = document.getElementById("infoPromoHari");
  if (sapaanEl) {
    sapaanEl.textContent = dapatkanSapaanJam();
  }
  if (promoEl) {
    const promo = cekPromoHariIni();
    promoEl.textContent = promo.pesan;
  }

  const wadahUnggulan = document.getElementById("daftarProdukUnggulan");
  if (!wadahUnggulan) return;

  let html = "";
  for (let i = 0; i < PRODUK_GAMING.length; i++) {
    if (PRODUK_GAMING[i].unggulan) {
      html += buatHtmlKartuProduk(PRODUK_GAMING[i]);
    }
  }
  wadahUnggulan.innerHTML = html;
}

function renderHalamanProduk() {
  const wadahKatalog = document.getElementById("daftarKatalogProduk");
  if (!wadahKatalog) return;

  const inputCari = document.getElementById("inputPencarian");
  const selectKategori = document.getElementById("filterKategori");
  const selectUrutan = document.getElementById("urutanHarga");
  const infoJumlah = document.getElementById("jumlahProdukTampil");

  const kataKunci = inputCari ? inputCari.value : "";
  const kategori = selectKategori ? selectKategori.value : "Semua";
  const urutan = selectUrutan ? selectUrutan.value : "default";

  const hasil = filterDanUrutkanProduk(PRODUK_GAMING, kataKunci, kategori, urutan);

  if (infoJumlah) {
    infoJumlah.textContent = "Menampilkan " + hasil.length + " dari " + PRODUK_GAMING.length + " produk";
  }

  if (hasil.length === 0) {
    wadahKatalog.innerHTML =
      '<div class="col-12"><div class="panel-dark text-center py-5">' +
      '<h5 class="mb-2">Produk tidak ditemukan</h5>' +
      '<p class="text-secondary mb-0">Coba kata kunci lain atau pilih kategori "Semua".</p>' +
      "</div></div>";
    return;
  }

  let html = "";
  for (let i = 0; i < hasil.length; i++) {
    html += buatHtmlKartuProduk(hasil[i]);
  }
  wadahKatalog.innerHTML = html;
}

function inisialisasiHalamanProduk() {
  const wadahKatalog = document.getElementById("daftarKatalogProduk");
  if (!wadahKatalog) return;

  const params = new URLSearchParams(window.location.search);
  const katParam = params.get("kategori");
  const cariParam = params.get("cari");

  const selectKategori = document.getElementById("filterKategori");
  const inputCari = document.getElementById("inputPencarian");
  const selectUrutan = document.getElementById("urutanHarga");

  if (katParam && selectKategori) {
    selectKategori.value = katParam;
  }
  if (cariParam && inputCari) {
    inputCari.value = cariParam;
  }

  if (inputCari) inputCari.addEventListener("input", renderHalamanProduk);
  if (selectKategori) selectKategori.addEventListener("change", renderHalamanProduk);
  if (selectUrutan) selectUrutan.addEventListener("change", renderHalamanProduk);

  renderHalamanProduk();
}

function renderHalamanKeranjang() {
  const tbody = document.getElementById("tabelIsiKeranjang");
  if (!tbody) return;

  const keranjang = ambilKeranjang();
  const btnCheckout = document.getElementById("btnLanjutCheckout");

  if (keranjang.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="5" class="text-center py-5 text-secondary">' +
      'Keranjang belanja masih kosong. <a href="produk.html" style="color: #9a6b32;">Lihat Katalog Produk</a>' +
      "</td></tr>";
    if (btnCheckout) btnCheckout.classList.add("disabled");
  } else {
    let html = "";
    for (let i = 0; i < keranjang.length; i++) {
      const item = keranjang[i];
      const totalBaris = item.hargaFinal * item.jumlah;
      html +=
        "<tr>" +
          "<td>" +
            '<div class="d-flex align-items-center gap-3">' +
              '<img src="' + item.gambar + '" alt="' + item.nama + '" width="56" height="56" style="object-fit:contain; background:#f8fafc; border-radius:8px; padding:4px;">' +
              "<div>" +
                '<div class="fw-bold">' + item.nama + "</div>" +
                '<small class="text-secondary">' + item.kode + " · " + item.kategori + "</small>" +
              "</div>" +
            "</div>" +
          "</td>" +
          "<td>" + formatRupiah(item.hargaFinal) + "</td>" +
          "<td>" +
            '<div class="input-group input-group-sm" style="width: 115px;">' +
              '<button class="btn btn-outline-dark" type="button" onclick="ubahJumlahItem(' + item.id + ', -1)">-</button>' +
              '<span class="form-control text-center bg-white text-dark">' + item.jumlah + "</span>" +
              '<button class="btn btn-outline-dark" type="button" onclick="ubahJumlahItem(' + item.id + ', 1)">+</button>' +
            "</div>" +
          "</td>" +
          '<td class="fw-bold" style="color: #9a6b32;">' + formatRupiah(totalBaris) + "</td>" +
          '<td><button class="btn btn-sm btn-outline-danger" onclick="hapusItemKeranjang(' + item.id + ')">Hapus</button></td>' +
        "</tr>";
    }
    tbody.innerHTML = html;
    if (btnCheckout) btnCheckout.classList.remove("disabled");
  }

  const ringkasan = hitungTotal(keranjang);
  const elSub = document.getElementById("keranjangSubtotal");
  const elDiskon = document.getElementById("keranjangDiskonHari");
  const elPajak = document.getElementById("keranjangPajak");
  const elTotal = document.getElementById("keranjangTotal");
  const elPoin = document.getElementById("keranjangPoin");

  if (elSub) elSub.textContent = formatRupiah(ringkasan.subtotal);
  if (elDiskon) elDiskon.textContent = "-" + formatRupiah(ringkasan.diskonHari);
  if (elPajak) elPajak.textContent = formatRupiah(ringkasan.pajak);
  if (elTotal) elTotal.textContent = formatRupiah(ringkasan.grandTotal);
  if (elPoin) elPoin.textContent = "+" + ringkasan.poinDidapat + " Poin NEXUS";
}

function renderRingkasanCheckout() {
  const tbody = document.getElementById("tabelRingkasanCheckout");
  if (!tbody) return;

  const keranjang = ambilKeranjang();
  const kurirDipilih = document.querySelector('input[name="kurir"]:checked');
  const kodeKurir = kurirDipilih ? kurirDipilih.value : "jne";

  if (keranjang.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="3" class="text-center text-secondary py-3">Keranjang kosong.</td></tr>';
  } else {
    let html = "";
    for (let i = 0; i < keranjang.length; i++) {
      const item = keranjang[i];
      html +=
        "<tr>" +
          "<td>" + item.nama + " <span class='text-secondary'>x" + item.jumlah + "</span></td>" +
          '<td class="text-end">' + formatRupiah(item.hargaFinal * item.jumlah) + "</td>" +
        "</tr>";
    }
    tbody.innerHTML = html;
  }

  const total = hitungTotal(keranjang, kodeKurir);
  const elSub = document.getElementById("coSubtotal");
  const elOngkir = document.getElementById("coOngkir");
  const elPajak = document.getElementById("coPajak");
  const elDiskon = document.getElementById("coDiskonHari");
  const elGrand = document.getElementById("coGrandTotal");

  if (elSub) elSub.textContent = formatRupiah(total.subtotal);
  if (elOngkir) elOngkir.textContent = formatRupiah(total.ongkir);
  if (elPajak) elPajak.textContent = formatRupiah(total.pajak);
  if (elDiskon) elDiskon.textContent = "-" + formatRupiah(total.diskonHari);
  if (elGrand) elGrand.textContent = formatRupiah(total.grandTotal);
}

function inisialisasiHalamanCheckout() {
  const formCheckout = document.getElementById("formCheckout");
  if (!formCheckout) return;

  const radioKurir = document.querySelectorAll('input[name="kurir"]');
  for (let i = 0; i < radioKurir.length; i++) {
    radioKurir[i].addEventListener("change", renderRingkasanCheckout);
  }

  renderRingkasanCheckout();

  formCheckout.addEventListener("submit", function (e) {
    e.preventDefault();
    const keranjang = ambilKeranjang();
    if (keranjang.length === 0) {
      tampilkanPopup("Keranjang Kosong", "Tambahkan produk ke keranjang terlebih dahulu sebelum checkout.");
      return;
    }

    const kurirEl = document.querySelector('input[name="kurir"]:checked');
    const bayarEl = document.querySelector('input[name="pembayaran"]:checked');

    const dataForm = {
      nama: document.getElementById("coNama").value,
      email: document.getElementById("coEmail").value,
      telepon: document.getElementById("coTelepon").value,
      alamat: document.getElementById("coAlamat").value,
      kurir: kurirEl ? kurirEl.value : "",
      pembayaran: bayarEl ? bayarEl.value : ""
    };

    const cek = validasiForm(dataForm, "checkout");
    if (!cek.valid) {
      tampilkanPopup("Validasi Gagal", '<span class="text-warning">' + cek.pesan + "</span>");
      return;
    }

    const rincian = hitungTotal(keranjang, dataForm.kurir);
    const nomorPesanan = buatNomorPesanan();
    const tanggalPesanan = new Date().toLocaleString("id-ID", {
      dateStyle: "long",
      timeStyle: "short"
    });
    const metodeLabel = namaMetodePembayaran(dataForm.pembayaran);

    const strukHtml =
      '<div class="p-3 rounded" style="background:#f8f8fa; border:1px dashed #9a6b32;">' +
        '<div class="d-flex justify-content-between mb-2"><span>No. Pesanan:</span><strong style="color:#9a6b32;">' + nomorPesanan + "</strong></div>" +
        '<div class="d-flex justify-content-between mb-2"><span>Tanggal:</span><span>' + tanggalPesanan + "</span></div>" +
        '<div class="d-flex justify-content-between mb-2"><span>Pemesan:</span><span>' + dataForm.nama + "</span></div>" +
        '<div class="d-flex justify-content-between mb-2"><span>Kurir:</span><span>' + dataForm.kurir.toUpperCase() + " (" + formatRupiah(rincian.ongkir) + ")</span></div>" +
        '<div class="d-flex justify-content-between mb-2"><span>Pembayaran:</span><span>' + metodeLabel + "</span></div>" +
        '<hr style="border-color: rgba(148,163,184,0.25);">' +
        '<div class="d-flex justify-content-between fs-5 fw-bold"><span>Total Bayar:</span><span style="color:#9a6b32;">' + formatRupiah(rincian.grandTotal) + "</span></div>" +
        '<div class="small text-secondary mt-2">Bonus: +' + rincian.poinDidapat + " Poin NEXUS</div>" +
      "</div>";

    simpanKeranjang([]);
    formCheckout.reset();
    renderRingkasanCheckout();
    tampilkanPopup("Pesanan Dikonfirmasi! (Struk Dummy)", strukHtml);
  });

  formCheckout.addEventListener("reset", function () {
    setTimeout(renderRingkasanCheckout, 10);
  });
}

function inisialisasiHalamanKontak() {
  const formKontak = document.getElementById("formKontak");
  if (!formKontak) return;

  formKontak.addEventListener("submit", function (e) {
    e.preventDefault();
    const dataKontak = {
      nama: document.getElementById("ktNama").value,
      email: document.getElementById("ktEmail").value,
      subjek: document.getElementById("ktSubjek").value,
      pesan: document.getElementById("ktPesan").value
    };

    const cek = validasiForm(dataKontak, "kontak");
    if (!cek.valid) {
      tampilkanPopup("Validasi Pesan", '<span class="text-warning">' + cek.pesan + "</span>");
      return;
    }

    tampilkanPopup(
      "Pesan Terkirim!",
      "Terima kasih <strong>" + dataKontak.nama + "</strong>. Pesan Anda dengan subjek <em>\"" + dataKontak.subjek + "\"</em> telah kami terima (simulasi)."
    );
    formKontak.reset();
  });
}

// --------------------------------------------------------------------------
// Interactive Navbar: Active State, Dropdown, Mobile Drawer, Scroll Shadow
// --------------------------------------------------------------------------
function setMenuNavAktif() {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  const filename = path.substring(path.lastIndexOf("/") + 1).toLowerCase() || "index.html";
  const params = new URLSearchParams(window.location.search);
  const kategoriParam = params.get("kategori");

  let activeKey = "";
  let activeKategori = "";

  if (filename === "" || filename === "index.html") {
    activeKey = "beranda";
  } else if (filename === "produk.html") {
    if (kategoriParam) {
      activeKey = "kategori";
      activeKategori = kategoriParam;
    } else {
      activeKey = "semua";
    }
  } else if (filename === "kontak.html") {
    activeKey = "kontak";
  }

  // Active state pada menu desktop
  const desktopLinks = document.querySelectorAll(".nexus-nav-link[data-nav]");
  for (let i = 0; i < desktopLinks.length; i++) {
    if (desktopLinks[i].getAttribute("data-nav") === activeKey) {
      desktopLinks[i].classList.add("active");
    } else {
      desktopLinks[i].classList.remove("active");
    }
  }

  // Active state pada item dropdown & mobile kategori
  const dropdownItems = document.querySelectorAll("[data-kat]");
  for (let i = 0; i < dropdownItems.length; i++) {
    const katVal = dropdownItems[i].getAttribute("data-kat");
    if (activeKategori && katVal.toLowerCase() === activeKategori.toLowerCase()) {
      dropdownItems[i].classList.add("active");
    } else {
      dropdownItems[i].classList.remove("active");
    }
  }

  // Active state pada link mobile
  const mobileLinks = document.querySelectorAll(".nexus-mobile-link[data-nav]");
  for (let i = 0; i < mobileLinks.length; i++) {
    if (mobileLinks[i].getAttribute("data-nav") === activeKey && !activeKategori) {
      mobileLinks[i].classList.add("active");
    } else {
      mobileLinks[i].classList.remove("active");
    }
  }
}

function inisialisasiDropdownKategori() {
  const wrapper = document.getElementById("wrapperDropdownKategori");
  const toggleBtn = document.getElementById("btnKategoriDropdown");
  if (!wrapper || !toggleBtn) return;

  function tutupDropdown() {
    wrapper.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  function bukaDropdown() {
    wrapper.classList.add("is-open");
    toggleBtn.setAttribute("aria-expanded", "true");
  }

  toggleBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    const isOpen = wrapper.classList.contains("is-open");
    if (isOpen) {
      tutupDropdown();
    } else {
      bukaDropdown();
    }
  });

  document.addEventListener("click", function (e) {
    if (!wrapper.contains(e.target)) {
      tutupDropdown();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && wrapper.classList.contains("is-open")) {
      tutupDropdown();
      toggleBtn.focus();
    }
  });
}

function inisialisasiMenuMobile() {
  const btnHamburger = document.getElementById("btnHamburgerMobile");
  const btnSearchToggle = document.getElementById("btnSearchToggleMobile");
  const mobilePanel = document.getElementById("nexusMobileMenu");

  if (!mobilePanel) return;

  const iconBars = btnHamburger ? btnHamburger.querySelector(".hamburger-icon-bars") : null;
  const iconClose = btnHamburger ? btnHamburger.querySelector(".hamburger-icon-close") : null;

  function tutupMobilePanel() {
    mobilePanel.classList.remove("is-open");
    if (btnHamburger) {
      btnHamburger.setAttribute("aria-expanded", "false");
      btnHamburger.setAttribute("aria-label", "Buka menu navigasi");
    }
    if (btnSearchToggle) {
      btnSearchToggle.setAttribute("aria-expanded", "false");
    }
    if (iconBars) iconBars.classList.remove("d-none");
    if (iconClose) iconClose.classList.add("d-none");
  }

  function bukaMobilePanel(fokusSearch = false) {
    mobilePanel.classList.add("is-open");
    if (btnHamburger) {
      btnHamburger.setAttribute("aria-expanded", "true");
      btnHamburger.setAttribute("aria-label", "Tutup menu navigasi");
    }
    if (btnSearchToggle) {
      btnSearchToggle.setAttribute("aria-expanded", "true");
    }
    if (iconBars) iconBars.classList.add("d-none");
    if (iconClose) iconClose.classList.remove("d-none");

    if (fokusSearch) {
      const inputMobile = document.getElementById("navInputCariMobile");
      if (inputMobile) {
        setTimeout(function () {
          inputMobile.focus();
        }, 100);
      }
    }
  }

  if (btnHamburger) {
    btnHamburger.addEventListener("click", function (e) {
      e.stopPropagation();
      if (mobilePanel.classList.contains("is-open")) {
        tutupMobilePanel();
      } else {
        bukaMobilePanel(false);
      }
    });
  }

  if (btnSearchToggle) {
    btnSearchToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      if (mobilePanel.classList.contains("is-open")) {
        const inputMobile = document.getElementById("navInputCariMobile");
        if (inputMobile) inputMobile.focus();
      } else {
        bukaMobilePanel(true);
      }
    });
  }

  const mobileLinks = mobilePanel.querySelectorAll(".nexus-mobile-link");
  for (let i = 0; i < mobileLinks.length; i++) {
    mobileLinks[i].addEventListener("click", function () {
      tutupMobilePanel();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mobilePanel.classList.contains("is-open")) {
      tutupMobilePanel();
      if (btnHamburger) btnHamburger.focus();
    }
  });
}

function inisialisasiPencarianNavbar() {
  const formNavCari = document.getElementById("formNavCari");
  const formNavCariMobile = document.getElementById("formNavCariMobile");

  function tanganiProsesCari(inputEl) {
    const kata = inputEl ? inputEl.value.trim() : "";
    window.location.href = "produk.html?cari=" + encodeURIComponent(kata);
  }

  if (formNavCari) {
    formNavCari.addEventListener("submit", function (e) {
      e.preventDefault();
      tanganiProsesCari(document.getElementById("navInputCari"));
    });
  }

  if (formNavCariMobile) {
    formNavCariMobile.addEventListener("submit", function (e) {
      e.preventDefault();
      tanganiProsesCari(document.getElementById("navInputCariMobile"));
    });
  }
}

function inisialisasiHeaderScroll() {
  const headerEl = document.getElementById("header");
  if (!headerEl) return;

  function updateScroll() {
    if (window.scrollY > 10) {
      headerEl.classList.add("is-scrolled");
    } else {
      headerEl.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    perbaruiBadgeKeranjang();
    setMenuNavAktif();
    inisialisasiDropdownKategori();
    inisialisasiMenuMobile();
    inisialisasiPencarianNavbar();
    inisialisasiHeaderScroll();
    renderHalamanBeranda();
    inisialisasiHalamanProduk();
    renderHalamanKeranjang();
    inisialisasiHalamanCheckout();
    inisialisasiHalamanKontak();
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    hitungHargaDiskon,
    hitungTotal,
    hitungBiayaKurir,
    namaMetodePembayaran,
    dapatkanSapaanJam,
    cekPromoHariIni,
    buatBintangRating,
    buatNomorPesanan,
    filterDanUrutkanProduk,
    validasiForm
  };
}
