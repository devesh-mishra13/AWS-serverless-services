/* ==========================================
   AWS SERVERLESS Session — SCRIPTS
   Animations, scroll effects, interactivity
   ========================================== */

// === Smooth Scrolling for anchor links ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// === Scroll-triggered animations ===
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.slide-up, .cards-grid, .services-grid').forEach(el => {
    observer.observe(el);
});

// === Active nav link based on current page ===
(function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
})();

// === Navbar background on scroll ===
const nav = document.querySelector('nav');
if (nav) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(15, 23, 42, 0.98)';
            nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            nav.style.background = 'rgba(15, 23, 42, 0.95)';
            nav.style.boxShadow = 'none';
        }
    });
}

// === Scroll progress indicator ===
(function createProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 70px;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #f97316, #ea580c);
        z-index: 999;
        transition: width 0.1s;
        width: 0%;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
})();

// === Keyboard navigation (arrow keys for scrolling between sections) ===
document.addEventListener('keydown', (e) => {
    const sections = document.querySelectorAll('section');
    if (sections.length === 0) return;

    const currentScroll = window.scrollY + window.innerHeight / 3;
    let currentIndex = 0;

    sections.forEach((section, index) => {
        if (section.offsetTop <= currentScroll) {
            currentIndex = index;
        }
    });

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        const next = Math.min(currentIndex + 1, sections.length - 1);
        sections[next].scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        const prev = Math.max(currentIndex - 1, 0);
        sections[prev].scrollIntoView({ behavior: 'smooth' });
    }
});

// === Copy code block on click ===
document.querySelectorAll('pre').forEach(pre => {
    pre.style.cursor = 'pointer';
    pre.setAttribute('title', 'Click to copy');

    pre.addEventListener('click', () => {
        const code = pre.querySelector('code');
        const text = code ? code.innerText : pre.innerText;

        navigator.clipboard.writeText(text).then(() => {
            const originalBorder = pre.style.borderColor;
            pre.style.borderColor = '#22c55e';

            const tooltip = document.createElement('div');
            tooltip.innerText = 'Copied!';
            tooltip.style.cssText = `
                position: absolute;
                top: 8px;
                right: 12px;
                background: #22c55e;
                color: #0f172a;
                padding: 4px 12px;
                border-radius: 6px;
                font-size: 0.78rem;
                font-weight: 600;
                z-index: 10;
                animation: fadeIn 0.3s;
            `;
            pre.style.position = 'relative';
            pre.appendChild(tooltip);

            setTimeout(() => {
                tooltip.remove();
                pre.style.borderColor = originalBorder;
            }, 1500);
        });
    });
});

