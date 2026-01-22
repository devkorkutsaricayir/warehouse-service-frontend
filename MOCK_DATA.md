# Mock Data Dokümantasyonu

Bu dokümantasyon, backend olmadan geliştirme için kullanılan mock data'ları açıklar.

## 🎯 Mock Mode Aktivasyonu

Mock mode otomatik olarak aktif olur:
- `VITE_API_URL` environment değişkeni tanımlı değilse
- VEYA `VITE_USE_MOCK_DATA=true` olarak ayarlanmışsa

## 👤 Test Kullanıcıları

Tüm kullanıcıların şifresi: `123456`

### 1. Admin Kullanıcı
- **Username**: `admin`
- **Email**: admin@depo.com
- **Rol**: admin
- **Depo**: Ana Depo
- **Permissions**: Tüm yetkiler (`*`)

### 2. Depo Müdürü
- **Username**: `depo_muduru`
- **Email**: mudur@depo.com
- **Rol**: warehouse_manager
- **Depo**: Ana Depo
- **Permissions**: stock, counting, transfer (read/write)

### 3. Operatör
- **Username**: `operator`
- **Email**: operator@depo.com
- **Rol**: operator
- **Depo**: Ana Depo
- **Permissions**: stock:read, counting:write, transfer:read

### 4. Görüntüleyici
- **Username**: `viewer`
- **Email**: viewer@depo.com
- **Rol**: viewer
- **Depo**: Ana Depo
- **Permissions**: stock:read

## 📦 Mock Stok Ürünleri

### Ana Depo (WH001) Ürünleri

1. **Laptop Dell XPS 15**
   - Barkod: `8690123456789`
   - Miktar: 25 adet
   - Konum: A-01-01

2. **Mouse Logitech MX Master 3**
   - Barkod: `8690123456790`
   - Miktar: 150 adet
   - Konum: A-02-05

3. **Klavye Mechanical RGB**
   - Barkod: `8690123456791`
   - Miktar: 80 adet
   - Konum: A-03-10

4. **Monitör 27" 4K**
   - Barkod: `8690123456792`
   - Miktar: 45 adet
   - Konum: B-01-03

5. **Webcam HD 1080p**
   - Barkod: `8690123456793`
   - Miktar: 0 adet (stokta yok)
   - Konum: B-02-07

### İkincil Depo (WH002) Ürünleri

6. **Hoparlör Bluetooth**
   - Barkod: `8690123456794`
   - Miktar: 120 adet
   - Konum: C-01-02

7. **Tablet Stand**
   - Barkod: `8690123456795`
   - Miktar: 60 adet
   - Konum: C-02-05

## 🏢 Mock Depolar

1. **Ana Depo** (WH001)
   - Kod: WH001
   - Adres: İstanbul, Türkiye
   - Durum: Aktif

2. **İkincil Depo** (WH002)
   - Kod: WH002
   - Adres: Ankara, Türkiye
   - Durum: Aktif

3. **Yedek Depo** (WH003)
   - Kod: WH003
   - Adres: İzmir, Türkiye
   - Durum: Aktif

## 📊 Mock Sayım Oturumları

### Aktif Sayım Oturumu (cs1)
- Depo: Ana Depo
- Durum: active
- Başlangıç: 2 saat önce
- Sayılan Ürünler:
  - Laptop Dell XPS 15: Beklenen 25, Sayılan 24 (Fark: -1)
  - Mouse Logitech MX Master 3: Beklenen 150, Sayılan 152 (Fark: +2)

## 🔄 Mock Transferler

### Tamamlanmış Transfer (tr1)
- Gönderen: Ana Depo
- Alıcı: İkincil Depo
- Durum: completed
- Ürünler:
  - Laptop Dell XPS 15: 5 adet
- Oluşturulma: 24 saat önce
- Tamamlanma: 23 saat önce

### Devam Eden Transfer (tr2)
- Gönderen: Ana Depo
- Alıcı: İkincil Depo
- Durum: in_progress
- Ürünler:
  - Mouse Logitech MX Master 3: 20 adet
  - Klavye Mechanical RGB: 10 adet
