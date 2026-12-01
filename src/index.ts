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