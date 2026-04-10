import ScrollReveal from "./ScrollReveal";

export default function Features() {
    return (
        <section className="features-section" id="features">
            <ScrollReveal>
                <div className="section-label">Platform</div>
                <h2 className="features-heading">
                    Built for Serious
                    <br />
                    SSB Aspirants
                </h2>
            </ScrollReveal>
            <ScrollReveal>
                <div className="features-grid">
                    <div className="feature-card featured">
                        <div className="feature-tag">Core Feature</div>
                        <div className="feature-icon">
                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                                <path
                                    d="M11 3C11 3 5 7 5 12C5 15.3 7.7 18 11 18C14.3 18 17 15.3 17 12C17 7 11 3 11 3Z"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M11 12C11 10 9 8 9 8C9 8 11 9 11 12Z"
                                    fill="#c9a84c"
                                />
                            </svg>
                        </div>
                        <h3>AI-Powered OLQ Analysis</h3>
                        <p>
                            Your open-ended responses are evaluated by Claude AI — giving you
                            nuanced, SSB-aligned feedback that goes far beyond multiple choice
                            scoring. Each SRT response gets genuine qualitative analysis.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                                <rect
                                    x="4"
                                    y="4"
                                    width="14"
                                    height="14"
                                    rx="1"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                />
                                <path
                                    d="M8 11L10 13L14 9"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                        <h3>Situational + SRT Format</h3>
                        <p>
                            A hybrid approach — situational MCQs test your decision-making
                            speed, while SRT-style open responses reveal your deeper thought
                            patterns. Exactly like the actual SSB process.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                                <circle
                                    cx="11"
                                    cy="11"
                                    r="7"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                />
                                <path
                                    d="M11 7V11L14 13"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                        <h3>15-Minute Assessment</h3>
                        <p>
                            Designed to respect your time. 20 carefully crafted questions that
                            cover all 15 OLQs thoroughly — without unnecessary padding or
                            repetition. Quality over quantity.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                                <path
                                    d="M4 17L8 13L11 16L18 8"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <circle cx="18" cy="8" r="2" stroke="#c9a84c" strokeWidth="1.2" />
                            </svg>
                        </div>
                        <h3>Dimension-by-Dimension Breakdown</h3>
                        <p>
                            Visual score breakdown across all 15 OLQs — so you know exactly
                            which qualities to double down on and which ones need work before
                            your actual SSB interview.
                        </p>
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}
