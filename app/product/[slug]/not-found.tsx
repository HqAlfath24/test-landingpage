import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Produk Tidak Ditemukan
        </h2>
        <p className="text-gray-600 mb-6">
          Maaf, produk yang Anda cari tidak ditemukan atau sudah tidak tersedia.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Kembali ke Katalog
        </Link>
      </div>
    </div>
  );
}
