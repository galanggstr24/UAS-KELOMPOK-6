import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

// ===== BAGIAN 1: TIPE DATA, KONSTANTA, DAN DATA AWAL =====

// Struktur satu data barang.
interface Barang {
  id: number;
  nama: string;
  kategori: string;
  harga: number;
  stok: number;
}

// Struktur hasil perhitungan satu transaksi.
interface HasilHitung {
  subtotal: number;
  persen: number;
  potongan: number;
  total: number;
}

// Membuat input terminal.
const rl = readline.createInterface({ input, output });

// Nilai tetap yang tidak berubah.
const namaToko: string = "Toko Baju Modaku";
const daftarUkuran: string[] = ["S", "M", "L", "XL", "XXL"];

// Data awal (seed) disimpan di array dalam memori.
const dataBarang: Barang[] = [
  { id: 1, nama: "Kaos", kategori: "Atasan", harga: 75000, stok: 10 },
  { id: 2, nama: "Kemeja Lengan Panjang", kategori: "Atasan", harga: 130000, stok: 10 },
  { id: 3, nama: "Kemeja Lengan Pendek", kategori: "Atasan", harga: 120000, stok: 10 },
  { id: 4, nama: "Celana", kategori: "Bawahan", harga: 150000, stok: 10 },
  { id: 5, nama: "Celana Pendek", kategori: "Bawahan", harga: 110000, stok: 10 },
];

// Menerima input dari pengguna dan membuang spasi di awal/akhir.
async function tanya(pesan: string): Promise<string> {
  return (await rl.question(pesan)).trim();
}

// Mengubah angka menjadi format rupiah.
function formatRupiah(angka: number): string {
  return `Rp${angka.toLocaleString("id-ID")}`;
}

// Memeriksa teks: tidak kosong, berupa angka, dan tidak negatif.
function angkaValid(teks: string): boolean {
  return teks !== "" && !Number.isNaN(Number(teks)) && Number(teks) >= 0;
}

// Memeriksa harga: harus lebih dari 0 dan kelipatan 500.
function hargaValid(harga: number): boolean {
  return harga > 0 && harga % 500 === 0;
}

// Membaca teks dari pengguna sampai tidak kosong.
async function bacaTeks(pesan: string): Promise<string> {
  let hasil: string = "";
  while (hasil === "") {
    hasil = await tanya(pesan);
    if (hasil === "") {
      console.log("Input tidak boleh kosong.");
    }
  }
  return hasil;
}

// Membaca angka dari pengguna sampai valid (opsional harus bilangan bulat).
async function bacaAngka(pesan: string, bulat: boolean): Promise<number> {
  while (true) {
    const teks: string = await tanya(pesan);
    if (!angkaValid(teks)) {
      console.log("Input harus berupa angka valid (tidak kosong dan tidak negatif).");
      continue;
    }
    const angka: number = Number(teks);
    if (bulat && !Number.isInteger(angka)) {
      console.log("Input harus berupa bilangan bulat.");
      continue;
    }
    return angka;
  }
}

// Membuat ID baru yang unik: ID terbesar saat ini + 1.
function buatIdBaru(): number {
  let idTerbesar: number = 0;
  for (const barang of dataBarang) {
    if (barang.id > idTerbesar) {
      idTerbesar = barang.id;
    }
  }
  return idTerbesar + 1;
}
// Menjumlahkan stok seluruh barang menggunakan while.
function hitungTotalStok(): number {
  let total: number = 0;
  let i: number = 0;
  while (i < dataBarang.length) {
    total += dataBarang[i]!.stok;
    i++;
  }
  return total;
}
// Menentukan persentase diskon berdasarkan total belanja (aturan sama dengan UTS).
function tentukanDiskon(totalBelanja: number): number {
  let persen: number;
  if (totalBelanja >= 500000) {
    persen = 15;
  } else if (totalBelanja >= 300000) {
    persen = 10;
  } else if (totalBelanja >= 100000) {
    persen = 5;
  } else {
    persen = 0;
  }
  return persen;
}

