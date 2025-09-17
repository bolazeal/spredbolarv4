Write-Host "🔧 Fixing Android Build Issues..." -ForegroundColor Cyan
Write-Host ""

Write-Host "📁 Cleaning Android build cache..." -ForegroundColor Yellow
Set-Location android
& .\gradlew clean
Set-Location ..

Write-Host "📦 Cleaning node_modules and build directories..." -ForegroundColor Yellow
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force android\.gradle -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force android\app\build -ErrorAction SilentlyContinue

Write-Host "📥 Reinstalling dependencies..." -ForegroundColor Yellow
npm install

Write-Host "🚀 Starting Metro bundler..." -ForegroundColor Green
Start-Process -FilePath "cmd" -ArgumentList "/k", "npm start" -WindowStyle Normal

Write-Host "⏳ Waiting for Metro to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

Write-Host "📱 Building Android app..." -ForegroundColor Green
npx react-native run-android

Write-Host ""
Write-Host "✅ Build process completed!" -ForegroundColor Green
Write-Host "If there are still issues, try running: npx react-native doctor" -ForegroundColor Cyan