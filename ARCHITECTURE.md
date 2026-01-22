# Depo Otomasyonu Frontend - Mimari Dokümantasyon

## 📐 Mimari Genel Bakış

Bu proje, **kurumsal seviyede**, **ölçeklenebilir** ve **maintainable** bir frontend mimarisi ile tasarlanmıştır.

### Temel Prensipler

1. **Component-Based Architecture**: Her component bağımsız ve yeniden kullanılabilir
2. **Atomic Design**: Component'ler atoms → molecules → organisms hiyerarşisinde
3. **Separation of Concerns**: Her klasör net bir sorumluluğa sahip
4. **Type Safety**: TypeScript ile tam tip güvenliği
5. **Mobile-First**: El terminali ve mobil cihazlar için optimize edilmiş

---

## 📁 Klasör Yapısı ve Sorumluluklar

### `src/app/`
**Sorumluluk**: Uygulama root ve routing yapılandırması

- `App.tsx`: Ana uygulama component'i, provider'ları içerir
- `Router.tsx`: Route tanımlamaları ve protected route logic

**Kullanım**: Sadece routing ve global provider'lar burada olmalı.

---

### `src/pages/`
**Sorumluluk**: Sayfa seviyesi component'ler

Her sayfa:
- Kendi route'una karşılık gelir
- İlgili feature'ın ana entry point'idir
- Business logic'i organize eder
- Component'leri birleştirir

**Sayfalar**:
- `LoginPage.tsx`: Authentication
- `DashboardPage.tsx`: Ana sayfa, hızlı erişim
- `StockPage.tsx`: Stok görüntüleme ve arama
- `CountingPage.tsx`: Depo sayım işlemleri
- `TransferPage.tsx`: Depo transfer işlemleri
- `SettingsPage.tsx`: Kullanıcı ve uygulama ayarları

---

### `src/components/`
**Sorumluluk**: UI component'leri (Atomic Design)

#### `atoms/`
En küçük, tek başına anlamlı component'ler:
- `LoadingSpinner.tsx`: Yükleme göstergesi
- `BarcodeInput.tsx`: Barkod okuma input'u
- `ErrorAlert.tsx`: Hata mesajı gösterimi

**Özellikler**:
- Tek bir sorumluluğa sahip
- Props ile customize edilebilir
- Stil ve davranış açısından bağımsız

#### `molecules/`
Atom'ların birleşimi:
- `PageHeader.tsx`: Sayfa başlığı ve navigasyon
- `StockCard.tsx`: Stok bilgisi kartı

**Özellikler**:
- Birden fazla atom'u birleştirir
- Belirli bir işlevi yerine getirir
- Yeniden kullanılabilir

#### `layout/`
Sayfa düzeni component'leri:
- `Layout.tsx`: Ana layout wrapper
- `Navbar.tsx`: Üst navigasyon
- `BottomNav.tsx`: Alt navigasyon (mobil)

**Özellikler**:
- Sayfa yapısını tanımlar
- Navigation logic içerir
- Responsive tasarım

---

### `src/services/`
**Sorumluluk**: API iletişimi

Her service:
- İlgili domain'e ait API endpoint'lerini kapsar
- Type-safe request/response handling
- Error handling

**Servisler**:
- `api.ts`: Axios instance, interceptors (JWT, error handling)
- `authService.ts`: Authentication işlemleri
- `stockService.ts`: Stok işlemleri
- `countingService.ts`: Sayım işlemleri
- `transferService.ts`: Transfer işlemleri
- `warehouseService.ts`: Depo işlemleri

**Kullanım Prensibi**:
```typescript
// ✅ DO: Service kullan
const data = await stockService.getByBarcode(barcode);

// ❌ DON'T: Direkt API çağrısı
const data = await axios.get('/stock/barcode/...');
```

---

### `src/hooks/`
**Sorumluluk**: Custom React hooks

- `useBarcodeScanner.ts`: Barcode scanner entegrasyonu
- `usePermissions.ts`: Role ve permission kontrolü

**Kullanım**:
```typescript
const { hasPermission } = usePermissions();
if (hasPermission('stock:write')) {
  // ...
}
```

---

### `src/store/`
**Sorumluluk**: Global state management

- `authContext.tsx`: Authentication state ve işlemleri

**Yaklaşım**: Context API + React Query
- Context: Auth state (user, token)
- React Query: Server state (API data)

---

### `src/theme/`
**Sorumluluk**: Chakra UI tema yapılandırması

- `index.ts`: Tema tanımları
  - Renk paleti
  - Component customizasyonları
  - El terminali için büyük boyutlar

---

### `src/types/`
**Sorumluluk**: TypeScript type tanımları

- `index.ts`: Tüm type'lar
  - API response types
  - Domain types
  - Utility types

**Kullanım**: Her yerde import edilebilir, tek kaynak.

---

### `src/utils/`
**Sorumluluk**: Yardımcı fonksiyonlar

- `config.ts`: Environment config ve feature flags
- `storage.ts`: LocalStorage wrapper
- `logger.ts`: Logging utility

---

## 🔄 Data Flow

### 1. Authentication Flow