// Menghitung subtotal, diskon, potongan, dan total pembayaran.
function hitungTotal(harga: number, jumlah: number): HasilHitung {
  const subtotal: number = harga * jumlah;
  const persen: number = tentukanDiskon(subtotal);

  // Potongan = subtotal x persen / 100 (memakai compound operator).
  let potongan: number = subtotal;
  potongan *= persen;
  potongan /= 100;

  // Total bayar = subtotal - potongan.
  let total: number = subtotal;
  total -= potongan;

  return { subtotal, persen, potongan, total };
}
// Menampilkan seluruh data barang dalam bentuk tabel.
function tampilSemuaData(): void {
  console.log("\n=== DAFTAR BARANG ===");

  // Menangani data kosong.
  if (dataBarang.length === 0) {
    console.log("Data barang masih kosong.");
    return;
  }

  console.log("ID | Nama                    | Kategori | Harga      | Stok");
  for (let i: number = 0; i < dataBarang.length; i++) {
    const b: Barang = dataBarang[i]!;
    console.log(
      `${String(b.id).padEnd(2)} | ${b.nama.padEnd(23)} | ${b.kategori.padEnd(8)} | ${formatRupiah(b.harga).padEnd(10)} | ${b.stok}`
    );
  }

  // Menghitung rata-rata stok per barang (operator pembagian).
  const totalStok: number = hitungTotalStok();
  const rataStok: number = totalStok / dataBarang.length;
  console.log(`Total stok seluruh barang: ${totalStok} (rata-rata ${rataStok.toFixed(1)} per barang)`);
}

// Menampilkan detail satu barang berdasarkan ID.
function tampilDetailById(id: number): void {
  const barang: Barang | undefined = dataBarang.find((b) => b.id === id);
  if (barang === undefined) {
    console.log(`Barang dengan ID ${id} tidak ditemukan.`);
    return;
  }
  console.log("\n=== DETAIL BARANG ===");
  console.log(`ID       : ${barang.id}`);
  console.log(`Nama     : ${barang.nama}`);
  console.log(`Kategori : ${barang.kategori}`);
  console.log(`Harga    : ${formatRupiah(barang.harga)}`);
  console.log(`Stok     : ${barang.stok}`);
}
// Sub-menu Read: tampil semua atau detail berdasarkan ID.
async function menuRead(): Promise<void> {
  console.log("\n--- LIHAT DATA ---");
  console.log("1. Tampilkan semua barang");
  console.log("2. Lihat detail berdasarkan ID");
  const pilih: string = await tanya("Pilih (1-2): ");

  if (pilih === "1") {
    tampilSemuaData();
  } else if (pilih === "2") {
    const id: number = await bacaAngka("Masukkan ID barang: ", true);
    tampilDetailById(id);
  } else {
    console.log("Pilihan tidak valid.");
  }
}
// Menambah barang baru dengan validasi input.
async function tambahData(): Promise<void> {
  console.log("\n--- TAMBAH BARANG ---");
  const nama: string = await bacaTeks("Nama barang: ");
  const kategori: string = await bacaTeks("Kategori (Atasan/Bawahan): ");

  // Harga harus valid (lebih dari 0 dan kelipatan 500).
  let harga: number = 0;
  let hargaOk: boolean = false;
  while (!hargaOk) {
    harga = await bacaAngka("Harga: Rp", false);
    if (hargaValid(harga)) {
      hargaOk = true;
    } else {
      console.log("Harga harus lebih dari 0 dan kelipatan 500.");
    }
  }

  const stok: number = await bacaAngka("Stok awal: ", true);

  // Menyimpan data baru ke array dengan ID unik.
  dataBarang.push({ id: buatIdBaru(), nama, kategori, harga, stok });
  console.log(`Barang "${nama}" berhasil ditambahkan.`);
}


// ===== BAGIAN 2: MENU UTAMA =====

