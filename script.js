// 1. Ganti cabang kedai saat tombol "Ubah" diklik
const daftarCabang = [
  "Kopi Senja · Cabang Melati",
  "Kopi Senja · Cabang Senopati",
  "Kopi Senja · Cabang Tebet"
];
let indeksCabang = 0;

const tombolUbahCabang = document.getElementById("tombol-ubah-cabang");
const namaCabangEl = document.getElementById("nama-cabang");
const statusCabangEl = document.getElementById("status-cabang");

if (tombolUbahCabang && namaCabangEl) {
  tombolUbahCabang.addEventListener("click", () => {
    indeksCabang = (indeksCabang + 1) % daftarCabang.length;
    const cabangBaru = daftarCabang[indeksCabang];
    namaCabangEl.textContent = cabangBaru;

    if (statusCabangEl) {
      statusCabangEl.textContent = `Lokasi kedai diubah menjadi ${cabangBaru}`;
    }
  });
}

// 2. Keranjang belanja pada kartu produk favorit
const tombolTambah = document.querySelectorAll(".add-btn");
const jumlahItemEl = document.getElementById("jumlah-item");
const statusKeranjangEl = document.getElementById("status-keranjang");

let totalItem = 0;
let totalHarga = 0;

function formatRupiah(angka) {
  return `Rp${Number(angka).toLocaleString("id-ID")}`;
}

tombolTambah.forEach((btn) => {
  btn.addEventListener("click", () => {
    const namaMenu = btn.dataset.nama || "Item";
    const hargaMenu = Number(btn.dataset.harga) || 0;

    totalItem += 1;
    totalHarga += hargaMenu;

    if (jumlahItemEl) {
      jumlahItemEl.textContent = String(totalItem);
    }
    if (statusKeranjangEl) {
      statusKeranjangEl.textContent = `${namaMenu} ditambahkan · ${totalItem} item (${formatRupiah(totalHarga)})`;
    }
  });
});

// 3. Navigasi tab bawah
const navTabs = document.querySelectorAll(".nav-tab");

navTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    navTabs.forEach((item) => {
      const aktif = item === tab;
      item.classList.toggle("is-active", aktif);
      item.setAttribute("aria-current", aktif ? "page" : "false");
    });

    if (tab.dataset.tab === "menu") {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    } else if (tab.dataset.tab === "beranda") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (tab.dataset.tab === "keranjang" && statusKeranjangEl) {
      statusKeranjangEl.textContent = `Keranjang saat ini: ${totalItem} item · ${formatRupiah(totalHarga)}`;
    }
  });
});