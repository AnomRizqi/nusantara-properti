# 🏰 Nusantara Property - Luxury Real Estate SPA

Nusantara Property adalah sebuah website **Single Page Application (SPA)** bertema profil perusahaan (*Company Profile*) pengembang properti premium di Indonesia. Desain website ini memadukan estetika *Luxury Real Estate*, *Modern Tropical*, dan *Scandinavian Minimalist* yang sangat bersih (*clean UI*), memanfaatkan banyak *white space*, tipografi elegan, serta animasi yang halus.

Website ini dirancang khusus untuk pasar Indonesia, menampilkan katalog unit properti premium di kota-kota besar (Jakarta, Tangerang, BSD City, Bandung, Bali, dll.) dengan fokus konversi utama langsung mengarah ke saluran komunikasi WhatsApp Sales.

---

🔗 **Live Demo URL:** [https://nusantara-properti.vercel.app/](https://nusantara-properti.vercel.app/)

[![Deploy with Vercel](https://vercel.com/button)](https://nusantara-properti.vercel.app/)

---

## ✨ Fitur Utama

* **Fullscreen Hero Section**: Tampilan pembuka yang mewah dengan foto perumahan modern tropis beresolusi tinggi, indicator scroll interaktif, dan tombol aksi (*Call to Action*).
* **Profil & Statistik Interaktif**: Menampilkan cerita visi misi perusahaan dengan tab navigasi modern serta counter statistik (angka bergerak) saat masuk ke area pandang (*viewport*).
* **Katalog Filter Properti**: Grid properti modern dengan navigasi filter berbasis lokasi (Jakarta, BSD City, Bali, dll.) dan efek melayang (*hover rise*).
* **Modal Detail Unit Dinamis**: Popup modal untuk tiap produk properti yang menyajikan:
  * Slideshow foto unit berbasis Swiper.js.
  * Deskripsi & Spesifikasi material teknis terperinci.
  * **Vector Blueprint (SVG Floor Plan)**: Denah ruangan berbasis grafis vector SVG yang sangat tajam dan ringan.
  * Lokasi peta Google Maps interaktif.
* **Galeri Masonry & Lightbox**: Layout grid galeri bergaya editorial dengan efek hover zoom serta modal lightbox untuk melihat gambar resolusi penuh.
* **Slider Testimoni**: Carousel penilaian pelanggan yang responsif menggunakan Swiper.js.
* **FAQ Accordion**: Panel tanya-jawab interaktif dengan efek transisi tinggi (*smooth slide*).
* **WhatsApp Lead Capture Form**: Formulir konsultasi gratis di bagian kontak yang secara dinamis menyusun detail nama, nomor telepon, pilihan properti, dan pesan, lalu mengarahkannya langsung ke WhatsApp Sales setelah menampilkan notifikasi sukses.
* **Sticky Glassmorphic Navbar**: Menu navigasi transparan pada bagian hero, yang akan bertransisi menjadi putih semi-transparan dengan efek blur (*backdrop-filter*) saat halaman digulirkan ke bawah.

---

## 🎨 Palet Warna & Tipografi

* **Palet Warna (Luxury & Clean)**:
  * Background: `#F5F1EC` (Soft Sand Warm Beige)
  * Primary: `#B68D40` (Gold Bronze Accent)
  * Dark: `#2D2D2D` (Charcoal Black)
  * Text: `#555555` (Slate Grey)
  * White: `#FFFFFF` (Solid White)
* **Tipografi (Google Fonts)**:
  * Headings (Judul): `Playfair Display` (Serif editorial berkelas)
  * Body Text (Isi): `Inter` (Sans-serif modern dengan tingkat keterbacaan tinggi)
  * Buttons & Badges: `Poppins` (Sans-serif geometris yang tegas)

---

## 🛠️ Teknologi yang Digunakan

Proyek ini dibangun murni menggunakan teknologi frontend statis tanpa framework (No React/Vue/Bootstrap/Backend) demi kecepatan muat halaman (*load speed*) yang optimal dan efisiensi SEO:
* **HTML5** & **CSS3** (Variabel CSS, Grid Layout, Flexbox, Custom Keyframes)
* **JavaScript (ES6+)** (Vanilla JS, Event Listeners, Intersection Observer API)
* **AOS (Animate On Scroll)**: Library animasi transisi scroll halaman.
* **Swiper.js**: Library untuk slider/carousel responsif.
* **FontAwesome**: Pustaka ikonografi.

---

## 📁 Struktur Folder Proyek

```text
nusantara-properti/
│
├── assets/
│   ├── hero.png       # Background utama beresolusi tinggi (Modern Tropical House)
│   └── about.png      # Gambar representatif clubhouse / profil perusahaan
│
├── css/
│   └── style.css      # Desain sistem, reset, utilitas, layout, dan media query responsif
│
├── js/
│   └── app.js         # Array database properti, kontrol modal, slider, dan form WhatsApp
│
├── index.html         # Struktur utama dokumen HTML, meta tag SEO, & CDN integrasi
└── README.md          # Dokumentasi proyek
```

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

Karena proyek ini bertipe static site (HTML/CSS/JS murni), Anda dapat menjalankannya dengan sangat mudah:

### Opsi 1: Klik Ganda (Direct Open)
Cukup masuk ke direktori proyek dan klik ganda file `index.html` untuk membukanya langsung di web browser pilihan Anda.

### Opsi 2: Menggunakan Local Development Server (Direkomendasikan)
Untuk mendapatkan performa transisi halaman terbaik serta menghindari kebijakan CORS browser lokal saat memuat map/script:
1. Pastikan Anda memiliki **Python** terinstal di komputer.
2. Buka terminal/command prompt pada direktori proyek.
3. Jalankan perintah server bawaan Python:
   ```bash
   python -m http.server 8000
   ```
4. Buka browser Anda dan akses alamat:
   👉 [http://localhost:8000](http://localhost:8000)

---

## 🔒 Keamanan & Validasi Repositori (GitHub Ready)

* **Zero Secret Keys**: Tidak ada API keys, credential database, token otentikasi, maupun kredensial sensitif lainnya di dalam proyek ini karena seluruhnya menggunakan integrasi client-side statis.
* **Valid URL Formatting**: Tautan API WhatsApp dikonfigurasi menggunakan standar tautan aman (`https://wa.me/6281310760352`) tanpa melampirkan data login internal apa pun.
* **Privacy Safe**: Tidak ada rekaman data pribadi pengguna yang disimpan secara lokal maupun dikirim ke pihak ketiga; seluruh input form dialihkan langsung ke perangkat WhatsApp personal milik pengguna.

---

*Hak Cipta &copy; 2026 Nusantara Property. Seluruh hak dilindungi undang-undang.*
