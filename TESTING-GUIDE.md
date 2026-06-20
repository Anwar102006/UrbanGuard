# 🧪 UrbanGuard Testing Guide

## 📝 What Data to Upload for Best Results

### ✅ **Supported File Formats**

- **Images**: `.jpg`, `.jpeg`, `.png`
- **Videos**: `.mp4`, `.avi`
- **File Size**: Maximum 50MB per file
- **Batch Upload**: Up to 10 files simultaneously

---

## 🎯 **Recommended Test Scenarios**

The AI detection system works best with surveillance-style images/videos showing human activities. Here's what to upload for different threat level demonstrations:

### 1️⃣ **Normal Activity** (Expected: NO THREAT)
**Content Type:**
- Peaceful crowd scenes
- People walking calmly on streets
- Families shopping
- Children playing safely
- Public gatherings (peaceful events)
- Normal traffic/pedestrian activity
- Sports (non-contact, recreational)

**Expected AI Response:**
- Threat Level: **None**
- Confidence: **95-100%**
- Details: "Normal pedestrian activity", "Calm crowd behavior"

**Test File:** `test-samples/1-normal-activity.png` ✅

---

### 2️⃣ **Minor Aggression** (Expected: LOW THREAT)
**Content Type:**
- Arguments between individuals
- Heated discussions with pointing/gesturing
- Crowded areas with tension
- Road rage (verbal)
- Bar/restaurant disputes (minor)
- Aggressive body language (no contact)

**Expected AI Response:**
- Threat Level: **Low**
- Confidence: **70-90%**
- Details: "Raised voices detected", "Aggressive gesturing", "Minor physical contact"

**Test File:** `test-samples/2-low-aggression.png` ✅

---

### 3️⃣ **Physical Altercation** (Expected: MEDIUM THREAT)
**Content Type:**
- Pushing and shoving
- Physical confrontations (2-3 people)
- Sports violence (contact sports fights)
- Crowd agitation
- Property damage during protest
- Bar fights

**Expected AI Response:**
- Threat Level: **Medium**
- Confidence: **75-95%**
- Details: "Physical altercation in progress", "Crowd agitation detected", "Threatening behavior"

**Test File:** `test-samples/3-medium-violence.png` ✅

---

### 4️⃣ **Severe Violence** (Expected: HIGH THREAT)
**Content Type:**
- Active fighting (multiple people)
- Use of weapons
- Assaults in progress
- Riots/mass violence
- Emergency situations
- Critical incidents requiring police

**Expected AI Response:**
- Threat Level: **High**
- Confidence: **85-100%**
- Details: "Active physical violence", "Weapon potentially detected", "Emergency response recommended"

---

## 🎬 **Best Practices for Testing**

### **Image Quality**
✅ **Good**: High resolution (1080p+), clear visibility  
✅ **Good**: Daytime or well-lit scenes  
✅ **Good**: Surveillance camera angle (elevated view)  
✅ **Good**: Clear view of people and actions  

❌ **Poor**: Very low resolution, pixelated  
❌ **Poor**: Extreme darkness or overexposure  
❌ **Poor**: Heavily obstructed views  
❌ **Poor**: Extreme close-ups (need context)

### **Video Considerations**
- **Duration**: 5-30 seconds recommended
- **Frame Rate**: 24-60 fps ideal
- **Content**: Should show progression of events
- **Quality**: 720p minimum, 1080p preferred

### **Scene Composition**
✅ Multiple people visible (context)  
✅ Full body shots preferred  
✅ Action clearly in frame  
✅ Environmental context visible  

---

## 🧪 **Ready-to-Use Test Files**

I've created **3 test images** for you in the `test-samples/` folder:

```
test-samples/
├── 1-normal-activity.png       → Expected: NO THREAT
├── 2-low-aggression.png        → Expected: LOW THREAT
└── 3-medium-violence.png       → Expected: MEDIUM THREAT
```

### **How to Test:**

1. **Navigate to:** http://localhost:3001
2. **Scroll to:** "Upload & Analyze" section
3. **Upload Method 1:** Drag and drop test files from `test-samples/` folder
4. **Upload Method 2:** Click upload box → Browse → Select files
5. **Click:** "Analyze for Violence" button
6. **Wait:** 2-3 seconds per file for AI processing
7. **Review:** Results showing threat level, confidence, and AI insights

---

## 📊 **Understanding Results**

### **Detection Fields:**

| Field | Description |
|-------|-------------|
| **Threat Level** | Classification: None, Low, Medium, High |
| **Confidence** | AI certainty (0-100%) |
| **Description** | Summary of detected behavior |
| **Details** | Specific observations |
| **CNN Features** | Spatial analysis (facial expressions, postures, gestures) |
| **RNN Temporal** | Time-sequence analysis (movement patterns, behavior trends) |
| **Risk Score** | Numerical threat assessment (0-100) |

### **Color Coding:**
- 🔵 **Blue** = No Threat (Safe)
- 🟢 **Green** = Low Threat (Monitor)
- 🟠 **Orange** = Medium Threat (Alert)
- 🔴 **Red** = High Threat (Emergency)

---

## 🌐 **Where to Find Test Content**

If you want to test with your own images/videos:

### **Free Stock Sources:**
- **Pexels** (pexels.com) - Search: "crowd", "protest", "argument"
- **Unsplash** (unsplash.com) - Search: "urban crowd", "street scene"
- **Pixabay** (pixabay.com) - Search: "city surveillance", "people arguing"

### **YouTube Test Videos:**
- Download short clips of crowd scenes
- Convert to MP4 format
- Keep under 30 seconds for fast processing

### **Public Datasets:**
- **UCF Crime Dataset** - Research dataset for violence detection
- **Hockey Fight Dataset** - Sports violence scenarios
- **RLVS Dataset** - Real-life violence situations

---

## 💡 **Pro Tips**

1. **Test Multiple Files Together**: Upload 3-5 images at once to see batch processing
2. **Compare Threat Levels**: Upload normal + violent scenes to see AI differentiation
3. **Check Confidence Scores**: Higher confidence = more certain detection
4. **Review AI Insights**: Check CNN and RNN analysis for technical details
5. **Dashboard Updates**: After analysis, check dashboard for updated metrics

---

## ⚠️ **Important Notes**

### **Current Implementation:**
- This is a **SIMULATION** of AI violence detection
- In production, this would integrate with actual TensorFlow/PyTorch models
- Results are generated using weighted probabilities for demonstration

### **Real-World Deployment:**
- Would require training on thousands of labeled images/videos
- Integration with live CCTV camera feeds
- Real-time streaming video analysis
- Database for incident logging
- Alert system integration (SMS, email, police dispatch)

---

## 🎓 **Research Context**

The detection algorithm simulates a **CNN-RNN hybrid model** as described in:

**"UrbanGuard: Intelligent Deep Learning Model for Violence Detection and Recognition in Smart Cities"**
- Journal: JETIR (ISSN: 2349-5162)
- Architecture: CNN for spatial features + RNN for temporal analysis
- Target Accuracy: 99.2%
- Response Time: <50ms

---

## 📞 **Support**

If you encounter issues or need help:
1. Check console logs in browser (F12)
2. Verify file formats and sizes
3. Review server logs in terminal
4. Check API health: http://localhost:3001/api/health

---

**Happy Testing! 🚀**

For additional questions or feature requests, refer to the main `README.md` file.
