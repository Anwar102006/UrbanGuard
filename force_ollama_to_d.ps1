# Force Ollama to use D: drive script

Write-Host "🛑 Stopping any running Ollama instances..." -ForegroundColor Yellow
Get-Process -Name "ollama" -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2

# Create directory if it doesn't exist
$targetDir = "D:\ollama_models"
if (!(Test-Path $targetDir)) {
    New-Item -ItemType Directory -Force -Path $targetDir | Out-Null
    Write-Host "✅ Created $targetDir" -ForegroundColor Green
}

# Set environment variable PERMANENTLY for the user
[System.Environment]::SetEnvironmentVariable("OLLAMA_MODELS", $targetDir, "User")
Write-Host "✅ Configured OLLAMA_MODELS to $targetDir" -ForegroundColor Green

# Set it for THIS session too (crucial!)
$env:OLLAMA_MODELS = $targetDir

Write-Host "🚀 Starting Ollama Service on D: drive..." -ForegroundColor Cyan
# Start ollama serve in background
$ollamaProcess = Start-Process -FilePath "ollama" -ArgumentList "serve" -PassThru -NoNewWindow

Write-Host "⏳ Waiting for Ollama to initialize..."
Start-Sleep -Seconds 5

Write-Host "⬇️ Starting Download of LLaVA (4.1GB) to D: DRIVE..." -ForegroundColor Cyan
Write-Host "PLEASE DO NOT CLOSE THIS WINDOW UNTIL FINISHED." -ForegroundColor Red

# Run pull command
ollama pull llava

Write-Host "✅ DONE! You can now run 'npm start'" -ForegroundColor Green
