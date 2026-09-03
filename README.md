<div align="center">

# 🛒 Desk Store

### Platform e-commerce modern yang dibangun dengan Next.js dan Supabase

[![Next.js](https://img.shields.io/badge/Next.js-16.3.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-2.x-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

</div>

---

## 📖 Deskripsi Proyek

**Desk Store** adalah aplikasi web e-commerce full-stack yang dirancang untuk memberikan pengalaman belanja online yang modern dan responsif. Aplikasi ini mencakup dua sisi utama: **Storefront** untuk pelanggan (browsing produk, keranjang belanja, checkout, dan riwayat pesanan) serta **Admin Dashboard** untuk pengelolaan toko (manajemen produk, pesanan, dan pengguna).

Dibangun dengan teknologi terkini seperti **Next.js 16**, **React 19**, dan **Supabase** sebagai backend-as-a-service, Desk Store mendemonstrasikan arsitektur aplikasi modern dengan Server-Side Rendering (SSR), autentikasi aman, dan manajemen data real-time.

---

## 🚀 Instalasi Proyek

### Prasyarat

Pastikan kamu sudah menginstal:
- [Node.js](https://nodejs.org/) versi **18.x** atau lebih baru
- [npm](https://www.npmjs.com/) atau package manager lainnya
- Akun [Supabase](https://supabase.com/) untuk database & autentikasi

### Langkah Instalasi

**1. Clone repositori**
```bash
git clone https://github.com/MuhamadNurRizkii/desk-store.git
cd desk-store/app
```

**2. Install dependensi**
```bash
npm install
```

**3. Konfigurasi environment variables**

Buat file `.env.local` di root direktori proyek dan isi dengan kredensial Supabase kamu:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**4. Jalankan development server**
```bash
npm run dev
```

**5. Buka di browser**

Akses aplikasi di [http://localhost:3000](http://localhost:3000)

### Perintah Tersedia

| Perintah | Deskripsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Membuat production build |
| `npm run start` | Menjalankan production server |
| `npm run lint` | Menjalankan ESLint untuk cek kode |

---

## ✨ Fitur Proyek

### 🛍️ Storefront (Halaman Pelanggan)

| Fitur | Deskripsi |
|---|---|
| **Halaman Beranda** | Menampilkan katalog produk utama dengan tampilan grid yang menarik |
| **Pencarian Produk** | Cari produk berdasarkan nama atau kategori secara real-time |
| **Halaman Detail Produk** | Informasi lengkap produk termasuk gambar, harga, dan deskripsi |
| **Keranjang Belanja** | Tambah, hapus, dan ubah jumlah produk di keranjang |
| **Checkout** | Proses pembelian dengan form pengiriman dan konfirmasi pesanan |
| **Riwayat Pesanan** | Pantau status dan detail semua pesanan yang pernah dibuat |
| **Profil Pengguna** | Kelola informasi akun dan alamat pengiriman |

### 🔐 Autentikasi

| Fitur | Deskripsi |
|---|---|
| **Registrasi** | Daftar akun baru dengan email dan password |
| **Login** | Masuk ke akun dengan autentikasi aman via Supabase Auth |
| **Proteksi Halaman** | Halaman tertentu hanya bisa diakses oleh pengguna yang sudah login |
| **Role-based Access** | Pembatasan akses berdasarkan peran (Admin vs Pelanggan) |

### 🛠️ Admin Dashboard

| Fitur | Deskripsi |
|---|---|
| **Dashboard Overview** | Ringkasan statistik toko (total produk, pesanan, dan pengguna) |
| **Manajemen Produk** | CRUD (Create, Read, Update, Delete) data produk |
| **Manajemen Pesanan** | Lihat dan kelola semua pesanan masuk dari pelanggan |
| **Manajemen Pengguna** | Pantau dan kelola daftar pengguna terdaftar |

### 📱 Lainnya

| Fitur | Deskripsi |
|---|---|
| **Responsif** | Tampilan optimal di perangkat mobile, tablet, dan desktop |
| **Notifikasi Toast** | Umpan balik real-time untuk setiap aksi pengguna |
| **Loading Indicator** | Top-loader animasi saat navigasi antar halaman |
| **UI Komponen Modern** | Dibangun dengan shadcn/ui dan Radix UI Base |

---

## 🧰 Tech Stack Proyek

### Frontend

| Teknologi | Versi | Kegunaan |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.3.0 | React framework dengan SSR & App Router |
| [React](https://reactjs.org/) | 19.x | Library UI utama |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Type safety & developer experience |
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Utility-first CSS framework |
| [shadcn/ui](https://ui.shadcn.com/) | 4.x | Komponen UI yang dapat dikustomisasi |
| [Lucide React](https://lucide.dev/) | 1.x | Ikon SVG modern |
| [Recharts](https://recharts.org/) | 3.x | Library chart untuk visualisasi data |

### Backend & Database

| Teknologi | Versi | Kegunaan |
|---|---|---|
| [Supabase](https://supabase.com/) | 2.x | Database PostgreSQL, Auth, dan Storage |
| [@supabase/ssr](https://supabase.com/docs/guides/auth/server-side) | 0.12.x | Integrasi Supabase untuk SSR di Next.js |

### Utilitas

| Teknologi | Kegunaan |
|---|---|
| [react-hot-toast](https://react-hot-toast.com/) | Notifikasi toast yang elegan |
| [nextjs-toploader](https://github.com/TheSGJ/nextjs-toploader) | Loading bar saat navigasi halaman |
| [clsx](https://github.com/lukeed/clsx) & [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Manajemen class CSS yang efisien |
| [class-variance-authority](https://cva.style/docs) | Varian komponen berbasis class |

---

## 📂 Struktur Proyek

```
app/
├── src/
│   ├── app/
│   │   ├── (store)/          # Route group halaman pelanggan
│   │   │   ├── page.tsx      # Halaman beranda
│   │   │   ├── product/      # Halaman detail produk
│   │   │   ├── carts/        # Halaman keranjang belanja
│   │   │   ├── order/        # Halaman riwayat pesanan
│   │   │   ├── user/         # Halaman profil pengguna
│   │   │   └── seacrh/       # Halaman pencarian produk
│   │   ├── admin/            # Route halaman admin dashboard
│   │   │   ├── page.tsx      # Dashboard overview
│   │   │   ├── products/     # Manajemen produk
│   │   │   ├── orders/       # Manajemen pesanan
│   │   │   └── users/        # Manajemen pengguna
│   │   ├── auth/             # Halaman autentikasi (login & register)
│   │   └── api/              # API Routes Next.js
│   ├── components/
│   │   ├── admin/            # Komponen khusus admin (tabel, form)
│   │   ├── ui/               # Komponen UI umum (Navbar, Footer, dll)
│   │   └── utils/            # Komponen utilitas
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Konfigurasi library (Supabase client, utils)
│   └── views/                # View/page components
├── public/                   # Aset statis (gambar, ikon)
├── package.json
├── next.config.ts
└── tsconfig.json
```

---

## 👤 Author

<div align="center">

**Muhamad Nur Rizki**

[![GitHub](https://img.shields.io/badge/GitHub-MuhamadNurRizkii-181717?style=for-the-badge&logo=github)](https://github.com/MuhamadNurRizkii)

</div>

---

<div align="center">

⭐ Jika proyek ini bermanfaat, jangan lupa berikan **star** di repositori ini!

</div>
