"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("node:readline/promises"));
// Daftar ukuran sebagai nilai tetap
const daftarUkuran = ["S", "M", "L", "XL", "XXL"];
// Data awal (seed) disimpan di dalam memori menggunakan array
const dataBarang = [
    { id: 1, nama: "Kaos", harga: 50000, stok: { S: 10, M: 12, L: 8, XL: 5, XXL: 2 } },
    { id: 2, nama: "Kemeja Panjang", harga: 120000, stok: { S: 6, M: 8, L: 7, XL: 4, XXL: 1 } },
    { id: 3, nama: "Kemeja Pendek", harga: 95000, stok: { S: 5, M: 9, L: 6, XL: 3, XXL: 2 } },
    { id: 4, nama: "Celana", harga: 150000, stok: { S: 4, M: 10, L: 9, XL: 6, XXL: 3 } },
    { id: 5, nama: "Celana Pendek", harga: 70000, stok: { S: 7, M: 11, L: 8, XL: 4, XXL: 2 } },
];
// Objek untuk membaca input dari terminal
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
// Menampilkan pertanyaan dan mengembalikan jawaban tanpa spasi di tepi
async function tanya(pesan) {
    const jawaban = await rl.question(pesan);
    return jawaban.trim();
}
// Mengubah angka menjadi format Rupiah, contoh: Rp50.000
function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}
// Memeriksa apakah teks berisi angka yang valid (tidak kosong dan bukan NaN)
function angkaValid(teks) {
    return teks !== "" && !Number.isNaN(Number(teks));
}
// Membuat id baru yang unik: id terbesar saat ini ditambah 1
function buatIdBaru() {
    let idTerbesar = 0;
    for (const b of dataBarang) {
        if (b.id > idTerbesar) {
            idTerbesar = b.id; // simpan id terbesar
        }
    }
    return idTerbesar + 1;
}
// FITUR CREATE: menambah barang baru dengan validasi input
async function tambahData() {
    console.log("\n=== TAMBAH BARANG ===");
    // Nama tidak boleh kosong, ulangi sampai terisi
    let nama = "";
    while (nama === "") {
        nama = await tanya("Nama barang: ");
        if (nama === "") {
            console.log("Nama tidak boleh kosong.");
        }
    }
    // Harga harus angka valid dan lebih dari 0
    let harga = 0;
    while (harga <= 0) {
        const teksHarga = await tanya("Harga satuan: ");
        if (!angkaValid(teksHarga) || Number(teksHarga) <= 0) {
            console.log("Harga tidak valid. Masukkan angka lebih dari 0.");
        }
        else {
            harga = Number(teksHarga);
        }
    }
    // Stok tiap ukuran harus bilangan bulat tidak negatif
    const stok = { S: 0, M: 0, L: 0, XL: 0, XXL: 0 };
    for (const u of daftarUkuran) {
        let valid = false;
        while (!valid) {
            const teksStok = await tanya(`Stok ukuran ${u}: `);
            const angkaStok = Number(teksStok);
            if (angkaValid(teksStok) && Number.isInteger(angkaStok) && angkaStok >= 0) {
                stok[u] = angkaStok;
                valid = true; // input benar, lanjut ukuran berikutnya
            }
            else {
                console.log("Stok harus bilangan bulat dan tidak negatif.");
            }
        }
    }
    // Simpan barang baru ke array dengan push
    const barangBaru = { id: buatIdBaru(), nama, harga, stok };
    dataBarang.push(barangBaru);
    console.log(`Barang "${nama}" berhasil ditambahkan dengan ID ${barangBaru.id}.`);
}
// Menampilkan pilihan menu utama (void: tanpa return)
function tampilMenu() {
    console.log("\n===== KASIR TOKO BAJU =====");
    console.log("1. Transaksi");
    console.log("2. Tambah barang");
    console.log("3. Lihat barang");
    console.log("4. Ubah barang");
    console.log("5. Hapus barang");
    console.log("6. Cari barang");
    console.log("0. Keluar");
}
// MENU UTAMA: perulangan menu sampai pengguna memilih keluar
async function menuUtama() {
    let berjalan = true; // penanda perulangan menu masih berjalan
    while (berjalan) {
        tampilMenu();
        const pilihan = await tanya("Pilih menu: ");
        // switch memilih fitur sesuai pilihan pengguna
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
                console.log("Terima kasih, sampai jumpa!");
                berjalan = false; // hentikan perulangan menu
                break;
            default:
                console.log("Menu tidak valid. Pilih angka 0 sampai 6.");
                break;
        }
    }
    rl.close(); // tutup input setelah keluar dari menu
}
// Menentukan persentase diskon dari total belanja (rantai if / else if / else)
function tentukanDiskon(totalBelanja) {
    let persen; // let: nilainya berubah sesuai kondisi
    if (totalBelanja >= 1000000) {
        persen = 20; // belanja 1 juta ke atas
    }
    else if (totalBelanja >= 500000) {
        persen = 15; // belanja 500 ribu ke atas
    }
    else if (totalBelanja >= 250000) {
        persen = 10; // belanja 250 ribu ke atas
    }
    else if (totalBelanja >= 100000) {
        persen = 5; // belanja 100 ribu ke atas
    }
    else {
        persen = 0; // tidak mendapat diskon
    }
    return persen;
}
// Menghitung subtotal, diskon, dan total bayar (mengembalikan nilai hasil hitung)
function hitungTotal(harga, jumlah) {
    let subtotal = harga;
    subtotal *= jumlah; // compound: harga dikali jumlah
    const persenDiskon = tentukanDiskon(subtotal); // persen diskon dari total belanja
    let nominalDiskon = subtotal;
    nominalDiskon *= persenDiskon; // compound: kali persen
    nominalDiskon /= 100; // compound: bagi 100 menjadi nominal
    nominalDiskon -= nominalDiskon % 100; // bulatkan ke bawah ke ratusan (operator sisa bagi)
    let totalBayar = subtotal;
    totalBayar -= nominalDiskon; // compound: total setelah diskon
    return { subtotal, persenDiskon, nominalDiskon, totalBayar };
}
// Menjumlahkan seluruh stok satu barang dengan perulangan while
function hitungTotalStok(barang) {
    let total = 0;
    let i = 0;
    while (i < daftarUkuran.length) {
        total += barang.stok[daftarUkuran[i]]; // tambahkan stok tiap ukuran
        i++;
    }
    return total;
}
// FITUR READ (1): menampilkan seluruh data dalam format rapi
function tampilSemuaData() {
    // Penanganan data kosong
    if (dataBarang.length === 0) {
        console.log("\nData barang masih kosong.");
        return;
    }
    console.log("\n================ DAFTAR BARANG ================");
    console.log("ID  | Nama              | Harga        | Total Stok");
    console.log("----+-------------------+--------------+-----------");
    // perulangan for biasa untuk mencetak tiap barang
    for (let i = 0; i < dataBarang.length; i++) {
        const b = dataBarang[i];
        if (b === undefined)
            continue;
        console.log(`${String(b.id).padEnd(3)} | ${b.nama.padEnd(17)} | ${formatRupiah(b.harga).padEnd(12)} | ${hitungTotalStok(b)}`);
    }
    console.log("===============================================");
}
// FITUR READ (2): menampilkan detail satu barang berdasarkan ID
function tampilDetailById(id) {
    if (dataBarang.length === 0) {
        console.log("\nData barang masih kosong.");
        return;
    }
    const barang = dataBarang.find((b) => b.id === id); // cari barang dengan find
    // Pesan jika ID tidak ditemukan
    if (barang === undefined) {
        console.log(`\nBarang dengan ID ${id} tidak ditemukan.`);
        return;
    }
    // Rata-rata stok per ukuran (operator bagi)
    const rataStok = hitungTotalStok(barang) / daftarUkuran.length;
    console.log("\n--------- DETAIL BARANG ---------");
    console.log(`ID    : ${barang.id}`);
    console.log(`Nama  : ${barang.nama}`);
    console.log(`Harga : ${formatRupiah(barang.harga)}`);
    console.log("Stok per ukuran:");
    // perulangan for...of untuk menampilkan stok tiap ukuran
    for (const u of daftarUkuran) {
        console.log(`  ${u.padEnd(3)}: ${barang.stok[u]}`);
    }
    console.log(`Rata-rata stok per ukuran: ${rataStok.toFixed(1)}`);
}
// Menu Read: pilih tampil semua atau detail berdasarkan ID
async function menuRead() {
    console.log("\n1. Tampilkan semua barang");
    console.log("2. Lihat detail barang berdasarkan ID");
    const pilihan = await tanya("Pilih (1/2): ");
    if (pilihan === "1") {
        tampilSemuaData();
    }
    else if (pilihan === "2") {
        const teksId = await tanya("Masukkan ID barang: ");
        // Validasi: harus angka valid dan lebih dari 0
        if (!angkaValid(teksId) || Number(teksId) <= 0) {
            console.log("ID tidak valid. Masukkan angka lebih dari 0.");
        }
        else {
            tampilDetailById(Number(teksId));
        }
    }
    else {
        console.log("Pilihan tidak valid.");
    }
}
// FITUR UPDATE: mengubah data barang berdasarkan ID
// Tekan Enter pada kolom yang tidak ingin diubah
async function ubahData() {
    if (dataBarang.length === 0) {
        console.log("\nData barang masih kosong, tidak ada yang bisa diubah.");
        return;
    }
    tampilSemuaData();
    const teksId = await tanya("\nMasukkan ID barang yang akan diubah: ");
    // Validasi ID
    if (!angkaValid(teksId) || Number(teksId) <= 0) {
        console.log("ID tidak valid.");
        return;
    }
    const index = dataBarang.findIndex((b) => b.id === Number(teksId)); // cari posisi barang
    // Pesan jika ID tidak ditemukan
    if (index === -1) {
        console.log(`Barang dengan ID ${teksId} tidak ditemukan.`);
        return;
    }
    const barang = dataBarang[index];
    if (!barang) {
        console.log(`Barang dengan ID ${teksId} tidak ditemukan.`);
        return;
    }
    // Tampilkan nilai lama terlebih dahulu
    console.log("\nNilai lama:");
    console.log(`  Nama  : ${barang.nama}`);
    console.log(`  Harga : ${formatRupiah(barang.harga)}`);
    for (const u of daftarUkuran) {
        console.log(`  Stok ${u.padEnd(3)}: ${barang.stok[u]}`);
    }
    console.log("Tekan Enter untuk melewati kolom yang tidak ingin diubah.\n");
    // Kolom nama: kosong berarti dilewati
    const namaBaru = await tanya(`Nama baru [${barang.nama}]: `);
    if (namaBaru !== "") {
        barang.nama = namaBaru;
    }
    // Kolom harga: kosong dilewati, jika diisi harus valid
    const teksHarga = await tanya(`Harga baru [${barang.harga}]: `);
    if (teksHarga !== "") {
        if (angkaValid(teksHarga) && Number(teksHarga) > 0) {
            barang.harga = Number(teksHarga);
        }
        else {
            console.log("Harga tidak valid, harga lama dipertahankan.");
        }
    }
    // Kolom stok tiap ukuran
    for (const u of daftarUkuran) {
        const teksStok = await tanya(`Stok ${u} baru [${barang.stok[u]}]: `);
        if (teksStok !== "") {
            const stokBaru = Number(teksStok);
            // jalur nested: for -> if (diisi) -> if/else (valid atau tidak)
            if (angkaValid(teksStok) && Number.isInteger(stokBaru) && stokBaru >= 0) {
                barang.stok[u] = stokBaru;
            }
            else {
                console.log(`Stok ${u} tidak valid, nilai lama dipertahankan.`);
            }
        }
    }
    console.log("Data barang berhasil diperbarui.");
}
// FITUR DELETE: menghapus barang berdasarkan ID dengan konfirmasi Y/N
async function hapusData() {
    if (dataBarang.length === 0) {
        console.log("\nData barang masih kosong, tidak ada yang bisa dihapus.");
        return;
    }
    tampilSemuaData();
    const teksId = await tanya("\nMasukkan ID barang yang akan dihapus: ");
    if (!angkaValid(teksId) || Number(teksId) <= 0) {
        console.log("ID tidak valid.");
        return;
    }
    const index = dataBarang.findIndex((b) => b.id === Number(teksId));
    if (index === -1) {
        console.log(`Barang dengan ID ${teksId} tidak ditemukan.`);
        return;
    }
    // Minta konfirmasi sebelum menghapus
    const konfirmasi = (await tanya(`Yakin hapus "${dataBarang[index].nama}"? (Y/N): `)).toUpperCase();
    if (konfirmasi === "Y") {
        dataBarang.splice(index, 1); // hapus satu data pada posisi index
        console.log("Barang berhasil dihapus.");
    }
    else if (konfirmasi !== "N") {
        console.log("Jawaban tidak dikenali. Penghapusan dibatalkan.");
    }
    else {
        console.log("Penghapusan dibatalkan.");
    }
}
// FITUR SEARCH: kata kunci nama (tidak sensitif huruf) dan filter rentang harga
async function cariData() {
    if (dataBarang.length === 0) {
        console.log("\nData barang masih kosong.");
        return;
    }
    const kataKunci = (await tanya("\nKata kunci nama (Enter = semua): ")).toLowerCase();
    const teksMin = await tanya("Harga minimum (Enter = tanpa batas): ");
    const teksMaks = await tanya("Harga maksimum (Enter = tanpa batas): ");
    let hargaMin = 0;
    let hargaMaks = Infinity;
    // Validasi harga minimum
    if (teksMin !== "") {
        if (angkaValid(teksMin) && Number(teksMin) >= 0) {
            hargaMin = Number(teksMin);
        }
        else {
            console.log("Harga minimum tidak valid.");
            return;
        }
    }
    // Validasi harga maksimum (tidak boleh lebih kecil dari minimum)
    if (teksMaks !== "") {
        if (angkaValid(teksMaks) && Number(teksMaks) >= hargaMin) {
            hargaMaks = Number(teksMaks);
        }
        else {
            console.log("Harga maksimum tidak valid.");
            return;
        }
    }
    // Saring data dengan filter: nama mengandung kata kunci dan harga dalam rentang
    const hasil = dataBarang.filter((b) => b.nama.toLowerCase().includes(kataKunci) && b.harga >= hargaMin && b.harga <= hargaMaks);
    if (hasil.length === 0) {
        console.log("Barang tidak ditemukan.");
    }
    else {
        console.log(`\nDitemukan ${hasil.length} barang:`);
        // forEach untuk mencetak tiap hasil
        hasil.forEach((b) => {
            console.log(`  ID ${b.id} | ${b.nama} | ${formatRupiah(b.harga)}`);
        });
    }
}
// Mengurangi stok barang setelah pembayaran berhasil (void)
function kurangiStok(barang, ukuran, jumlah) {
    barang.stok[ukuran] -= jumlah; // compound: kurangi stok sesuai jumlah dibeli
}
// Mencetak struk transaksi (void)
function cetakStruk(barang, ukuran, jumlah, hasil, metode, uangBayar, kembalian) {
    console.log("\n=========== STRUK PEMBELIAN ===========");
    console.log(`Barang        : ${barang.nama} (${ukuran})`);
    console.log(`Harga x Jumlah: ${formatRupiah(barang.harga)} x ${jumlah} = ${formatRupiah(barang.harga * jumlah)}`);
    console.log(`Diskon        : ${hasil.persenDiskon}% (${formatRupiah(hasil.nominalDiskon)})`);
    console.log(`Total bayar   : ${formatRupiah(hasil.totalBayar)}`);
    console.log(`Metode        : ${metode}`);
    if (metode === "Tunai") {
        console.log(`Uang dibayar  : ${formatRupiah(uangBayar)}`);
        console.log(`Kembalian     : ${formatRupiah(kembalian)}`);
    }
    console.log("Status        : BERHASIL");
    console.log(`Sisa stok     : ${barang.stok[ukuran]}`);
    console.log("=======================================");
}
// FITUR TRANSAKSI: pilih barang, hitung total, bayar, kurangi stok, cetak struk
async function transaksiPenjualan() {
    if (dataBarang.length === 0) {
        console.log("\nData barang masih kosong, transaksi tidak bisa dilakukan.");
        return;
    }
    tampilSemuaData();
    // Pilih barang berdasarkan ID
    const teksId = await tanya("\nPilih ID barang: ");
    if (!angkaValid(teksId) || Number(teksId) <= 0) {
        console.log("ID tidak valid.");
        return;
    }
    const barang = dataBarang.find((b) => b.id === Number(teksId));
    if (barang === undefined) {
        console.log(`Barang dengan ID ${teksId} tidak ditemukan.`);
        return;
    }
    // Pilih ukuran dan pastikan valid
    const ukuran = (await tanya("Ukuran (S/M/L/XL/XXL): ")).toUpperCase();
    if (!daftarUkuran.includes(ukuran)) {
        console.log("Ukuran tidak valid.");
        return;
    }
    // Input jumlah: bilangan bulat lebih dari 0
    const teksJumlah = await tanya("Jumlah beli: ");
    const jumlah = Number(teksJumlah);
    const jumlahValid = angkaValid(teksJumlah) && Number.isInteger(jumlah) && jumlah > 0;
    if (!jumlahValid) {
        console.log("Jumlah tidak valid. Masukkan bilangan bulat lebih dari 0.");
        return;
    }
    // Cek kecukupan stok
    if (jumlah > barang.stok[ukuran]) {
        console.log(`Stok tidak cukup. Stok ukuran ${ukuran} tersisa ${barang.stok[ukuran]}.`);
        return;
    }
    // Hitung subtotal, diskon, dan total bayar
    const hasil = hitungTotal(barang.harga, jumlah);
    console.log(`\nSubtotal    : ${formatRupiah(hasil.subtotal)}`);
    console.log(`Diskon      : ${hasil.persenDiskon}% (${formatRupiah(hasil.nominalDiskon)})`);
    console.log(`Total bayar : ${formatRupiah(hasil.totalBayar)}`);
    // Pilih metode pembayaran
    console.log("\nMetode pembayaran: 1. Tunai  2. QRIS");
    const metodeInput = await tanya("Pilih (1/2): ");
    let metode = "";
    let berhasil = false; // status pembayaran
    let uangBayar = 0;
    let kembalian = 0;
    if (metodeInput === "1") {
        metode = "Tunai";
        // Ulangi input uang sampai mencukupi atau pengguna membatalkan dengan 0
        while (!berhasil) {
            const teksUang = await tanya("Uang dibayarkan (0 = batal): ");
            if (!angkaValid(teksUang) || Number(teksUang) < 0) {
                console.log("Uang tidak valid.");
            }
            else if (Number(teksUang) === 0) {
                break; // transaksi dibatalkan
            }
            else if (Number(teksUang) < hasil.totalBayar) {
                console.log("Uang kurang. Masukkan jumlah yang mencukupi.");
            }
            else {
                uangBayar = Number(teksUang);
                kembalian = uangBayar - hasil.totalBayar; // hitung kembalian
                berhasil = true;
            }
        }
    }
    else if (metodeInput === "2") {
        metode = "QRIS";
        // Simulasi status pembayaran QRIS
        const status = (await tanya("Simulasi QRIS, pembayaran berhasil? (Y/N): ")).toUpperCase();
        berhasil = status === "Y";
    }
    else {
        console.log("Metode pembayaran tidak valid. Transaksi dibatalkan.");
        return;
    }
    // Jika berhasil: kurangi stok dan cetak struk. Jika gagal: tampilkan pesan
    if (berhasil) {
        kurangiStok(barang, ukuran, jumlah);
        cetakStruk(barang, ukuran, jumlah, hasil, metode, uangBayar, kembalian);
    }
    else {
        console.log("\nPembayaran gagal atau dibatalkan. Stok tidak berubah.");
    }
}
menuUtama();
//# sourceMappingURL=index.js.map