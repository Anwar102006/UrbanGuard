// ============================================
// UrbanGuard - Violence Detection Application
// ============================================

// State Management
const state = {
    uploadedFiles: [],
    analyzing: false,
    results: []
};

// DOM Elements
const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const uploadPreview = document.getElementById('uploadPreview');
const analyzeBtn = document.getElementById('analyzeBtn');
const resultsArea = document.getElementById('resultsArea');

// ============================================
// Navigation & Scroll Effects
// ============================================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Active nav link on scroll
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// File Upload Functionality
// ============================================

// Drag and Drop Events
uploadBox.addEventListener('click', (e) => {
    if (e.target.closest('.preview-remove')) return;
    fileInput.click();
});

uploadBox.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadBox.classList.add('dragover');
});

uploadBox.addEventListener('dragleave', () => {
    uploadBox.classList.remove('dragover');
});

uploadBox.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadBox.classList.remove('dragover');

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
});

fileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
});

function handleFiles(files) {
    const validFiles = files.filter(file => {
        const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'video/mp4', 'video/avi'];
        const maxSize = 50 * 1024 * 1024; // 50MB

        if (!validTypes.includes(file.type)) {
            showNotification('Invalid file type. Please upload JPG, PNG, MP4, or AVI files.', 'error');
            return false;
        }

        if (file.size > maxSize) {
            showNotification('File too large. Maximum size is 50MB.', 'error');
            return false;
        }

        return true;
    });

    if (validFiles.length > 0) {
        state.uploadedFiles.push(...validFiles);
        updatePreview();
        analyzeBtn.disabled = false;
    }
}

function updatePreview() {
    const uploadContent = document.querySelector('.upload-content');

    if (state.uploadedFiles.length > 0) {
        uploadContent.style.display = 'none';
        uploadPreview.style.display = 'grid';
        uploadPreview.innerHTML = '';

        state.uploadedFiles.forEach((file, index) => {
            const previewItem = document.createElement('div');
            previewItem.className = 'preview-item';

            const removeBtn = document.createElement('button');
            removeBtn.className = 'preview-remove';
            removeBtn.innerHTML = '×';
            removeBtn.onclick = (e) => {
                e.stopPropagation();
                removeFile(index);
            };

            previewItem.appendChild(removeBtn);

            if (file.type.startsWith('image/')) {
                const img = document.createElement('img');
                img.src = URL.createObjectURL(file);
                previewItem.appendChild(img);
            } else if (file.type.startsWith('video/')) {
                const video = document.createElement('video');
                video.src = URL.createObjectURL(file);
                video.muted = true;
                previewItem.appendChild(video);
            }

            uploadPreview.appendChild(previewItem);
        });
    } else {
        uploadContent.style.display = 'block';
        uploadPreview.style.display = 'none';
        analyzeBtn.disabled = true;
    }
}

function removeFile(index) {
    state.uploadedFiles.splice(index, 1);
    updatePreview();
}

// ============================================
// Violence Detection Analysis
// ============================================

analyzeBtn.addEventListener('click', async () => {
    if (state.analyzing || state.uploadedFiles.length === 0) return;

    state.analyzing = true;
    analyzeBtn.classList.add('analyzing');
    analyzeBtn.querySelector('span').textContent = 'Analyzing...';

    // Show loading in results area
    resultsArea.innerHTML = `
        <div class="results-placeholder">
            <div class="loading-spinner"></div>
            <h3>Analyzing Files...</h3>
            <p>Using CNN and RNN deep learning models</p>
        </div>
    `;

    // Add loading spinner style
    addLoadingSpinnerStyle();

    // Simulate AI analysis (in production, this would call your backend API)
    await analyzeFiles();

    state.analyzing = false;
    analyzeBtn.classList.remove('analyzing');
    analyzeBtn.querySelector('span').textContent = 'Analyze for Violence';
});

async function analyzeFiles() {
    try {
        // Create FormData for file upload
        const formData = new FormData();
        state.uploadedFiles.forEach(file => {
            formData.append('files', file);
        });

        // Call backend API - use dynamic URL based on current location
        const apiUrl = `${window.location.protocol}//${window.location.hostname}:3001/api/analyze`;
        const response = await fetch(apiUrl, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.error || 'Analysis failed');
        }

        // Map backend results to frontend format
        const results = data.results.map(result => ({
            file: state.uploadedFiles.find(f => result.filePath.includes(f.name.split('.')[0])) || state.uploadedFiles[0],
            threatLevel: result.threatLevel,
            confidence: result.confidence.toFixed(1),
            description: result.description,
            timestamp: new Date().toLocaleString(),
            detectionDetails: result.details || [],
            aiInsights: result.aiInsights,
            usingOllama: result.metadata?.usingOllama || false
        }));

        state.results = results;
        displayResults(results);

        // Show notification with detection method
        const method = data.usingOllama ? '🤖 Ollama AI' : '🎲 Simulation Mode';
        showNotification(`✅ Analysis complete using ${method}! Processed ${results.length} file(s).`, 'success');

    } catch (error) {
        console.error('Analysis error:', error);
        showNotification(`❌ Error: ${error.message}. Please ensure the server is running on port 3001.`, 'error');

        // Reset UI
        resultsArea.innerHTML = `
            <div class="results-placeholder">
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                    <circle cx="60" cy="60" r="50" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 4" />
                    <path d="M40 40L80 80M80 40L40 80" stroke="#ef4444" stroke-width="4" />
                </svg>
                <h3>Analysis Failed</h3>
                <p>${error.message}</p>
                <button class="btn-primary" onclick="location.reload()">Retry</button>
            </div>
        `;
    }
}

