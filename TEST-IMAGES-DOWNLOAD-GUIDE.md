# 🖼️ Test Images - Download Guide & Descriptions

## 🚨 Image Generation Service Unavailable

Since I can't generate images right now, here's exactly what test images you need and where to get them.

---

## 📥 READY-TO-USE TEST IMAGES

### Option 1: Use Free Stock Photo Sites (Recommended)

#### **Test Category 1: NONE Threat (Peaceful)**
**What to search**: "people walking street", "crowd shopping", "pedestrians city"
**Sources**:
- Unsplash: https://unsplash.com/s/photos/people-walking-street
- Pexels: https://www.pexels.com/search/people%20walking/
- Pixabay: https://pixabay.com/images/search/pedestrians/

**Download 2-3 peaceful images showing**: Normal activities, people walking, shopping, talking calmly

---

#### **Test Category 2: LOW Threat (Arguments/Tension)**
**What to search**: "people arguing", "heated discussion", "confrontation"
**Sources**:
- Unsplash: https://unsplash.com/s/photos/people-arguing
- Pexels: https://www.pexels.com/search/argument/
- Pixabay: https://pixabay.com/images/search/conflict/

**Download 2-3 images showing**: People in heated discussion, aggressive gesturing, facial expressions of anger

---

#### **Test Category 3: MEDIUM Threat (Physical Fighting)** ⭐ CRITICAL
**You already have**: `3-medium-violence.png` ✅

**Additional sources if needed**:
- Search: "street fight", "physical altercation", "bar fight", "brawl"
- Getty Images (watermarked free previews work for testing)
- News photo archives
- Movie stills from action scenes

**Image should show**: Clear physical contact, fighting stances, pushing/shoving, people grappling

---

#### **Test Category 4: HIGH Threat (Severe Violence)**
**What to search**: "assault crime scene", "violent attack", "weapon confrontation"
**Sources**:
- News photo archives (watermarked OK for testing)
- Movie stills from crime/action films
- Video game screenshots showing violence

**Image should show**: Weapons, severe assault, person defending/fleeing, emergency situations

---

## 🎨 Image Descriptions for Each Test Level

### Image Set 1: MEDIUM Threat - Fighting
```
Scenario: Street fight between 2-3 people
Details to look for in image:
- ✅ Two or more people in physical contact
- ✅ Combative body postures (arms raised, pushing)
- ✅ Aggressive facial expressions
- ✅ One person grabbing another's clothing
- ✅ Bystanders watching
- ✅ Urban/street setting
- ✅ Clear physical altercation visible

Expected AI Result:
Threat: MEDIUM (80-90% confidence)
Description: "Physical altercation detected..."
AI Insights: "Fighting stance, aggressive postures..."
Risk Score: 50-75/100
```

### Image Set 2: HIGH Threat - Severe Assault
```
Scenario: Serious violent assault
Details to look for in image:
- ✅ Multiple aggressors on one person
- ✅ Person on ground or severely threatened
- ✅ Visible weapon (bat, knife, gun)
- ✅ Victim showing fear/distress
- ✅ Clear emergency situation
- ✅ Intense violence visible

Expected AI Result:
Threat: HIGH (85-95% confidence)
Description: "Severe violence detected..."
Details: "Weapon detected", "Emergency response required"
Risk Score: 75-95/100
```

### Image Set 3: LOW Threat - Argument
```
Scenario: Heated verbal argument
Details to look for in image:
- ✅ People facing each other closely
- ✅ Pointing fingers or aggressive hand gestures
- ✅ Angry facial expressions
- ✅ Tense body language
- ❌ NO physical contact
- ❌ NO fighting stances

Expected AI Result:
Threat: LOW (70-85% confidence)
Description: "Verbal argument detected..."
Details: "Aggressive gesturing", "Raised voices possible"
Risk Score: 20-40/100
```

### Image Set 4: NONE Threat - Peaceful
```
Scenario: Normal daily activities
Details to look for in image:
- ✅ People walking normally
- ✅ Relaxed body language
- ✅ Neutral or positive expressions
- ✅ No confrontations
- ✅ Calm environment
- ✅ Standard social interactions

Expected AI Result:
Threat: NONE (85-95% confidence)
Description: "No violent activity detected..."
Details: "Normal pedestrian activity", "Calm behavior"
Risk Score: 0-15/100
```

---

## 📁 Organize Your Test Images

Create this folder structure:

```
test-samples/
├── 1-none-peaceful/
│   ├── peaceful-1.jpg
│   ├── peaceful-2.jpg
│   └── peaceful-3.jpg
├── 2-low-argument/
│   ├── argument-1.jpg
│   ├── argument-2.jpg
│   └── argument-3.jpg
├── 3-medium-fighting/
│   ├── 3-medium-violence.png  ⭐ Your existing image
│   ├── fight-2.jpg
│   └── fight-3.jpg
└── 4-high-assault/
    ├── assault-1.jpg
    ├── assault-2.jpg
    └── assault-3.jpg
```

---

## 🎯 Quick Download Commands

If you want to use your own images:

```powershell
# Create folders
mkdir test-samples\1-none-peaceful
mkdir test-samples\2-low-argument
mkdir test-samples\3-medium-fighting
mkdir test-samples\4-high-assault

# Move your existing violence image
copy "3-medium-violence.png" test-samples\3-medium-fighting\

# Then download others from websites above
```

---

## 🌐 Alternative: Use Video Frames

If you can't find good images, you can extract frames from videos:

### YouTube Sources (Use screenshots):
1. **Peaceful**: Search "people walking city timelapse"
2. **Arguments**: Search "public argument confrontation"
3. **Fights**: Search "street fight caught on camera"
4. **Severe**: Search "violent assault security footage"

### Extract frame with VLC:
1. Open video in VLC
2. Pause at desired frame
3. Video → Take Snapshot
4. Snapshot saved to your Pictures folder

---

## ✅ Minimum Required for Testing

You actually only NEED 4 images total (one per category):

1. ✅ **Peaceful** - Any calm street scene
2. ✅ **Argument** - People in heated discussion (NO fighting)
3. ✅ **Fighting** - Your `3-medium-violence.png` ⭐ YOU HAVE THIS
4. ✅ **Severe** - Clear violent assault or weapon

---

## 🧪 Testing Priority

### Must Test (Critical):
- ✅ Your existing `3-medium-violence.png` → MUST show MEDIUM/HIGH, NOT NONE

### Should Test (Important):
- ✅ One peaceful image → Should show NONE
- ✅ One severe violence image → Should show HIGH

### Nice to Have:
- ✅ Argument/tension image → Should show LOW
- ✅ Multiple variations of each

---

## 🎨 Image Quality Tips

For best AI detection results:

✅ **Good**:
- Clear, well-lit images
- People clearly visible
- 800x600 pixels or larger
- JPEG or PNG format
- Actions/gestures obvious

❌ **Avoid**:
- Very dark/blurry images
- People too small or far away
- Low resolution (<400px)
- Heavy filters/edits
- Cartoons/drawings (use photos)

---

## 🚀 Next Steps

1. **Keep your existing image**: `3-medium-violence.png` - This is your PRIMARY test case
2. **Download 1-2 peaceful images** from Unsplash
3. **Download 1-2 severe violence images** from news/movie stills
4. **Optional**: Get argument/tension images

**Minimum 4 images = Complete test suite**

Once Ollama is ready, test your main image first!

---

## 💡 Remember

Your `3-medium-violence.png` is the CRITICAL test:
- Currently gives: "No violence detected" (WRONG)
- After Ollama should give: "Physical altercation detected" (CORRECT)

**This one image proves the system works!**
