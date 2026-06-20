@echo off
echo ===================================================
echo   Reforcing Ollama to D: Drive (Fixing Space Issue)
echo ===================================================

:: 1. Stop any running Ollama
echo [1/4] Stopping verify_ollama_path...
taskkill /F /IM "ollama.exe" >nul 2>&1
timeout /t 2 /nobreak >nul

:: 2. Set Environment Variable (Critical Step)
echo [2/4] Setting OLLAMA_MODELS to D:\ollama_models...
set OLLAMA_MODELS=D:\ollama_models
mkdir D:\ollama_models >nul 2>&1

:: 3. Start Ollama Server in Background
echo [3/4] Starting Ollama Server...
start /B ollama serve >nul 2>&1
echo Waiting for server to initialize...
timeout /t 5 /nobreak >nul

:: 4. Download Model
echo [4/4] DOWNLOADING LLAVA TO D: DRIVE...
echo Please wait. Do not close this window.
ollama pull llava

:: 5. Done
echo.
echo ===================================================
echo   DONE! You can now close this window and run 'npm start'
echo ===================================================
pause