// === Add hero particles effect ===
(function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
    `;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 10;

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(249, 115, 22, ${Math.random() * 0.3 + 0.05});
            border-radius: 50%;
            left: ${x}%;
            top: ${y}%;
            animation: floatParticle ${duration}s ${delay}s infinite ease-in-out;
        `;
        particlesContainer.appendChild(particle);
    }

    hero.insertBefore(particlesContainer, hero.firstChild);

    // Add particle animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
            25% { transform: translate(30px, -30px) scale(1.2); opacity: 0.6; }
            50% { transform: translate(-20px, -60px) scale(0.8); opacity: 0.3; }
            75% { transform: translate(40px, -30px) scale(1.1); opacity: 0.5; }
        }
    `;
    document.head.appendChild(style);
})();

// === Service section hover glow ===
document.querySelectorAll('.service-section').forEach(section => {
    section.addEventListener('mouseenter', () => {
        section.style.boxShadow = '0 0 40px rgba(249, 115, 22, 0.05)';
    });
    section.addEventListener('mouseleave', () => {
        section.style.boxShadow = 'none';
    });
});

// === Interactive Quiz ===
(function() {
    const quizData = [
        {
            question: "What is the maximum execution time for a single AWS Lambda invocation?",
            options: ["5 minutes", "10 minutes", "15 minutes", "60 minutes"],
            correct: 2,
            explanation: "Lambda functions can run for up to 15 minutes per invocation. For longer tasks, use Fargate or Step Functions."
        },
        {
            question: "Why should you initialize database connections OUTSIDE the Lambda handler function?",
            options: [
                "It's required by AWS — Lambda won't run otherwise",
                "They get reused across warm starts, making subsequent calls faster",
                "It makes the code easier to read",
                "It reduces memory usage"
            ],
            correct: 1,
            explanation: "Correct! Code outside the handler runs once and persists across warm starts. This avoids creating a new database connection on every invocation."
        },
        {
            question: "Which service acts as the 'front door' between users and your Lambda functions?",
            options: ["CloudWatch", "Cognito", "API Gateway", "SNS"],
            correct: 2,
            explanation: "API Gateway receives HTTP requests, authenticates users, validates input, and routes requests to the correct Lambda function."
        },
        {
            question: "What's the difference between SNS and SQS?",
            options: [
                "SNS is for databases, SQS is for compute",
                "SNS broadcasts to many receivers (push), SQS is a queue processed by one consumer (pull)",
                "They do the same thing",
                "SNS stores messages, SQS doesn't"
            ],
            correct: 1,
            explanation: "SNS is pub/sub — one message goes to many subscribers simultaneously. SQS is a queue — messages wait in line and are processed one at a time by consumers."
        },
        {
            question: "A Lambda function writes a file to S3, which triggers the SAME Lambda. What happens?",
            options: [
                "Nothing — Lambda detects the loop",
                "The function runs twice and stops",
                "An infinite loop — the function keeps triggering itself, potentially causing a huge bill",
                "S3 blocks the second trigger"
            ],
            correct: 2,
            explanation: "This is a classic recursion trap! The Lambda writes → triggers itself → writes again → triggers again → infinite loop. Always use separate source/destination buckets or enable recursive loop detection."
        },
        {
            question: "What does 'cold start' mean in Lambda?",
            options: [
                "When Lambda crashes due to memory limits",
                "The delay when AWS sets up a new container for the first invocation",
                "When the function returns an error",
                "When Lambda runs out of concurrency"
            ],
            correct: 1,
            explanation: "A cold start happens when Lambda needs to create a new container and load your code — adding 100ms to a few seconds of delay. Subsequent calls reuse the 'warm' container and are much faster."
        },
        {
            question: "You need a database for simple key-value lookups with single-digit millisecond speed. Which service?",
            options: ["Aurora Serverless", "DynamoDB", "S3", "QuickSight"],
            correct: 1,
            explanation: "DynamoDB is perfect for fast key-value lookups — it responds in under 10ms and scales automatically. Use Aurora when you need complex SQL queries with JOINs."
        },
        {
            question: "What's the recommended API Gateway type for most Lambda-backed APIs?",
            options: ["REST API", "HTTP API", "WebSocket API", "GraphQL API"],
            correct: 1,
            explanation: "HTTP API is recommended — it's up to 71% cheaper and faster than REST API. Use REST API only when you need caching, WAF, or API key management."
        }
    ];

    const quizCard = document.getElementById('quizCard');
    const quizResults = document.getElementById('quizResults');
    if (!quizCard) return; // Not on the quiz page

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
        const q = quizData[currentQuestion];
        answered = false;

        document.getElementById('quizQuestionCount').textContent = 
            `Question ${currentQuestion + 1} of ${quizData.length}`;
        document.getElementById('quizScore').textContent = `Score: ${score}`;
        document.getElementById('quizProgressBar').style.width = 
            `${((currentQuestion) / quizData.length) * 100}%`;

        document.getElementById('quizQuestion').textContent = q.question;

        const optionsEl = document.getElementById('quizOptions');
        const letters = ['A', 'B', 'C', 'D'];
        optionsEl.innerHTML = q.options.map((opt, i) => `
            <button class="quiz-option" data-index="${i}">
                <span class="option-letter">${letters[i]}</span>
                <span>${opt}</span>
            </button>
        `).join('');

        const feedback = document.getElementById('quizFeedback');
        feedback.className = 'quiz-feedback';
        feedback.style.display = 'none';
        document.getElementById('quizNextBtn').style.display = 'none';

        // Add click listeners
        optionsEl.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.index)));
        });
    }

    function handleAnswer(selectedIndex) {
        if (answered) return;
        answered = true;

        const q = quizData[currentQuestion];
        const isCorrect = selectedIndex === q.correct;
        if (isCorrect) score++;

        // Update score display
        document.getElementById('quizScore').textContent = `Score: ${score}`;

        // Mark options
        const options = document.querySelectorAll('.quiz-option');
        options.forEach((opt, i) => {
            opt.classList.add('disabled');
            if (i === q.correct) {
                opt.classList.add('correct');
            } else if (i === selectedIndex && !isCorrect) {
                opt.classList.add('wrong');
            }
        });

        // Show feedback
        const feedback = document.getElementById('quizFeedback');
        feedback.className = `quiz-feedback show ${isCorrect ? 'correct' : 'wrong'}`;
        feedback.innerHTML = `<strong>${isCorrect ? '&#9989; Correct!' : '&#10060; Not quite.'}</strong> ${q.explanation}`;

        // Show next button
        const nextBtn = document.getElementById('quizNextBtn');
        nextBtn.style.display = 'inline-block';
        nextBtn.textContent = currentQuestion < quizData.length - 1 ? 'Next Question →' : 'See Results →';
    }

    function showResults() {
        quizCard.style.display = 'none';
        document.querySelector('.quiz-score-header').style.display = 'none';
        quizResults.style.display = 'block';

        document.getElementById('quizProgressBar').style.width = '100%';

        const pct = Math.round((score / quizData.length) * 100);
        document.getElementById('quizResultsScore').textContent = `${score} / ${quizData.length}`;

        let icon, title, message;
        if (pct >= 80) {
            icon = '🏆';
            title = 'Excellent!';
            message = 'You really know your serverless! Ready to build production apps.';
        } else if (pct >= 50) {
            icon = '👍';
            title = 'Good job!';
            message = 'Solid foundation — review the services page to fill the gaps.';
        } else {
            icon = '📚';
            title = 'Keep learning!';
            message = 'No worries — revisit the Services and Architecture pages to strengthen your knowledge.';
        }

        document.getElementById('quizResultsIcon').textContent = icon;
        document.getElementById('quizResultsTitle').textContent = title;
        document.getElementById('quizResultsMessage').textContent = message;
    }

    // Event: Next button
    document.getElementById('quizNextBtn').addEventListener('click', () => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            renderQuestion();
        } else {
            showResults();
        }
    });

    // Event: Restart button
    document.getElementById('quizRestartBtn').addEventListener('click', () => {
        currentQuestion = 0;
        score = 0;
        quizCard.style.display = 'block';
        document.querySelector('.quiz-score-header').style.display = 'flex';
        quizResults.style.display = 'none';
        renderQuestion();
    });

    // Keyboard support: A/B/C/D and Enter for next
    document.addEventListener('keydown', (e) => {
        if (!document.getElementById('quizCard') || quizResults.style.display !== 'none') return;
        const keyMap = { 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
        const key = e.key.toLowerCase();
        if (key in keyMap && !answered) {
            handleAnswer(keyMap[key]);
        } else if ((key === 'enter' || key === 'arrowright') && answered) {
            document.getElementById('quizNextBtn').click();
        }
    });

    // Start the quiz
    renderQuestion();
})();