import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 64,
          background: 'linear-gradient(to bottom right, #1e40af, #3b82f6)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          padding: '40px',
        }}
      >
        <div style={{ fontSize: 80, fontWeight: 'bold', marginBottom: 20 }}>
          Katalog Produk
        </div>
        <div style={{ fontSize: 40, opacity: 0.9 }}>
          Ziyad Books
        </div>
        <div style={{ fontSize: 28, opacity: 0.8, marginTop: 20 }}>
          Temukan produk berkualitas dengan harga terbaik
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
