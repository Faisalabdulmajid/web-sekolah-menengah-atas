# SMA Negeri 1 Nusantara Website

Website resmi SMA Negeri 1 Nusantara yang menampilkan profil sekolah, program akademik, kegiatan, dan informasi terkini.

## Demo

Kunjungi website: [https://your-username.github.io/web-sekolah](https://your-username.github.io/web-sekolah)

## Cara Deploy ke GitHub Pages

### 1. Upload ke GitHub

```bash
# Inisialisasi git repository
git init

# Tambahkan semua file
git add .

# Commit pertama
git commit -m "Initial commit: SMA Negeri 1 Nusantara website"

# Tambahkan remote repository (ganti dengan username Anda)
git remote add origin https://github.com/your-username/web-sekolah.git

# Push ke GitHub
git push -u origin main
```

### 2. Aktifkan GitHub Pages

1. Masuk ke repository di GitHub
2. Klik tab **Settings**
3. Scroll ke bagian **Pages**
4. Di **Source**, pilih **Deploy from a branch**
5. Pilih branch **main** dan folder **/ (root)**
6. Klik **Save**
7. Website akan tersedia di `https://your-username.github.io/web-sekolah`

### 3. Custom Domain (Opsional)

Jika Anda memiliki domain sendiri:

1. Buat file `CNAME` di root folder
2. Isi dengan domain Anda (contoh: `sekolah.com`)
3. Konfigurasikan DNS di provider domain Anda

## Struktur File

```
web sekolah/
├── index.html              # Halaman utama
├── css/
│   └── style.css           # Stylesheet utama
├── js/
│   └── script.js           # JavaScript interaktif
├── images/
│   └── logo.png            # Logo sekolah (tambahkan sendiri)
├── pages/
│   ├── profil.html         # Halaman profil
│   ├── akademik.html       # Halaman akademik
│   └── kegiatan.html       # Halaman kegiatan
├── README.md               # Dokumentasi
└── CNAME                   # Custom domain (opsional)
```

## Customization

### Mengganti Logo

1. Siapkan logo sekolah dalam format PNG (50x50px untuk header)
2. Letakkan di folder `images/` dengan nama `logo.png`
3. Logo akan otomatis muncul di header dan footer

### Mengganti Informasi Sekolah

Edit file HTML untuk mengubah:

- Nama sekolah
- Alamat dan kontak
- Visi misi
- Program dan fasilitas
- Berita dan kegiatan

### Mengganti Warna Theme

Edit file `css/style.css` di bagian `:root` variables:

```css
:root {
  --primary-color: #2c5aa0; /* Warna utama */
  --secondary-color: #1e3a5f; /* Warna sekunder */
  --accent-color: #d4af37; /* Warna aksen */
}
```

### Menambah Halaman Baru

1. Buat file HTML baru di folder `pages/`
2. Copy struktur dari halaman yang sudah ada
3. Tambahkan link di navigation menu di semua halaman

## Tips Optimasi

### Performa

- Gunakan gambar berformat WebP untuk ukuran yang lebih kecil
- Minify CSS dan JavaScript untuk production
- Aktifkan compression di web server

### SEO

- Tambahkan sitemap.xml
- Optimasi meta description setiap halaman
- Gunakan structured data untuk informasi organisasi

### Keamanan

- Gunakan HTTPS (otomatis di GitHub Pages)
- Validasi input jika menambah form contact
- Regular update dependencies

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers

## Contributing

Untuk kontribusi atau laporan bug, silakan buat issue di repository ini.

## License

© 2025 SMA Negeri 1 Nusantara. All rights reserved.
