# Depo Otomasyonu Frontend

LOGO Entegrasyonlu Profesyonel Depo Otomasyonu Frontend Uygulaması

## 🚀 Özellikler

- ✅ **React 18 + TypeScript** - Modern ve type-safe geliştirme
- ✅ **Chakra UI** - Kurumsal ve responsive UI bileşenleri
- ✅ **React Query** - Güçlü data fetching ve caching
- ✅ **JWT Authentication** - Güvenli kimlik doğrulama
- ✅ **PWA Desteği** - El terminali ve mobil cihazlar için
- ✅ **Barcode Scanner** - Barkod okuma desteği
- ✅ **Offline-First Hazırlık** - İleride offline mod için altyapı
- ✅ **Atomic Design** - Ölçeklenebilir component yapısı
- ✅ **Mobile-First** - El terminali ve mobil odaklı tasarım

## 📁 Proje Yapısı

```
src/
├── app/              # Uygulama root ve routing
│   ├── App.tsx       # Ana uygulama component
│   └── Router.tsx    # Route tanımlamaları
├── pages/            # Sayfa component'leri
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── StockPage.tsx
│   ├── CountingPage.tsx
│   ├── TransferPage.tsx
│   └── SettingsPage.tsx
├── components/       # Atomic Design component'leri
│   ├── atoms/        # Temel UI elementleri
│   ├── molecules/    # Bileşik component'ler
│   └── layout/       # Layout component'leri
├── services/         # API servisleri
│   ├── api.ts        # Axios instance ve interceptors
│   ├── authService.ts
│   ├── stockService.ts
│   ├── countingService.ts
│   └── transferService.ts
├── hooks/            # Custom React hooks
│   ├── useBarcodeScanner.ts
│   └── usePermissions.ts
├── store/            # Global state management
│   └── authContext.tsx
├── theme/            # Chakra UI tema
│   └── index.ts
├── types/            # TypeScript type tanımları
│   └── index.ts
└── utils/            # Yardımcı fonksiyonlar
    ├── config.ts
    ├── storage.ts
    └── logger.ts
```

## 🛠️ Kurulum

### Gereksinimler

- Node.js 18+ 
- npm veya yarn

### Adımlar

1. **Bağımlılıkları yükleyin:**
```bash
npm install
```

2. **Environment dosyasını oluşturun:**
```bash
cp .env.example .env
```

3. **Mock Mode (Backend Olmadan Geliştirme):**
   - Mock mode **otomatik olarak aktif** (VITE_API_URL tanımlı değilse)
   - Veya `.env` dosyasında `VITE_USE_MOCK_DATA=true` ayarlayın
   - Test kullanıcıları için `MOCK_DATA.md` dosyasına bakın
   - Tüm kullanıcıların şifresi: `123456`

4. **Gerçek API Kullanımı (Opsiyonel):**
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_USE_MOCK_DATA=false
   ```

5. **Geliştirme sunucusunu başlatın:**
```bash
npm run dev
```

5. **Production build:**
```bash
npm run build
```

## 📱 Kullanım Senaryoları

### El Terminali
- Büyük butonlar ve input'lar
- Auto-focus barkod input
- Minimum metin, maksimum görsellik
- Eldivenle kullanım için optimize edilmiş

### Mobil Cihaz
- Responsive tasarım
- Touch-friendly interface
- PWA desteği ile native app deneyimi

### Web Tarayıcı
- Tam özellikli desktop deneyimi
- Keyboard navigation desteği

## 🎭 Mock Mode

Backend olmadan geliştirme için mock data sistemi mevcuttur:

- **Otomatik Aktivasyon**: `VITE_API_URL` tanımlı değilse mock mode aktif
- **Manuel Aktivasyon**: `.env` dosyasında `VITE_USE_MOCK_DATA=true`
- **Test Kullanıcıları**: Detaylar için `MOCK_DATA.md` dosyasına bakın
- **Gerçekçi Simülasyon**: API delay'leri ve hata senaryoları simüle edilir

### Hızlı Başlangıç (Mock Mode)
```bash
# .env dosyası oluştur (opsiyonel - otomatik mock mode)
# npm install
npm run dev

# Login bilgileri:
# Username: admin
# Password: 123456
```

Detaylı mock data bilgileri için `MOCK_DATA.md` dosyasına bakın.

## 🔐 Authentication

Uygulama JWT token tabanlı authentication kullanır:

- Login sonrası token localStorage'da saklanır
- Token otomatik olarak API isteklerine eklenir
- Token süresi dolduğunda refresh token ile yenilenir
- 401 hatası durumunda otomatik logout

## 📦 API Entegrasyonu

### Base URL
Environment değişkeninden alınır: `VITE_API_URL`

### Endpoint'ler

- `POST /auth/login` - Kullanıcı girişi
- `GET /auth/me` - Mevcut kullanıcı bilgisi
- `POST /auth/refresh` - Token yenileme
- `GET /stock/search` - Stok arama
- `GET /stock/barcode/:barcode` - Barkod ile stok getir
- `POST /counting/start` - Sayım oturumu başlat
- `POST /counting/:id/items` - Sayım item ekle
- `POST /transfer` - Transfer oluştur

## 🎨 Tema ve Stil

Chakra UI tema yapılandırması `src/theme/index.ts` dosyasında:

- Marka renkleri
- El terminali için büyük buton ve input boyutları
- Dark mode desteği
- Custom component stilleri

## 🔍 Barcode Scanner

Barcode scanner desteği iki şekilde çalışır:

1. **Keyboard Emulation**: Scanner'lar klavye gibi çalışır, `useBarcodeScanner` hook'u ile yakalanır
2. **Manual Input**: `BarcodeInput` component'i ile manuel giriş

## 📝 Kod Standartları

- **ESLint**: Code quality kontrolü
- **Prettier**: Code formatting
- **TypeScript**: Type safety
- **Naming**: PascalCase (components), camelCase (functions/variables)

### Linting ve Formatting

```bash
# Lint kontrolü
npm run lint

# Lint düzeltme
npm run lint:fix

# Format
npm run format

# Type check
npm run type-check
```

## 🚀 PWA Özellikleri

- Service Worker ile offline hazırlık
- App manifest ile native app deneyimi
- Cache stratejileri (Network First)
- Install prompt desteği

## 🔧 Feature Flags

Feature flag'ler `src/utils/config.ts` dosyasında yönetilir:

```typescript
features: {
  stockView: true,
  counting: true,
  transfer: true,
  reports: false,
  advancedSearch: false,
}
```

## 📄 Lisans

Bu proje özel bir projedir.

## 👥 Geliştirme

### Yeni Sayfa Ekleme

1. `src/pages/` altında yeni sayfa component'i oluştur
2. `src/app/Router.tsx` içine route ekle
3. `src/components/layout/BottomNav.tsx` içine navigation item ekle (gerekirse)

### Yeni Component Ekleme

Atomic Design prensiplerine göre:
- **Atom**: `src/components/atoms/`
- **Molecule**: `src/components/molecules/`
- **Organism**: `src/components/organisms/` (ileride)

### Yeni Service Ekleme

1. `src/services/` altında yeni service dosyası oluştur
2. `apiService` instance'ını kullan
3. Type tanımlarını `src/types/index.ts` içine ekle

## 🐛 Sorun Giderme

### Build Hataları
```bash
# Node modules'ı temizle ve yeniden yükle
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Hataları
```bash
# Type check çalıştır
npm run type-check
```

### PWA Service Worker Sorunları
```bash
# Build sonrası service worker'ı kontrol et
npm run build
npm run preview
```
