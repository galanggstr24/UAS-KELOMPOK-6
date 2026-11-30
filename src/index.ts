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
