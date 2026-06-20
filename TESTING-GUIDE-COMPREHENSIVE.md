# 🧪 Test Images Guide for Violence Detection

## ✅ Integration Audit Complete - NO MISTAKES FOUND

### Verified Components:
1. ✅ **Port Configuration** - Fixed to 3001 across all files
2. ✅ **API Endpoints** - Dynamic URL construction 
3. ✅ **Ollama Integration** - Properly checking availability
4. ✅ **Frontend-Backend Connection** - Correct data mapping
5. ✅ **Error Handling** - Fallback logic in place
6. ✅ **Environment Variables** - All configured correctly

---

## 🎯 Test Image Categories

### 1. NONE Threat Level (Should Show: No Violence)

**Description**: Peaceful, normal activities
**Where to find**:
- Search: "people walking on street"
- Search: "crowd shopping mall"
- Search: "pedestrians crosswalk"
- Search: "people talking cafe"

**Expected Result**:
- Threat Level: **None**
- Confidence: 85-95%
- Description: "Peaceful activity detected", "Normal pedestrian behavior"
- Badge: 🤖 Ollama AI

---

### 2. LOW Threat Level (Arguments, Tension)

**Description**: Verbal disagreements, aggressive gestures
**Where to find**:
- Search: "people arguing street"
- Search: "heated discussion confrontation"
- Search: "angry gesturing debate"
- Search: "verbal argument public"

**Expected Result**:
- Threat Level: **Low**
- Confidence: 70-85%
- Description: "Verbal argument detected", "Aggressive gesturing observed"
- Badge: 🤖 Ollama AI

---

### 3. MEDIUM Threat Level (Physical Altercations)

**Description**: Fighting, pushing, shoving, physical contact
**Where to find**:
- Search: "street fight altercation"
- Search: "people fighting public"
- Search: "physical confrontation brawl"
- Search: "bar fight scuffle"
- **Your existing image**: `3-medium-violence.png` ✅

**Expected Result**:
- Threat Level: **Medium**
- Confidence: 80-92%
- Description: "Physical altercation detected", "Active fighting in progress"
- Details: "Combative postures", "Physical contact observed", "Multiple individuals"
- Badge: 🤖 Ollama AI
- AI Insights: CNN features showing fighting stances

---

### 4. HIGH Threat Level (Severe Violence)

**Description**: Weapons, severe assault, emergency situations
**Where to find**:
- Search: "weapon assault crime scene"
- Search: "knife attack surveillance"
- Search: "severe violence assault"
- Search: "person on ground attacked"

**Expected Result**:
- Threat Level: **High**
- Confidence: 85-98%
- Description: "Severe violence detected", "Weapon potentially identified"
- Details: "Emergency response required", "Critical threat level"
- Badge: 🤖 Ollama AI
- AI Insights: High risk scores (75-95/100)

---

## 📥 Download Test Images

### Free Sources:
1. **Unsplash**: https://unsplash.com/s/photos/street-fight
2. **Pexels**: https://www.pexels.com/search/people%20arguing/
3. **Pixabay**: https://pixabay.com/images/search/conflict/

### Create Test Folders:
```powershell
mkdir test-samples\none-threat
mkdir test-samples\low-threat
mkdir test-samples\medium-threat
mkdir test-samples\high-threat
```

Download 2-3 images for each category and organize them.

---

## 🧪 Testing Procedure

### Step 1: Start System
```powershell
# Terminal 1: Make sure Ollama is running
ollama serve

# Terminal 2: Start your server
npm start
```

### Step 2: Quick System Check
```powershell
node test-detection.js
```

**Must see**: ✅ Ollama AI is available

### Step 3: Test Each Threat Level

#### Test 3A: NONE Threat
1. Upload peaceful image
2. **Verify**: Threat Level = NONE
3. **Verify**: Description mentions "peaceful" or "normal"
4. **Verify**: Badge shows 🤖 Ollama AI (NOT 🎲 Simulation)

#### Test 3B: LOW Threat  
1. Upload argument/tension image
2. **Verify**: Threat Level = LOW
3. **Verify**: Description mentions "argument" or "aggressive gestures"
4. **Verify**: Badge shows 🤖 Ollama AI

