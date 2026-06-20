const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

// ============================================
// Ollama API Integration for Violence Detection
// ============================================

const OLLAMA_API_URL = process.env.OLLAMA_API_URL || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llava';

/**
 * Convert image file to base64 for Ollama API
 */
function imageToBase64(filePath) {
    try {
        const imageBuffer = fs.readFileSync(filePath);
        return imageBuffer.toString('base64');
    } catch (error) {
        throw new Error(`Failed to read image: ${error.message}`);
    }
}

/**
 * Call Ollama API for vision analysis
 */
async function callOllamaVision(imageBase64, prompt) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({
            model: OLLAMA_MODEL,
            prompt: prompt,
            images: [imageBase64],
            stream: false,
            options: {
                temperature: 0.2,  // Lower temperature for more consistent results
                top_p: 0.9
            }
        });

        const url = new URL(`${OLLAMA_API_URL}/api/generate`);
        const options = {
            hostname: url.hostname,
            port: url.port || 11434,
            path: url.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const protocol = url.protocol === 'https:' ? https : http;
        const req = protocol.request(options, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                try {
                    const response = JSON.parse(data);

                    if (response.error) {
                        reject(new Error(`Ollama API Error: ${response.error}`));
                        return;
                    }

                    if (!response.response) {
                        reject(new Error('Ollama returned empty response'));
                        return;
                    }

                    resolve(response.response);
                } catch (error) {
                    reject(new Error(`Failed to parse Ollama response: ${error.message}`));
                }
            });
        });

        req.on('error', (error) => {
            reject(new Error(`Ollama API request failed: ${error.message}`));
        });

        req.write(postData);
        req.end();
    });
}

/**
 * Analyze image for violence using Ollama LLaVA model
 */
async function analyzeViolenceWithOllama(filePath, fileName) {
    try {
        console.log(`🤖 Analyzing ${fileName} with Ollama (${OLLAMA_MODEL})...`);

        // Convert image to base64
        const imageBase64 = imageToBase64(filePath);

        // Create detailed prompt for violence detection
        const prompt = `You are an advanced AI violence detection system for smart city surveillance. Carefully analyze this image for any signs of violence, aggression, or threatening behavior.

CRITICAL ANALYSIS REQUIREMENTS:
1. Examine ALL visible people for signs of conflict or aggression
2. Look for physical contact, fighting stances, or defensive postures
3. Check for weapons, objects being used aggressively, or threatening gestures
4. Analyze facial expressions (anger, fear, distress, aggression)
5. Evaluate crowd behavior and bystander reactions
6. Classify threat level as: NONE, LOW, MEDIUM, or HIGH
7. Provide confidence score (0-100)

THREAT LEVEL CRITERIA (Be Specific):

**NONE** - Only if ALL these conditions are met:
- Completely peaceful, normal everyday activity
- No physical contact between people or only friendly contact
- Neutral or positive facial expressions
- Relaxed body language
- No raised hands, shouting, or aggressive gestures
Examples: people walking, talking calmly, shopping, standing in line

**LOW** - Look for these indicators:
- Verbal arguments or heated discussion
- Aggressive hand gestures or pointing
- Tense facial expressions or angry looks
- People facing each other in confrontational stance BUT no physical contact
- Minor tension or disagreement visible

**MEDIUM** - Look for these indicators:
- Active physical altercation or fighting
- Pushing, shoving, grabbing, or restraining
- People grappling with each other
- Visible physical contact that appears forceful or aggressive
- Multiple people involved in confrontation
- Defensive or combative body postures (arms raised in fighting stance)
- Crowd gathering around incident
- People being held back or separated

**HIGH** - Look for these indicators:
- Severe violent assault or beating
- Weapons visible (knives, guns, bats, etc.)
- Person on ground being attacked
- Blood or visible injuries
- Extreme aggressive actions
- Emergency situation requiring immediate intervention
- Multiple attackers on single victim

IMPORTANT DETECTION RULES:
- If you see people in physical contact AND either person appears to be in a fighting stance → Minimum MEDIUM threat
- If you see someone being pushed, hit, or restrained forcefully → MEDIUM or HIGH threat
- If you see ANY physical violence or fighting → Never classify as NONE
- Look closely at hand positions, body angles, and facial expressions
- Consider the context: sports are different from street violence

Respond in this EXACT JSON format (no other text):
{
  "threatLevel": "NONE|LOW|MEDIUM|HIGH",
  "confidence": <number 0-100>,
  "description": "<detailed summary of what you observe>",
  "observations": ["<specific observation 1>", "<specific observation 2>", "<specific observation 3>"],
  "cnnFeatures": ["Facial expressions: <describe>", "Body postures: <describe>", "Physical interactions: <describe>"],
  "rnnTemporal": ["Scene context: <describe>", "Action patterns: <describe>", "Threat assessment: <describe>"],
  "riskScore": <number 0-100>
}

Analyze the image now and respond ONLY with the JSON:`;

        // Call Ollama API
        const response = await callOllamaVision(imageBase64, prompt);

        // Parse the AI response
        const result = parseOllamaResponse(response, fileName);

        console.log(`  ✓ ${fileName}: ${result.threatLevel} threat (${result.confidence}% confidence)`);

        return result;

    } catch (error) {
        console.error(`  ✗ Error analyzing ${fileName}:`, error.message);

        // Fallback to previous simulation if Ollama fails
        return {
            threatLevel: 'none',
            confidence: 0,
            description: `Analysis failed: ${error.message}`,
            observations: ['Ollama API error - using fallback mode'],
            cnnFeatures: ['Error in processing'],
            rnnTemporal: ['Analysis unavailable'],
            riskScore: 0,
            error: error.message,
            usingFallback: true
        };
    }
}
// Note: I will only replace the parsing logic where the error is actually happening