async function main(): Promise<void> {
  console.log(`=== ${namaToko} ===`);

  let jalan: boolean = true;
  while (jalan) {
    console.log("\n--- MENU ---");
    console.log("1. Lihat semua barang");
    console.log("2. Lihat detail barang");
    console.log("3. Tambah barang");
    console.log("4. Ubah barang");
    console.log("5. Hapus barang");
    console.log("0. Keluar");

    const pilihan: string = await tanya("Pilih menu: ");

    switch (pilihan) {
      case "1":
        tampilSemuaData();
        break;
      case "2": {
        const id: number = await bacaAngka("Masukkan ID barang: ", true);
        tampilDetailById(id);
        break;
      }
      case "3":
        await tambahData();
        break;
      case "4":
        await ubahData();
        break;
      case "5":
        await hapusData();
        break;
      case "0":
        jalan = false;
        console.log("Terima kasih!");
        break;
      default:
        console.log("Menu tidak valid.");


    }
  }

  rl.close(); // penting: tutup readline agar program berhenti
}

main();
// Mengubah harga barang (Enter = lewati, input tetap divalidasi).
async function ubahHarga(barang: Barang): Promise<void> {
  let selesaiHarga: boolean = false;
  while (!selesaiHarga) {
    const teks: string = await tanya(`Harga baru [${barang.harga}]: `);
    if (teks === "") {
      selesaiHarga = true;
    } else if (angkaValid(teks) && hargaValid(Number(teks))) {
      barang.harga = Number(teks);
      selesaiHarga = true;
    } else {
      console.log("Harga harus angka lebih dari 0 dan kelipatan 500.");
    }
  }
}

// Mengubah stok barang (Enter = lewati, input tetap divalidasi).
async function ubahStok(barang: Barang): Promise<void> {
  let selesaiStok: boolean = false;
  while (!selesaiStok) {
    const teks: string = await tanya(`Stok baru [${barang.stok}]: `);
    if (teks === "") {
      selesaiStok = true;
    } else if (angkaValid(teks) && Number.isInteger(Number(teks))) {
      barang.stok = Number(teks);
      selesaiStok = true;
    } else {
      console.log("Stok harus bilangan bulat tidak negatif.");
    }
  }
}
// ===== BAGIAN 6: UPDATE (UBAH DATA) =====

// Mengubah data barang berdasarkan ID (Enter = lewati kolom).
async function ubahData(): Promise<void> {
  console.log("\n--- UBAH BARANG ---");
  if (dataBarang.length === 0) {
    console.log("Data barang masih kosong.");
    return;
  }

  tampilSemuaData();
  const id: number = await bacaAngka("Masukkan ID barang yang diubah: ", true);
  const index: number = dataBarang.findIndex((b) => b.id === id);

  if (index === -1) {
    console.log(`Barang dengan ID ${id} tidak ditemukan.`);
    return;
  }

  const barang: Barang = dataBarang[index]!;
  console.log(`\nData lama -> ${barang.nama} | ${barang.kategori} | ${formatRupiah(barang.harga)} | stok ${barang.stok}`);
  console.log("Tekan Enter untuk melewati kolom yang tidak diubah.");

  // Ubah nama.
  const namaBaru: string = await tanya(`Nama baru [${barang.nama}]: `);
  if (namaBaru !== "") {
    barang.nama = namaBaru;
  }

  // Ubah kategori.
  const kategoriBaru: string = await tanya(`Kategori baru [${barang.kategori}]: `);
  if (kategoriBaru !== "") {
    barang.kategori = kategoriBaru;
  }

  // Ubah harga dan stok (fungsi ubahHarga dan ubahStok).
  await ubahHarga(barang);
  await ubahStok(barang);

  console.log("Data barang berhasil diubah.");
}
// ===== BAGIAN 7: DELETE (HAPUS DATA) =====

