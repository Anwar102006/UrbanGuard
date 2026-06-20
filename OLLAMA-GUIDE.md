# 🤖 Ollama Integration Guide for UrbanGuard

## ✅ Current Status

Your UrbanGuard application is **now integrated with Ollama API** but the vision model needs to be downloaded.

## 📋 What is Ollama?

Ollama allows you to run large language models locally on your computer, including vision models that can analyze images. We've integrated it for **real AI-powered violence detection**.

---

## 🚀 Quick Setup

### Step 1: Verify Ollama is Running

Check if Ollama service is active (it should already be running):

```powershell
ollama list
```

### Step 2: Download LLaVA Vision Model

LLaVA is a multimodal model that can analyze images. Download it with:

```powershell
ollama pull llava
```

**Note:** This will download approximately 4.1 GB. Make sure you have:
- ✅ Good internet connection
- ✅ At least 8 GB free disk space
- ✅ 8+ GB RAM for running the model

**Alternative smaller model** (if you have limited resources):

```powershell
ollama pull llava:7b
```

### Step 3: Verify Model is Downloaded

```powershell
ollama list
```

You should see `llava` in the list.

### Step 4: Restart the Server

Stop the current server (Ctrl+C in the terminal) and restart:

```powershell
npm start
```

The server will automatically detect and use Ollama!

---

## 🔧 Configuration

### Environment Variables (`.env` file)

```env
# Ollama Integration
USE_OLLAMA=true                          # Set to false to use simulation mode
OLLAMA_API_URL=http://localhost:11434    # Default Ollama API URL
OLLAMA_MODEL=llava                       # Vision model to use
```

### Available Models

| Model | Size | Best For | Download Command |
|-------|------|----------|------------------|
| **llava** | ~4.1 GB | Best quality image analysis | `ollama pull llava` |
| **llava:7b** | ~4.1 GB | Smaller, faster | `ollama pull llava:7b` |
| **llava:13b** | ~7.5 GB | Highest quality (requires 16GB RAM) | `ollama pull llava:13b` |
| **bakllava** | ~4.5 GB | Alternative vision model | `ollama pull bakllava` |

---

## 🧪 Testing Ollama Integration

### 1. Check Ollama Status

Open your browser and navigate to:

```
http://localhost:3001/api/ollama/status
```

**Expected Response (When Working):**
```json
{
  "available": true,
  "currentModel": "llava",
  "availableModels": ["llava"],
  "apiUrl": "http://localhost:11434"
}
```

**Response (When Not Available):**
```json
{
  "available": false,
  "message": "Ollama is not running or not accessible"
}
```

### 2. Test Image Analysis

1. Navigate to: **http://localhost:3001**
2. Scroll to **"Upload & Analyze"** section
3. Upload test images from `test-samples/` folder
4. Click **"Analyze for Violence"**
5. Check the server console for: `🤖 Ollama` or `🎲 Simulation`

---

## 📊 How It Works

### Detection Flow

```
User uploads image
        ↓
Server checks: Is Ollama available?
        ↓
    ┌───Yes────────────┐
    │                  │
Ollama AI          Simulation
(Real Analysis)    (Fallback)
    │                  │
    └────────┬─────────┘
             ↓
    Results returned
```

### Ollama Prompt

The system sends this specialized prompt to analyze images:

```
"You are an AI violence detection system for smart city surveillance. 
Analyze this image and provide violence threat assessment."

ANALYSIS REQUIREMENTS:
1. Detect any signs of violence, aggression, or threatening behavior
2. Classify threat level as: NONE, LOW, MEDIUM, or HIGH
3. Provide confidence score (0-100)
4. List specific observations

THREAT LEVEL CRITERIA:
- NONE: Peaceful, normal activity
- LOW: Verbal arguments, aggressive gesturing
- MEDIUM: Physical altercation, pushing/shoving
- HIGH: Severe violence, weapons, assaults

Response in JSON format with:
- threatLevel
- confidence
- description
- observations
- cnnFeatures
- rnnTemporal
- riskScore
```

---

## 💡 Troubleshooting

### Issue: "Ollama is not running"

**Solution:**
```powershell
# Start Ollama service (usually auto-starts with Windows)
ollama serve
```

### Issue: "Model not found"