/**
 * Parse Ollama's response and extract structured data
 */
function parseOllamaResponse(response, fileName) {
    // Safety check
    if (!response || typeof response !== 'string') {
        console.warn('  ⚠ Invalid response format from Ollama, treating as empty');
        return analyzeTextResponse(response || 'Error: No response from AI');
    }

    try {
        // Try to extract JSON from response
        const jsonMatch = response.match(/\{[\s\S]*\}/);

        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);

            return {
                threatLevel: (parsed.threatLevel || 'NONE').toLowerCase(),
                confidence: parseFloat(parsed.confidence) || 85,
                description: parsed.description || 'Analysis complete',
                observations: parsed.observations || [],
                cnnFeatures: parsed.cnnFeatures || ['AI visual analysis'],
                rnnTemporal: parsed.rnnTemporal || ['Temporal context analyzed'],
                riskScore: parseFloat(parsed.riskScore) || 0,
                rawResponse: response
            };
        } else {
            // If no JSON found, analyze the text response
            return analyzeTextResponse(response);
        }
    } catch (error) {
        console.warn(`  ⚠ Could not parse JSON, analyzing text response...`);
        return analyzeTextResponse(response);
    }
}

/**
 * Fallback: Analyze text response if JSON parsing fails
 */
function analyzeTextResponse(text) {
    // Safety check for undefined/null text
    const safeText = (text || '').toString();
    const lowerText = safeText.toLowerCase();

    // Determine threat level from keywords - more comprehensive
    let threatLevel = 'none';
    let confidence = 75;
    let riskScore = 0;

    // HIGH threat keywords
    const highKeywords = ['weapon', 'gun', 'knife', 'assault', 'beating', 'severe', 'blood', 'injured', 'emergency', 'critical'];
    const mediumKeywords = ['fight', 'fighting', 'physical', 'altercation', 'punching', 'hitting', 'kicking', 'grappling', 'restraining', 'shoving', 'pushing'];
    const lowKeywords = ['argument', 'arguing', 'tension', 'aggressive', 'confrontation', 'angry', 'heated', 'gesturing', 'yelling'];

    // Count keyword matches
    const highMatches = highKeywords.filter(keyword => lowerText.includes(keyword)).length;
    const mediumMatches = mediumKeywords.filter(keyword => lowerText.includes(keyword)).length;
    const lowMatches = lowKeywords.filter(keyword => lowerText.includes(keyword)).length;

    // Determine threat level based on keyword matches
    if (highMatches >= 1) {
        threatLevel = 'high';
        confidence = 85 + (highMatches * 3);
        riskScore = 75 + (highMatches * 5);
    } else if (mediumMatches >= 2 || lowerText.includes('medium threat')) {
        threatLevel = 'medium';
        confidence = 80 + (mediumMatches * 2);
        riskScore = 45 + (mediumMatches * 5);
    } else if (mediumMatches >= 1) {
        threatLevel = 'medium';
        confidence = 75 + (mediumMatches * 3);
        riskScore = 40 + (mediumMatches * 5);
    } else if (lowMatches >= 2) {
        threatLevel = 'low';
        confidence = 70 + (lowMatches * 2);
        riskScore = 20 + (lowMatches * 3);
    } else if (lowMatches >= 1) {
        threatLevel = 'low';
        confidence = 65 + (lowMatches * 3);
        riskScore = 15 + (lowMatches * 3);
    } else if (lowerText.includes('peaceful') || lowerText.includes('normal') || lowerText.includes('no violence')) {
        threatLevel = 'none';
        confidence = 90;
        riskScore = 5;
    } else {
        // Default to none if unclear
        threatLevel = 'none';
        confidence = 70;
        riskScore = 10;
    }

    // Cap values
    confidence = Math.min(confidence, 99);
    riskScore = Math.min(riskScore, 100);

    return {
        threatLevel: threatLevel,
        confidence: confidence,
        description: text.substring(0, 200),
        observations: extractObservations(text),
        cnnFeatures: ['Analyzed via Ollama AI (fallback text parsing)'],
        rnnTemporal: [`Context assessed - ${threatLevel} threat detected`],
        riskScore: riskScore,
        rawResponse: text
    };
}

