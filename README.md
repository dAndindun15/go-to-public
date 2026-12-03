# MarketKita — Frontend Prototype

Prototype marketplace untuk latihan HTML, CSS, JavaScript, GitHub, hosting, dan integrasi backend.

## Jalankan di komputer
1. Ekstrak folder project.
2. Buka folder `MarketKita` di VS Code.
3. Buka `index.html` di browser (lebih nyaman memakai ekstensi Live Server).

## Fitur yang sudah bisa dicoba
- Tampilan responsif desktop dan mobile
- Pencarian produk
- Filter kategori
- Urutkan harga
- Detail produk
- Keranjang: tambah, kurangi, hapus, subtotal
- Notifikasi interaksi

## Struktur folder
```text
MarketKita/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Deploy frontend gratis (GitHub Pages)
1. Buat akun / masuk ke GitHub.
2. Buat repository baru bernama `marketkita`.
3. Upload isi folder project ini ke repository (pastikan `index.html` ada di root).
4. Buka **Settings → Pages**.
5. Pada **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main`, folder `/ (root)`, lalu Save.
7. Tunggu proses deploy. GitHub akan menampilkan alamat website publik.

Alternatif: import repository ke Netlify atau Vercel.

## Catatan penting tentang database
Prototype ini **belum memakai database**. Produk masih berupa data contoh di `js/app.js`, dan keranjang tersimpan sementara di memori browser. Ini disengaja agar tahap frontend bisa dipelajari dulu.

Tahap pengembangan berikutnya:
1. Git & GitHub: simpan versi kode dan pahami commit/push.
2. Hosting: publikasikan frontend statis.
3. Backend Java Spring Boot: buat REST API.
4. Database MySQL: simpan pengguna, produk, kategori, pesanan, dan item pesanan.
5. Hubungkan frontend ke API dengan `fetch()`.

Jangan menaruh password database, API secret, atau kredensial di JavaScript frontend maupun repository publik.