// Menghapus barang berdasarkan ID dengan konfirmasi Y/N.
async function hapusData(): Promise<void> {
  console.log("\n--- HAPUS BARANG ---");
  if (dataBarang.length === 0) {
    console.log("Data barang masih kosong.");
    return;
  }

  tampilSemuaData();
  const id: number = await bacaAngka("Masukkan ID barang yang dihapus: ", true);
  const index: number = dataBarang.findIndex((b) => b.id === id);

  if (index === -1) {
    console.log(`Barang dengan ID ${id} tidak ditemukan.`);
    return;
  }

  const yakin: string = (await tanya(`Yakin hapus "${dataBarang[index]!.nama}"? (Y/N): `)).toUpperCase();
  if (yakin === "Y" || yakin === "YA") {
    dataBarang.splice(index, 1);
    console.log("Barang berhasil dihapus.");
  } else if (yakin === "N") {
    console.log("Penghapusan dibatalkan.");
  } else {
    console.log("Jawaban tidak valid, penghapusan dibatalkan.");
  }
}
// ===== BAGIAN 8: SEARCH (CARI DATA) =====

// Menyaring barang berdasarkan kata kunci nama dan filter kategori (tidak sensitif huruf besar/kecil).
function filterBarang(kunci: string, filterKategori: string): Barang[] {
  return dataBarang.filter(
    (b) =>
      b.nama.toLowerCase().includes(kunci) &&
      (filterKategori === "" || b.kategori.toLowerCase() === filterKategori)
  );
}
// Menampilkan hasil pencarian beserta jumlahnya.
function tampilHasilCari(hasil: Barang[]): void {
  // Menangani hasil kosong.
  if (hasil.length === 0) {
    console.log("Barang tidak ditemukan.");
    return;
  }

  console.log(`Ditemukan ${hasil.length} barang:`);
  hasil.forEach((b) => {
    console.log(`[${b.id}] ${b.nama} | ${b.kategori} | ${formatRupiah(b.harga)} | stok ${b.stok}`);
  });
}
// ===== BAGIAN 8 ===== 

// Memproses penjualan satu barang dan memperbarui stok.
async function transaksiPenjualanLengkap(): Promise<void> {
  console.log("\n--- TRANSAKSI PENJUALAN ---");
  if (dataBarang.length === 0) {
    console.log("Data barang masih kosong.");
    return;
  }

  tampilSemuaData();
  const id: number = await bacaAngka("Masukkan ID barang: ", true);
  const barang: Barang | undefined = dataBarang.find((b) => b.id === id);
  if (barang === undefined) {
    console.log(`Barang dengan ID ${id} tidak ditemukan.`);
    return;
  }

  let jumlah: number = 0;
  while (jumlah <= 0) {
    jumlah = await bacaAngka("Jumlah yang dibeli: ", true);
    if (jumlah <= 0) {
      console.log("Jumlah pembelian harus lebih dari 0.");
    }
  }
  if (jumlah > barang.stok) {
    console.log(`Stok tidak mencukupi. Stok tersedia: ${barang.stok}.`);
    return;
  }

  const hasil: HasilHitung = hitungTotal(barang.harga, jumlah);
  barang.stok -= jumlah;
  console.log(`Barang  : ${barang.nama}`);
  console.log(`Jumlah  : ${jumlah}`);
  console.log(`Subtotal: ${formatRupiah(hasil.subtotal)}`);
  console.log(`Diskon  : ${hasil.persen}% (${formatRupiah(hasil.potongan)})`);
  console.log(`Total   : ${formatRupiah(hasil.total)}`);
  console.log("Transaksi berhasil.");
}

// Mencari barang dengan kata kunci nama + filter kategori.
async function cariData(): Promise<void> {
  console.log("\n--- CARI BARANG ---");
  const kunci: string = (await tanya("Kata kunci nama (Enter = semua): ")).toLowerCase();
  const filterKategori: string = (await tanya("Filter kategori (Atasan/Bawahan, Enter = semua): ")).toLowerCase();

  // Menyaring data lalu menampilkan hasilnya.
  const hasil: Barang[] = filterBarang(kunci, filterKategori);
  tampilHasilCari(hasil);
}
// ===== BAGIAN 9: TRANSAKSI PENJUALAN (ALUR KODE UTS) =====

