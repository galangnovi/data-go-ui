# DataGo - Aplikasi E-commerce Paket Data

DataGo adalah aplikasi e-commerce modern untuk pembelian paket data internet dengan antarmuka yang responsif dan user-friendly. Aplikasi ini dibangun menggunakan React dengan TypeScript dan menggunakan JSON Server sebagai backend sederhana.

## 🚀 Fitur Utama

- **Autentikasi Pengguna**: Sistem login yang aman
- **Dashboard Home**: Tampilan dompet dan kartu provider
- **Pembelian Paket Data**: Proses pembelian yang mudah dengan detail paket
- **Riwayat Transaksi**: Lihat riwayat pembelian dan wallet
- **Pengaturan Akun**: Kelola informasi pribadi dan nomor telepon
- **Notifikasi Toast**: Feedback real-time untuk aksi sukses dan error
- **Desain Responsif**: Kompatibel dengan desktop, tablet, dan mobile
- **Sidebar Mobile**: Navigasi yang mudah di perangkat mobile

## 🛠️ Tech Stack

### Frontend
- **React 19** - Library JavaScript untuk UI
- **TypeScript** - Superset JavaScript dengan type safety
- **Vite** - Build tool dan dev server yang cepat
- **Tailwind CSS** - Framework CSS utility-first
- **Ant Design** - Komponen UI yang lengkap
- **Material-UI (MUI)** - Komponen UI tambahan
- **React Router DOM** - Routing untuk SPA
- **Axios** - HTTP client untuk API calls
- **React Hot Toast** - Notifikasi toast yang elegan
- **Lucide React** - Icon library

### Backend
- **JSON Server** - REST API mock server yang cepat

## 📋 Prasyarat

Sebelum menjalankan aplikasi, pastikan Anda memiliki:
- Node.js (versi 16 atau lebih baru)
- npm atau yarn
- Git

## 🔧 Instalasi dan Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd frontend-dutacom-wibawa-putra
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup JSON Server
Buat file `db.json` di root directory dengan struktur data berikut:

```json
{
  "users": [
    {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "password": "password123",
      "balance": "50000"
    }
  ],
  "phoneNumber": [
    {
      "id": "1",
      "userId": "1",
      "number": "08123456789",
      "label": "Utama",
      "provider": "telkomsel"
    }
  ],
  "internetData": [
    {
      "id": "1",
      "providerId": "1",
      "label": "Paket 10GB",
      "content": "10GB untuk 30 hari",
      "detail": "Kuota utama: 10GB, Masa aktif: 30 hari",
      "discPrice": "50000",
      "normalPrice": "75000",
      "quota": "10GB",
      "exp": "30",
      "content": "Paket internet premium"
    }
  ],
  "provider": [
    {
      "id": "1",
      "provider": "telkomsel"
    }
  ],
  "transactionDataInternet": [
    {
      "id": "1",
      "userId": "1",
      "label": "Paket 10GB",
      "price": "50000",
      "phoneNumber": "08123456789",
      "createdAt": "12/15/2024"
    }
  ],
  "transactionWallet": [
    {
      "id": "1",
      "userId": "1",
      "type": "payment",
      "amount": "50000",
      "createdAt": "12/15/2024"
    }
  ]
}
```

### 4. Jalankan JSON Server
```bash
npx json-server --watch db.json --port 3000
```

### 5. Jalankan Aplikasi Frontend
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

## 📁 Struktur Proyek

```
src/
├── components/
│   ├── ui/                 # Komponen UI reusable
│   ├── navbar.tsx          # Navbar utama
│   ├── sideBar.tsx         # Sidebar untuk setting/history
│   ├── home/
│   │   ├── walletBar.tsx   # Komponen dompet
│   │   └── cardProvider.tsx # Kartu provider
│   └── detailPage/
│       ├── detailInternetData.tsx
│       ├── paymentInternetData.tsx
│       ├── successPayment.tsx
│       └── stepBar.tsx
├── pages/
│   ├── home.tsx            # Halaman utama
│   ├── login.tsx           # Halaman login
│   ├── detailPage.tsx      # Detail paket data
│   ├── history.tsx         # Riwayat transaksi
│   └── setting.tsx         # Pengaturan akun
├── lib/
│   ├── layout.tsx          # Layout utama
│   ├── settingLayout.tsx   # Layout untuk setting/history
│   └── privateRoute.tsx    # Route protection
├── contex/
│   ├── authContex.tsx      # Context autentikasi
│   └── authProvider.tsx    # Provider autentikasi
├── hooks/
│   └── auth.tsx            # Custom hooks autentikasi
├── services/
│   └── api.ts              # Konfigurasi Axios
├── utility/
│   ├── toastHelper.tsx     # Helper toast notifications
│   └── getProfider.tsx     # Utility provider detection
└── main.tsx                # Entry point aplikasi
```

## 🔗 API Endpoints

JSON Server menyediakan REST API endpoints berikut:

### Users
- `GET /users` - Mendapatkan semua user
- `GET /users/:id` - Mendapatkan user by ID
- `POST /users` - Membuat user baru
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Hapus user

### Phone Numbers
- `GET /phoneNumber` - Mendapatkan semua nomor telepon
- `POST /phoneNumber` - Menambah nomor telepon
- `PATCH /phoneNumber/:id` - Update nomor telepon
- `DELETE /phoneNumber/:id` - Hapus nomor telepon

### Internet Data
- `GET /internetData` - Mendapatkan semua paket data
- `GET /internetData/:id` - Mendapatkan paket data by ID

### Providers
- `GET /provider` - Mendapatkan semua provider
- `GET /provider/:id` - Mendapatkan provider by ID

### Transactions
- `GET /transactionDataInternet` - Riwayat transaksi paket data
- `POST /transactionDataInternet` - Membuat transaksi baru
- `GET /transactionWallet` - Riwayat transaksi wallet
- `POST /transactionWallet` - Membuat transaksi wallet

## 🎯 Cara Penggunaan

1. **Login**: Masuk dengan username dan password
2. **Dashboard**: Lihat saldo dompet dan pilih provider
3. **Pilih Paket**: Klik kartu provider untuk melihat paket tersedia
4. **Detail Paket**: Tinjau detail paket dan konfirmasi pembelian
5. **Pembayaran**: Pilih metode pembayaran (saat ini hanya e-wallet)
6. **Konfirmasi**: Selesaikan pembayaran dan dapatkan konfirmasi
7. **Riwayat**: Lihat semua transaksi di halaman History
8. **Pengaturan**: Kelola informasi akun dan nomor telepon

## 📱 Fitur Responsif

Aplikasi DataGo dirancang untuk memberikan pengalaman optimal di semua perangkat:

- **Mobile**: Sidebar tersembunyi dengan hamburger menu
- **Tablet**: Layout yang menyesuaikan dengan ukuran layar
- **Desktop**: Sidebar tetap terlihat dengan layout penuh

## 🧪 Testing

Untuk menjalankan test (jika ada):
```bash
npm run test
```

## 🚀 Build untuk Production

```bash
npm run build
```

File build akan tersimpan di folder `dist/`

## 🤝 Kontribusi

1. Fork repository
2. Buat branch fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 Lisensi

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Kontak

- Project Link: [GitHub Repository]
- Email: your-email@example.com

---

**Catatan**: Pastikan JSON Server berjalan di port 3000 sebelum menjalankan aplikasi frontend. Jika ada pertanyaan atau masalah, silakan buat issue di repository GitHub.
