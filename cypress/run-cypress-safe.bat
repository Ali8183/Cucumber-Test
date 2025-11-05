@echo off
REM Cypress'i PowerShell hatasını bypass ederek çalıştır

cd /d "%~dp0"

REM PowerShell'i PATH'e ekle
set "PATH=%PATH%;C:\Windows\System32;C:\Windows\SysWOW64"

REM PowerShell'in tam yolunu environment variable olarak ayarla
if exist "C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe" (
    set "CYPRESS_POWERSHELL_PATH=C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe"
) else if exist "C:\Windows\SysWOW64\WindowsPowerShell\v1.0\powershell.exe" (
    set "CYPRESS_POWERSHELL_PATH=C:\Windows\SysWOW64\WindowsPowerShell\v1.0\powershell.exe"
) else (
    REM PowerShell bulunamazsa, System32'yi PATH'e ekle (powershell.exe genellikle orada)
    set "PATH=%PATH%;C:\Windows\System32"
)

REM PowerShell'i test et
where powershell.exe >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo PowerShell bulundu: 
    where powershell.exe
    echo.
) else (
    echo UYARI: PowerShell bulunamadi, ancak devam ediliyor...
    echo.
)

REM Cypress'i çalıştır
echo Cypress testleri baslatiliyor...
echo.
npx cypress run

if %ERRORLEVEL% EQU 0 (
    echo.
    echo Testler basariyla tamamlandi!
) else (
    echo.
    echo Testler hata ile sonlandi (kod: %ERRORLEVEL%)
)

exit /b %ERRORLEVEL%

