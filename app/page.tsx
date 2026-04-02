import { Suspense } from 'react';
import { fetchProducts } from '@/lib/api';
import { ApiResponse } from '@/types/product';
import ProductList from '@/components/ProductList';
import ProductSkeleton from '@/components/ProductSkeleton';
import ErrorState from '@/components/ErrorState';
import CartButton from '@/components/CartButton';
import HeroSection from '@/components/HeroSection';
import FeaturedCategories from '@/components/FeaturedCategories';
import TrustBadges from '@/components/TrustBadges';

async function ProductsContent() {
  try {
    const response: ApiResponse = await fetchProducts();
    
    if (!response.status || !response.data || !response.data.data) {
      return <ErrorState message="Data produk tidak tersedia" />;
    }

    const products = response.data.data;
    
    if (products.length === 0) {
      return <ErrorState message="Belum ada produk tersedia" />;
    }

    return <ProductList products={products} />;
  } catch (error) {
    console.error('Error fetching products:', error);
    return <ErrorState message={error instanceof Error ? error.message : 'Terjadi kesalahan saat memuat produk'} />;
  }
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Sticky Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-2xl">📚</div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Ziyad Books</h1>
                <p className="text-xs text-gray-600">Penerbit Buku Anak & Keluarga</p>
              </div>
            </div>
            <CartButton />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Featured Categories */}
      <FeaturedCategories />

      {/* Catalog Section */}
      <section id="katalog" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Katalog Produk Lengkap
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Temukan buku dan produk islami pilihan untuk keluarga Anda
            </p>
          </div>

          <Suspense fallback={<ProductSkeleton />}>
            <ProductsContent />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
