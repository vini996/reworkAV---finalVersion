$pasta = Join-Path $PSScriptRoot 'assets\momentos'
$nomes = @(Get-ChildItem -LiteralPath $pasta -File -ErrorAction Stop |
  Where-Object { $_.Extension -match '^\.(jpg|jpeg|png|webp|gif|mp4|webm|mov)$' } |
  Sort-Object Name |
  ForEach-Object { '"' + [uri]::EscapeDataString($_.Name) + '"' })
$js = 'window.MOMENTOS = [' + ($nomes -join ",`n") + '];'
Set-Content -LiteralPath (Join-Path $PSScriptRoot 'momentos-lista.js') -Value $js -Encoding UTF8
Write-Host "$($nomes.Count) arquivos adicionados."
