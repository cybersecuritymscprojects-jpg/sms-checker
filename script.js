/**
 * GuardAI Logic Engine
 * Advanced Heuristic Analysis & Safety Assessment
 */

class ScamDetector {
    constructor() {
        // Red Flag Categories with weightage
        this.weights = {
            urgency: 30,    // High pressure (Act now!)
            financial: 25,  // Money/Lottery/Bank
            credential: 35, // OTP/Password/KYC
            generic: 10     // Congratulations/Click here
        };

        this.flagLibrary = {
            urgency: ['urgent', 'immediately', 'expires', 'last chance', 'suspended', 'blocked'],
            financial: ['lottery', 'won', 'cash', 'prize', 'claim', 'inheritance', 'tax', 'refund'],
            credential: ['otp', 'password', 'verify', 'kyc', 'login', 'account', 'security code', 'aadhaar'],
            generic: ['congratulations', 'click here', 'surprise', 'winner', 'free gift']
        };
    }

    analyze(text) {
        const input = text.toLowerCase();
        let score = 0;
        let detectedFlags = [];

        // Iterate through categories and calculate weighted score
        for (const [category, keywords] of Object.entries(this.flagLibrary)) {
            keywords.forEach(word => {
                if (input.includes(word)) {
                    // Logic: Add weight if found, but cap per category to avoid 200% scores
                    score += this.weights[category] / 2; 
                    if (!detectedFlags.includes(word)) detectedFlags.push(word);
                }
            });
        }

        // Final Score capped at 100
        return {
            finalScore: Math.min(Math.round(score), 100),
            flags: detectedFlags
        };
    }
}

// --- Initialize Components ---
const detector = new ScamDetector();
const app = {
    // Navigation Toggle
    initNav: () => {
        const navItems = document.querySelectorAll('.nav-item');
        const modules = document.querySelectorAll('.content-module');

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navItems.forEach(i => i.classList.remove('active'));
                modules.forEach(m => m.classList.remove('active'));
                
                item.classList.add('active');
                document.getElementById(item.dataset.module).classList.add('active');
            });
        });
    },

    // Message Analyzer Logic
    initAnalyzer: () => {
        const btn = document.getElementById('analyze-btn');
        const input = document.getElementById('message-input');
        const resultDiv = document.getElementById('analysis-result');
        const riskBar = document.getElementById('risk-bar');
        const riskVal = document.getElementById('risk-value');
        const statusText = document.getElementById('status-text');
        const flagList = document.getElementById('flag-list');
        const alertBox = document.getElementById('alert-system');

        btn.addEventListener('click', () => {
            const text = input.value.trim();
            if (text.length < 5) return alert("Please enter a valid message.");

            const analysis = detector.analyze(text);
            
            // UI Updates
            resultDiv.classList.remove('hidden');
            riskBar.style.width = `${analysis.finalScore}%`;
            riskVal.innerText = `${analysis.finalScore}%`;
            
            // Clear previous flags
            flagList.innerHTML = '';
            analysis.flags.forEach(flag => {
                const li = document.createElement('li');
                li.innerText = flag;
                flagList.appendChild(li);
            });

            // Dynamic Alert & Theming
            if (analysis.finalScore >= 70) {
                riskBar.style.backgroundColor = "#ef4444";
                statusText.innerText = "CRITICAL RISK";
                statusText.style.color = "#ef4444";
                alertBox.innerHTML = `⚠️ <strong>High Probability of Scam:</strong> This message uses high-pressure tactics and requests sensitive info. <strong>DO NOT CLICK ANY LINKS.</strong>`;
                alertBox.className = "alert-container danger-alert";
            } else if (analysis.finalScore >= 30) {
                riskBar.style.backgroundColor = "#facc15";
                statusText.innerText = "SUSPICIOUS";
                statusText.style.color = "#facc15";
                alertBox.innerHTML = `⚠️ <strong>Warning:</strong> Some elements of this message are commonly found in spam or marketing frauds.`;
                alertBox.className = "alert-container warning-alert";
            } else {
                riskBar.style.backgroundColor = "#22c55e";
                statusText.innerText = "LIKELY SAFE";
                statusText.style.color = "#22c55e";
                alertBox.innerHTML = `✅ <strong>Clear:</strong> No major phishing indicators detected. However, always verify the sender.`;
                alertBox.className = "alert-container safe-alert";
            }
        });
    },

    // Cyber Safety Quiz Logic
    initQuiz: () => {
        const questions = [
            { q: "Do you use the same password for multiple accounts?", weight: 20 },
            { q: "Do you click links in SMS from unknown senders?", weight: 25 },
            { q: "Is Two-Factor Authentication (2FA) enabled on your Email?", weight: -25 }, // Negative weight reduces risk
            { q: "Do you share your OTP with 'Bank Officials' over calls?", weight: 30 }
        ];

        const container = document.getElementById('quiz-step-container');
        questions.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'form-group quiz-item';
            div.innerHTML = `
                <p style="margin-bottom:10px">${index + 1}. ${item.q}</p>
                <button class="btn-secondary quiz-opt" data-weight="${item.weight}">Yes</button>
                <button class="btn-secondary quiz-opt" data-weight="0">No</button>
                <hr style="margin:15px 0; opacity:0.1">
            `;
            container.appendChild(div);
        });

        // Simple Score Calculation Logic
        let totalRisk = 50; // Base risk
        document.querySelectorAll('.quiz-opt').forEach(btn => {
            btn.addEventListener('click', function() {
                // Visual feedback for selection
                this.parentElement.querySelectorAll('.quiz-opt').forEach(b => b.style.borderColor = '');
                this.style.borderColor = 'var(--accent)';
                
                const weight = parseInt(this.dataset.weight);
                totalRisk += weight;
                
                // Final Score Update Logic
                const finalBtn = document.getElementById('submit-quiz');
                finalBtn.classList.remove('hidden');
                finalBtn.onclick = () => {
                    const score = Math.max(0, Math.min(100, 100 - totalRisk));
                    document.getElementById('quiz-step-container').classList.add('hidden');
                    document.getElementById('quiz-completion').classList.remove('hidden');
                    document.getElementById('final-safety-score').innerText = `${score}%`;
                    finalBtn.classList.add('hidden');
                };
            });
        });
    }
};

// Start the Application
app.initNav();
app.initAnalyzer();
app.initQuiz();