/**
 * Extract key observations from AI response text
 */
function extractObservations(text) {
    // Try to find bullet points or numbered lists
    const bulletPoints = text.match(/[-•*]\s*([^\n]+)/g);
    if (bulletPoints && bulletPoints.length > 0) {
        return bulletPoints.slice(0, 5).map(point => point.replace(/^[-•*]\s*/, '').trim());
    }

    // Try to find sentences
    const sentences = text.split(/[.!?]\s+/).filter(s => s.length > 20 && s.length < 150);
    if (sentences.length > 0) {
        return sentences.slice(0, 3);
    }

    // Fallback to first 100 characters
    return [text.substring(0, 100).trim()];
}

/**
 * Check if Ollama service is available
 */
async function checkOllamaAvailability() {
    return new Promise((resolve) => {
        const url = new URL(`${OLLAMA_API_URL}/api/tags`);
        const options = {
            hostname: url.hostname,
            port: url.port || 11434,
            path: url.pathname,
            method: 'GET',
            timeout: 3000
        };

        const req = http.request(options, (res) => {
            if (res.statusCode === 200) {
                resolve(true);
            } else {
                resolve(false);
            }
        });

        req.on('error', () => {
            resolve(false);
        });

        req.on('timeout', () => {
            req.destroy();
            resolve(false);
        });

        req.end();
    });
}

/**
 * Get list of available Ollama models
 */
async function getAvailableModels() {
    return new Promise((resolve, reject) => {
        const url = new URL(`${OLLAMA_API_URL}/api/tags`);
        const options = {
            hostname: url.hostname,
            port: url.port || 11434,
            path: url.pathname,
            method: 'GET'
        };

        const req = http.request(options, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                try {
                    const response = JSON.parse(data);
                    resolve(response.models || []);
                } catch (error) {
                    reject(error);
                }
            });
        });

        req.on('error', reject);
        req.end();
    });
}

module.exports = {
    analyzeViolenceWithOllama,
    checkOllamaAvailability,
    getAvailableModels,
    OLLAMA_MODEL
};
