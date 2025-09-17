Write-Host "🔍 Checking Build Configuration..." -ForegroundColor Cyan
Write-Host ""

# Check Kotlin version
Write-Host "📋 Current Kotlin Version:" -ForegroundColor Yellow
$kotlinVersion = Select-String -Path "android\build.gradle" -Pattern "kotlinVersion"
Write-Host $kotlinVersion -ForegroundColor Green

# Check Gradle version
Write-Host "📋 Gradle Version:" -ForegroundColor Yellow
$gradleVersion = Select-String -Path "android\gradle\wrapper\gradle-wrapper.properties" -Pattern "gradle-"
Write-Host $gradleVersion -ForegroundColor Green

# Check React Native version
Write-Host "📋 React Native Version:" -ForegroundColor Yellow
$rnVersion = Select-String -Path "package.json" -Pattern '"react-native"'
Write-Host $rnVersion -ForegroundColor Green

# Check if node_modules exists
Write-Host "📦 Dependencies Status:" -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "✅ node_modules folder exists" -ForegroundColor Green
} else {
    Write-Host "❌ node_modules folder missing" -ForegroundColor Red
}

# Check Android build tools
Write-Host "🔧 Android Build Tools:" -ForegroundColor Yellow
$buildTools = Select-String -Path "android\build.gradle" -Pattern "buildToolsVersion"
Write-Host $buildTools -ForegroundColor Green

Write-Host ""
Write-Host "🚀 Ready to test build with: npx react-native run-android" -ForegroundColor Cyan