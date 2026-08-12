# Create Animex Production ZIP Archive for Hostinger / cPanel

$rootDir = "c:\Users\Dipankar\.gemini\antigravity\scratch\Animex\animextoy"
$zipPath = Join-Path $rootDir "animextoy_public_html.zip"

if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}

$filesToZip = @(
    "index.html",
    "products.html",
    "product-detail.html",
    "styles.css",
    "app.js",
    "products.json",
    ".htaccess",
    "images"
)

Write-Host "=== CREATING ANIMEXTOY PRODUCTION DEPLOYMENT ZIP ===" -ForegroundColor Cyan

$tempZipDir = Join-Path $rootDir "temp_zip_staging"
if (Test-Path $tempZipDir) { Remove-Item $tempZipDir -Recurse -Force }
New-Item -ItemType Directory -Path $tempZipDir | Out-Null

foreach ($item in $filesToZip) {
    $src = Join-Path $rootDir $item
    if (Test-Path $src) {
        Copy-Item -Path $src -Destination $tempZipDir -Recurse -Force
        Write-Host " [OK] Staged for ZIP: $item" -ForegroundColor Green
    } else {
        Write-Host " [WARN] Item not found: $item" -ForegroundColor Yellow
    }
}

Compress-Archive -Path "$tempZipDir\*" -DestinationPath $zipPath -Force
Remove-Item $tempZipDir -Recurse -Force

Write-Host "=== CREATED ARCHIVE: animextoy_public_html.zip ===" -ForegroundColor Green
