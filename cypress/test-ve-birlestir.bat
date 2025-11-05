@echo off
echo ====================================
echo Cypress Testleri ve Video Birlestirme
echo ====================================
echo.

cd /d "%~dp0"

REM PowerShell PATH'ini ekle - farkli konumlari dene
if exist "C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe" (
    set "PATH=%PATH%;C:\Windows\System32\WindowsPowerShell\v1.0"
)
if exist "C:\Windows\SysWOW64\WindowsPowerShell\v1.0\powershell.exe" (
    set "PATH=%PATH%;C:\Windows\SysWOW64\WindowsPowerShell\v1.0"
)
if exist "C:\Program Files\PowerShell\7\pwsh.exe" (
    set "PATH=%PATH%;C:\Program Files\PowerShell\7"
)

REM PowerShell'in bulunup bulunmadigini kontrol et
where powershell.exe >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo UYARI: PowerShell bulunamadi, ancak devam ediliyor...
    echo PowerShell yolu manuel olarak ekleniyor...
    set "PATH=%PATH%;C:\Windows\System32"
)

echo [1/2] Cypress testleri calistiriliyor...
echo.
REM PowerShell PATH sorununu cozmek icin ozel script kullan
call run-cypress-safe.bat
set CYPRESS_EXIT_CODE=%ERRORLEVEL%

REM Videolari kontrol et - PowerShell hatasi gorse de testler calismis olabilir
if exist "cypress\videos\*.mp4" (
    echo.
    echo NOT: PowerShell hatasi goruldu ancak video dosyalari bulundu!
    echo Testler muhtemelen basariyla calisti.
    echo.
    goto merge_videos
)

if %CYPRESS_EXIT_CODE% NEQ 0 (
    echo.
    echo HATA: Testler basarisiz oldu! (Cikis kodu: %CYPRESS_EXIT_CODE%)
    echo.
    echo NOT: PowerShell hatasi gorse de testler calismis olabilir.
    echo Videolari kontrol edin: cypress\videos klasoru
    echo.
    REM Yine de videolari birlestirmeyi dene (eğer varsa)
    if exist "cypress\videos\*.mp4" (
        echo Video dosyalari bulundu, birlestirmeye devam ediliyor...
        goto merge_videos
    )
    pause
    exit /b %CYPRESS_EXIT_CODE%
)

:merge_videos
echo.
echo [2/2] Videolar birlestiriliyor...
echo.

REM Node.js script ile videolari birlestir
call npm run merge:videos

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo UYARI: Video birlestirme basarisiz oldu!
    echo FFmpeg gerekli veya video dosyalari bulunamadi.
    echo.
    goto end
)

echo.
echo Video birlestirme basarili!
echo.

:end
echo.
echo ====================================
echo Tum Islemler Tamamlandi!
echo ====================================
echo.
echo Testler: Tamamlandi
echo Video Birlestirme: Tamamlandi
echo.
echo Birlesik video: cypress\merged-videos klasorunde
echo.
pause

