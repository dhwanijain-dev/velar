import ScrollReveal from "./ScrollReveal";

export default function CtaSection() {
    return (
        <section className="cta-section">
            <ScrollReveal>
                <div className="section-label">Get Started</div>
                <h2>
                    Know Where You
                    <br />
                    Stand. <span>Start Now.</span>
                </h2>
                <p>
                    Free to take. No registration required. Get your complete OLQ profile
                    with AI feedback in under 15 minutes.
                </p>
                <a href="#" className="btn-primary">
                    Begin Your Assessment
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path
                            d="M3 8H13M9 4L13 8L9 12"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />
                    </svg>
                </a>
            </ScrollReveal>
        </section>
    );
}