function generateDetectionDetails(level) {
    const details = {
        none: [
            'Normal pedestrian activity',
            'Calm crowd behavior',
            'Standard traffic patterns'
        ],
        low: [
            'Raised voices detected',
            'Aggressive gesturing',
            'Minor physical contact'
        ],
        medium: [
            'Physical altercation in progress',
            'Crowd agitation detected',
            'Threatening behavior observed'
        ],
        high: [
            'Active physical violence',
            'Weapon potentially detected',
            'Multiple individuals involved',
            'Emergency response recommended'
        ]
    };

    return details[level] || details.none;
}

function displayResults(results) {
    resultsArea.innerHTML = '<div class="results-content"></div>';
    const resultsContent = resultsArea.querySelector('.results-content');

    results.forEach((result, index) => {
        const resultCard = document.createElement('div');
        resultCard.className = 'result-card';
        resultCard.style.opacity = '0';
        resultCard.style.transform = 'translateY(20px)';

        const imgSrc = URL.createObjectURL(result.file);
        const threatClass = result.threatLevel;
        const threatText = result.threatLevel.charAt(0).toUpperCase() + result.threatLevel.slice(1);

        // Detection method badge
        const detectionBadge = result.usingOllama
            ? '<span style="display: inline-block; padding: 4px 12px; background: linear-gradient(135deg, #10b981 0%, #3b82f6 100%); border-radius: 12px; font-size: 0.75rem; font-weight: 600; margin-left: 8px;">🤖 Ollama AI</span>'
            : '<span style="display: inline-block; padding: 4px 12px; background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%); border-radius: 12px; font-size: 0.75rem; font-weight: 600; margin-left: 8px;">🎲 Simulation</span>';

        resultCard.innerHTML = `
            <div class="result-header">
                <div>
                    <h4>${result.file.name} ${detectionBadge}</h4>
                    <p style="color: var(--gray-500); font-size: 0.875rem;">${result.timestamp}</p>
                </div>
                <span class="threat-level ${threatClass}">${threatText} Risk</span>
            </div>
            ${result.file.type.startsWith('image/')
                ? `<img src="${imgSrc}" alt="Analysis" class="result-image">`
                : `<video src="${imgSrc}" class="result-image" controls></video>`
            }
            <div class="confidence-bar">
                <div class="confidence-label">
                    <span>Confidence Level</span>
                    <span><strong>${result.confidence}%</strong></span>
                </div>
                <div class="confidence-progress">
                    <div class="confidence-fill" style="width: 0%"></div>
                </div>
            </div>
            <div class="result-description">
                <h5 style="margin-bottom: var(--space-2);">Detection Summary</h5>
                <p style="color: var(--gray-300); margin-bottom: var(--space-4);">${result.description}</p>
                <h5 style="margin-bottom: var(--space-2);">Details</h5>
                <ul style="color: var(--gray-400); list-style-position: inside;">
                    ${result.detectionDetails.map(detail => `<li>${detail}</li>`).join('')}
                </ul>
                ${result.usingOllama && result.aiInsights ? `
                    <h5 style="margin-top: var(--space-4); margin-bottom: var(--space-2);">AI Insights</h5>
                    <div style="background: rgba(99, 102, 241, 0.1); padding: var(--space-3); border-radius: 8px; border-left: 3px solid #6366f1;">
                        <p style="color: var(--gray-400); font-size: 0.875rem; margin-bottom: var(--space-2);">
                            <strong>CNN Features:</strong><br>
                            ${result.aiInsights.cnnFeatures?.join(', ') || 'N/A'}
                        </p>
                        <p style="color: var(--gray-400); font-size: 0.875rem;">
                            <strong>Risk Score:</strong> ${result.aiInsights.riskScore?.toFixed(1) || '0'}/100
                        </p>
                    </div>
                ` : ''}
            </div>
        `;

        resultsContent.appendChild(resultCard);

        // Animate in
        setTimeout(() => {
            resultCard.style.transition = 'all 0.5s ease-out';
            resultCard.style.opacity = '1';
            resultCard.style.transform = 'translateY(0)';

            // Animate confidence bar
            const confidenceFill = resultCard.querySelector('.confidence-fill');
            setTimeout(() => {
                confidenceFill.style.width = `${result.confidence}%`;
            }, 100);
        }, index * 200);
    });
}

