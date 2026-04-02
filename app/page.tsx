import { Suspense } from 'react';
import { fetchProducts } from '@/lib/api';
import { ApiResponse } from '@/types/product';
import ProductList from '@/components/ProductList';
import ProductSkeleton from '@/components/ProductSkeleton';
import ErrorState from '@/components/ErrorState';
import CartButton from '@/components/CartButton';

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
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Katalog Produk Ziyad Books
              </h1>
              <p className="mt-2 text-gray-600">
                Temukan buku dan produk islami terbaik untuk keluarga Anda
              </p>
            </div>
            <CartButton />
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<ProductSkeleton />}>
          <ProductsContent />
        </Suspense>
      </section>
    </main>
  );
}
