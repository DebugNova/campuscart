# 📘 CampusMart (CMart) — Developer & Technical Handover Guide

> **Project Name:** CampusMart (CMart)  
> **Platform Description:** Hyper-Local, College-Exclusive Student Marketplace with In-Campus Handover, ID Verification & Escrow Safeguards  
> **Current Version:** `v0.1.0` (Production-Ready Prototype / Client-State Architecture)  
> **Default Admin Account:** Kaustab Borah (`user_kaustab` @ Royal Global University - RGU)  
> **Target Production Deployment:** Vercel / Next.js Serverless + PostgreSQL/Supabase/Firebase backend  

---

## 🧭 Executive Summary & Product Vision

College students frequently buy and sell second-hand dorm essentials (study tables, engineering books, monitors, mini-fridges, bicycles, kettles, exam notes) during semester transitions and hostel move-outs. Generic platforms like OLX or Facebook Marketplace fail for campus communities due to:
1. **Safety risks:** Strangers entering college campuses or coordinating off-campus meetups.
2. **Lack of campus identity:** Inability to filter listings within one's own hostel block or campus department.
3. **Payment scams:** High prevalence of advance payment fraud before seeing the physical item.

**CampusMart solves this** by restricting trading to verified university networks (RGU, IIT Guwahati, NIT Silchar, AEC, Cotton University, Tezpur University, etc.) with designated campus safety meetup spots, verified student ID badges, in-app chat with price negotiations, and an escrow OTP handoff mechanism.

---

## 🛠️ Technology Stack & Architecture

| Layer | Technology | Details & Notes |
| :--- | :--- | :--- |
| **Framework** | Next.js 15+ (App Router) | React 19, Server Components by default, App Router structure |
| **Language** | TypeScript 5.9+ | Strict type safety, shared interfaces in `@/lib/types.ts` |
| **Styling** | Tailwind CSS v4 + tw-animate-css | PostCSS `@import "tailwindcss"`, custom micro-scrollbars & shimmer utilities |
| **Icons** | `lucide-react` | Unified SVG icon system across desktop & mobile navigation |
| **Animations** | `motion` + CSS Shimmer Keyframes | Smooth page transitions, toast alerts, modals & exoskeleton shimmer buffers |
| **State & Store** | React Context (`MarketplaceProvider`) | Single source of truth in `@/lib/store.tsx` with persistent client state |
| **UI Components** | Custom Modular Components | Zero heavy UI library bloat, handcrafted accessible components |
| **Image Pipeline** | Next.js `<Image>` & `img` with skeleton buffers | Smooth fade-in onLoad transitions, shimmer fallbacks |

---

## ✅ What Has Been Implemented (Completed Features)

### 1. 🔐 Authentication, Personas & Admin Role Guard
- **Dedicated Login Page (`/app/login`)**:
  - **1-Click Demo Login:** Instantly logs in as **Kaustab Borah** (`user_kaustab`), student at Royal Global University (RGU) with **Administrator** role (`👑 Admin`).
  - **Google Authentication:** Interactive Google Sign-In with official Google identity modal.
  - **Institutional Email / PIN Authentication:** Supports campus domains (`@rgu.ac.in`, `@iitg.ac.in`, `@nits.ac.in`, etc.).
  - **Alternative Student Personas:** Switchable student demo accounts across different colleges and years.
- **Navbar Profile Dropdown & Logout:** Real user avatar, verification badge, campus name, and clear **Log Out** button.
- **Route Authorization Guards:** Protected pages (`/profile`, `/orders`, `/dashboard`, `/admin`) check authentication and display login prompts with quick sign-in triggers.
- **Admin Hub Security:** Only users with `role: 'admin'` can access `/admin`.

### 2. 🏛️ Multi-Campus Scoping & Institutional Switcher
- **10+ Pre-Configured Campuses:** Royal Global University (Guwahati), IIT Guwahati, NIT Silchar, Assam Engineering College (AEC), Cotton University, Gauhati University, Tezpur University, NLU Assam, BITS Pilani, Delhi University.
- **Global Campus Selector Modal:** Students can switch between campus-specific views or browse India-wide all-campuses mode.
- **Campus-Specific Safe Pickup Zones:** Each college has recognized meetup points (e.g. *RGU Central Cafeteria*, *IITG Market Complex*, *NIT Silchar SAC Building*).