// Mengurangi stok barang setelah pembayaran berhasil.
function kurangiStok(barang: Barang, jumlah: number): void {
  barang.stok -= jumlah;
}

// Menampilkan rincian belanja sebelum pembayaran.
function cetakRincian(namaBarang: string, hargaBarang: number, jumlah: number, hasil: HasilHitung): void {
  console.log(`\nBarang         : ${namaBarang}`);
  console.log(`Harga Satuan   : ${formatRupiah(hargaBarang)}`);
  console.log(`Jumlah         : ${jumlah}`);
  console.log(`Subtotal       : ${formatRupiah(hasil.subtotal)}`);
  console.log(`Diskon         : ${hasil.persen}%`);
  console.log(`Potongan       : ${formatRupiah(hasil.potongan)}`);
  console.log(`Total Bayar    : ${formatRupiah(hasil.total)}`);
}

// Menampilkan struk transaksi setelah pembayaran berhasil.
function cetakStruk(
  namaBarang: string,
  hargaBarang: number,
  jumlah: number,
  ukuran: string,
  hasil: HasilHitung,
  namaMetode: string,
  uangBayar: number,
  kembalian: number,
  sisaStok: number
): void {
  console.log("\n===== STRUK BELANJA =====");
  console.log(`Barang         : ${namaBarang}`);
  console.log(`Harga Satuan   : ${formatRupiah(hargaBarang)}`);
  console.log(`Jumlah         : ${jumlah}`);
  console.log(`Ukuran         : ${ukuran}`);
  console.log(`Subtotal       : ${formatRupiah(hasil.subtotal)}`);
  console.log(`Diskon         : ${hasil.persen}%`);
  console.log(`Potongan       : ${formatRupiah(hasil.potongan)}`);
  console.log(`Total Bayar    : ${formatRupiah(hasil.total)}`);
  console.log(`Metode         : ${namaMetode}`);

  if (namaMetode === "Tunai") {
    console.log(`Uang Diterima  : ${formatRupiah(uangBayar)}`);
    console.log(`Kembalian      : ${formatRupiah(kembalian)}`);
  }

  console.log(`Sisa Stok      : ${sisaStok}`);
  console.log("Status         : LUNAS");
}

