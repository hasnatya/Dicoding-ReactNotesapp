# My Notes — Personal Knowledge Space

My Notes adalah Single Page Application (SPA) berbasis React yang digunakan untuk membuat, membaca, mengedit, menghapus, mencari, dan mengarsipkan catatan pribadi.

Aplikasi ini dibuat sebagai proyek submission pembelajaran React dengan menerapkan React Router, controlled component, path parameter, query parameter, dan modularisasi komponen.

## ✨ Fitur

* Menampilkan daftar catatan aktif.
* Melihat detail catatan berdasarkan ID.
* Menambahkan catatan baru.
* Mengedit catatan.
* Menghapus catatan.
* Mengarsipkan catatan.
* Memindahkan catatan dari arsip kembali ke catatan aktif.
* Mencari catatan berdasarkan judul.
* Menggunakan search parameter pada URL untuk membuat pencarian dapat dibagikan.
* Menggunakan `contentEditable` untuk input isi catatan.
* Menampilkan isi catatan dalam format HTML.
* Menyediakan halaman 404 untuk URL yang tidak ditemukan.
* Responsive layout untuk berbagai ukuran layar.

## 🛠️ Teknologi

* React
* React DOM
* React Router DOM
* HTML React Parser
* Vite
* JavaScript
* CSS

## 📁 Struktur Project

```text
src/
├── components/
│   ├── EmptyState.jsx
│   ├── Header.jsx
│   ├── NoteItem.jsx
│   ├── NoteList.jsx
│   └── SearchBar.jsx
│
├── pages/
│   ├── AddNotePage.jsx
│   ├── ArchivePage.jsx
│   ├── DetailPage.jsx
│   ├── HomePage.jsx
│   └── NotFoundPage.jsx
│
├── styles/
│   └── style.css
│
├── utils/
│   ├── index.js
│   └── local-data.js
│
├── App.jsx
└── index.jsx
```

## 🚀 Menjalankan Project

Pastikan Node.js dan npm telah terpasang.

Install dependency:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

Aplikasi kemudian dapat diakses melalui alamat yang diberikan oleh Vite pada terminal.

## 📦 Production Build

Untuk membuat production build:

```bash
npm run build
```

Preview hasil build:

```bash
npm run preview
```

## 🧭 Routing

Aplikasi menggunakan React Router DOM dengan route:

| Route        | Halaman              |
| ------------ | -------------------- |
| `/`          | Daftar catatan aktif |
| `/notes/new` | Tambah catatan       |
| `/notes/:id` | Detail catatan       |
| `/archives`  | Daftar catatan arsip |
| `*`          | Halaman 404          |

## 🔎 Pencarian

Pencarian catatan menggunakan query parameter.

Contoh:

```text
/?keyword=react
```

Pencarian dilakukan berdasarkan judul catatan dan dapat dibagikan melalui URL.

## 💾 Penyimpanan Data

Data catatan dikelola menggunakan fungsi yang tersedia pada:

```text
src/utils/local-data.js
```

Sesuai ketentuan proyek, data hanya disimpan di memori dan akan kembali ke data awal ketika halaman browser direfresh.

## 📝 Catatan

Project ini menggunakan React DOM dan bukan React Native.

Folder `node_modules` tidak diperlukan dalam berkas submission dan harus dihapus sebelum project dibuat menjadi ZIP.
