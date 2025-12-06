# 📚 Perpustakaan API — TypeScript + Express (ES Modules)

API sederhana untuk manajemen **Buku** dan **Member** menggunakan Express + TypeScript dengan struktur modular, validasi, middleware custom, dan error handler global.

---

## 🚀 Fitur Utama

- CRUD **Buku**
- CRUD **Member**
- Search & Filter (title, author, name, email, active, dll)
- Sorting (asc/desc) untuk semua resource
- Validasi input menggunakan *express-validator*
- Middleware:
  - `X-Request-ID` (tracking request)
  - Request timing logger
- Global error handler
- Response format konsisten
- Health check endpoint `/health`

---

## 📦 Cara Install & Menjalankan Project

### 1️⃣ Clone Repository  
```bash
git clone https://github.com/username/perpustakaan-api.git
cd perpustakaan-api
```

### 2️⃣ Install Dependencies  
```bash
npm install
```

### 3️⃣ Jalankan Server  
Mode development:
```bash
npm run dev
```

Mode production:
```bash
npm run build
npm start
```

Server berjalan di:
```
http://localhost:5000
```

---

## 🧪 Contoh Request Postman

### 📘 BOOKS API

#### **Get Semua Buku**
```
GET http://localhost:5000/api/books
```

#### **Get Buku by ID**
```
GET http://localhost:5000/api/books/1
```

#### **Create Buku**
```
POST http://localhost:5000/api/books
Content-Type: application/json

{
  "title": "Atomic Habits",
  "author": "James Clear",
  "year": 2018,
  "genre": "Self Improvement",
  "stock": 12
}
```

#### **Update Buku**
```
PUT http://localhost:5000/api/books/1
Content-Type: application/json

{
  "title": "Atomic Habits (Updated)",
  "year": 2019
}
```

#### **Delete Buku**
```
DELETE http://localhost:5000/api/books/1
```

---

### 👤 MEMBERS API

#### **Get Semua Member**
```
GET http://localhost:5000/api/members
```

#### **Get Member by ID**
```
GET http://localhost:5000/api/members/1
```

#### **Create Member**
```
POST http://localhost:5000/api/members
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "08123456789",
  "address": "Jakarta",
  "membershipDate": "2025-01-10"
}
```

#### **Update Member**
```
PUT http://localhost:5000/api/members/1
Content-Type: application/json

{
  "phone": "08991234567",
  "active": false
}
```

#### **Delete Member**
```
DELETE http://localhost:5000/api/members/1
```

---

## 🧰 Struktur Folder

```
src/
├── controllers/
│   ├── bookController.ts
│   └── memberController.ts
├── routes/
│   ├── bookRoutes.ts
│   └── memberRoutes.ts
├── middleware/
│   ├── requestIdMiddleware.ts
│   ├── timingMiddleware.ts
│   └── errorHandler.ts
├── models/
│   ├── Book.ts
│   └── Member.ts
├── utils/
│   └── responseHelper.ts
├── app.ts
└── server.ts
```

---

## ❤️ Author

Project tugas Minggu 1 – API Perpustakaan  
Dibuat dengan TypeScript, Express, dan penuh penderitaan 😭

---

## 📄 License

MIT License
