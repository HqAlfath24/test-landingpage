import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { fetchProducts } from '@/lib/api';
import { ApiResponse, Product } from '@/types/product';
import AddToCartButton from '@/components/AddToCartButton';

async function getProduct(slug: string): Promise<Product | null> {
  try {
    const response: ApiResponse = await fetchProducts();
    if (!response.status || !response.data?.data) return null;
    
    return response.data.data.find((p) => p.slug === slug) || null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  
  if (!product) {
    return {
      title: 'Produk Tidak Ditemukan',
    };
  }

  return {
    title: `${product.name} - Ziyad Books`,
    description: product.name,
    openGraph: {
      title: product.name,
      description: product.name,
      images: [product.image_url],
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  const hasDiscount = product.diskon && parseInt(product.diskon) > 0;
  const isAvailable = product.sisastok > 0;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link 
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali ke Katalog
        </Link>

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-8">
            {/* Image Section */}
            <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={product.image_url || '/placeholder.jpg'}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {hasDiscount && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg text-lg font-bold">
                  -{product.diskon}%
                </div>
              )}
              {product.preorder && (
                <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-lg text-lg font-bold">
                  Pre-Order
                </div>
              )}
            </div>

            {/* Product Info Section */}
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* Price Section */}
              <div className="mb-6">
                {hasDiscount && (
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xl text-gray-400 line-through">
                      {product.price_formatted}
                    </span>
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                      Hemat {product.diskon}%
                    </span>
                  </div>
                )}
                <div className="text-4xl font-bold text-blue-600">
                  {product.final_price_formatted}
                </div>
              </div>

              {/* Stock & Weight Info */}
              <div className="space-y-3 mb-6 pb-6 border-b">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Stok:</span>
                  <span className={`font-semibold ${isAvailable ? 'text-green-600' : 'text-red-600'}`}>
                    {isAvailable ? `${product.sisastok_label} tersedia` : 'Habis'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Berat:</span>
                  <span className="font-semibold text-gray-900">{product.weight} gram</span>
                </div>
                {product.preorder && product.mulai && product.selesai && (
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mt-4">
                    <p className="text-sm font-semibold text-orange-800 mb-1">
                      📦 Pre-Order
                    </p>
                    <p className="text-xs text-orange-700">
                      Periode: {new Date(product.mulai).toLocaleDateString('id-ID')} - {new Date(product.selesai).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 mt-auto">
                <AddToCartButton product={product} variant="secondary" showQuantity />
                
                <button
                  disabled={!isAvailable && !product.preorder}
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition-colors ${
                    isAvailable || product.preorder
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {!isAvailable && !product.preorder ? 'Stok Habis' : product.preorder ? 'Pre-Order Sekarang' : 'Beli Sekarang'}
                </button>
              </div>

              {/* Additional Info */}
              <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold text-gray-900 mb-3">Informasi Produk</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Produk Original</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                    </svg>
                    <span>Gratis Ongkir (Syarat & Ketentuan Berlaku)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Pengiriman Cepat</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
