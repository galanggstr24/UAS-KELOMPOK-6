// ===== BAGIAN 5: CREATE (TAMBAH DATA) =====

interface Barang {
  id: number | string;
  nama: string;
  kategori: string;
  harga: number;
  stok: number;
}

const dataBarang: Barang[] = [];

// Membuat ID unik berdasarkan jumlah/angka terbesar yang sudah ada.
function buatIdBaru(): number {
  const idTerakhir = dataBarang.reduce((terbesar, barang) => {
    const id = typeof barang.id === "number" ? barang.id : Number(barang.id);
    return Number.isFinite(id) ? Math.max(terbesar, id) : terbesar;
  }, 0);
  return idTerakhir + 1;
}

// Membaca teks dari input pengguna.
async function bacaTeks(pesan: string): Promise<string> {
  return new Promise((resolve) => {
    process.stdin.once("data", (data: Buffer) => resolve(data.toString().trim()));
    process.stdout.write(pesan);
  });
}

// Membaca angka dari input pengguna dan memintanya kembali jika tidak valid.
async function bacaAngka(pesan: string, stok: boolean): Promise<number> {
  while (true) {
    const teks: string = await bacaTeks(pesan);
    const angka: number = Number(teks);

    if (!Number.isFinite(angka) || (!stok && angka < 0)) {
      console.log("Masukkan angka yang valid.");
      continue;
    }

    if (stok && !Number.isInteger(angka)) {
      console.log("Stok harus berupa bilangan bulat.");
      continue;
    }

    return angka;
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
    if (harga > 0 && harga % 500 === 0) {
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