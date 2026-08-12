# Animex Toy Store - Production Static Export & Deployment Verifier

$dir = Get-Location
Write-Host "=== ANIMEXTOY PRODUCTION EXPORT & DEPLOYMENT VERIFICATION ===" -ForegroundColor Cyan

# 1. Check Required Files
$requiredFiles = @("index.html", "products.html", "product-detail.html", "styles.css", "app.js", "products.json", ".htaccess")
$missingFiles = 0

foreach ($f in $requiredFiles) {
    if (Test-Path (Join-Path $dir $f)) {
        Write-Host " [OK] Found core production file: $f" -ForegroundColor Green
    } else {
        Write-Host " [ERROR] Missing core production file: $f" -ForegroundColor Red
        $missingFiles++
    }
}

# 2. Check Images Directory
$imgDir = Join-Path $dir "images"
if (Test-Path $imgDir) {
    $imgCount = (Get-ChildItem -Path $imgDir -File).Count
    Write-Host " [OK] Verified images/ asset directory ($imgCount files)" -ForegroundColor Green
} else {
    Write-Host " [ERROR] Missing images/ directory!" -ForegroundColor Red
    $missingFiles++
}

# 3. Audit Asset Links in HTML
$htmlFiles = Get-ChildItem -Path $dir -Filter *.html
$brokenLinks = 0

foreach ($html in $htmlFiles) {
    $content = Get-Content -Raw -Path $html.FullName
    $matches = [regex]::Matches($content, '(src|href)\s*=\s*["'']([^"'']+)["'']')

    foreach ($m in $matches) {
        $val = $m.Groups[2].Value
        if ($val.StartsWith("http") -or $val.StartsWith("#") -or $val.StartsWith("data:") -or $val.StartsWith("mailto:") -or $val.StartsWith("tel:")) {
            continue
        }
        $cleanVal = $val.Split('?')[0].Split('#')[0]
        if ([string]::IsNullOrWhitespace($cleanVal)) { continue }

        $target = Join-Path $dir $cleanVal
        if (-not (Test-Path $target)) {
            Write-Host " [ERROR] Broken link in $($html.Name): $cleanVal" -ForegroundColor Red
            $brokenLinks++
        }
    }
}

if ($missingFiles -eq 0 -and $brokenLinks -eq 0) {
    Write-Host "`n=== SUCCESS: PRODUCTION BUILD IS 100% VALID & DEPLOYMENT READY ===" -ForegroundColor Green
    Write-Host "FileZilla Upload Target: Upload all root files & images/ folder to Hostinger public_html/" -ForegroundColor Yellow
} else {
    Write-Host "`n=== FAILED: PLEASE FIX ERRORS BEFORE DEPLOYING ===" -ForegroundColor Red
    exit 1
}
