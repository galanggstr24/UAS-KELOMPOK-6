Deskripsi
Program ini merupakan pengembangan dari kode UTS menjadi aplikasi kasir yang utuh. Fitur CRUD (Create, Read, Update, Delete) ditambahkan untuk mengelola data barang, ditambah fitur pencarian dan transaksi penjualan yang otomatis mengurangi stok.

Beberapa hal yang diterapkan dalam program:  
Validasi input (tidak kosong, berupa angka, tidak negatif, bilangan bulat)
Validasi harga: harus lebih dari 0 dan kelipatan Rp500
Diskon bertingkat berdasarkan total belanja
Format mata uang rupiah (Rp75.000)
Penanganan kondisi data kosong dan ID tidak ditemukan
Cara Instal dan Menjalankan
Prasyarat
Node.js versi 18 atau lebih baru
npm (sudah terpasang bersama Node.js)
Instalasi
bash
# 1. Clone repository
git clone <url-repository-anda>
cd <nama-folder-proyek>

# 2. Install dependensi
npm install

# 3. (Jika belum ada) install TypeScript dan tsx
npm install --save-dev typescript tsx @types/node

Menjalankan Program
npx ts-node src/index.ts

Daftar Fitur
No	Menu	Fitur	Keterangan
1	Transaksi penjualan	Penjualan barang	Pilih barang, jumlah, ukuran, dan metode pembayaran, lalu cetak struk
2	Tambah barang	Create	Menambah barang baru dengan ID otomatis dan validasi input
3	Lihat data barang	Read	Tampilkan semua barang atau detail berdasarkan ID, beserta total dan rata-rata stok
4	Ubah barang	Update	Ubah nama, kategori, harga, dan stok (Enter untuk melewati kolom)
5	Hapus barang	Delete	Hapus barang berdasarkan ID dengan konfirmasi Y/N
6	Cari barang	Search	Cari berdasarkan kata kunci nama dan filter kategori
0	Keluar	Keluar	Menutup aplikasi
Aturan Diskon
Total Belanja	Diskon
Kurang dari Rp100.000	0%
Rp100.000 - Rp299.999	5%
Rp300.000 - Rp499.999	10%
Rp500.000 ke atas	15%
Metode dan Ukuran
Metode pembayaran: Tunai (dengan perhitungan kembalian) dan QRIS (simulasi)
Ukuran pakaian: S, M, L, XL, XXL
Data Awal Barang

Struktur Kode
Bagian	Isi
Tipe data dan konstanta	Interface Barang dan HasilHitung, data awal, fungsi bantu (formatRupiah, validasi, bacaTeks, bacaAngka)
Create	tambahData
Read	menuRead, tampilSemuaData, tampilDetailById
Update	ubahData, ubahHarga, ubahStok
Delete	hapusData
Search	cariData, filterBarang, tampilHasilCari
Transaksi	transaksiPenjualan, hitungTotal, tentukanDiskon, cetakRincian, cetakStruk, kurangiStok
Menu	menuUtama, tampilMenu
ID	Nama	Kategori	Harga	Stok
1	Kaos	Atasan	Rp75.000	10
2	Kemeja Lengan Panjang	Atasan	Rp130.000	10
3	Kemeja Lengan Pendek	Atasan	Rp120.000	10
4	Celana	Bawahan	Rp150.000	10
5	Celana Pendek	Bawahan	Rp110.000	10

3.2 Tabel Kontribusi Anggota Tim (Bukti GitHub)
Rincian pembagian tugas dan bukti kontribusi riwayat Git masing-masing anggota pada repository Public tim:
Nama & NIM	Akun GitHub	Fitur / Bagian Kode yang Dikerjakan	Tautan Pull Request Utama
MH. Galang Satrio Nagoro-263140707111020	@galanggstr24	Setup Repo, Struktur Data Barang, Menu Utama, Fitur Create, Validasi Input & Laporan Bab I, II, dan III	•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/2 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/4 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/14 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/16 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/18 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/21 

Wina Listiani-263140707111035	@winalistianii19	Fitur Read, Fitur Update, Hitung Total, Diskon & Laporan Bab III	•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/1
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/6 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/7 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/8 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/9 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/13 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/19 

Suci Nurul Fatimah-263140707111038	@sucynf	Fitur Delete, Fitur Search, Pembayaran, Update Stok, Struk & Laporan Bab II dan III	•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/3 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/5 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/10 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/11 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/12 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/15 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/17 
•	https://github.com/galanggstr24/UAS-KELOMPOK-6/pull/20 

