# Struktur Proyek Landing Page Katalog Produk

## 📁 Arsitektur Folder

```
test-landingpage/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout dengan metadata SEO
│   ├── page.tsx                 # Homepage (Server Component)
│   └── globals.css              # Global styles
│
├── components/                   # React Components
│   ├── ProductCard.tsx          # Card produk individual (Server Component)
│   ├── ProductGrid.tsx          # Grid layout produk (Server Component)
│   ├── ProductList.tsx          # Filter & search logic (Client Component)
│   ├── ProductSkeleton.tsx      # Loading skeleton (Server Component)
│   ├── SearchBar.tsx            # Search input (Client Component)
│   ├── CategoryFilter.tsx       # Filter kategori (Client Component)
│   └── ErrorState.tsx           # Error handling UI (Client Component)
│
├── lib/                         # Utility functions
│   └── api.ts                   # API helper dengan caching strategy
│
├── types/                       # TypeScript definitions
│   └── product.ts               # Interface untuk Product, Category, ApiResponse
│
├── public/                      # Static assets
│   └── placeholder.jpg          # Fallback image untuk produk
│
├── .env.local                   # Environment variables (tidak di-commit)
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies
```

## 🏗️ Penjelasan Arsitektur

### 1. Server Components (Default)
File-file berikut adalah Server Components yang di-render di server:
- `app/page.tsx` - Homepage utama
- `app/layout.tsx` - Root layout
- `components/ProductCard.tsx` - Card produk
- `components/ProductGrid.tsx` - Grid produk
- `components/ProductSkeleton.tsx` - Loading state

**Keuntungan:**
- SEO-friendly (HTML lengkap di-render di server)
- Bundle JavaScript lebih kecil
- Akses langsung ke API tanpa expose credentials

### 2. Client Components
File-file dengan directive `'use client'`:
- `components/ProductList.tsx` - State management untuk filter & search
- `components/SearchBar.tsx` - Input interaktif
- `components/CategoryFilter.tsx` - Button filter interaktif
- `components/ErrorState.tsx` - Button reload

**Keuntungan:**
- Interaktivitas penuh (useState, useEffect, event handlers)
- Real-time filtering tanpa reload halaman

### 3. Data Fetching Strategy

#### lib/api.ts
```typescript
export async function fetchProducts() {
  const res = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${TOKEN}` },
    next: { revalidate: 3600 }, // Cache 1 jam
  });
  return res.json();
}
```

**Caching Strategy:**
- Data di-cache selama 1 jam (3600 detik)
- Setelah 1 jam, Next.js akan revalidate data di background
- User tetap melihat cached data sampai revalidation selesai

### 4. TypeScript Interfaces

#### types/product.ts
```typescript
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock?: number;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  products: Product[];
}

interface ApiResponse {
  success: boolean;
  data: Category[];
  message?: string;
}
```

## 🎨 UI/UX Features

### Responsive Design
- Mobile First approach
- Breakpoints:
  - `sm:` 640px (2 kolom)
  - `lg:` 1024px (3 kolom)
  - `xl:` 1280px (4 kolom)

### Loading States
- Skeleton loading dengan animasi pulse
- Suspense boundary untuk streaming

### Error Handling
- Error state dengan pesan yang jelas
- Button reload untuk retry

### Search & Filter
- Real-time search (client-side)
- Filter by category
- Counter jumlah produk yang ditampilkan

## 🚀 Performance Optimizations

1. **Image Optimization**
   - Menggunakan `next/image` untuk lazy loading
   - Automatic WebP conversion
   - Responsive images dengan `sizes` prop

2. **Code Splitting**
   - Client Components di-bundle terpisah
   - Automatic code splitting per route

3. **Caching**
   - API response di-cache 1 jam
   - Static generation untuk konten yang tidak berubah

4. **Streaming**
   - Suspense untuk progressive rendering
   - User melihat skeleton dulu, lalu konten di-stream

## 🔒 Security

1. **Token Management**
   - Bearer token disimpan di environment variables
   - Tidak pernah di-expose ke client
   - Hanya digunakan di Server Components

2. **API Calls**
   - Semua API calls dari server
   - Credentials tidak pernah sampai ke browser

## 📊 SEO Optimization

1. **Metadata**
   ```typescript
   export const metadata: Metadata = {
     title: 'Katalog Produk - Ziyad Books',
     description: '...',
     keywords: [...],
     openGraph: {...},
   };
   ```

2. **Semantic HTML**
   - `<main>`, `<section>`, `<article>`, `<header>`
   - Proper heading hierarchy (h1, h2, h3)

3. **Server-Side Rendering**
   - HTML lengkap di-generate di server
   - Crawlers mendapat konten penuh

## 🧪 Testing Build

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start
```

## 📝 Best Practices yang Diterapkan

1. ✅ TypeScript strict mode
2. ✅ No `any` types
3. ✅ Proper error boundaries
4. ✅ Loading states untuk semua async operations
5. ✅ Responsive design
6. ✅ Accessibility (semantic HTML, proper labels)
7. ✅ Clean code structure
8. ✅ Separation of concerns
9. ✅ Reusable components
10. ✅ Environment variables untuk sensitive data
