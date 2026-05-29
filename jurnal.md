# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** Lorem

**Kelas:** XI RPL

**Nama Proyek:** Dashboard Cuaca Indonesia (Nusantara Weather Hub)

**Link Vercel:** [Isi setelah deploy]

---

# 🏗️ 1. Definisi Stack & Arsitektur

## Teknologi yang Digunakan

* **ReactJS dengan Vite:** Sebagai library UI utama dan bundler modern berkecepatan tinggi untuk pengalaman HMR (Hot Module Replacement) instan.
* **CSS Modules:** Digunakan untuk modularitas styling di setiap komponen, mencegah tabrakan class (namespace isolation), dan menjaga kode tetap rapi.
* **JavaScript ES6+:** Sintaks modern termasuk array methods (`find`, `filter`, `map`), destructuring, dynamic imports, arrow functions, dan template literals.
* **React Hooks (`useState`, `useEffect`):** Untuk mengelola state aktif lokasi kota terpilih, satuan suhu (°C / °F), live clock penunjuk waktu WIB, dan kontrol dropdown interaktif.

## AI Assistant

* **Antigravity (Google DeepMind)**

---

## Struktur Komponen

Saya membagi aplikasi menjadi beberapa komponen modular agar kode lebih rapi, terstruktur, mudah diuji, dan dapat digunakan kembali (*reusable*).

### 1. Header (`Header.jsx`)
Digunakan untuk menampilkan judul aplikasi dan identitas proyek dashboard cuaca. Dilengkapi dengan:
* **Live Clock:** Menampilkan hari, tanggal, dan waktu real-time dalam format waktu lokal Indonesia Barat (WIB) yang ter-update setiap detik menggunakan `useEffect`.
* **Glassmorphic Badge:** Menampilkan status koneksi data aktif ("Live Data") dengan indikator berkedip.

### 2. CitySelector (`CitySelector.jsx`)
Digunakan untuk memilih kota Indonesia yang ingin dipantau. Dilengkapi dengan dua sub-fitur canggih:
* **Quick Chips Navigation:** Panel tombol horizontal gulir cepat yang memudahkan pengguna berganti wilayah pantauan dengan satu ketukan.
* **Glassmorphic Search Dropdown:** Dropdown menu dengan filter input pencarian dinamis (search bar) untuk mencari kota atau provinsi tertentu secara real-time.

### 3. WeatherCard (`WeatherCard.jsx`)
Komponen visual utama untuk menyajikan detail laporan cuaca yang komprehensif:
* **Dynamic Weather Theme & Animasi SVG:** Mengubah gradien latar belakang kartu secara dinamis menyesuaikan kondisi cuaca aktif (Cerah, Berawan, Hujan, Hujan Petir, dll.) dan memutar ikon cuaca beranimasi interaktif berbasis pure CSS keyframes.
* **Conversion Switcher:** Mendukung konversi suhu dinamis dari Celsius (°C) ke Fahrenheit (°F) secara real-time.
* **Detail Metrics Grid:** Menampilkan metrik sekunder seperti Sensasi Termal (*Feels Like*), Kelembaban, Kecepatan Angin, Indeks UV (dengan level peringatan), dan Indeks Kualitas Udara (AQI) lengkap dengan grafik bar dinamis.
* **Prakiraan Per Jam (Hourly Forecast):** Slider bar horizontal untuk menampilkan tren pergeseran suhu dan kondisi cuaca sepanjang hari.
* **Prakiraan Harian (3-Day Forecast):** Memproyeksikan rentang suhu minimum-maksimum dan kondisi cuaca 3 hari ke depan.

### 4. Peta Radar Meteorologi Nusantara (`App.jsx`)
Sebagai nilai tambah premium, saya merancang visualisasi peta meteorologi udara interaktif Indonesia:
* **Sweep Scan Animation:** Efek radar melingkar dengan animasi putaran radial ala radar BMKG sungguhan.
* **Interactive City Nodes:** Penanda titik koordinat geografis kota di atas peta Indonesia. Node terpilih akan menyala terang dengan denyutan gelombang.
* **Interactive Tooltip:** Mengarahkan kursor (*hover*) ke titik kota akan memunculkan popup ringkasan suhu dan cuaca daerah tersebut secara dinamis. Mengeklik titik kota tersebut akan otomatis memperbarui seluruh dashboard ke kota bersangkutan.

