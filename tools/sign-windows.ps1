param([Parameter(Mandatory)][string[]]$Files)
$ErrorActionPreference = 'Stop'
foreach ($file in $Files) {
    if (!(Test-Path -LiteralPath $file -PathType Leaf)) { throw "Missing file: $file" }
}
if (!$env:CERT_PFX_B64 -and !$env:CERT_PASSWORD) {
    Write-Output "::warning::No signing credential. This build is unsigned."
    return
}
if (!$env:CERT_PFX_B64 -or !$env:CERT_PASSWORD) { throw 'Incomplete signing credentials' }
if ($env:GITHUB_ACTIONS -ne 'true' -or $env:RUNNER_ENVIRONMENT -ne 'github-hosted') {
    throw 'Use an isolated GitHub-hosted Windows runner.'
}
$tool = Get-ChildItem 'C:\Program Files (x86)\Windows Kits\10\bin\*\x64\signtool.exe' |
    Sort-Object FullName -Descending | Select-Object -First 1
if (!$tool) { throw 'SignTool missing' }
$storeName = 'Corbel-' + [guid]::NewGuid().ToString('N')
$store = [Security.Cryptography.X509Certificates.X509Store]::new($storeName, 'CurrentUser')
$cert = $null
try {
    $cert = [Security.Cryptography.X509Certificates.X509Certificate2]::new(
        [Convert]::FromBase64String($env:CERT_PFX_B64), $env:CERT_PASSWORD,
        [Security.Cryptography.X509Certificates.X509KeyStorageFlags]::UserKeySet)
    $env:CERT_PASSWORD = $null
    $env:CERT_PFX_B64 = $null
    if (!$cert.HasPrivateKey -or $cert.NotAfter -le (Get-Date) -or $cert.NotBefore -gt (Get-Date)) {
        throw 'Missing private key or invalid certificate dates'
    }
    $store.Open('ReadWrite')
    $store.Add($cert)
    foreach ($file in $Files) {
        & $tool.FullName sign /s $storeName /sha1 $cert.Thumbprint /fd SHA256 /tr http://timestamp.digicert.com /td SHA256 $file
        if ($LASTEXITCODE) { throw "Signing failed: $file" }
        $sig = Get-AuthenticodeSignature -LiteralPath $file
        if ($sig.Status -ne 'Valid' -or !$sig.TimeStamperCertificate -or $sig.SignerCertificate.Thumbprint -ne $cert.Thumbprint) {
            throw "Signature verification failed: $file"
        }
    }
} finally {
    try { if ($store.IsOpen -and $cert) { $store.Remove($cert) } }
    finally { $store.Dispose(); if ($cert) { $cert.Dispose() } }
}
