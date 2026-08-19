# 📁 CampusMart Repository File Structure & Architecture Map

This document outlines the directory structure, file purposes, and architectural flow of **CampusMart (CMart)**.

---

## 🌳 High-Level Tree View

```
campusmart/
├── app/                              # Next.js 15+ App Router Root
│   ├── admin/                        # Admin Moderation Hub
│   │   └── page.tsx                  # Verification approvals, report queues, listings manager
│   ├── dashboard/                    # Seller Studio & Personal Analytics
│   │   ├── loading.tsx               # Skeleton loading state for dashboard
│   │   └── page.tsx                  # Sales metrics, inventory manager, mark-as-sold actions
│   ├── how-it-works/                 # Guide for new students
│   │   └── page.tsx                  # Explains safe campus handoffs, OTP escrow, and rules
│   ├── listing/                      # Listing Detail Views
│   │   └── [id]/                     # Dynamic listing route (/listing/:id or /listing/:slug)
│   │       ├── loading.tsx           # Skeleton loading state for product page
│   │       └── page.tsx              # Full product view, gallery, chat triggers, offers, checkout
│   ├── login/                        # Authentication Page
│   │   └── page.tsx                  # 1-Click Demo Login (Kaustab Borah @ RGU Admin), Google Sign-In, PIN
│   ├── marketplace/                  # Main Marketplace & Browse Catalog
│   │   ├── loading.tsx               # Skeleton grid streaming state for marketplace
│   │   └── page.tsx                  # Search, filters drawer, category pills, price sliders, sorting
│   ├── messages/                     # In-App Chat & Negotiations
│   │   ├── loading.tsx               # Skeleton layout for chat messages
│   │   └── page.tsx                  # Split-pane conversations, price offers, simulated response
│   ├── orders/                       # Purchase History & Campus Pickups
│   │   ├── loading.tsx               # Skeleton state for orders
│   │   └── page.tsx                  # Order receipts, pickup locations, 4-digit safety OTPs
│   ├── profile/                      # Student Profile & ID Verification
│   │   ├── loading.tsx               # Skeleton state for profile
│   │   └── page.tsx                  # Edit profile, hostel block, upload student ID card
│   ├── safety/                       # Campus Safety & Guidelines
│   │   └── page.tsx                  # Verified student policy, safety tips, prohibited items
│   ├── saved/                        # Bookmarked & Saved Listings
│   │   └── page.tsx                  # Student wishlist / favorited items grid
│   ├── sell/                         # Create & Publish Listing Form
│   │   └── page.tsx                  # 3-step listing builder with image upload, condition, tags
│   ├── globals.css                   # Tailwind CSS v4 directives, custom animations & shimmers
│   ├── layout.tsx                    # Root HTML structure, fonts, providers & metadata
│   ├── loading.tsx                   # Global app streaming skeleton fallback
│   └── page.tsx                      # Homepage with Hero, quick categories, trending listings
│
├── components/                       # Reusable React UI Components
│   ├── CategoryCard.tsx              # Category pill and featured category card with Lucide icons
│   ├── ClientShell.tsx               # Top-level client layout (wraps Navbar, Footer, Modals)
│   ├── CollegeSelectorModal.tsx      # Modal to switch campus (RGU, IITG, NIT Silchar, etc.)
│   ├── Footer.tsx                    # Campus-focused footer with safety links and college directory
│   ├── HorizontalScrollContainer.tsx # Smooth drag/chevron horizontal scroll for pills and carousels
│   ├── Logo.tsx                      # Brand SVG/vector logo component
│   ├── MobileBottomNav.tsx           # Sticky mobile bottom bar (Home, Market, Sell, Chat, Profile)
│   ├── Navbar.tsx                    # Top navigation with campus selector, search, notifications, profile
│   ├── PaymentModal.tsx              # Campus safe pickup checkout modal with UPI & Cash options
│   ├── ProductCard.tsx               # Product card with image skeleton buffers & favorite heart
│   ├── ReportModal.tsx               # Safety report modal for scam/inappropriate listings
│   ├── Skeleton.tsx                  # Comprehensive skeleton components suite (cards, grids, detail)
│   ├── ToastContainer.tsx            # Floating toast notification system
│   ├── TopProgressBar.tsx            # High-performance route navigation loading indicator
│   └── VerificationModal.tsx         # Interactive student ID card upload & verification dialog
│
├── lib/                              # Core Utilities, Types & Global State Store
│   ├── mockData.ts                   # Seed data: Colleges, verified users, 25+ real listings, chats
│   ├── store.tsx                     # Central React Context (auth, listings, filters, orders, chats)
│   ├── types.ts                      # TypeScript interfaces (Listing, College, UserProfile, Order, etc.)
│   └── utils.ts                      # Helpers for INR currency formatting (₹), time-ago, classnames
│
├── public/                           # Static assets (favicons, manifest, default placeholder assets)
├── .env.example                      # Environment variables template
├── .gitignore                        # Git ignore rules (node_modules, .next, build artifacts)
├── eslint.config.mjs                 # ESLint flat configuration for Next.js 15
├── metadata.json                     # AI Studio metadata descriptor
├── next.config.ts                    # Next.js build and image domain configuration
├── package.json                      # Project dependencies, scripts, and engine specifications
├── postcss.config.mjs                # PostCSS setup with @tailwindcss/postcss plugin
├── tsconfig.json                     # TypeScript strict configuration & path aliases (@/*)
├── DEVINFO.md                        # Developer handover, completed features, backend roadmap
├── FILESTRUCTURE.md                  # This file
└── README.md                         # Main GitHub README documentation
```