// ============================================
// Notifications
// ============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 12px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease-out;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        max-width: 400px;
    `;

    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)';
    }

    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// ============================================
// Chart Rendering (Simple visualization)
// ============================================

function renderTrendChart() {
    const chartContainer = document.getElementById('trendChart');
    if (!chartContainer) return;

    // Generate sample data for the last 7 days
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const scans = [156, 189, 167, 201, 178, 194, 162];
    const threats = [3, 5, 2, 8, 4, 6, 3];

    const maxValue = Math.max(...scans);

    let chartHTML = '<div style="display: flex; align-items: flex-end; justify-content: space-around; height: 250px; gap: 12px;">';

    days.forEach((day, index) => {
        const scanHeight = (scans[index] / maxValue) * 100;
        const threatHeight = (threats[index] / Math.max(...threats)) * 100;

        chartHTML += `
            <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px;">
                <div style="width: 100%; display: flex; gap: 4px; align-items: flex-end; justify-content: center;">
                    <div style="
                        width: 40%;
                        height: ${scanHeight * 2}px;
                        background: linear-gradient(to top, #3b82f6, #60a5fa);
                        border-radius: 4px 4px 0 0;
                        transition: height 0.5s ease-out;
                    " class="chart-bar"></div>
                    <div style="
                        width: 40%;
                        height: ${threatHeight * 2}px;
                        background: linear-gradient(to top, #ef4444, #f87171);
                        border-radius: 4px 4px 0 0;
                        transition: height 0.5s ease-out;
                    " class="chart-bar"></div>
                </div>
                <span style="font-size: 0.75rem; color: var(--gray-500); font-weight: 600;">${day}</span>
            </div>
        `;
    });

    chartHTML += '</div>';
    chartContainer.innerHTML = chartHTML;

    // Animate bars
    setTimeout(() => {
        document.querySelectorAll('.chart-bar').forEach(bar => {
            bar.style.opacity = '1';
        });
    }, 100);
}

// ============================================
// Loading Spinner Style
// ============================================

function addLoadingSpinnerStyle() {
    if (document.getElementById('spinner-style')) return;

    const style = document.createElement('style');
    style.id = 'spinner-style';
    style.textContent = `
        .loading-spinner {
            width: 80px;
            height: 80px;
            margin: 0 auto 24px;
            border: 4px solid rgba(99, 102, 241, 0.1);
            border-top: 4px solid #6366f1;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// Image Generation Placeholders
// ============================================

function generatePlaceholderImages() {
    // Generate hero image
    const heroImage = document.getElementById('hero-image');
    if (heroImage && heroImage.src.includes('placeholder')) {
        // We'll generate this using the generate_image tool
        heroImage.style.background = 'linear-gradient(135deg, #1f2937 0%, #111827 100%)';
        heroImage.style.aspectRatio = '16/9';
    }

    // Generate research image
    const researchImage = document.getElementById('research-image');
    if (researchImage && researchImage.src.includes('placeholder')) {
        researchImage.src = 'WhatsApp Image 2026-02-12 at 11.51.24 AM.jpeg';
    }
}

// ============================================
// Real-time Dashboard Updates
// ============================================

function updateDashboardMetrics() {
    // Simulate real-time metric updates
    const metrics = document.querySelectorAll('.metric-value');
    metrics.forEach(metric => {
        const currentValue = parseInt(metric.textContent) || 0;
        const change = Math.floor(Math.random() * 5) - 2; // Random change between -2 and +2
        const newValue = Math.max(0, currentValue + change);

        if (change !== 0) {
            metric.style.transition = 'transform 0.3s ease-out';
            metric.style.transform = 'scale(1.1)';
            setTimeout(() => {
                metric.textContent = newValue;
                metric.style.transform = 'scale(1)';
            }, 150);
        }
    });
}

// ============================================
// Intersection Observer for Animations
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements on page load
document.addEventListener('DOMContentLoaded', () => {
    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe dashboard cards
    document.querySelectorAll('.dashboard-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        observer.observe(card);
    });

    // Initialize chart
    renderTrendChart();

    // Generate placeholder images
    generatePlaceholderImages();

    // Update dashboard metrics periodically (every 10 seconds)
    setInterval(updateDashboardMetrics, 10000);
});

// ============================================
// CTA Buttons
// ============================================

document.querySelector('.nav-cta')?.addEventListener('click', () => {
    scrollToSection('detection');
});

// ============================================
// Utility Functions
// ============================================

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Check if file is video
function isVideo(file) {
    return file.type.startsWith('video/');
}

// Check if file is image
function isImage(file) {
    return file.type.startsWith('image/');
}

console.log('🛡️ UrbanGuard AI Violence Detection System Initialized');
console.log('📊 Ready to analyze images and videos for violence detection');
