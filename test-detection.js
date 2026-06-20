#!/usr/bin/env node

/**
 * Quick test script to verify violence detection is working
 * Run this after Ollama installation completes
 */

const http = require('http');

console.log('🧪 Testing UrbanGuard Violence Detection System...\n');

// Test 1: Check if server is running
function testServerHealth() {
    return new Promise((resolve, reject) => {
        console.log('1️⃣  Checking server health...');

        const options = {
            hostname: 'localhost',
            port: 3001,
            path: '/api/health',
            method: 'GET'
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (res.statusCode === 200) {
                    console.log('   ✅ Server is running\n');
                    resolve(true);
                } else {
                    console.log('   ❌ Server returned error:', res.statusCode, '\n');
                    reject(new Error('Server not healthy'));
                }
            });
        });

        req.on('error', (err) => {
            console.log('   ❌ Server not accessible:', err.message);
            console.log('   💡 Run: npm start\n');
            reject(err);
        });

        req.end();
    });
}

// Test 2: Check Ollama status
function testOllamaStatus() {
    return new Promise((resolve) => {
        console.log('2️⃣  Checking Ollama AI status...');

        const options = {
            hostname: 'localhost',
            port: 3001,
            path: '/api/ollama/status',
            method: 'GET'
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const result = JSON.parse(data);
                    if (result.available) {
                        console.log('   ✅ Ollama AI is available');
                        console.log('   📦 Model:', result.currentModel);
                        console.log('   🔗 API URL:', result.apiUrl);
                        console.log('   📋 Available models:', result.availableModels.join(', '));
                        console.log('');
                        resolve(true);
                    } else {
                        console.log('   ⚠️  Ollama AI not available');
                        console.log('   📝 Message:', result.message || 'Unknown');
                        console.log('   🔄 System will use simulation mode');
                        console.log('');
                        resolve(false);
                    }
                } catch (err) {
                    console.log('   ❌ Error parsing response:', err.message, '\n');
                    resolve(false);
                }
            });
        });

        req.on('error', (err) => {
            console.log('   ❌ Cannot check Ollama status:', err.message, '\n');
            resolve(false);
        });

        req.end();
    });
}

// Run tests
async function runTests() {
    try {
        await testServerHealth();
        const ollamaAvailable = await testOllamaStatus();

        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('📊 TEST RESULTS SUMMARY');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('');
        console.log('Server Status:  ✅ Running');
        console.log('Ollama Status: ', ollamaAvailable ? '✅ Available (Real AI)' : '⚠️  Unavailable (Simulation Mode)');
        console.log('');

        if (ollamaAvailable) {
            console.log('🎉 SUCCESS! Your system is ready for REAL AI detection!');
            console.log('');
            console.log('📝 Next Steps:');
            console.log('   1. Open: http://localhost:3001');
            console.log('   2. Upload your violence image');
            console.log('   3. Click "Analyze for Violence"');
            console.log('   4. Look for the 🤖 "Ollama AI" badge in results');
            console.log('');
        } else {
            console.log('⚙️  System is running in SIMULATION mode');
            console.log('');
            console.log('📝 To enable Real AI:');
            console.log('   1. Complete Ollama installation');
            console.log('   2. Run: ollama pull llava');
            console.log('   3. Restart server: npm start');
            console.log('   4. Run this test again: node test-detection.js');
            console.log('');
        }

    } catch (err) {
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('❌ TEST FAILED');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('');
        console.log('Error:', err.message);
        console.log('');
        console.log('💡 Troubleshooting:');
        console.log('   • Make sure server is running: npm start');
        console.log('   • Check port 3001 is not in use');
        console.log('   • Review server logs for errors');
        console.log('');
        process.exit(1);
    }
}

runTests();
