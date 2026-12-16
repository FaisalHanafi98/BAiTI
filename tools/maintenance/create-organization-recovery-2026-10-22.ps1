$ErrorActionPreference = 'Stop'
$organizationProject = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../..'))
$organizationWorkspace = [System.IO.Path]::GetFullPath((Join-Path $organizationProject '../..'))
$organizationAudit = Join-Path $organizationProject 'docs/audits/file-organization-2026-10-22'
$organizationInputs = Get-Content -LiteralPath (Join-Path $organizationAudit 'RECOVERY_INPUTS.json') -Raw | ConvertFrom-Json
$organizationRecovery = Join-Path $organizationProject 'archive/recovery'
[System.IO.Directory]::CreateDirectory($organizationRecovery) | Out-Null
$organizationZipPath = [System.IO.Path]::GetFullPath((Join-Path $organizationRecovery 'before-file-organization-2026-10-22.zip'))
if (-not $organizationZipPath.StartsWith($organizationProject + [System.IO.Path]::DirectorySeparatorChar, [System.StringComparison]::OrdinalIgnoreCase)) { throw 'Recovery target outside BAiTI' }
if (Test-Path -LiteralPath $organizationZipPath) { throw 'Recovery ZIP already exists; preserve it' }
$organizationZip = [System.IO.Compression.ZipFile]::Open($organizationZipPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($organizationRow in $organizationInputs) {
        $organizationSource = [System.IO.Path]::GetFullPath((Join-Path $organizationWorkspace $organizationRow.path))
        if (-not $organizationSource.StartsWith($organizationWorkspace + [System.IO.Path]::DirectorySeparatorChar, [System.StringComparison]::OrdinalIgnoreCase)) { throw 'Source outside workspace' }
        if ((Get-FileHash -LiteralPath $organizationSource -Algorithm SHA256).Hash.ToLowerInvariant() -ne $organizationRow.sha256) { throw "Changed recovery source: $($organizationRow.path)" }
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($organizationZip, $organizationSource, $organizationRow.path, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
} finally { $organizationZip.Dispose() }
$organizationZip = [System.IO.Compression.ZipFile]::OpenRead($organizationZipPath)
try {
    if ($organizationZip.Entries.Count -ne $organizationInputs.Count) { throw 'Recovery entry count mismatch' }
    foreach ($organizationRow in $organizationInputs) {
        $organizationEntry = $organizationZip.GetEntry($organizationRow.path)
        if ($null -eq $organizationEntry) { throw "Missing recovery entry: $($organizationRow.path)" }
        $organizationStream = $organizationEntry.Open()
        $organizationHasher = [System.Security.Cryptography.SHA256]::Create()
        try { $organizationEntryHash = [System.Convert]::ToHexString($organizationHasher.ComputeHash($organizationStream)).ToLowerInvariant() }
        finally { $organizationStream.Dispose(); $organizationHasher.Dispose() }
        if ($organizationEntryHash -ne $organizationRow.sha256) { throw "Recovery hash mismatch: $($organizationRow.path)" }
    }
} finally { $organizationZip.Dispose() }
$organizationResult = [ordered]@{ date = '2026-10-22'; passed = $true; files = $organizationInputs.Count; zip = 'archive/recovery/before-file-organization-2026-10-22.zip'; sha256 = (Get-FileHash -LiteralPath $organizationZipPath -Algorithm SHA256).Hash.ToLowerInvariant(); bytes = (Get-Item -LiteralPath $organizationZipPath).Length }
$organizationResult | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $organizationAudit 'RECOVERY_VERIFIED.json') -Encoding utf8
$organizationResult | ConvertTo-Json
