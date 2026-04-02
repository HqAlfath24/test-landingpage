import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const hasDiscount = product.diskon && parseInt(product.diskon) > 0;
  
  return (
    <Link href={`/product/${product.slug}`}>
      <article className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden cursor-pointer">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <Image
            src={imageError ? '/placeholder.jpg' : product.image_url}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            priority={false}
            quality={85}
            onError={() => setImageError(true)}
          />
          {hasDiscount && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
              -{product.diskon}%
            </div>
          )}
          {product.preorder && (
            <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-md text-xs font-bold">
              Pre-Order
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2 min-h-12 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <div className="space-y-2">
            {hasDiscount && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400 line-through">
                  {product.price_formatted}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-blue-600">
                {product.final_price_formatted}
              </span>
              <span className={`text-xs ${product.sisastok > 0 ? 'text-green-600' : 'text-red-600'}`}>
                Stok: {product.sisastok_label}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
