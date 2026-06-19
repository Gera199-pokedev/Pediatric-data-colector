# Empaqueta Captura Pediatrica en ZIP
# Ejecutar: clic derecho -> Ejecutar con PowerShell

$ErrorActionPreference = "Stop"

try {
    $project = Split-Path -Parent $MyInvocation.MyCommand.Path
    $zipPath = Join-Path $project "Captura-Pediatrica-Completo.zip"

    Write-Host "Empaquetando proyecto..." -ForegroundColor Cyan

    $tempZip = Join-Path $env:TEMP "captura-pediatrica-pack"
    if (Test-Path $tempZip) {
        Remove-Item $tempZip -Recurse -Force
    }
    New-Item -ItemType Directory -Path $tempZip -Force | Out-Null

    $exclude = @('node_modules', 'dist', '.git', 'Captura-Pediatrica-Completo.zip')

    Get-ChildItem -Path $project -Force | Where-Object {
        $exclude -notcontains $_.Name
    } | ForEach-Object {
        Copy-Item $_.FullName -Destination (Join-Path $tempZip $_.Name) -Recurse -Force
    }

    if (Test-Path $zipPath) {
        Remove-Item $zipPath -Force
    }

    Compress-Archive -Path (Join-Path $tempZip '*') -DestinationPath $zipPath -Force
    Remove-Item $tempZip -Recurse -Force

    $sizeMB = [math]::Round((Get-Item $zipPath).Length / 1MB, 2)

    Write-Host ""
    Write-Host "============================================" -ForegroundColor Green
    Write-Host " Proyecto empaquetado correctamente" -ForegroundColor Green
    Write-Host "============================================" -ForegroundColor Green
    Write-Host "Archivo: $zipPath"
    Write-Host "Tamano:  $sizeMB MB"
    Write-Host ""
}
catch {
    Write-Host ""
    Write-Host "ERROR al crear el ZIP:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
}

Read-Host "Presiona Enter para cerrar"