### 3. 🛍️ Marketplace & Search Engine (`/app/marketplace`)
- **Faceted Filters & Sorting:**
  - Campus Scope (Current Campus vs. All Campuses)
  - Category horizontal pill carousel with dynamic active counters
  - Condition filters (*New*, *Like New*, *Good*, *Fair*, *Used*)
  - Price range sliders + quick presets (*Under ₹500*, *₹500 - ₹2,000*, *₹2,000 - ₹5,000*, *Above ₹5,000*)
  - Verified Students Only toggle
  - Negotiable Items Only toggle
  - Sorting (*Recommended*, *Newest*, *Price: Low to High*, *Price: High to Low*, *Most Popular*)
- **Urgent Badges:** "Moving Out / Leaving Campus" tags for quick clearance sales.

### 4. 📦 Listing Detail & Transaction Flow (`/app/listing/[id]`)
- **Multi-Image Gallery:** Aspect-ratio locked image preview with thumbnail switcher, lightbox fullscreen zoom, and image skeleton buffering.
- **Verified Seller Trust Card:** Seller rating, hostel block, department, student ID status, and response time.
- **In-App Price Negotiation:** Direct "Make an Offer" modal that initiates structured negotiation in chat.
- **Campus Safe Pickup Modal:** Secure checkout with OTP generation for physical handover.
- **Reporting System:** Community moderation modal with flags for scams, prohibited items, or inappropriate listings.

### 5. 💬 In-App Messaging & Negotiations (`/app/messages`)
- **Split-Pane Chat View:** Left sidebar with active conversations, unread badges, and listing previews; right pane with active chat thread.
- **Contextual Listing Header:** Chat threads display the exact product, price, status, and quick action to complete pickup.
- **Interactive Price Offers:** Buyers can send structured price offers; sellers can accept or counter.
- **Real-Time Simulation:** Automatic realistic seller response simulator for smooth demo experience.

### 6. 📊 Seller Studio & Analytics Dashboard (`/app/dashboard`)
- **KPI Metrics:** Total revenue generated (INR ₹), active listings count, items sold, and profile views.
- **Listing Management Table:** Edit status (*Active*, *Reserved*, *Sold*), mark items as sold, or delete listings.
- **Performance Overview:** Revenue breakdown by month and category.

### 7. 🛡️ Admin Moderation Hub (`/app/admin`)
- **Platform Analytics:** Total registered student counts, listings volume, reported items, and safety metrics.
- **Pending Student ID Verifications:** Admin workflow to approve or reject student ID cards and institutional credentials.
- **Reported Listings Queue:** Take moderation actions (*Dismiss Report*, *Remove Listing*, *Warn Seller*).
- **Listing Moderation Table:** Global view of all listings across colleges with admin override actions.

### 8. ⚡ Skeletons, Exoskeletons & Shimmer Buffering (Vercel Performance)
- **Next.js App Router Streaming Skeletons:** Dedicated `loading.tsx` files for root (`/`), `/marketplace`, `/listing/[id]`, `/messages`, `/dashboard`, `/profile`, and `/orders`.
- **Top Navigation Progress Bar (`TopProgressBar.tsx`):** Indeterminate progress sweep on route changes for immediate tactile feedback even on slow 3G/bad networks.
- **Image Exoskeletons (`ProductCard.tsx` & Detail Gallery):** Shimmer placeholder boxes that smoothly fade in images once loaded (`opacity-0` -> `opacity-100 duration-500`).
- **Reusable Component Suite (`@/components/Skeleton.tsx`):** Includes `SkeletonProductCard`, `SkeletonGrid`, `SkeletonListingDetail`, `SkeletonMessages`, `SkeletonDashboard`, `SkeletonProfile`.

### 9. 🔖 Student Saved Items & Order History
- **Saved Items (`/app/saved`):** Bookmark favorite listings with instant heart toggle.
- **Orders & Pickups (`/app/orders`):** Track purchases, safety pickup codes (4-digit PIN), pickup locations, and receipt details.
- **Student Profile (`/app/profile`):** Edit bio, hostel block, department, phone number, and submit student ID cards for verification badge.

---

## 🚀 What Is Left For Full Production (Backend Roadmap)

To deploy CampusMart to production with real-world users on Vercel, the following backend integrations are recommended for your developer team:

```
+-------------------------------------------------------------------------------+
|                             CampusMart Architecture                           |
+-------------------------------------------------------------------------------+
|  Frontend (Next.js 15 App Router + Tailwind CSS + Lucide Icons)              |
+-------------------------------------------------------------------------------+
|  Next.js API Routes / Server Actions (/app/api/*)                             |
+---------------------+-------------------+---------------------+---------------+
| Auth Provider       | Database Engine   | Cloud Media Storage | Payments      |
| (Firebase / Auth0 / | (PostgreSQL /     | (AWS S3 /           | (Razorpay /   |
| Supabase Auth)      | Supabase /        | Cloudinary /        | UPI Gateway / |
|                     | Firestore)        | Firebase Storage)   | Cash-on-Drop) |
+---------------------+-------------------+---------------------+---------------+
```

