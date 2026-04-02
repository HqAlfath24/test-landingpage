'use client';

import { useState, useMemo } from 'react';
import { Product } from '@/types/product';
import ProductGrid from './ProductGrid';
import SearchBar from './SearchBar';

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'discount' | 'preorder'>('all');

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by type
    if (filterType === 'discount') {
      filtered = filtered.filter((p) => p.diskon && parseInt(p.diskon) > 0);
    } else if (filterType === 'preorder') {
      filtered = filtered.filter((p) => p.preorder);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [products, filterType, searchQuery]);

  return (
    <div className="space-y-8">
      <SearchBar onSearch={setSearchQuery} />
      
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilterType('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            filterType === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Semua Produk
        </button>
        <button
          onClick={() => setFilterType('discount')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            filterType === 'discount'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Diskon
        </button>
        <button
          onClick={() => setFilterType('preorder')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            filterType === 'preorder'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Pre-Order
        </button>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Menampilkan {filteredProducts.length} produk
        </p>
      </div>

      <ProductGrid products={filteredProducts} />
    </div>
  );
}
