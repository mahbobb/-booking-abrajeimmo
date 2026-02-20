# Script PowerShell pour créer l'archive du projet
$source = "d:\booking-abrajeimmo"
$dest   = "D:\abrajeimmo.zip"

$exclude = @("node_modules", ".next", ".git", "pnpm-lock.yaml")

if (Test-Path $dest) { Remove-Item $dest }

$files = Get-ChildItem -Path $source -Recurse -File | Where-Object {
    $relative = $_.FullName.Substring($source.Length + 1)
    $keep = $true
    foreach ($ex in $exclude) {
        if ($relative.StartsWith($ex)) { $keep = $false; break }
    }
    $keep
}

$files | Compress-Archive -DestinationPath $dest -Update

$sizeMB = [math]::Round((Get-Item $dest).Length / 1MB, 1)
Write-Host "Archive creee : $dest ($sizeMB MB)"
