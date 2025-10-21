# Rent House

Aplikasi web untuk manajemen sewa properti/rumah yang dibangun dengan React.js (Frontend) dan Express.js (Backend).

## Fitur Utama

- Autentikasi pengguna (Login & Register)
- Manajemen properti (CRUD)
- Filter properti berdasarkan kategori, luas, harga, dan lokasi
- Detail properti
- Profil pengguna
- Invoice/Pembayaran
- Testimoni
- FAQ

## Tech Stack

### Frontend
- React.js 18.2.0
- Vite (Build Tool)
- React Router DOM (Routing)
- React Bootstrap (UI Components)
- Axios (HTTP Client)
- React Toastify (Notifications)
- React Icons
- Swiper (Carousel)

### Backend
- Node.js
- Express.js
- MySQL (Database)
- Sequelize (ORM)
- JWT (Authentication)
- Bcrypt (Password Hashing)
- Nodemailer (Email Service)
- CORS

## Prerequisites

- Node.js (v14 atau lebih baru)
- MySQL
- npm atau yarn

## Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/GEN1UZs/rent-house.git
cd rent-house
```

### 2. Setup Database

Buat database MySQL dengan nama `renthouse`:

```sql
CREATE DATABASE renthouse;
```

### 3. Konfigurasi Backend

```bash
cd backend
npm install
```

Edit file `backend/library/database.js` sesuai konfigurasi database Anda:

```javascript
module.exports = {
    multipleStatements  : true,
    host                : 'localhost',
    user                : 'root',
    password            : '',
    database            : 'renthouse'
};
```

### 4. Konfigurasi Frontend

```bash
cd ../frontend
npm install
```

## Menjalankan Aplikasi

### Backend

```bash
cd backend
npm start
```

Server backend akan berjalan di `http://localhost:3000`

### Frontend

```bash
cd frontend
npm run dev
```

Aplikasi frontend akan berjalan di `http://localhost:5173` (atau port lain yang ditentukan Vite)

## Struktur Project

```
rent-house/
├── backend/
│   ├── bin/
│   ├── library/
│   │   └── database.js
│   ├── model/
│   │   └── product.js
│   ├── routes/
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   └── LandingPage/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register pengguna baru
- `POST /auth/login` - Login pengguna

### Property
- `GET /property` - Get semua properti (dengan filter)
- `GET /property/:id` - Get detail properti
- `POST /property` - Tambah properti baru
- `PUT /property/:id` - Update properti
- `DELETE /property/:id` - Hapus properti

## Build untuk Production

### Frontend

```bash
cd frontend
npm run build
```

File build akan berada di folder `frontend/dist/`

## Kontribusi

Pull requests are welcome. Untuk perubahan besar, silakan buka issue terlebih dahulu untuk mendiskusikan perubahan yang ingin dilakukan.

## License

[MIT](https://choosealicense.com/licenses/mit/)

## Author

GEN1UZs

## Repository

https://github.com/GEN1UZs/rent-house