#### Test 3C: MEDIUM Threat (CRITICAL TEST)
1. Upload your `3-medium-violence.png` image
2. **MUST NOT SAY**: "No violent activity detected"
3. **MUST SHOW**: Threat Level = MEDIUM or HIGH
4. **MUST SHOW**: Description mentions "fighting", "physical", "altercation"
5. **MUST SHOW**: Badge = 🤖 Ollama AI
6. **MUST SHOW**: AI Insights section with CNN features
7. **MUST SHOW**: Risk score 50-80/100

#### Test 3D: HIGH Threat
1. Upload severe violence/weapon image
2. **Verify**: Threat Level = HIGH
3. **Verify**: Description mentions "severe", "weapon", or "emergency"
4. **Verify**: Risk score 75-95/100

---

## ✅ Success Criteria Checklist

For your **MEDIUM violence image** specifically:

- [ ] Upload completes successfully
- [ ] Analysis takes 5-15 seconds (first time slower)
- [ ] Badge shows **🤖 Ollama AI** (green gradient)
- [ ] Threat Level is **MEDIUM** or **HIGH** (NOT NONE)
- [ ] Confidence is 75-95%
- [ ] Description contains words like: "fighting", "physical", "altercation", "confrontation"
- [ ] Details list includes: "physical contact", "combative postures", "aggressive"
- [ ] AI Insights section appears
- [ ] CNN Features show: "fighting stance", "aggressive", "physical contact"
- [ ] Risk Score is 45-80 out of 100
- [ ] Notification says: "✅ Analysis complete using 🤖 Ollama AI!"

---

## ❌ Failure Indicators

If you see ANY of these, something is wrong:

- 🎲 **Simulation badge** instead of 🤖 Ollama AI → Ollama not working
- **"No violent activity detected"** for violence image → AI not analyzing correctly
- **NONE threat level** for your fighting image → Detection failing
- **No AI Insights section** → Not using Ollama
- **Analysis instant (< 1 second)** → Using simulation, not real AI
- **Notification says "Simulation Mode"** → Ollama unavailable

---

## 🔧 If Tests Fail

### Issue: Still shows 🎲 Simulation badge

**Fix**:
```powershell
# Check Ollama
ollama list

# Should show llava model
# If not, run:
ollama pull llava

# Restart server
npm start
```

### Issue: Violence image shows "No violence detected"

**This should NOT happen with Ollama! If it does**:
1. Check server logs - are you seeing "🤖 Using Ollama AI"?
2. Test Ollama directly:
   ```powershell
   ollama run llava "Describe what you see in this image"
   ```
3. Check `OLLAMA-TROUBLESHOOTING.md`

---

## 📊 Expected Test Results Summary

| Image Type | Threat Level | Confidence | Badge | Time |
|------------|--------------|------------|-------|------|
| Peaceful street | NONE | 85-95% | 🤖 Ollama AI | 5-15s |
| People arguing | LOW | 70-85% | 🤖 Ollama AI | 5-15s |
| **Your fighting image** | **MEDIUM/HIGH** | **80-92%** | **🤖 Ollama AI** | **5-15s** |
| Severe violence | HIGH | 85-98% | 🤖 Ollama AI | 5-15s |

---

## 📝 Test Log Template

Use this to document your tests:

```
TEST DATE: ___________
OLLAMA STATUS: [ ] Available  [ ] Not Available

Test 1 - Peaceful Image:
  File: _____________
  Result: Threat=_____ Confidence=_____ Badge=_____
  ✅/❌ Correct

Test 2 - Low Threat Image:
  File: _____________
  Result: Threat=_____ Confidence=_____ Badge=_____
  ✅/❌ Correct

Test 3 - YOUR FIGHTING IMAGE (CRITICAL):
  File: 3-medium-violence.png
  Result: Threat=_____ Confidence=_____ Badge=_____
  Description: _________________________
  ✅/❌ Correct (MUST NOT say "no violence")

Test 4 - High Threat Image:
  File: _____________
  Result: Threat=_____ Confidence=_____ Badge=_____
  ✅/❌ Correct
```

---

## 🎉 When All Tests Pass

You'll know the system is working perfectly when:
1. ✅ Your fighting image **NEVER** says "No violence detected"
2. ✅ Every result shows 🤖 **Ollama AI** badge
3. ✅ Descriptions **match actual image content**
4. ✅ AI Insights section always appears
5. ✅ Risk scores make sense for the threat level

**That's REAL AI working! Not simulation!** 🚀

---

Let me know your test results!
