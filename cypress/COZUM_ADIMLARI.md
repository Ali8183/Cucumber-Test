# 🔧 PowerShell Hatası Çözüm Adımları

## Sorun
Cypress Windows'ta PowerShell'i bulamıyor. Bu genellikle PATH sorunlarından kaynaklanır.

## ✅ Çözüm Adımları

### 1️⃣ Önce Testleri Ayrı Çalıştırın

Zaten `tests\cypress` klasöründesiniz, bu yüzden direkt şunu çalıştırın:

```powershell
npm run cypress:run
```

**Not:** PowerShell hatası görseniz bile, testler çalışmış olabilir. Videolar oluştu mu kontrol edin:
```powershell
dir cypress\videos
```

### 2️⃣ Eğer Videolar Oluştuysa, Birleştirin

```powershell
npm run merge:videos
```

### 3️⃣ Eğer Hala Sorun Varsa

**Alternatif 1: Cypress'i headless modda çalıştırın**

`cypress.config.ts` dosyasına şunu ekleyin (zaten ekledik ama kontrol edin):
```typescript
nodeVersion: 'system',
```

**Alternatif 2: PowerShell PATH'ini düzeltin**

PowerShell'i yönetici olarak açın ve şunu çalıştırın:
```powershell
$env:Path += ";C:\Windows\System32\WindowsPowerShell\v1.0"
```

**Alternatif 3: CMD kullanın**

PowerShell yerine Command Prompt (CMD) kullanın:
```cmd
cd tests\cypress
npm run cypress:run
npm run merge:videos
```

### 4️⃣ Frontend Uygulamasının Çalıştığından Emin Olun

Testlerin çalışması için frontend uygulamanızın `http://localhost:5173` adresinde çalışıyor olması gerekir.

Başka bir terminalde:
```powershell
cd frontend
npm run dev
```

## 🎯 Hızlı Test

Eğer sadece videoları birleştirmek istiyorsanız (testler zaten çalıştıysa):

```powershell
npm run merge:videos
```

Bu komut sadece mevcut videoları birleştirir, testleri tekrar çalıştırmaz.

