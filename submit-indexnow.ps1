param(
    [string]$HostName = "tamililakkanam.netlify.app",
    [string]$Key = "1aa839eb323b3e79d4a6594773300e96",
    [string]$SitemapPath = (Join-Path $PSScriptRoot "sitemap.xml"),
    [string[]]$Urls = @(),
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"

if (-not $Urls -or $Urls.Count -eq 0) {
    if (-not (Test-Path $SitemapPath)) {
        throw "Sitemap file not found: $SitemapPath"
    }
    [xml]$sitemap = Get-Content -Path $SitemapPath -Encoding UTF8
    $Urls = @($sitemap.urlset.url | ForEach-Object { $_.loc } | Where-Object { $_ })
}

if ($Urls.Count -eq 0) {
    throw "No URLs found to submit."
}

$keyLocation = "https://$HostName/$Key.txt"
$payloadObj = [ordered]@{
    host        = $HostName
    key         = $Key
    keyLocation = $keyLocation
    urlList     = $Urls
}
$payloadJson = $payloadObj | ConvertTo-Json -Depth 4

Write-Host "Host        : $HostName"
Write-Host "KeyLocation : $keyLocation"
Write-Host "URL Count   : $($Urls.Count)"

if ($DryRun) {
    Write-Host "`n[DryRun] First 5 URLs:"
    $Urls | Select-Object -First 5 | ForEach-Object { Write-Host "  - $_" }
    Write-Host "[DryRun] Skipping HTTP POST."
    exit 0
}

$endpoint = "https://api.indexnow.org/indexnow"
Write-Host "`nSubmitting to $endpoint ..."

try {
    $response = Invoke-WebRequest -Uri $endpoint -Method Post -ContentType "application/json; charset=utf-8" -Body $payloadJson -UseBasicParsing
    $status = [int]$response.StatusCode
    Write-Host "Success! HTTP Status: $status" -ForegroundColor Green
    if ($status -eq 200) {
        Write-Host "All URLs accepted and processed."
    } elseif ($status -eq 202) {
        Write-Host "Accepted (IndexNow is verifying the key file asynchronously)."
    }
} catch {
    $errResp = $_.Exception.Response
    if ($errResp) {
        $code = [int]$errResp.StatusCode
        Write-Host "Failed with HTTP Status: $code" -ForegroundColor Red
        if ($code -eq 403) {
            Write-Host "Hint: Ensure $keyLocation is deployed and publicly accessible first."
        } elseif ($code -eq 422) {
            Write-Host "Hint: Verify that all URLs match host '$HostName' and the key file content matches '$Key'."
        }
    } else {
        Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    }
    exit 1
}
