# 🚀 Panduan Deployment

## Persiapan Sebelum Deploy

### 1. Environment Variables
Pastikan environment variables sudah diset dengan benar:

```env
NEXT_PUBLIC_API_URL=https://api-dev.ziyadbooks.com/api/v1/ecommerce/auth
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
API_TOKEN=your_bearer_token_here
```

### 2. Update Domain
Update file berikut dengan domain production Anda:
- `app/sitemap.ts` - Ganti `https://yourdomain.com`
- `app/robots.ts` - Ganti `https://yourdomain.com`

## Deployment ke Vercel (Recommended)

### Langkah 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Langkah 2: Login
```bash
vercel login
```

### Langkah 3: Deploy
```bash
# Deploy ke preview
vercel

# Deploy ke production
vercel --prod
```

### Langkah 4: Set Environment Variables di Vercel Dashboard
1. Buka [vercel.com/dashboard](https://vercel.com/dashboard)
2. Pilih project Anda
3. Settings → Environment Variables
4. Tambahkan:
   - `NEXT_PUBLIC_API_URL`
   - `NEXT_PUBLIC_BASE_URL`
   - `API_TOKEN`

## Deployment ke Netlify

### Langkah 1: Install Netlify CLI
```bash
npm i -g netlify-cli
```

### Langkah 2: Build
```bash
npm run build
```

### Langkah 3: Deploy
```bash
netlify deploy --prod
```

### Langkah 4: Set Environment Variables
```bash
netlify env:set NEXT_PUBLIC_API_URL "https://api-dev.ziyadbooks.com/api/v1/ecommerce/auth"
netlify env:set NEXT_PUBLIC_BASE_URL "https://yourdomain.com"
netlify env:set API_TOKEN "your_token"
```

## Self-Hosting dengan Docker

### Dockerfile
```dockerfile
FROM node:20-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000

CMD ["node", "server.js"]
```

### Build & Run
```bash
docker build -t landing-page .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL="https://api-dev.ziyadbooks.com/api/v1/ecommerce/auth" \
  -e NEXT_PUBLIC_BASE_URL="https://yourdomain.com" \
  -e API_TOKEN="your_token" \
  landing-page
```

## Self-Hosting dengan PM2

### Langkah 1: Build
```bash
npm run build
```

### Langkah 2: Install PM2
```bash
npm i -g pm2
```

### Langkah 3: Create ecosystem.config.js
```javascript
module.exports = {
  apps: [{
    name: 'landing-page',
    script: 'node_modules/next/dist/bin/next',
    args: 'start',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      NEXT_PUBLIC_API_URL: 'https://api-dev.ziyadbooks.com/api/v1/ecommerce/auth',
      NEXT_PUBLIC_BASE_URL: 'https://yourdomain.com',
      API_TOKEN: 'your_token'
    }
  }]
}
```

### Langkah 4: Start
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

## Checklist Pre-Deployment

- [ ] Test build locally: `npm run build`
- [ ] Test production mode: `npm start`
- [ ] Update environment variables
- [ ] Update domain di sitemap.ts dan robots.ts
- [ ] Test API connection
- [ ] Check image optimization settings
- [ ] Verify SEO metadata
- [ ] Test responsive design
- [ ] Check loading states
- [ ] Test error handling

## Performance Checklist

- [ ] Enable compression (gzip/brotli)
- [ ] Configure CDN untuk static assets
- [ ] Set proper cache headers
- [ ] Enable HTTP/2
- [ ] Configure SSL/TLS
- [ ] Monitor Core Web Vitals

## Monitoring & Analytics

### Vercel Analytics
```bash
npm install @vercel/analytics
```

```tsx
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Google Analytics
```tsx
// app/layout.tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

## Troubleshooting

### Build Error: "Module not found"
```bash
rm -rf node_modules .next
npm install
npm run build
```

### API Connection Error
- Verify environment variables
- Check API token expiration
- Test API endpoint dengan curl/Postman

### Image Loading Issues
- Verify `next.config.ts` image domains
- Check image URLs dari API
- Ensure placeholder image exists

### Slow Performance
- Enable caching di `lib/api.ts`
- Optimize images
- Check bundle size: `npm run build`
- Use Lighthouse untuk audit

## Support

Jika ada masalah saat deployment:
1. Check build logs
2. Verify environment variables
3. Test locally dengan production build
4. Check Next.js documentation
5. Review error messages di console
