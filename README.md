# Portfolio — React + Node.js + MongoDB

พอร์ตโฟลิโอนักพัฒนาเว็บไซต์ แปลงจากเว็บ HTML สแตติกเป็น Full-stack

| ส่วน | เทคโนโลยี |
|------|-----------|
| Frontend | React (Vite) |
| Backend | Node.js + Express |
| Database | MongoDB (Mongoose) |

## โครงสร้างโปรเจกต์

```
Project_Test/
├── frontend/     # React UI
├── backend/      # REST API
├── legacy/       # ไฟล์ HTML/CSS เดิม (อ้างอิง)
└── package.json  # รันทั้งสองส่วนพร้อมกัน
```

## ความต้องการของระบบ

- Node.js 18+
- MongoDB (local หรือ MongoDB Atlas)

## การติดตั้ง

```bash
# ติดตั้ง dependencies ทั้ง frontend และ backend
npm run install:all

# คัดลอกและแก้ไข env (ถ้ายังไม่มี)
# backend/.env — MONGODB_URI, PORT, CLIENT_URL
```

## เริ่มใช้งาน

```bash
# 1. เปิด MongoDB แล้ว seed ข้อมูลตัวอย่าง
npm run seed

# 2. รัน backend + frontend พร้อมกัน
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:5000/api

## API Endpoints

| Method | Path | คำอธิบาย |
|--------|------|----------|
| GET | `/api/health` | ตรวจสอบสถานะ API |
| GET | `/api/profile` | ข้อมูลโปรไฟล์ |
| GET | `/api/experience` | ประสบการณ์ |
| GET | `/api/skills` | ทักษะ |
| GET | `/api/projects` | ผลงาน (`?type=web-app`) |
| GET | `/api/contact` | ช่องทางติดต่อ |
| POST | `/api/messages` | ส่งข้อความติดต่อ (บันทึกใน collection `contact_submissions`) |

## แก้ไขข้อมูล

แก้ไขได้ใน `backend/src/seed.js` แล้วรัน `npm run seed` ใหม่  
หรือแก้ข้อมูลโดยตรงใน MongoDB Compass / mongosh

## Production

```bash
npm run build:frontend
npm run start:backend
```

ตั้ง `CLIENT_URL` เป็น URL ของ frontend ที่ deploy แล้ว