- Oluşturulma: 2 saat önce

## 🔧 Mock Servis Özellikleri

### API Delay Simülasyonu
Mock servisler gerçekçi API gecikmeleri simüle eder:
- Login: 800ms
- Logout: 300ms
- Get Current User: 400ms
- Stock Search: 600ms
- Get By Barcode: 500ms
- Counting Operations: 300-600ms
- Transfer Operations: 400-800ms
- Order Operations: 400-800ms

### Hata Senaryoları

Mock servisler aşağıdaki hataları simüle eder:

1. **Authentication Hataları**
   - Yanlış kullanıcı adı/şifre: 401
   - Geçersiz refresh token: 401

2. **Not Found Hataları**
   - Bulunamayan barkod: 404
   - Bulunamayan stok: 404
   - Bulunamayan depo: 404
   - Bulunamayan sayım oturumu: 404
   - Bulunamayan transfer: 404
   - Bulunamayan sipariş: 404

3. **Validation Hataları**
   - Depo seçilmeden transfer: 404
   - Barkod bulunamadığında sayım: 404
   - Siparişte olmayan ürün barkodu: 400
   - Eksik sayım ile sevk tamamlama: 400
   - Zaten sevk edilmiş sipariş: 400

## 📝 Kullanım Örnekleri

### Login Test
```typescript
// Başarılı login
Username: admin
Password: 123456

// Başarısız login
Username: admin
Password: wrongpassword
// → "Kullanıcı adı veya şifre hatalı"
```

### Stok Arama Test
```typescript
// Barkod ile arama
Barcode: 8690123456789
// → Laptop Dell XPS 15 bulunur

// İsim ile arama
Name: "mouse"
// → Mouse Logitech MX Master 3 bulunur

// Bulunamayan barkod
Barcode: 9999999999999
// → 404 hatası
```

### Sayım Test
```typescript
// 1. Sayım oturumu başlat
// → Yeni session oluşturulur

// 2. Barkod oku
Barcode: 8690123456789
Quantity: 24
// → Item eklenir, fark hesaplanır (-1)

// 3. Sayımı tamamla
// → Session status: completed
```

### Transfer Test
```typescript
// 1. Transfer oluştur
From: Ana Depo
To: İkincil Depo
Items:
  - Barcode: 8690123456789, Quantity: 5
// → Transfer oluşturulur (status: pending)
```

## 📦 Mock Siparişler (Sevk İşlemleri)

### Sevk Edilmemiş Siparişler

1. **ORD-2024-001** - ABC Teknoloji A.Ş.
   - Durum: pending
   - Müşteri: ABC Teknoloji A.Ş. (İstanbul)
   - Ürünler:
     - Laptop Dell XPS 15: 5 adet (Beklenen)
     - Mouse Logitech MX Master 3: 10 adet (Beklenen)
     - Klavye Mechanical RGB: 8 adet (Beklenen)
   - Toplam: 201.000 TL
   - Beklenen Sevkiyat: 3 gün sonra

2. **ORD-2024-002** - XYZ Bilgisayar Ltd.
   - Durum: pending
   - Müşteri: XYZ Bilgisayar Ltd. (Ankara)
   - Ürünler:
     - Monitör 27" 4K: 3 adet (Beklenen)
     - Mouse Logitech MX Master 3: 5 adet (Beklenen)
   - Toplam: 31.500 TL
   - Beklenen Sevkiyat: 2 gün sonra

3. **ORD-2024-003** - DEF Elektronik San. Tic.
   - Durum: in_progress (Kısmi sayım yapıldı)
   - Müşteri: DEF Elektronik San. Tic. (İzmir)
   - Ürünler:
     - Laptop Dell XPS 15: 2 adet (Beklenen)
     - Klavye Mechanical RGB: 4 adet (Beklenen)
     - Monitör 27" 4K: 2 adet (Beklenen)
   - Toplam: 92.000 TL
   - Beklenen Sevkiyat: 1 gün sonra

