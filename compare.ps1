$localContent = Get-Content -Raw "index.html"
$liveContent = Get-Content -Raw "live_index.html"

# Extract all src and href from local
$localRegex = '(?:src|href)=["'']([^"'']+)["'']'
$localMatches = [regex]::Matches($localContent, $localRegex) | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique

# Extract all src and href from live
$liveRegex = '(?:src|href)=["'']([^"'']+)["'']'
$liveMatches = [regex]::Matches($liveContent, $liveRegex) | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique

Write-Host "Links in live but not in local:"
foreach ($match in $liveMatches) {
    if ($localMatches -notcontains $match) {
        Write-Host " - $match"
    }
}

Write-Host "`nLinks in local but not in live:"
foreach ($match in $localMatches) {
    if ($liveMatches -notcontains $match) {
        Write-Host " - $match"
    }
}
