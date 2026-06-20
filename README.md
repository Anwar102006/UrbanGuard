# 🛡️ UrbanGuard - AI-Powered Violence Detection

![Violence Detection Banner](hero_detection_visual.png)

A real-time AI system for detecting violence in surveillance footage using advanced computer vision.

## 🚀 Features

- **Real AI Detection**: Uses local Ollama LLaVA model for accurate image analysis
- **Threat Level classification**: NONE, LOW, MEDIUM, HIGH based on detailed criteria
- **Privacy First**: All processing happens locally on your machine
- **Smart Dashboard**: Visual analytics and real-time alerts
- **Full API**: RESTful endpoints for integration

## 🛠️ Requirements

- Node.js 18+
- **Ollama** (v0.1.20+)
- **LLaVA Model** (4.1 GB download)
- 8GB+ RAM Recommended

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install & Setup Ollama**
   - Download from [ollama.com](https://ollama.com)
   - Install and verify: `ollama --version`
   - Pull the Vision Model:
     ```bash
     ollama pull llava
     ```

3. **Configure Environment**
   - Create `.env` file (copied from `.env.example` make sure `USE_OLLAMA=true`)

## 🚦 Usage

1. **Start Ollama Service**
   ```bash
   ollama serve
   ```

2. **Start the Server**
   ```bash
   npm start
   ```

3. **In Browser**
   - Open `http://localhost:3001`
   - Upload images/videos
   - Click "Analyze"

## 🧪 Testing

Run the included test script to verify your setup:
```bash
node test-detection.js
```

## 📊 How It Works

1. **Upload**: User uploads image/video
2. **Pre-process**: Server converts image for AI analysis
3. **AI Analysis**: 
   - Backend sends prompt + image to local Ollama instance
   - LLaVA model analyzes scene for:
     - Physical contact
     - Aggressive postures
     - Weapons
     - Facial expressions
4. **Result**: 
   - Returns structured JSON with threat assessment
   - Displayed on dashboard with "🤖 Ollama AI" badge

## 🤝 Troubleshooting

See `OLLAMA-TROUBLESHOOTING.md` for common issues.
For detailed testing guide, see `TESTING-GUIDE-COMPREHENSIVE.md`.

## 📜 License

MIT License - 2026 UrbanGuard Team
