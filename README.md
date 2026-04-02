# Katalog Produk - Landing Page

Landing page katalog produk yang dibangun dengan Next.js 15 (App Router), TypeScript, dan Tailwind CSS.

## Struktur Proyek

```
├── app/
│   ├── layout.tsx          # Root layout dengan metadata SEO
│   └── page.tsx            # Homepage dengan Server Components
├── components/
│   ├── ProductCard.tsx     # Card produk individual
│   ├── ProductGrid.tsx     # Grid layout produk
│   ├── ProductList.tsx     # Client Component untuk filter & search
│   ├── ProductSkeleton.tsx # Loading skeleton
│   ├── SearchBar.tsx       # Search functionality
│   ├── CategoryFilter.tsx  # Filter kategori
│   └── ErrorState.tsx      # Error handling UI
├── lib/
│   └── api.ts             # API helper functions
├── types/
│   └── product.ts         # TypeScript interfaces
└── public/
    └── placeholder.jpg    # Fallback image

```

## Fitur Utama

- ✅ Server Components untuk SEO optimal
- ✅ Client Components untuk interaktivitas (search, filter)
- ✅ Loading skeleton untuk UX yang baik
- ✅ Error handling yang rapi
- ✅ Responsive design (Mobile First)
- ✅ Image optimization dengan next/image
- ✅ TypeScript strict mode
- ✅ Metadata dinamis untuk SEO

## Instalasi & Menjalankan

```bash
# Install dependencies
npm install

# Development
npm run dev

# Build production
npm run build

# Start production
npm start
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Teknologi

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Heroicons
- React 19

## API Integration

API endpoint: `https://api-dev.ziyadbooks.com/api/v1/ecommerce/auth/products/all/category`

Authorization menggunakan Bearer token yang disimpan di environment variables.
