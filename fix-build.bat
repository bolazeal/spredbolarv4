@echo off
echo 🔧 Fixing Android Build Issues...
echo.

echo 📁 Cleaning Android build cache...
cd android
call gradlew clean
cd ..

echo 📦 Cleaning node_modules...
rmdir /s /q node_modules 2>nul
rmdir /s /q android\.gradle 2>nul
rmdir /s /q android\app\build 2>nul

echo 📥 Reinstalling dependencies...
call npm install

echo 🚀 Starting Metro bundler...
start "Metro" cmd /k "npm start"

echo ⏳ Waiting for Metro to start...
timeout /t 10 /nobreak >nul

echo 📱 Building Android app...
call npx react-native run-android

echo.
echo ✅ Build process completed!
echo If there are still issues, try running: npx react-native doctor
pause