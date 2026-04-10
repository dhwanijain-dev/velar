import ScrollReveal from "./ScrollReveal";

export default function HowItWorks() {
    return (
        <section className="how-section" id="how">
            <ScrollReveal>
                <div className="how-header">
                    <div className="section-label">Process</div>
                    <h2>
                        Four Steps to Your
                        <br />
                        SSB-Ready Profile
                    </h2>
                    <p>
                        Designed around how actual SSB assessors evaluate candidates — not
                        generic personality tests.
                    </p>
                </div>
            </ScrollReveal>
            <ScrollReveal>
                <div className="steps-grid">
                    <div className="step">
                        <div className="step-num">01</div>
                        <div className="step-icon">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <rect
                                    x="3"
                                    y="3"
                                    width="14"
                                    height="14"
                                    rx="1"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                />
                                <path
                                    d="M7 10H13M10 7V13"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                        <h3>Take the Assessment</h3>
                        <p>
                            20 adaptive questions combining situational MCQs and open-ended
                            SRT-style scenarios — designed to reveal your natural officer
                            traits.
                        </p>
                    </div>
                    <div className="step">
                        <div className="step-num">02</div>
                        <div className="step-icon">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <circle
                                    cx="10"
                                    cy="10"
                                    r="7"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                />
                                <path
                                    d="M10 6V10L13 12"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                        <h3>AI Analyses Your Responses</h3>
                        <p>
                            Your SRT answers and situational choices are processed by Claude AI
                            — the same logic trained on thousands of SSB-relevant scenarios.
                        </p>
                    </div>
                    <div className="step">
                        <div className="step-num">03</div>
                        <div className="step-icon">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path
                                    d="M4 14L8 10L11 13L16 7"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        <h3>Get Your OLQ Profile</h3>
                        <p>
                            See scores across all 15 OLQ dimensions — understand where you
                            excel and where you need focused development before your SSB
                            interview.
                        </p>
                    </div>
                    <div className="step">
                        <div className="step-num">04</div>
                        <div className="step-icon">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path
                                    d="M10 3L12.5 8H17L13.5 11L14.5 16L10 13L5.5 16L6.5 11L3 8H7.5L10 3Z"
                                    stroke="#c9a84c"
                                    strokeWidth="1.2"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        <h3>Improve and Repeat</h3>
                        <p>
                            Use your personalised AI assessment report to target weak OLQs,
                            retake the test, and track your progress toward SSB success.
                        </p>
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}
