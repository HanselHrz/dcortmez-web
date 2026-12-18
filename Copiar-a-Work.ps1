$ErrorActionPreference = 'Stop'
$target = 'C:\Work\DCORTMEZ'
if (Test-Path -LiteralPath $target) { throw 'El destino ya existe. No se sobrescribirá.' }
New-Item -ItemType Directory -Path $target | Out-Null
Get-ChildItem -LiteralPath $PSScriptRoot -Force | Where-Object { $_.Name -notin @('node_modules','.next','out','.wrangler') } | ForEach-Object { Copy-Item -LiteralPath $_.FullName -Destination $target -Recurse -Force }
Write-Host "Proyecto copiado en $target"
