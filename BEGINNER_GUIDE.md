# Global Warming Awareness Portal — Beginner Run Guide

এই প্রজেক্ট শুধু HTML ফাইল ডাবল-ক্লিক করলে পুরোপুরি কাজ করবে না।  
**Form data MongoDB-তে সেভ** করতে একটা ছোট server চালাতে হয়। নিচের ধাপগুলো একটার পর একটা করুন।

---

## ধাপ ১: Node.js ইনস্টল করুন

1. ব্রাউজারে যান: [https://nodejs.org](https://nodejs.org)
2. **LTS** বাটনে ক্লিক করে ডাউনলোড করুন
3. ইনস্টলার চালিয়ে **Next → Next → Finish** করুন
4. কম্পিউটার **Restart** করুন (ভালো হয়)

চেক করতে Terminal খুলে লিখুন:

```bash
node -v
npm -v
```

ভার্সন নম্বর দেখালে ঠিক আছে (যেমন `v20.x.x`)।

### Terminal কোথায় খুলবেন?

| OS | কীভাবে খুলবেন |
|----|----------------|
| **Mac** | Spotlight (`Cmd + Space`) → `Terminal` লিখে Enter |
| **Windows** | Start → `cmd` বা `PowerShell` লিখে Enter |

---

## ধাপ ২: প্রজেক্ট ফোল্ডারে যান

Terminal এ প্রজেক্টের ফোল্ডারে যেতে হবে।

**উদাহরণ (Mac):**

```bash
cd /Users/YOUR_USERNAME/path/to/Global-Warming-Awareness-Information-Portal
```

**সহজ উপায় (Mac):**

1. Finder এ প্রজেক্ট ফোল্ডার খুলুন
2. ফোল্ডারের উপর Right click করুন
3. **New Terminal at Folder** সিলেক্ট করুন

**সহজ উপায় (Windows):**

1. প্রজেক্ট ফোল্ডার খুলুন
2. অ্যাড্রেস বারে `cmd` লিখে Enter চাপুন

---

## ধাপ ৩: প্যাকেজ ইনস্টল করুন

> এই ধাপ **একবারই** করতে হয় (প্রথমবার)।

Terminal এ লিখুন:

```bash
npm install
```

কিছুক্ষণ অপেক্ষা করুন। শেষ হলে `node_modules` নামে একটা ফোল্ডার তৈরি হবে।

---

## ধাপ ৪: MongoDB URL সেট করুন (`.env` ফাইল)

প্রজেক্টে `.env` ফাইল খুলুন। এরকম থাকবে:

```env
PORT=3000
MONGODB_URI=mongodb+srv://sathi14:sathi14@cluster0.73gkoev.mongodb.net/global_warming_portal?retryWrites=true&w=majority
```

### মনে রাখবেন

- Username / password ভুল হলে connect হবে না
- MongoDB Atlas এ **Network Access** এ `0.0.0.0/0` Allow করতে হবে (সব IP)
- নাহলে বাসা/কলেজ থেকে connect fail হতে পারে

### Atlas থেকে Connection String নেওয়ার নিয়ম

1. [https://cloud.mongodb.com](https://cloud.mongodb.com) এ লগইন করুন
2. আপনার **Cluster** এ যান
3. **Connect** → **Drivers** সিলেক্ট করুন
4. Connection string কপি করুন
5. `<password>` এর জায়গায় আসল password বসান
6. `.env` ফাইলে `MONGODB_URI=` এর পাশে পেস্ট করুন

---

## ধাপ ৫: Server চালু করুন

Terminal এ লিখুন:

```bash
npm start
```

সফল হলে এরকম দেখাবে:

```text
✅ Connected to MongoDB
🚀 Server running at http://localhost:3000
```

> ⚠️ এই Terminal **বন্ধ করবেন না** যতক্ষণ ওয়েবসাইট ব্যবহার করবেন।  
> বন্ধ করলে সাইট / form কাজ করবে না।

---

## ধাপ ৬: ব্রাউজারে ওয়েবসাইট খুলুন

ব্রাউজারের অ্যাড্রেস বারে নিচের লিংকগুলো লিখুন:

| পেজ | লিংক |
|-----|------|
| Home | [http://localhost:3000/index.html](http://localhost:3000/index.html) |
| Climate Survey | [http://localhost:3000/form.html](http://localhost:3000/form.html) |
| Contact Us | [http://localhost:3000/contact.html](http://localhost:3000/contact.html) |
| Climate Data | [http://localhost:3000/table.html](http://localhost:3000/table.html) |
| Climate News | [http://localhost:3000/newsportal.html](http://localhost:3000/newsportal.html) |
| Environmental Gallery | [http://localhost:3000/image.html](http://localhost:3000/image.html) |

---

## ধাপ ৭: Form টেস্ট করুন

1. [form.html](http://localhost:3000/form.html) বা [contact.html](http://localhost:3000/contact.html) খুলুন
2. ফর্ম পূরণ করে **Submit** করুন
3. সবুজ মেসেজ আসলে ডেটা MongoDB-তে সেভ হয়েছে

---

## Server বন্ধ করতে চাইলে

1. Terminal এ যান
2. `Ctrl + C` চাপুন (Mac / Windows দুটোতেই)

আবার চালাতে চাইলে:

```bash
npm start
```

---

## সাধারণ ভুল (Beginner Mistakes)

| সমস্যা | কারণ | সমাধান |
|--------|------|--------|
| `405 Method Not Allowed` | Live Server দিয়ে খুলেছেন | Live Server নয় — `npm start` + `localhost:3000` ব্যবহার করুন |
| `Cannot reach backend` | Server চালু নেই | Terminal এ `npm start` চালান |
| `ENOTFOUND` / MongoDB failed | `.env` এ ভুল URL | Atlas থেকে সঠিক connection string দিন |
| পেজ খালি / CSS ভাঙা | ভুল লিংক | `http://localhost:3000/...` দিয়ে খুলুন |
| `npm: command not found` | Node.js ইনস্টল নেই | ধাপ ১ আবার করুন |
| Form submit হলেও ডেটা সেভ হয় না | MongoDB connect হয়নি | Terminal এ `✅ Connected to MongoDB` আছে কিনা দেখুন |

---

## খুব ছোট সারাংশ

```text
1. Node.js ইনস্টল করুন
2. cd project-folder
3. npm install
4. .env এ MongoDB URL ঠিক আছে কিনা দেখুন
5. npm start
6. Browser → http://localhost:3000/index.html
```

---

## গুরুত্বপূর্ণ নোট

- HTML ফাইল সরাসরি **ডাবল-ক্লিক** করলে form MongoDB-তে যাবে না
- VS Code **Live Server** দিয়ে খুললেও form ঠিকমতো কাজ নাও করতে পারে
- সবসময় এই দুটো জিনিস মনে রাখুন:
  1. Terminal এ `npm start` চালু আছে
  2. Browser এ `http://localhost:3000` দিয়ে খুলেছেন

---

## প্রজেক্ট স্ট্রাকচার (সংক্ষেপে)

```text
Global-Warming-Awareness-Information-Portal/
├── index.html          → Home page
├── form.html           → Climate Survey (MongoDB তে সেভ হয়)
├── contact.html        → Contact Us (MongoDB তে সেভ হয়)
├── table.html          → Climate Data
├── newsportal.html     → Climate News
├── image.html          → Environmental Gallery
├── image/              → সব ছবি
├── server.js           → Express backend
├── models/             → MongoDB schemas
├── routes/             → API routes
├── .env                → MongoDB URL (গোপন রাখুন)
└── package.json        → npm scripts
```

---

## API Endpoints

| Method | URL | কাজ |
|--------|-----|-----|
| `POST` | `/api/survey` | Climate Survey ডেটা সেভ |
| `POST` | `/api/contact` | Contact message সেভ |
| `GET` | `/api/health` | Server / DB স্ট্যাটাস চেক |

---

**Learn Today, Protect Tomorrow** 🌍
