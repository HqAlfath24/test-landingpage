# 🛒 Fitur Keranjang Belanja

## Overview
Aplikasi sekarang dilengkapi dengan sistem keranjang belanja yang lengkap menggunakan React Context API dan localStorage untuk persistensi data.

## ✨ Fitur yang Tersedia

### 1. Tombol Keranjang di Header
- Badge notifikasi jumlah item
- Sticky header untuk akses mudah
- Link ke halaman keranjang

### 2. Tambah ke Keranjang
- Dari halaman detail produk
- Pilih jumlah sebelum menambah
- Feedback visual saat berhasil ditambahkan
- Validasi stok otomatis

### 3. Halaman Keranjang (/cart)
- Daftar semua item di keranjang
- Gambar produk thumbnail
- Update jumlah (+/-)
- Hapus item individual
- Kosongkan seluruh keranjang
- Ringkasan belanja dengan total harga
- Link ke detail produk
- Tombol checkout

### 4. Persistensi Data
- Data tersimpan di localStorage
- Tetap ada setelah refresh browser
- Sinkronisasi otomatis

## 🏗️ Arsitektur

### Context API
```typescript
// contexts/CartContext.tsx
- CartProvider: Wrapper untuk seluruh aplikasi
- useCart: Hook untuk akses cart state & actions
```

### State Management
```typescript
interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product, quantity) => void;
  removeFromCart: (productId) => void;
  updateQuantity: (productId, quantity) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}
```

### Components
1. **CartButton** - Tombol keranjang di header
2. **AddToCartButton** - Tombol tambah ke keranjang
3. **CartPage** - Halaman keranjang lengkap

## 📱 User Flow

### Menambah Produk
1. User browse katalog
2. Klik produk untuk detail
3. Pilih jumlah
4. Klik "Tambah ke Keranjang"
5. Feedback visual muncul
6. Badge di header terupdate

### Melihat Keranjang
1. Klik tombol "Keranjang" di header
2. Lihat semua item
3. Update jumlah atau hapus item
4. Lihat total harga
5. Klik "Checkout" (placeholder)

### Mengelola Keranjang
- **Update Quantity**: Klik +/- atau input langsung
- **Hapus Item**: Klik tombol "Hapus"
- **Kosongkan**: Klik "Kosongkan Keranjang"
- **Lanjut Belanja**: Klik "Lanjut Belanja"

## 🎨 UI/UX Features

### Visual Feedback
- ✅ Badge notifikasi real-time
- ✅ Animasi saat tambah ke keranjang
- ✅ Loading states
- ✅ Empty state yang informatif
- ✅ Hover effects

### Responsive Design
- ✅ Mobile: Stack layout
- ✅ Desktop: Grid 2 kolom (items + summary)
- ✅ Sticky summary di desktop

### Accessibility
- ✅ Semantic HTML
- ✅ Keyboard navigation
- ✅ Screen reader friendly
- ✅ Focus states

## 💾 Data Persistence

### localStorage
```javascript
// Auto-save on every change
localStorage.setItem('cart', JSON.stringify(items));

// Auto-load on mount
const savedCart = localStorage.getItem('cart');
```

### Benefits
- Data tetap ada setelah refresh
- Tidak perlu backend untuk demo
- Fast & responsive
- Privacy-friendly (local only)

## 🔧 Technical Implementation

### 1. Setup Context Provider
```tsx
// app/layout.tsx
<CartProvider>
  {children}
</CartProvider>
```

### 2. Use Cart Hook
```tsx
// Any component
const { items, addToCart, totalItems } = useCart();
```

### 3. Add to Cart
```tsx
<AddToCartButton 
  product={product} 
  variant="secondary"
  showQuantity={true}
/>
```

## 📊 Cart Page Features

### Item List
- Product thumbnail
- Product name (clickable)
- Price per item
- Quantity controls
- Subtotal per item
- Remove button

### Order Summary
- Subtotal
- Shipping (FREE)
- Total price
- Item count
- Checkout button
- Promo info

## 🚀 Future Enhancements

### Phase 2
- [ ] Promo code functionality
- [ ] Save for later
- [ ] Recently viewed
- [ ] Recommended products
- [ ] Stock validation on checkout
- [ ] Multiple shipping options

### Phase 3
- [ ] User accounts
- [ ] Order history
- [ ] Wishlist integration
- [ ] Share cart
- [ ] Cart expiration
- [ ] Backend integration

## 🎯 Usage Examples

### Add to Cart
```tsx
import { useCart } from '@/contexts/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  return (
    <button onClick={() => addToCart(product, 1)}>
      Add to Cart
    </button>
  );
}
```

### Display Cart Count
```tsx
import { useCart } from '@/contexts/CartContext';

function Header() {
  const { totalItems } = useCart();
  
  return (
    <div>Cart ({totalItems})</div>
  );
}
```

### Update Quantity
```tsx
import { useCart } from '@/contexts/CartContext';

function CartItem({ item }) {
  const { updateQuantity } = useCart();
  
  return (
    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
      +
    </button>
  );
}
```

## 🐛 Known Limitations

1. **No Backend**: Data hanya di localStorage (hilang jika clear browser data)
2. **No Sync**: Tidak sync antar device/browser
3. **No Validation**: Stok tidak divalidasi real-time
4. **Checkout Placeholder**: Tombol checkout belum fungsional

## 💡 Best Practices

### Performance
- ✅ Memoized calculations (totalItems, totalPrice)
- ✅ Efficient re-renders
- ✅ Lazy loading images

### Security
- ✅ Client-side only (no sensitive data)
- ✅ Input validation
- ✅ XSS protection

### UX
- ✅ Instant feedback
- ✅ Clear error messages
- ✅ Intuitive controls
- ✅ Mobile-friendly

## 📝 Testing Checklist

- [ ] Add product to cart
- [ ] Update quantity
- [ ] Remove item
- [ ] Clear cart
- [ ] Refresh browser (data persists)
- [ ] Empty cart state
- [ ] Mobile responsive
- [ ] Badge updates correctly
- [ ] Total price calculates correctly
- [ ] Navigation works

## ✨ Conclusion

Fitur keranjang belanja sudah lengkap dan production-ready untuk demo/MVP. Untuk production penuh, perlu integrasi dengan backend untuk:
- User authentication
- Real-time stock validation
- Payment processing
- Order management
