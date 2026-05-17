# MedShare Pro - Hospital Doctor Fee System

MedShare Pro adalah sistem manajemen keuangan rumah sakit modern yang dirancang khusus untuk menghitung jasa medis dokter secara akurat, transparan, dan realtime. Memiliki antarmuka "Premium SaaS" yang elegan dengan fitur lengkap untuk mendukung operasional finance rumah sakit.

## Fitur Utama

- **Premium Medical Dashboard**: Visualisasi data bruto, netto, pajak, dan tren pasien menggunakan Recharts.
- **Input Jasa Medis Cerdas**: Kalkulasi otomatis pembagian jasa antara Dokter dan RS serta perhitungan PPh 21.
- **Master Tarif Dinamis**: Pengaturan tarif per kategori (RJ, RI, Operasi, dll) dan tipe pasien (BPJS, Umum, VIP).
- **Manajemen Dokter**: Portal data tenaga medis dengan konfigurasi NPWP, SIP, dan persentase default.
- **Sistem Formula Fleksibel**: Admin dapat mengatur preset formula pembagian jasa tanpa mengubah kode.
- **Rekapitulasi & Export**: Laporan bulanan yang bisa di-export ke PDF dan Excel.
- **Audit Log**: Mencatat setiap perubahan data krusial untuk keamanan data finance.
- **Simulasi Jasa**: Kalkulator simulasi untuk mencoba berbagai skenario tarif.
- **Progressive Web App (PWA)**: Dapat diinstal di iPhone (iOS) dan Android serta mendukung mode offline dasar.

## Teknologi

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: TailwindCSS 4 (Modern Medical Theme)
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod
- **Utilities**: jsPDF, XLSX, date-fns

---

## Panduan Instalasi & Penggunaan

### 1. Prasyarat
- Node.js (v18 ke atas)
- npm atau yarn

### 2. Cara Install
```bash
# Clone atau download repository ini
# Masuk ke direktori project
npm install
```

### 3. Menjalankan di Development
```bash
npm run dev
```
Aplikasi akan berjalan di `http://localhost:3000`.

---

## Panduan Deployment

### 1. Build Production
```bash
npm run build
```
Hasil build akan berada di folder `dist/`.

### 2. Deploy ke Vercel / Netlify
1. Hubungkan GitHub repository ke Vercel/Netlify.
2. Atur **Build Command**: `npm run build`
3. Atur **Output Directory**: `dist`
4. Deploy.

### 3. Deploy ke GitHub Pages
1. Pastikan `vite.config.ts` memiliki `base: "/<nama-repo>/"`.
2. Install package gh-pages: `npm install gh-pages --save-dev`
3. Tambahkan script di package.json: `"deploy": "gh-pages -d dist"`.
4. Jalankan `npm run build && npm run deploy`.

---

## Panduan Mobile Build (Capacitor)

Untuk menjadikan aplikasi mobile native (Android/iOS):

### 1. Install Capacitor
```bash
npm install @capacitor/core @capacitor/cli
npx cap init MedSharePro com.hospital.medshare
npm run build
```

### 2. Android (via Capacitor)
```bash
npm install @capacitor/android
npx cap add android
npx cap open android
```
Gunakan Android Studio untuk mem-build APK/Bundle.

### 3. iOS (via Xcode)
```bash
npm install @capacitor/ios
npx cap add ios
npx cap open ios
```
Gunakan Xcode untuk menjalankan di Simulator atau Device iPhone.

---

## Standar Kode & Struktur Folder
Proyek ini menggunakan struktur folder modular:
- `src/components`: UI components & Layouts.
- `src/pages`: Business logic per halaman.
- `src/store`: State global menggunakan Zustand.
- `src/types`: Definisi TypeScript interfaces.
- `src/lib`: Helper functions & utilities.

---
**MedShare Pro** - *Bridging medical excellence with financial transparency.*