// Alur transaksi dari kode UTS, kini dibungkus fungsi dan membaca data dari array.
async function transaksiPenjualan(): Promise<void> {
  // Menampilkan daftar barang.
  console.log(`\n=== ${namaToko} ===`);
  if (dataBarang.length === 0) {
    console.log("Data barang kosong. Tambah barang terlebih dahulu.");
    return;
  }
  tampilSemuaData();

  // Memilih barang berdasarkan ID (pengganti switch pilihan 1-5 di UTS).
  const pilihan: number = Number(await tanya("Pilih ID barang: "));
  const barang: Barang | undefined = dataBarang.find((b) => b.id === pilihan);

  if (barang === undefined) {
    console.log("Pilihan barang tidak tersedia.");
    return;
  }

  // Menyimpan data transaksi.
  const namaBarang: string = barang.nama.toUpperCase();
  const hargaBarang: number = barang.harga;
  let stokBarang: number = barang.stok;
  let totalBelanja: number = 0;

  // Memasukkan jumlah dan ukuran pakaian.
  const jumlahBarang: number = Number(await tanya("Jumlah barang: "));
  const ukuran: string = (await tanya("Ukuran (S/M/L/XL/XXL): ")).toUpperCase();

  // Memeriksa jumlah barang.
  if (jumlahBarang > 0 && Number.isInteger(jumlahBarang)) {
    // Memeriksa ketersediaan stok.
    if (jumlahBarang <= stokBarang) {
      // Memeriksa ukuran pakaian.
      if (daftarUkuran.includes(ukuran)) {
        // Memastikan harga barang valid.
        if (hargaBarang > 0) {
          // Menghitung subtotal, diskon, potongan, dan total (fungsi hitungTotal).
          const hasil: HasilHitung = hitungTotal(hargaBarang, jumlahBarang);
          totalBelanja = hasil.total;

          // Menampilkan rincian belanja (fungsi cetakRincian).
          cetakRincian(namaBarang, hargaBarang, jumlahBarang, hasil);

          // Memilih metode pembayaran.
          console.log("\nMetode Pembayaran:");
          console.log("1. Tunai");
          console.log("2. QRIS");

          const metode: string = await tanya("Pilih metode (1-2): ");
          let namaMetode: string = "";

          // Memeriksa metode pembayaran.
          if (metode === "1") {
            namaMetode = "Tunai";
          } else if (metode === "2") {
            namaMetode = "QRIS";
          } else {
            console.log("Metode pembayaran tidak tersedia.");
            return;
          }

          // Menyiapkan data pembayaran.
          let pembayaranBerhasil: boolean = false;
          let uangBayar: number = 0;
          let kembalian: number = 0;

          // Memproses pembayaran tunai atau QRIS.
          if (namaMetode === "Tunai") {
            uangBayar = Number(await tanya("Uang pembayaran: Rp"));

            // Memastikan uang valid dan mencukupi.
            if (Number.isFinite(uangBayar) && uangBayar >= totalBelanja) {
              pembayaranBerhasil = true;
              kembalian = uangBayar - totalBelanja;
            } else {
              pembayaranBerhasil = false;
            }
          } else {
            // QRIS dianggap berhasil sebagai simulasi.
            pembayaranBerhasil = true;
          }

          // Memperbarui stok di array jika pembayaran berhasil.
          if (pembayaranBerhasil && totalBelanja > 0) {
            kurangiStok(barang, jumlahBarang);
            stokBarang = barang.stok;

            // Menampilkan struk transaksi (fungsi cetakStruk).
            cetakStruk(namaBarang, hargaBarang, jumlahBarang, ukuran, hasil, namaMetode, uangBayar, kembalian, stokBarang);
          } else {
            console.log("Pembayaran gagal. Periksa kembali jumlah uang.");
          }
        } else {
          console.log("Harga barang tidak valid.");
        }
      } else {
        console.log("Ukuran tidak tersedia.");
      }
    } else {
      console.log(`Stok tidak mencukupi. Sisa stok: ${stokBarang}`);
    }
  } else {
    console.log("Jumlah barang tidak valid.");
  }
}

// ----- (2) BAGIAN 10 -----
// Perulangan menu sampai pengguna memilih keluar.
async function menuUtama(): Promise<void> {
  let berjalan: boolean = true;

  while (berjalan) {
    tampilMenu();
    const pilihan: string = await tanya("Pilih menu (0-6): ");

    switch (pilihan) {
      case "1":
        await transaksiPenjualan();
        break;
      case "2":
        await tambahData();
        break;
      case "3":
        await menuRead();
        break;
      case "4":
        await ubahData();
        break;
      case "5":
        await hapusData();
        break;
      case "6":
        await cariData();
        break;
      case "0":
        console.log("Terima kasih telah menggunakan aplikasi kasir.");
        berjalan = false;
        break;
      default:
        console.log("Menu tidak valid, silakan pilih 0-6.");
        break;
    }
  }

  // Menutup input terminal setelah keluar.
  rl.close();
}

// Menjalankan program dan menangani kesalahan.
menuUtama().catch((error: unknown) => {
  console.error("Terjadi kesalahan:", error);
  rl.close();
});

function tampilMenu(): void {
  console.log(`\n=== MENU UTAMA ${namaToko} ===`);
  console.log("1. Transaksi penjualan");
  console.log("2. Tambah barang");
  console.log("3. Lihat data barang");
  console.log("4. Ubah barang");
  console.log("5. Hapus barang");
  console.log("6. Cari barang");
  console.log("0. Keluar");
}
