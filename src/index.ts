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