# 🎓 CampusMart (CMart)

<div align="center">

**Hyper-Local College Campus Marketplace**  
*Buy, sell, and trade hostel essentials, semester books, laptops, and cycles safely inside your university campus with verified students.*

[![Next.js 15](https://img.shields.io/badge/Next.js-15.4-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4.1-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## 🌟 Key Highlights

- 🏛️ **College-Specific Scoping:** Filter and trade specifically within your university campus (Royal Global University, IIT Guwahati, NIT Silchar, AEC, Cotton University, Tezpur University, etc.) or browse pan-India.
- 🛡️ **Verified Student Network:** Institutional email & student ID badge verification protects students from non-campus strangers.
- 🤝 **Safe Campus Meetup Points:** Designates official on-campus safe pickup locations (e.g. *Central Library*, *Hostel Gate*, *Student Activity Center*).
- 💬 **In-App Chat & Price Offers:** Negotiate prices, make direct offers, and arrange physical handoffs without sharing personal phone numbers.
- 🔒 **Escrow Handover with 4-Digit OTP:** Secure physical handovers with item inspection verification codes before finalizing trades.
- 📊 **Seller Studio & Personal Dashboard:** Track active listings, revenue generated, and mark items as reserved or sold.
- 👑 **Admin Moderation Hub:** Complete oversight for student ID verification approvals, reported listings queue, and community safety.
- ⚡ **Sleek Buffering & Skeletons:** High-performance exoskeleton shimmers and Next.js App Router streaming `loading.tsx` routes designed for smooth rendering even on slow network conditions.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js `v18.18.0` or higher
- npm, yarn, or pnpm

### 1. Clone & Install
```bash
# Clone the repository
git clone https://github.com/your-username/campusmart.git

# Navigate to project directory
cd campusmart

# Install dependencies
npm install
```

### 2. Environment Setup
Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Demo Logins

The application includes built-in student demo accounts for instant testing:

| User | Campus | Role | Description |
| :--- | :--- | :--- | :--- |
| **Kaustab Borah** (`user_kaustab`) | **Royal Global University (RGU)** | **👑 Admin** | Default administrator account with full platform access |
| **Priya Sharma** (`user_priya`) | IIT Guwahati | Student | Active buyer persona with saved items & chat history |
| **Rahul Das** (`user_rahul`) | NIT Silchar | Student | Active seller persona with electronics listings |

> 💡 **Tip:** You can click **"Demo Login (Kaustab Borah - RGU Admin)"** directly on the [Login Page](/login) for 1-click access.

---

## 🏗️ Tech Stack

- **Framework:** Next.js 15+ (App Router, Server & Client Components)
- **UI & Styling:** Tailwind CSS v4, PostCSS, Lucide React Icons, Motion animations
- **State Management:** React Context Store (`@/lib/store.tsx`)
- **Data Types:** TypeScript strict contracts (`@/lib/types.ts`)
- **Deployment:** Vercel / Next.js Serverless Container

---

## 📖 Developer Documentation

For in-depth developer information, architecture diagrams, and backend migration guides:
- 📘 [**DEVINFO.md**](./DEVINFO.md) — Technical handover, completed feature breakdown, and production backend roadmap.
- 📁 [**FILESTRUCTURE.md**](./FILESTRUCTURE.md) — Annotated file tree and component index.
- 🤝 [**CONTRIBUTING.md**](./CONTRIBUTING.md) — Development guidelines for new contributors.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
