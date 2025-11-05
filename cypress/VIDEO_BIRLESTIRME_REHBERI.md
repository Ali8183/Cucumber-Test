# 🎬 Cypress Test Videolarını Birleştirme Rehberi

Bu rehber, Cypress testlerini çalıştırıp videolarını birleştirmek için adım adım talimatlar içerir.

## 📋 Gereksinimler

1. **FFmpeg** (Video birleştirme için gerekli)
2. **Node.js** (Zaten yüklü olmalı)
3. **Cypress** (Projede zaten mevcut)

## 🔧 Adım 1: FFmpeg Kurulumu

### Windows için:

**Seçenek 1: winget ile (Önerilen)**
```powershell
winget install ffmpeg
```

**Seçenek 2: Chocolatey ile**
```powershell
choco install ffmpeg
```

**Seçenek 3: Manuel Kurulum**
1. https://www.gyan.dev/ffmpeg/builds/ adresinden FFmpeg'i indirin
2. İndirdiğiniz dosyayı açın ve `ffmpeg.exe` dosyasını PATH'e ekleyin
3. Veya `C:\ffmpeg\bin` klasörünü PATH'e ekleyin

**Kurulumu Kontrol Et:**
```powershell
ffmpeg -version
```
Bu komut FFmpeg versiyonunu göstermeli.

## 🚀 Adım 2: Testleri Çalıştırma ve Videoları Birleştirme

### Yöntem 1: Tek Komutla (Test + Birleştirme)
```bash
cd tests/cypress
npm run cypress:run:merge
```

Bu komut:
1. ✅ Tüm Cypress testlerini çalıştırır
2. ✅ Videoları kaydeder
3. ✅ Videoları otomatik olarak birleştirir

### Yöntem 2: Ayrı Komutlarla

**1. Testleri Çalıştır:**
```bash
cd tests/cypress
npm run cypress:run
```

**2. Videoları Birleştir:**
```bash
npm run merge:videos
```

## 📁 Çıktı Dosyaları

- **Ayrı Videolar:** `tests/cypress/cypress/videos/` klasöründe
- **Birleştirilmiş Video:** `tests/cypress/cypress/merged-videos/` klasöründe
  - Dosya adı: `merged-[timestamp].mp4`

## 🎯 Test Senaryoları

Şu anda 2 test dosyanız var:
- `home.cy.ts` - Ana sayfa testi
- `users.cy.ts` - Kullanıcılar sayfası testleri (2 test içerir)

Toplam 3 test çalıştırılacak ve videoları birleştirilecek.

## ⚠️ Sorun Giderme

### FFmpeg Bulunamadı Hatası
- FFmpeg'in PATH'e eklendiğinden emin olun
- PowerShell'i yeniden başlatın
- `ffmpeg -version` komutuyla test edin

### Video Dosyası Bulunamadı
- Önce testleri çalıştırdığınızdan emin olun: `npm run cypress:run`
- `tests/cypress/cypress/videos/` klasöründe video dosyalarının olduğunu kontrol edin

### Frontend Uygulaması Çalışmıyor
- Frontend uygulamanızın `http://localhost:5173` adresinde çalıştığından emin olun
- Veya `cypress.config.ts` dosyasındaki `baseUrl`'i güncelleyin

## 📝 Notlar

- Videolar testlerin çalıştığı sırayla birleştirilir
- Birleştirilmiş video, orijinal videoların toplam süresine sahiptir
- Her test çalıştırması yeni bir birleştirilmiş video oluşturur (timestamp ile)

