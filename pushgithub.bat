@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
cd /d "%~dp0"

set "REPO=https://github.com/rivendeniz/Riven-Launcher-.git"
set "BRANCH=main"

where git >nul 2>nul
if errorlevel 1 (
  echo [HATA] Git bulunamadi. https://git-scm.com adresinden kur, sonra tekrar calistir.
  pause
  exit /b 1
)

REM ---------- .csproj dosyasini otomatik bul ----------
set "CSPROJ="
if exist "app" (
  for /r "app" %%f in (*.csproj) do if not defined CSPROJ set "CSPROJ=%%f"
)
if not defined CSPROJ (
  for /r "%~dp0" %%f in (*.csproj) do if not defined CSPROJ set "CSPROJ=%%f"
)
if not defined CSPROJ (
  echo [HATA] Klasorde hicbir .csproj dosyasi bulunamadi.
  pause
  exit /b 1
)
for %%f in ("!CSPROJ!") do set "APPNAME=%%~nf"
echo [*] Proje dosyasi: !CSPROJ!

if not exist ".git" (
  echo [*] Git deposu olusturuluyor...
  git init -b %BRANCH%
  git remote add origin %REPO%
  echo [*] GitHub'daki mevcut gecmis aliniyor...
  git fetch origin
  if not errorlevel 1 (
    git rev-parse --verify origin/%BRANCH% >nul 2>nul
    if not errorlevel 1 git reset origin/%BRANCH%
  )
) else (
  git remote get-url origin >nul 2>nul
  if errorlevel 1 (git remote add origin %REPO%) else (git remote set-url origin %REPO%)
  git branch -M %BRANCH%
)

git config user.name >nul 2>nul || git config user.name "rivendeniz"
git config user.email >nul 2>nul || git config user.email "rivendeniz@users.noreply.github.com"

REM ---------- Mevcut surumu oku ----------
set "CUR="
for /f "usebackq delims=" %%v in (`powershell -NoProfile -Command "if ((Get-Content -LiteralPath $env:CSPROJ -Raw) -match '<Version>([^<]+)</Version>') { $matches[1] }"`) do set "CUR=%%v"

echo.
echo ============================================================
echo  Proje        : !APPNAME!
echo  Mevcut surum : !CUR!
echo  [Enter]      : surumu degistirme, sadece push et
echo  2.5.0 gibi   : yeni surumu yaz -^> dosyalara islenir, push
echo                 edilir, v2.5.0 etiketi atilir ve GitHub
echo                 Release otomatik olusturulur
echo ============================================================
set "VER="
set /p VER=Yeni surum: 
set "TAG="
if defined VER (
  if /i "!VER:~0,1!"=="v" set "VER=!VER:~1!"
  echo !VER!|findstr /r "^[0-9][0-9]*\.[0-9][0-9.]*[0-9]$" >nul
  if errorlevel 1 (
    echo [HATA] Surum bicimi gecersiz. Ornek: 2.5.0
    pause
    exit /b 1
  )
  set "TAG=v!VER!"
)

REM ---------- Surum numarasini dosyalara isle ----------
if defined TAG if not "!VER!"=="!CUR!" (
  if not defined CUR (
    echo [HATA] Mevcut surum !CSPROJ! icinden okunamadi. Dosyada ^<Version^>x.y.z^</Version^> satiri var mi?
    pause
    exit /b 1
  )
  echo [*] Surum !CUR! ^-^> !VER! olarak guncelleniyor...
  set "CURV=!CUR!"
  set "NEWV=!VER!"
  powershell -NoProfile -Command "$fs=@($env:CSPROJ); $fs+=Get-ChildItem 'packaging' -Filter *.iss -ErrorAction SilentlyContinue | ForEach-Object { $_.FullName }; $fs+=Get-ChildItem '.github\workflows' -Filter *.yml -ErrorAction SilentlyContinue | ForEach-Object { $_.FullName }; foreach($p in $fs){ $t=[IO.File]::ReadAllText($p); [IO.File]::WriteAllText($p,$t.Replace($env:CURV,$env:NEWV),(New-Object Text.UTF8Encoding($false))) }"
  if errorlevel 1 (
    echo [HATA] Surum dosyalarda guncellenemedi.
    pause
    exit /b 1
  )
)

echo.
echo [*] Degisen dosyalar:
git status -s
echo.
set "MSG="
if defined TAG (
  set /p MSG=Commit mesaji - bos birakirsan [Surum !VER!]: 
  if "!MSG!"=="" set "MSG=Surum !VER!"
) else (
  set /p MSG=Commit mesaji - bos birakirsan [Guncelleme]: 
  if "!MSG!"=="" set "MSG=Guncelleme"
)

git add -A
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "!MSG!"
  if errorlevel 1 (
    echo [HATA] Commit basarisiz.
    pause
    exit /b 1
  )
) else (
  echo [*] Commit edilecek yeni degisiklik yok, mevcut commitler gonderilecek.
)

echo.
echo [*] GitHub'a gonderiliyor...
git push -u origin %BRANCH%
if errorlevel 1 (
  echo.
  echo [UYARI] Push basarisiz. Uzak depoda yeni commit varsa birlestirme deneniyor...
  git pull --rebase origin %BRANCH%
  if errorlevel 1 (
    echo [HATA] Otomatik birlestirme basarisiz. Cakisma varsa elle coz, sonra tekrar calistir.
    pause
    exit /b 1
  )
  git push -u origin %BRANCH%
  if errorlevel 1 (
    echo [HATA] Push yine basarisiz. GitHub girisini ^(Git Credential Manager penceresi / token^) kontrol et.
    pause
    exit /b 1
  )
)

REM ---------- Etiket + Release ----------
if defined TAG (
  set "EXISTS="
  git rev-parse -q --verify "refs/tags/!TAG!" >nul 2>nul && set "EXISTS=1"
  for /f "delims=" %%r in ('git ls-remote --tags origin "refs/tags/!TAG!"') do set "EXISTS=1"
  if defined EXISTS (
    echo.
    echo [UYARI] !TAG! etiketi zaten var.
    set "ANS="
    set /p ANS=Silinip yeniden olusturulsun mu? ^(E/H^): 
    if /i not "!ANS!"=="E" (
      echo [*] Etiket atlandi, Release olusturulmadi.
      goto :bitti
    )
    git tag -d !TAG! >nul 2>nul
    git push origin --delete !TAG! >nul 2>nul
  )
  echo.
  echo [*] !TAG! etiketi olusturuluyor ve gonderiliyor...
  git tag -a !TAG! -m "!APPNAME! !VER!"
  git push origin !TAG!
  if errorlevel 1 (
    echo [HATA] Etiket gonderilemedi.
    pause
    exit /b 1
  )
  set "WEB=%REPO:.git=%"
  echo.
  echo [OK] !TAG! gonderildi. GitHub Actions kurulum dosyalarini derleyip
  echo      Release'i otomatik olusturacak ^(birkac dakika surer^):
  echo      !WEB!/actions
  echo      !WEB!/releases
)

:bitti
echo.
echo [OK] Gonderildi: %REPO%
pause
