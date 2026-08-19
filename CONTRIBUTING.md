# 🤝 Contributing to CampusMart (CMart)

Thank you for contributing to CampusMart! This guide helps developer teammates get up to speed quickly with coding conventions, branching strategies, and architecture rules.

---

## 🛠️ Development Setup

1. **Fork or clone** the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Verify tests and linting before creating pull requests:
   ```bash
   npm run lint
   npm run build
   ```

---

## 📐 Architecture & Coding Guidelines

### 1. TypeScript & Strict Types
- All interfaces belong in `@/lib/types.ts`.
- Avoid `any` types. Ensure strong typing for listing filters, user roles, and order statuses.
- Use explicit return types for API helpers and store operations.

### 2. Next.js 15 App Router Best Practices
- Keep components as **Server Components** by default unless they require state or browser APIs.
- For interactive components, add `'use client'` at the very top.
- Place reusable UI components inside `@/components/`.
- Ensure pages that consume URL search parameters wrap search content in `<Suspense fallback={<Skeleton... />}>`.

### 3. Styling with Tailwind CSS
- Use standard Tailwind utility classes directly in `className`.
- Do not use inline `style` attributes for design elements.
- Maintain responsive layouts (`sm:`, `md:`, `lg:`).
- For animations and icons, use `motion` and `lucide-react`.

### 4. Adding a New College / University
To add a new college to the platform:
1. Open `@/lib/mockData.ts`.
2. Append a new `College` entry in the `COLLEGES` array with official short name, domain, city, state, and popular campus meetup zones:
   ```typescript
   {
     id: 'col_yourcollege',
     name: 'Your University Name',
     shortName: 'YUN',
     domain: 'yun.ac.in',
     location: 'City, State',
     city: 'City',
     state: 'State',
     logo: 'https://...',
     coverImage: 'https://...',
     studentCount: 5000,
     activeListingsCount: 15,
     popularLocations: ['Library Quad', 'Hostel C Gate', 'Student Canteen']
   }
   ```

### 5. Adding a New Item Category
1. Add the category in `CATEGORIES` within `@/lib/mockData.ts`.
2. Add its Lucide icon mapping in `@/components/CategoryCard.tsx` under `getCategoryIcon()`.

---

## 🌿 Git Branching & Pull Request Process

1. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Commit your changes with clear messages:
   ```bash
   git commit -m "feat: implement real-time chat websocket handler"
   ```
3. Push to your branch and open a Pull Request against `main`.
4. Make sure `npm run lint` and `npm run build` pass cleanly.

---

*Happy Coding! For architectural discussions, reach out to Kaustab Borah.*