### 1. 🗄️ Database & Persistent Storage (Priority: HIGH)
- **Current State:** In-memory store with `localStorage` fallback populated by `@/lib/mockData.ts`.
- **Recommended Solution:**
  - **Option A (Relational SQL):** Supabase / PostgreSQL with Drizzle ORM or Prisma. Schema maps cleanly to `@/lib/types.ts` (`colleges`, `users`, `listings`, `conversations`, `messages`, `orders`, `reports`).
  - **Option B (Document/NoSQL):** Firebase Firestore with existing collection rules.
- **Action Items:**
  1. Create database migrations based on interfaces in `@/lib/types.ts`.
  2. Implement Next.js Server Actions or API routes (`/api/listings`, `/api/orders`, `/api/messages`) replacing local state mutations.

### 2. 📸 Real Media Storage for Image Uploads (Priority: HIGH)
- **Current State:** Sell form creates temporary browser Object URLs (`URL.createObjectURL(file)`).
- **Recommended Solution:** Cloudinary, AWS S3, or Supabase Storage bucket.
- **Action Items:**
  1. Add image upload endpoint `/api/upload` that compresses images to WebP format.
  2. Return secure CDN URLs and store them in `listing.images[]`.

### 3. 💳 Real Payment Gateway & Escrow Handover (Priority: MEDIUM)
- **Current State:** Simulated UPI & Cash-on-Pickup workflow with generated 4-digit pickup codes.
- **Recommended Solution:** Razorpay Route or Cashfree Marketplace Split Payments (India UPI Intent, Cards, NetBanking).
- **Action Items:**
  1. Initialize Razorpay Orders on checkout.
  2. Hold payment in platform escrow until buyer validates the 4-digit PIN upon physical item inspection.
  3. Trigger automated payout to seller's UPI VPA upon OTP verification.

### 4. ⚡ Real-Time WebSockets for Chat (Priority: MEDIUM)
- **Current State:** Local state chat with timed response simulation.
- **Recommended Solution:** Supabase Realtime, Firebase Realtime Database, or Pusher Channels.
- **Action Items:**
  1. Subscribe to `messages:conversation_id` channels in `app/messages/page.tsx`.
  2. Add web push notifications (PWA / WebPush API) when a student receives a message.

### 5. 🎓 Automated College Email OTP Verification (Priority: MEDIUM)
- **Current State:** Interactive verification modal where users enter student details and submit ID images for admin approval.
- **Recommended Solution:** Sendgrid or Resend API.
- **Action Items:**
  1. Validate university email regex (e.g. `*@*.ac.in` or `*@*.edu.in`).
  2. Send 6-digit numeric OTP to student's college inbox.
  3. Automatically mark user as `verification_status: 'verified'` upon OTP confirmation.

---

## ⚙️ Environment Variables Setup

Create a `.env.local` file in the project root:

```env
# Gemini AI Configuration (for future AI price suggestions / item tagging)
GEMINI_API_KEY=your_gemini_api_key_here

# Next.js Environment
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional Database & Storage (When connecting real backend)
# DATABASE_URL=postgresql://user:password@localhost:5432/campusmart
# NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
# CLOUDINARY_CLOUD_NAME=your_cloud_name
# RAZORPAY_KEY_ID=your_razorpay_key
# RAZORPAY_KEY_SECRET=your_razorpay_secret
```

---

## 🏃 Local Development & Deployment Scripts

### Running Locally
```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open browser at:
http://localhost:3000
```

### Production Build & Linting
```bash
# Verify TypeScript & ESLint with zero warnings
npm run lint

# Compile production bundle for Vercel
npm run build

# Start production server
npm run start
```

### Deploying to Vercel
1. Push repository to **GitHub**.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Next.js App Router preset is auto-detected. Click **Deploy**.

---

## 👑 Important Default Accounts for Testing

| Persona | College | Role | Features to Test |
| :--- | :--- | :--- | :--- |
| **Kaustab Borah** (`user_kaustab`) | Royal Global University (RGU) | **Admin** (`👑 Admin`) | 1-Click Demo Login, Admin Hub (`/admin`), Seller Studio, Verification Badge |
| **Priya Sharma** (`user_priya`) | IIT Guwahati | Student | Buying items, sending price offers, viewing orders |
| **Rahul Das** (`user_rahul`) | NIT Silchar | Student | Selling electronics, managing active listings |
| **Ananya Sarma** (`user_ananya`) | Assam Engineering College | Student | Books & semester notes listings |

---

*Handover document maintained for GitHub release. For questions, contact Kaustab Borah.*