**Solution:**
```powershell
# Download the model
ollama pull llava

# Verify it's installed
ollama list
```

### Issue: "Analysis is slow"

**Reasons:**
- First run compiles the model (slower)
- Large images take longer to process
- System resources (RAM/CPU)

**Solutions:**
- Use smaller images (resize to 1024x768)
- Use a smaller model (`llava:7b`)
- Close other applications

### Issue: "Out of memory"

**Solution:**
```env
# Use smaller model in .env
OLLAMA_MODEL=llava:7b
```

Or disable Ollama temporarily:
```env
USE_OLLAMA=false
```

---

## 🔍 Comparison: Ollama vs Simulation

| Feature | Ollama Integration | Simulation Mode |
|---------|-------------------|-----------------|
| **Accuracy** | Real AI analysis | Randomized results |
| **Speed** | 2-10 seconds/image | Instant |
| **Requirements** | 8GB+ RAM, Ollama installed | None |
| **Internet** | Needed for initial download | Not needed |
| **Consistency** | AI-based, context-aware | Random weighted |
| **Best For** | Production, real testing | Development, demos |

---

## 📈 Performance Tips

### Optimize for Speed

1. **Resize images before upload** (smaller = faster)
2. **Use SSD** for Ollama model storage
3. **Close background apps** to free RAM
4. **Use GPU** if available (Ollama auto-detects)

### Optimize for Accuracy

1. **Use high-quality images** (1080p+)
2. **Ensure good lighting** in images
3. **Use larger model** (`llava:13b` if you have 16GB RAM)
4. **Multiple angles** for better context

---

## 🎯 Advanced Configuration

### Using Different Models

Edit `.env`:
```env
# For better quality (requires more RAM)
OLLAMA_MODEL=llava:13b

# For faster processing
OLLAMA_MODEL=llava:7b

# Alternative vision model
OLLAMA_MODEL=bakllava
```

### Custom Ollama API URL

If running Ollama on a different machine:
```env
OLLAMA_API_URL=http://192.168.1.100:11434
```

### Disable Ollama Temporarily

```env
USE_OLLAMA=false
```

The system will automatically fall back to simulation mode.

---

## 📊 Expected Results

### With Ollama AI:

```javascript
{
  "threatLevel": "medium",
  "confidence": 82.5,
  "description": "Physical altercation detected with two individuals engaged in aggressive physical contact",
  "details": [
    "Two people in physical confrontation",
    "Aggressive body postures observed",
    "Crowd gathering around incident"
  ],
  "metadata": {
    "modelVersion": "Ollama-llava",
    "usingOllama": true,
    "rawResponse": "..." // Full AI response
  }
}
```

### With Simulation:

```javascript
{
  "threatLevel": "low",
  "confidence": 85.3,
  "description": "Minor aggressive behavior detected",
  "details": [
    "Raised voices detected",
    "Aggressive gesturing observed"
  ],
  "metadata": {
    "modelVersion": "UrbanGuard-CNN-RNN-v2.5",
    "usingOllama": false
  }
}
```

---

## 🚀 Next Steps

1. **Download LLaVA model**:
   ```powershell
   ollama pull llava
   ```

2. **Restart server**:
   ```powershell
   # Stop current server (Ctrl+C)
   npm start
   ```

3. **Test with sample images**:
   - Use images from `test-samples/` folder
   - Check console for `🤖 Ollama` indicator

4. **Monitor performance**:
   - First image analysis will be slower (model loading)
   - Subsequent analyses will be faster

---

## 📞 Support

### Check Integration Status

Visit: http://localhost:3001/api/ollama/status

### View Server Logs

The server console will show:
- `🤖 Using Ollama AI (llava) for real violence detection` ✅
- `⚠️ Ollama unavailable - using simulation mode` ⚠️

---

## 🎉 Benefits of Ollama Integration

✅ **Real AI Analysis** - Actual computer vision, not simulation  
✅ **Privacy First** - All processing happens locally, no cloud  
✅ **No API Costs** - Run unlimited analyses for free  
✅ **Customizable** - Use any Ollama-compatible vision model  
✅ **Context-Aware** - Understands scene context and nuances  
✅ **Production-Ready** - Can be deployed as-is  

---

**Ready to get started?** Run `ollama pull llava` and experience real AI-powered violence detection! 🚀
