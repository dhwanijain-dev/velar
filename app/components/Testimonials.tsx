import ScrollReveal from "./ScrollReveal";

const testimonials = [
    {
        quote:
            "OLQ Forge gave me my first honest look at where I actually stood. The AI feedback on my SRT responses was sharper than any coaching centre I attended.",
        initials: "RK",
        name: "Rajat Khanna",
        rank: "Recommended — 14 SSB, Allahabad",
    },
    {
        quote:
            "I was scoring low on Dominating Quality and had no idea. After two weeks of targeted practice using my OLQ breakdown, I saw a visible shift in my GTO performance.",
        initials: "PS",
        name: "Priya Sharma",
        rank: "Recommended — 12 SSB, Bangalore",
    },
    {
        quote:
            "The situational questions are genuinely hard — not the usual generic stuff. They made me think the way the actual SSB task scenarios do. Great preparation tool.",
        initials: "AV",
        name: "Arjun Verma",
        rank: "Recommended — 21 SSB, Bhopal",
    },
];

export default function Testimonials() {
    return (
        <section className="testimonials-section" id="testimonials">
            <ScrollReveal>
                <div className="section-label">Success Stories</div>
                <h2>
                    From Aspirants Who
                    <br />
                    Made It Through
                </h2>
            </ScrollReveal>
            <ScrollReveal>
                <div className="testimonials-grid">
                    {testimonials.map((t) => (
                        <div className="testimonial" key={t.initials}>
                            <div className="testimonial-quote">{t.quote}</div>
                            <div className="testimonial-author">
                                <div className="author-avatar">{t.initials}</div>
                                <div>
                                    <div className="author-name">{t.name}</div>
                                    <div className="author-rank">{t.rank}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollReveal>
        </section>
    );
}