```
User Login
  ↓
authService.login()
  ↓
API Request (POST /auth/login)
  ↓
Response (token, user)
  ↓
storage.setToken() + storage.setUser()
  ↓
AuthContext.update()
  ↓
React Query Cache Update
  ↓
UI Re-render
```

### 2. Data Fetching Flow

```
Component Mount
  ↓
useQuery Hook
  ↓
React Query Cache Check
  ↓
Cache Hit? → Return Cached Data
  ↓
Cache Miss? → API Request
  ↓
Service Method (e.g., stockService.getByBarcode())
  ↓
apiService.get() (with JWT token)
  ↓
Axios Interceptor (add token)
  ↓
API Response
  ↓
React Query Cache Update
  ↓
Component Re-render
```

### 3. Error Handling Flow

```
API Error
  ↓
Axios Interceptor
  ↓
401? → Token Refresh Attempt
  ↓
Refresh Success? → Retry Original Request
  ↓
Refresh Fail? → Logout + Redirect to Login
  ↓
Other Errors? → Return Error to Component
  ↓
Component Shows ErrorAlert
```

---

## 🎨 UI/UX Prensipleri

### El Terminali Optimizasyonu

1. **Büyük Touch Targets**
   - Minimum 48x48px butonlar
   - Input height: 48-56px

2. **Auto-Focus**
   - Barcode input her zaman focus'ta
   - Sayfa değişiminde otomatik focus

3. **Minimum Metin**
   - Sadece gerekli bilgiler
   - Icon'lar ile desteklenmiş UI

4. **Hızlı İşlem**
   - Maksimum 2-3 tıklama ile işlem
   - Keyboard shortcuts (Enter, Escape)

5. **Eldivenle Kullanım**
   - Büyük butonlar
   - Yeterli spacing
   - Touch-friendly interface

---

## 🔐 Security

### JWT Token Management

1. **Storage**: localStorage (PWA uyumlu)
2. **Auto Refresh**: Token süresi dolmadan refresh
3. **Interceptor**: Her request'e otomatik token ekleme
4. **Logout**: Token silme + cache temizleme

### Permission System

- Role-based: `admin`, `warehouse_manager`, `operator`, `viewer`
- Permission-based: Granular permission kontrolü
- UI Level: `usePermissions` hook ile kontrol

---

## 📱 PWA Özellikleri

### Service Worker

- **Network First**: API çağrıları için
- **Cache Strategy**: Static assets için
- **Offline Ready**: İleride offline mode için hazır

### Manifest

- **Display**: `standalone`
- **Orientation**: `portrait` (el terminali için)
- **Icons**: 192x192, 512x512

---

## 🧪 Testing Stratejisi (İleride)

### Unit Tests
- Component tests (React Testing Library)
- Hook tests
- Utility function tests

### Integration Tests
- Service tests
- API integration tests

### E2E Tests
- Critical user flows
- Barcode scanning scenarios

---

## 🚀 Performance Optimizations

### 1. Code Splitting
- Route-based lazy loading (ileride)
- Component lazy loading

### 2. React Query
- Automatic caching
- Background refetching
- Optimistic updates

### 3. Bundle Size
- Tree shaking
- Dynamic imports
- Icon library optimization

---

## 📊 Monitoring & Logging

### Logger Utility

```typescript
logger.info('User logged in', { username });
logger.error('API error', error);
logger.warn('Token expired');
```

### Error Tracking
- Global error boundary (ileride)
- API error logging
- User action tracking

---

## 🔄 State Management Stratejisi

### Server State → React Query
- API data
- Cache management
- Background sync

### Client State → Context API / useState
- Auth state (Context)
- UI state (useState)
- Form state (useState)

### Global State → Context API
- User info
- Theme preferences
- Feature flags

---

## 📝 Best Practices

### Component Yapısı

```typescript
// ✅ DO: Atomic Design
<StockCard item={item} />

// ❌ DON'T: Monolithic component
<StockPageWithEverything />
```

### Service Kullanımı

```typescript
// ✅ DO: Service layer
const data = await stockService.getByBarcode(barcode);

// ❌ DON'T: Direct API call
const data = await axios.get('/stock/...');
```

### Error Handling

```typescript
// ✅ DO: Try-catch with user feedback
try {
  await mutation.mutateAsync(data);
  toast.success('Başarılı!');
} catch (error) {
  <ErrorAlert error={error} />
}
```

### Type Safety

```typescript
// ✅ DO: Type everything
interface StockItem {
  id: string;
  barcode: string;
  // ...
}

// ❌ DON'T: Use any
const item: any = await getItem();
```

---

## 🎯 Gelecek Geliştirmeler

1. **Offline Mode**: Service worker ile tam offline desteği
2. **Real-time Updates**: WebSocket entegrasyonu
3. **Advanced Search**: Filtreleme ve sıralama
4. **Reports**: Raporlama modülü
5. **Multi-language**: i18n desteği
6. **Analytics**: Kullanım analitiği
7. **Push Notifications**: PWA push notifications

---

## 📚 Referanslar

- [React Documentation](https://react.dev)
- [Chakra UI](https://chakra-ui.com)
- [React Query](https://tanstack.com/query)
- [Atomic Design](https://atomicdesign.bradfrost.com)
- [PWA Best Practices](https://web.dev/progressive-web-apps/)
