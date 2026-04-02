import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { CartProvider } from '@/contexts/CartContext';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  title: 'Katalog Produk - Ziyad Books',
  description: 'Temukan berbagai produk berkualitas dengan harga terbaik',
  keywords: ['produk', 'katalog', 'belanja online', 'e-commerce'],
  openGraph: {
    title: 'Katalog Produk - Ziyad Books',
    description: 'Temukan berbagai produk berkualitas dengan harga terbaik',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
