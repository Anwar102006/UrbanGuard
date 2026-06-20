# Check where Ollama stores models
$env:OLLAMA_MODELS
if ($env:OLLAMA_MODELS) {
    Write-Host "✅ Ollama is using explicitly set path: $env:OLLAMA_MODELS" -ForegroundColor Green
}
else {
    Write-Host "⚠️  Ollama is using DEFAULT path (C:\Users\<user>\.ollama\models)" -ForegroundColor Yellow
}

# Check if process is running
Get-Process -Name "ollama" -ErrorAction SilentlyContinue | ForEach-Object {
    Write-Host "Running Process ID: $($_.Id)"
}
