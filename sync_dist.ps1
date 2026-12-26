$base = $PSScriptRoot
if (-not $base) { $base = "g:\My Drive\SRI CHAITANYA MAHAPRABHU\app" }

$cfDir = Join-Path $base "cloudflare-deployment"
New-Item -ItemType Directory -Force -Path $cfDir | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $cfDir "icons") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $cfDir "images") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $cfDir "audio") | Out-Null

# Keep manifest.json synced with manifest.webmanifest
Copy-Item -Path (Join-Path $base "manifest.webmanifest") -Destination (Join-Path $base "manifest.json") -Force

$files = @(
    'index.html',
    'privacy.html',
    'style.css',
    'maha-mantra-data.js',
    'notebook-archive-data.js',
    'languages-data.js',
    'translations-data.js',
    'vaisnava-reminder-data.js',
    'update-library-data.js',
    'update-texts-data.js',
    'app.js',
    'pwa.js',
    'sw.js',
    'manifest.json',
    'manifest.webmanifest',
    '_headers',
    '_redirects',
    'og-preview.jpg',
    'og-preview.png',
    'og-preview-square.jpg',
    'og-preview-square.png',
    'CLOUDFLARE_DEPLOYMENT_GUIDE.md'
)

foreach ($f in $files) {
    $src = Join-Path $base $f
    if (Test-Path $src) {
        Copy-Item -Path $src -Destination (Join-Path $cfDir $f) -Force
    }
}

# Remove oversized monolithic APK from cloudflare-deployment/ (Cloudflare Pages 25 MiB/file limit)
$cfApk = Join-Path $cfDir "Sri_Chaitanya_Mahaprabhu.apk"
if (Test-Path $cfApk) { Remove-Item $cfApk -Force -ErrorAction SilentlyContinue }

# Split Sri_Chaitanya_Mahaprabhu.apk into <= 20 MiB parts under apk-parts/
$apkSrc = Join-Path $base "Sri_Chaitanya_Mahaprabhu.apk"
$apkPartsDir = Join-Path $cfDir "apk-parts"
if (Test-Path $apkPartsDir) { Remove-Item $apkPartsDir -Recurse -Force -ErrorAction SilentlyContinue }
if (Test-Path $apkSrc) {
    New-Item -ItemType Directory -Force -Path $apkPartsDir | Out-Null
    $chunkSize = 20MB
    $buffer = New-Object byte[] $chunkSize
    $parts = New-Object System.Collections.Generic.List[string]
    $inStream = [System.IO.File]::OpenRead($apkSrc)
    try {
        $totalBytes = $inStream.Length
        $index = 1
        while ($true) {
            $offset = 0
            while ($offset -lt $chunkSize) {
                $read = $inStream.Read($buffer, $offset, $chunkSize - $offset)
                if ($read -eq 0) { break }
                $offset += $read
            }
            if ($offset -eq 0) { break }
            $partName = ("part-{0:D2}.bin" -f $index)
            $partPath = Join-Path $apkPartsDir $partName
            $outStream = [System.IO.File]::Create($partPath)
            try {
                $outStream.Write($buffer, 0, $offset)
            } finally {
                $outStream.Dispose()
            }
            $parts.Add($partName)
            $index++
        }
    } finally {
        $inStream.Dispose()
    }
    $sha = (Get-FileHash -Path $apkSrc -Algorithm SHA256).Hash.Substring(0, 12).ToLowerInvariant()
    $manifestObj = [ordered]@{
        filename   = "Sri_Chaitanya_Mahaprabhu.apk"
        totalBytes = $totalBytes
        chunkSize  = $chunkSize
        buildId    = $sha
        parts      = $parts
    }
    $manifestJson = $manifestObj | ConvertTo-Json -Depth 3
    [System.IO.File]::WriteAllText((Join-Path $apkPartsDir "manifest.json"), $manifestJson, [System.Text.UTF8Encoding]::new($false))
}

robocopy (Join-Path $base "icons") (Join-Path $cfDir "icons") /E /XF *.onetoc2 /R:1 /W:1 /NFL /NDL /NJH /NJS | Out-Null
robocopy (Join-Path $base "images") (Join-Path $cfDir "images") /E /XF *.onetoc2 /R:1 /W:1 /NFL /NDL /NJH /NJS | Out-Null
# cloudflare-deployment/audio/ is the single source of truth for audio files (no duplicate app/audio/).
$cfAudioDir = Join-Path $cfDir "audio"
if (-not (Test-Path $cfAudioDir)) {
    throw "Missing source audio directory: $cfAudioDir"
}
Get-ChildItem $cfDir -Recurse -Filter "*.onetoc2" -ErrorAction SilentlyContinue | Remove-Item -Force -ErrorAction SilentlyContinue

# Verify Cloudflare Pages 25 MiB per-file limit
$cfLimitBytes = 25MB
$oversized = Get-ChildItem $cfDir -Recurse -File | Where-Object { $_.Length -ge $cfLimitBytes }
if ($oversized) {
    $names = ($oversized | ForEach-Object { "$($_.FullName) ($($_.Length) bytes)" }) -join ", "
    throw "Cloudflare Pages 25 MiB file limit exceeded by: $names"
}

$zipPath = Join-Path $base "cloudflare-deployment.zip"
$tempZip = Join-Path $env:TEMP "cloudflare-deployment-$PID.zip"
if (Test-Path $tempZip) { Remove-Item $tempZip -Force -ErrorAction SilentlyContinue }
Compress-Archive -Path (Join-Path $cfDir "*") -DestinationPath $tempZip -Force
Copy-Item $tempZip $zipPath -Force
Remove-Item $tempZip -Force -ErrorAction SilentlyContinue
$msWebDir = Join-Path $base "microsoft-store\web"
New-Item -ItemType Directory -Force -Path $msWebDir | Out-Null
robocopy (Join-Path $cfDir "images\japa-portraits") (Join-Path $msWebDir "images\japa-portraits") /E /XF *.onetoc2 /R:1 /W:1 /NFL /NDL /NJH /NJS | Out-Null
foreach ($f in $files) {
    $src = Join-Path $cfDir $f
    if (Test-Path $src) {
        Copy-Item -Path $src -Destination (Join-Path $msWebDir $f) -Force
    }
}
Write-Output "Synced cloudflare-deployment/, microsoft-store/web/, and cloudflare-deployment.zip successfully!"