---

## 🔍 Detailed Component & Directory Breakdown

### 1. `app/` Directory (Next.js App Router)
- **`app/layout.tsx`**: Defines the root layout with SEO metadata, OpenGraph tags, Tailwind font styling, and wraps the application inside `MarketplaceProvider` and `ClientShell`.
- **`app/page.tsx`**: The main landing page. Features a visual Hero section, dynamic campus badge, quick search tags, horizontal category carousel, and a "Recently Added on Campus" grid.
- **`app/marketplace/page.tsx`**: The core catalog view. Implements multi-attribute filtering (category, price range, condition, verified seller toggle, negotiable toggle, sort order) with a slide-out filter modal.
- **`app/listing/[id]/page.tsx`**: Product detail view. Implements multi-image gallery with zoom lightbox, seller credibility badge, direct negotiation chat trigger, and safe campus pickup checkout.
- **`app/login/page.tsx`**: Dedicated authentication portal. Features a prominent 1-Click Demo Login for **Kaustab Borah** (Admin @ RGU), Google Sign-In button, campus email/PIN form, and alternative student demo personas.
- **`app/sell/page.tsx`**: Interactive listing creator. Multi-step form with image drag-and-drop, category selector, condition picker, price calculator, and urgency tags (*Leaving Campus*).
- **`app/messages/page.tsx`**: Real-time style messenger. Synchronized conversation list, chat thread, listing context card, and structured price offer cards.
- **`app/dashboard/page.tsx`**: Seller Studio. Financial metrics (revenue earned, active listings, items sold), inventory status controls, and quick edit/delete actions.
- **`app/admin/page.tsx`**: Platform administration. Student ID verification approval queue, reported listings triage, and global listing moderation.
- **`app/orders/page.tsx`**: Orders and campus handovers. Shows active and completed purchases with physical handover OTP/PIN codes.
- **`app/profile/page.tsx`**: Student profile management. Edit contact details, hostel block, academic year, and view student verification status.
- **`app/saved/page.tsx`**: Bookmarks & wishlist manager. Displays favorited items with quick actions.

### 2. `components/` Directory
- **`Skeleton.tsx`**: Full suite of exoskeleton skeleton loaders (`SkeletonProductCard`, `SkeletonGrid`, `SkeletonListingDetail`, `SkeletonMessages`, `SkeletonDashboard`, `SkeletonProfile`) styled with Tailwind shimmer animations.
- **`TopProgressBar.tsx`**: Indeterminate slim top loading bar that triggers on route transitions to provide immediate responsiveness on slow mobile connections.
- **`ProductCard.tsx`**: The universal item card. Uses lazy-loading images with exoskeleton shimmer overlays, status overlays (*Sold Out*, *Reserved*), condition badges, and instant favorite toggles.
- **`CategoryCard.tsx`**: Category pills and cards with dynamic Lucide icons and real-time listing item counts.
- **`Navbar.tsx`**: Global top navigation. Includes campus switcher trigger, search input, notification bell with unread indicator, Sell button, and user authentication dropdown with **Log Out**.
- **`MobileBottomNav.tsx`**: Fixed bottom navigation bar optimized for mobile touch targets (Home, Market, Sell, Chat, Profile).
- **`PaymentModal.tsx`**: Secure campus pickup checkout dialog. Calculates order total, platform fees, pickup location selection, and generates safety OTP.
- **`VerificationModal.tsx`**: Student verification modal allowing users to enter institutional email, ID card number, and upload photo for badge activation.
- **`ReportModal.tsx`**: Community safety modal for flagging inappropriate listings or scam attempts.
- **`ToastContainer.tsx`**: Floating notification manager for user feedback (e.g. "Listing saved", "Offer sent", "Logged in as Kaustab Borah").

### 3. `lib/` Directory
- **`types.ts`**: Central TypeScript definition file. Declares `Listing`, `UserProfile`, `College`, `Conversation`, `Message`, `Order`, `Report`, `MarketplaceFilter`, and status enums.
- **`store.tsx`**: Global React Context (`MarketplaceContext`). Manages persistent state for current user, active campus, all listings, search filters, favorites, conversations, notifications, and orders.
- **`mockData.ts`**: Rich seed data containing 10 real colleges, 5 student personas, 25+ realistic student listings, active conversations, and orders.
- **`utils.ts`**: Helper functions for currency formatting (`formatCurrency` -> `₹1,200`), relative time-ago calculations (`formatTimeAgo`), and date formatting.

---

## 🔄 Data Flow & State Lifecycle

```
[User Action in UI]
       │
       ▼
[Component (e.g., ProductCard, SellForm, Login)]
       │
       ▼
[useMarketplace() Hook] ──> Accesses [MarketplaceProvider in lib/store.tsx]
       │                                  │
       │                                  ├──> Current User / Auth State
       │                                  ├──> Selected College (RGU, IITG, etc.)
       │                                  ├──> Listings Collection (CRUD)
       │                                  ├──> Filters & Search Engine
       │                                  ├──> Messages & Conversations
       │                                  └──> Orders & Safety Pickups
       │                                         │
       ▼                                         ▼
[UI Updates Smoothly] <─────────────── [Local Persistence / State Re-render]
```

---

*Document compiled for developers and open-source contributors.*
