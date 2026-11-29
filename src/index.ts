// ===== BAGIAN 4: READ (TAMPIL DATA) =====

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
    const b: Barang = dataBarang[i];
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