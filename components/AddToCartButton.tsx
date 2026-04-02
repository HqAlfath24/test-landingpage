'use client';

import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Product } from '@/types/product';

interface AddToCartButtonProps {
  product: Product;
  variant?: 'primary' | 'secondary';
  showQuantity?: boolean;
}

export default function AddToCartButton({ 
  product, 
  variant = 'secondary',
  showQuantity = false 
}: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const isAvailable = product.sisastok > 0 || product.preorder;

  const handleAddToCart = () => {
    if (!isAvailable) return;
    
    addToCart(product, quantity);
    setIsAdded(true);
    
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const isPrimary = variant === 'primary';

  return (
    <div className="space-y-3">
      {showQuantity && isAvailable && (
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Jumlah:</span>
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-3 py-2 hover:bg-gray-100 transition-colors"
              type="button"
            >
              -
            </button>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-16 text-center border-x border-gray-300 py-2 focus:outline-none"
              min="1"
              max={product.sisastok}
            />
            <button
              onClick={() => setQuantity(Math.min(product.sisastok, quantity + 1))}
              className="px-3 py-2 hover:bg-gray-100 transition-colors"
              type="button"
            >
              +
            </button>
          </div>
        </div>
      )}

      <button
        onClick={handleAddToCart}
        disabled={!isAvailable || isAdded}
        className={`w-full py-4 rounded-lg font-semibold text-lg transition-colors ${
          !isAvailable
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : isAdded
            ? 'bg-green-600 text-white'
            : isPrimary
            ? 'bg-blue-600 text-white hover:bg-blue-700'
            : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
        }`}
      >
        {!isAvailable 
          ? 'Stok Habis' 
          : isAdded 
          ? '✓ Ditambahkan ke Keranjang' 
          : 'Tambah ke Keranjang'}
      </button>
    </div>
  );
}
