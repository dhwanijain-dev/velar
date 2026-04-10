export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-bg-text">SSB</div>

            <div className="hero-content">
                <div className="hero-badge">AI-Powered SSB Preparation</div>
                <h1>
                    Forge Your<span>Officer Profile</span>
                </h1>
                <p className="hero-desc">
                    The most advanced OLQ assessment platform built for SSB aspirants.
                    Evaluate all 15 Officer Like Qualities through adaptive situational
                    scenarios and SRT-style responses — with real AI feedback.
                </p>

                <div className="hero-actions">
                    <a href="#" className="btn-primary">
                        Start Free Assessment
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path
                                d="M3 8H13M9 4L13 8L9 12"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                            />
                        </svg>
                    </a>
                    <a href="#how" className="btn-secondary">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <circle
                                cx="7"
                                cy="7"
                                r="6"
                                stroke="currentColor"
                                strokeWidth="1.2"
                            />
                            <path
                                d="M5.5 5.5C5.5 4.67 6.17 4 7 4C7.83 4 8.5 4.67 8.5 5.5C8.5 6.5 7 7 7 8M7 10V10.5"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                            />
                        </svg>
                        How it works
                    </a>
                </div>

                <div className="hero-stats">
                    <div className="stat-item">
                        <div className="stat-num">15</div>
                        <div className="stat-label">OLQs Assessed</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-num">20+</div>
                        <div className="stat-label">Scenarios per test</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-num">AI</div>
                        <div className="stat-label">Powered feedback</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-num">Free</div>
                        <div className="stat-label">To get started</div>
                    </div>
                </div>
            </div>

            {/* Decorative panel */}
            <div className="hero-corner">
                <div className="corner-content">
                    <div className="corner-olq-list">
                        <div className="corner-olq-item">Effective Intelligence</div>
                        <div className="corner-olq-item">Reasoning Ability</div>
                        <div className="corner-olq-item">Social Adaptability</div>
                        <div className="corner-olq-item">Initiative &amp; Self Confidence</div>
                        <div className="corner-olq-item">Stamina &amp; Determination</div>
                        <div className="corner-olq-item">Courage &amp; Liveliness</div>
                        <div className="corner-olq-item">Dominating Quality</div>
                    </div>
                    <div className="corner-score-preview">
                        <div className="corner-score-num">78%</div>
                        <div className="corner-score-label">Sample OLQ Score</div>
                    </div>
                </div>
            </div>

            <div className="scroll-indicator">
                <div className="scroll-line"></div>
                Scroll to explore
            </div>
        </section>
    );
}