---

## Alasan Menggunakan CSS Modules

Saya menggunakan **CSS Modules** (dengan konvensi penamaan `.module.css`) untuk memastikan bahwa style styling tiap-tiap komponen bersifat lokal dan terenkapsulasi secara sempurna. Hal ini memecahkan masalah klasik *global namespace collision* di mana class CSS di satu file merusak elemen di halaman lain. Selain itu, ini mempermudah perawatan kode karena CSS diletakkan berdampingan langsung dengan file JSX komponen terkait.

---

# 🗣️ 2. Strategi Prompting

## Prompt 1 — Fokus State & Logic

> "Buatkan fitur dropdown pilih kota menggunakan useState dan data lokal tanpa fetch API."

## Prompt 2 — Fokus UI

> "Buat desain dashboard cuaca modern menggunakan CSS Modules tanpa Tailwind CSS."

---

## Evaluasi Prompt

AI berhasil membantu membuat struktur project dan component React dengan baik, tetapi saya tetap harus mengecek ulang kode agar sesuai dengan materi yang sudah dipelajari di kelas. Terutama pada perancangan logika lifting state, passing props antarkomponen, serta optimalisasi struktur data lokal agar dashboard dapat beralih kota secara instan tanpa hambatan performa.

---

# 🐛 3. Log Problem Solving

## Deskripsi Bug

Saat mengganti kota menggunakan dropdown `CitySelector`, data temperatur dan detail metrik cuaca di `WeatherCard` tidak berubah atau tidak tersinkronisasi.

---

## Langkah Investigasi

Saya mengecek:
1. Apakah event handler `onChange` pada dropdown sudah memicu perubahan state aktif.
2. Memeriksa props yang dikirim dari `App.jsx` ke `WeatherCard.jsx`.
3. Memastikan variabel data kota dicari menggunakan ID yang cocok dengan state terpilih.
4. Menggunakan perintah `console.log(selectedCityId)` di `App.jsx` dan `console.log(cityData)` di `WeatherCard.jsx` untuk melihat alur data di developer tools console.

---

## Kolaborasi dengan AI

Saya meminta AI membantu mengecek apakah props sudah dikirim dengan benar dari App.jsx ke WeatherCard.jsx, serta memverifikasi kesamaan format tipe data key ID kota (misalnya membandingkan `"jakarta"` dengan indeks numerik).

---

## Solusi Akhir

Ternyata saya melakukan kesalahan logika di mana data yang dikirim ke `WeatherCard` adalah data indeks statis pertama (`weatherData[0]`) alih-alih objek kota dinamis hasil filter berdasarkan state `selectedCityId`. Setelah logika di `App.jsx` diperbaiki dengan mencari objek kota yang aktif menggunakan method `.find()`:
```javascript
const activeCity = weatherData.find(city => city.id === selectedCityId) || weatherData[0];
```
dan mengirimkan variabel `activeCity` tersebut sebagai props ke `WeatherCard`, data cuaca berhasil berubah secara responsif dan instan sesuai kota yang dipilih di dropdown maupun di peta interaktif.

---

# 🎯 4. Refleksi Pribadi

Saya belajar bahwa kolaborasi dengan AI sangat mempercepat penulisan kerangka boilerplate kode dan desain antarmuka. Namun, sebagai rekayasawan perangkat lunak, manusia tetap memegang kendali penuh dalam memahami logika program, struktur relasi komponen (data flow), dan penanganan error.

Saya memahami secara mendalam pentingnya konsep *Lifting State Up* di ReactJS, di mana state diletakkan di komponen induk terdekat (`App.jsx`) agar dapat dibagikan secara harmonis ke komponen anak (`CitySelector` sebagai pengubah state, dan `WeatherCard` serta `Radar Map` sebagai penampil state) melalui mekanisme *props*. Ini membuat website terasa hidup, dinamis, dan responsif.
