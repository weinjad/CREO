# CREO – Create Your Own Style

Website print-on-demand statis (HTML, CSS, JavaScript biasa, tanpa build).

## Struktur
- `index.html` : markup semua section (hero, katalog, studio, galeri, cara kerja, checkout, cek pesanan, FAQ)
- `css/style.css` : warna ada di variabel `:root` (`--navy`, `--coral`, `--tint`)
- `js/app.js` : data produk `P`, warna kain `COL`, area cetak `AREA`, harga `AP`, logika studio, keranjang, checkout
- `assets/logo.png` : logo CREO

## Menjalankan di VS Code
1. Buka folder ini di VS Code (File > Open Folder).
2. Pasang ekstensi **Live Server**, klik kanan `index.html` > Open with Live Server.

## Yang perlu dihubungkan ke backend
- Pembayaran (Midtrans/Xendit): tombol `#pb` di `app.js`
- Ongkir (RajaOngkir/Biteship): select `#kr`
- Pesanan dan akun: objek `orders` dan `localStorage` saat ini hanya simulasi
- Kanvas: bisa diganti Fabric.js/Konva.js bila butuh fitur lanjutan

## Fitur studio
Edit isi teks, warna (bebas + 8 warna cepat), font (9 pilihan), tebal/miring, jarak huruf, ukuran, rotasi, tengah, ke depan, duplikat, balik gambar, undo/redo, kosongkan sisi, geser dengan panah, unduh preview PNG, kode promo (CREO10, GRATISONGKIR), testimoni, FAQ, tombol WhatsApp.
Ganti nomor WhatsApp di `index.html` (cari `wa.me`).
