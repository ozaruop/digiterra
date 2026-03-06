<div align="center">

<img src="https://img.shields.io/badge/DigiTerra-Land%20Registry-7C3AED?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNBNzhCRkEiIHN0cm9rZS13aWR0aD0iMiI+PHBhdGggZD0iTTEyIDIycy04LTQuNS04LTExLjhBOCA4IDAgMCAxIDEyIDJ2MjB6Ii8+PC9zdmc+" alt="DigiTerra" />

# DigiTerra

### Digital Land Registry System

[![Live Demo](https://img.shields.io/badge/🌐%20Live%20Demo-digiterra--web.vercel.app-7C3AED?style=flat-square)](https://digiterra-web.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-ozaruop%2Fdigiterra-181717?style=flat-square&logo=github)](https://github.com/ozaruop/digiterra)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com)

*A full-stack web application for managing land ownership records with cryptographic integrity verification, role-based access control, and a public search portal — built with React + Vite.*

[View Live →](https://digiterra-web.vercel.app) &nbsp;·&nbsp; [Admin Login](https://digiterra-web.vercel.app/login) &nbsp;·&nbsp; [Search Records](https://digiterra-web.vercel.app/search)

</div>

---

## ✨ Features

### 🔓 Public Portal
- **Hero landing page** with animated stats and live property counter
- **Full-text search** across 10,000+ land records by ID, owner, or location
- **Property detail page** with ownership history and integrity status
- No login required

### 🔐 Admin Portal
- Register new properties with auto-generated client login accounts
- Edit and delete property records
- **Approve / reject** client transfer requests
- Full audit history with action filters
- Area-sorted property reports
- FNV-1a integrity verification (single + batch)
- Manage all user accounts

### 👤 Client Portal
- Dashboard with linked properties and activity feed
- View full ownership history per property
- Submit ownership transfer requests
- **Download printable property certificate** (PDF-ready)
- View account credentials

---

## 🧠 DSA Concepts Implemented

| Concept | Implementation | Complexity |
|---|---|---|
| **Hash Table** | Property lookup by ID using JS object | O(1) average |
| **FNV-1a Hashing** | 64-bit tamper detection on every record | O(n) string length |
| **Linked List** | Append-only audit log (prepend on insert) | O(1) insert |
| **AVL Tree Sort** | Area report sorted by `Array.sort()` | O(n log n) |
| **Separate Chaining** | Collision handling in hash map | O(1) average |

---

## 🏗️ Tech Stack

```
Frontend    React 18 + Vite 5
Routing     React Router v6
Icons       Lucide React
Styling     Inline CSS (no framework)
Storage     localStorage (browser-based persistence)
Deployment  Vercel
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/           # LoginPage
│   ├── layout/         # Sidebar, PublicNav, PageHeader
│   └── ui/             # Card, Button, Input, Badge, Modal, Notification
├── context/
│   ├── AuthContext.jsx  # Auth state + deterministic login for 10k users
│   └── DataContext.jsx  # Properties, history, transfer requests
├── data/
│   ├── seedData.js      # 10,000 deterministic property records
│   └── users.js         # Hardcoded admin account
├── pages/
│   ├── public/          # Home, SearchResults, PropertyDetail
│   ├── admin/           # Dashboard, AddProperty, AllProperties,
│   │                    # TransferRequests, AuditHistory, AreaReport,
│   │                    # VerifyIntegrity, ManageUsers
│   └── client/          # Dashboard, MyProperties, TransferRequest,
│                         # Certificate, Account
└── utils/
    ├── fnv1a.js          # FNV-1a 64-bit hash implementation
    ├── helpers.js        # ID generation, date formatting
    └── storage.js        # localStorage wrappers
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ozaruop/digiterra.git
cd digiterra

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

---

## 🔑 Demo Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |
| Client | `aditya` | `aditya123` |
| Client | `devanshu` | `dev123` |
| Client | `priya` | `priya123` |

> **10,000 property owners** can also log in using their derived credentials:
> - **Username:** `firstname` + last 4 chars of PAN (lowercase)
> - **Password:** full PAN (lowercase)
>
> Example: Owner `Rajesh Kumar` with PAN `RJSHK4567M` → username: `rajesh567m` / password: `rjshk4567m`

---

## 🔐 How Integrity Verification Works

Every property record stores an **FNV-1a 64-bit hash** computed over its immutable fields:

```
hash = FNV-1a( id | owner | area | location )
```

When verification is triggered, the hash is recomputed and compared:
- ✅ **Match** → Record is authentic and untampered
- ❌ **Mismatch** → Tamper detected, flagged immediately

```js
// src/utils/fnv1a.js
export function fnv1a(str) {
  let h = BigInt("14695981039346656037");
  const prime = BigInt("1099511628211");
  for (let i = 0; i < str.length; i++) {
    h ^= BigInt(str.charCodeAt(i));
    h = BigInt.asUintN(64, h * prime);
  }
  return h.toString(16).padStart(16, "0").toUpperCase();
}
```

---

## 📊 Seed Data

The app preloads **10,000 realistic property records** generated deterministically — no randomness, same data every time `localStorage` is cleared:

- 160+ unique Indian names (first + last)
- 29 district types
- 10 location types (Survey No., Khasra No., Plot No., etc.)
- 18 area categories (60m² → 20,000m²)
- ~200 historical transfers pre-seeded
- Registered dates spanning **2018 → 2025**

---

## 🌐 Deployment

Deployed on **Vercel** with SPA routing configured:

```json
// vercel.json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## 👨‍💻 Author

**Aditya Thapliyal**
Enrollment No.: 24041131 · BCA (A2) 4th Semester

[![GitHub](https://img.shields.io/badge/GitHub-ozaruop-181717?style=flat-square&logo=github)](https://github.com/ozaruop)

---

<div align="center">

Made with ♥ using React + Vite &nbsp;·&nbsp; Deployed on Vercel

</div>