4. **ORD-2024-004** - GHI Bilişim Hizmetleri
   - Durum: pending
   - Müşteri: GHI Bilişim Hizmetleri (İzmir)
   - Ürünler:
     - Mouse Logitech MX Master 3: 20 adet (Beklenen)
     - Klavye Mechanical RGB: 15 adet (Beklenen)
   - Toplam: 61.500 TL
   - Beklenen Sevkiyat: 5 gün sonra

5. **ORD-2024-005** - JKL Teknoloji Çözümleri
   - Durum: pending
   - Müşteri: JKL Teknoloji Çözümleri (İstanbul)
   - Ürünler:
     - Laptop Dell XPS 15: 1 adet (Beklenen)
     - Monitör 27" 4K: 1 adet (Beklenen)
     - Mouse Logitech MX Master 3: 2 adet (Beklenen)
     - Klavye Mechanical RGB: 1 adet (Beklenen)
   - Toplam: 48.200 TL
   - Beklenen Sevkiyat: 7 gün sonra

### Sevk İşlemi Test Senaryoları

#### Senaryo 1: Yeni Sipariş Sevki
```typescript
// 1. Sipariş listesinden ORD-2024-001 seçilir
// → Sipariş detay sayfası açılır, status: in_progress

// 2. Barkod okutulur
Barcode: 8690123456789 (Laptop Dell XPS 15)
Quantity: 5
// → Ürün sayıldı olarak işaretlenir

// 3. Diğer ürünler sayılır
Barcode: 8690123456790 (Mouse), Quantity: 10
Barcode: 8690123456791 (Klavye), Quantity: 8

// 4. Tüm ürünler sayıldıktan sonra "Sevk Et" butonu aktif olur
// → Sipariş status: shipped
```

#### Senaryo 2: Yanlış Barkod Hatası
```typescript
// 1. Sipariş seçilir (ORD-2024-002)

// 2. Siparişte olmayan barkod okutulur
Barcode: 8690123456795 (Tablet Stand - siparişte yok)
// → Hata: "Bu barkod siparişte bulunmuyor"

// 3. Doğru barkod okutulur
Barcode: 8690123456792 (Monitör - siparişte var)
Quantity: 3
// → Başarılı
```

#### Senaryo 3: Kısmi Sayım (Devam Eden Sipariş)
```typescript
// 1. ORD-2024-003 seçilir (zaten in_progress)

// 2. Eksik ürünler sayılır
Barcode: 8690123456789, Quantity: 2
Barcode: 8690123456791, Quantity: 4
Barcode: 8690123456792, Quantity: 2

// 3. Tüm ürünler tamamlandığında sevk edilir
```

### Sevk İşlemi API Delay'leri
- List Pending Orders: 600ms
- Get Order By Id: 400ms
- Start Shipment: 500ms
- Add Counted Item: 400ms
- Complete Shipment: 800ms

### Sevk İşlemi Hata Senaryoları
1. **Sipariş Bulunamadı**: 404
2. **Ürün Siparişte Yok**: 400 (Yanlış barkod)
3. **Zaten Sevk Edilmiş**: 400 (Sipariş zaten shipped)
4. **Eksik Sayım**: 400 (Tüm ürünler sayılmadan sevk edilemez)

## 🎨 Mock Data Güncelleme

Mock data'ları güncellemek için:
1. `src/services/mock/data.ts` dosyasını düzenleyin
2. Yeni ürünler, depolar, kullanıcılar ekleyin
3. Mevcut data'ları güncelleyin

**Not**: Mock data'lar runtime'da değişebilir (sayım oturumları, transferler gibi), ancak sayfa yenilendiğinde başlangıç değerlerine döner.

## 🔄 Gerçek API'ye Geçiş

Mock mode'dan gerçek API'ye geçmek için:

1. `.env` dosyasına `VITE_API_URL` ekleyin:
```env
VITE_API_URL=http://localhost:5000/api
```

2. Mock mode'u kapatın (opsiyonel):
```env
VITE_USE_MOCK_DATA=false
```

3. Uygulamayı yeniden başlatın

Mock servisler otomatik olarak devre dışı kalır ve gerçek API servisleri kullanılır.
