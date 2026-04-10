import ScrollReveal from "./ScrollReveal";

const olqs = [
    { num: "01", name: "Effective Intelligence", desc: "Practical problem-solving ability" },
    { num: "02", name: "Reasoning Ability", desc: "Logical and analytical thinking" },
    { num: "03", name: "Organising Ability", desc: "Planning and resource management" },
    { num: "04", name: "Power of Expression", desc: "Clear and confident communication" },
    { num: "05", name: "Social Adaptability", desc: "Flexibility in diverse environments" },
    { num: "06", name: "Sense of Responsibility", desc: "Ownership and accountability" },
    { num: "07", name: "Cooperation", desc: "Team-first approach and synergy" },
    { num: "08", name: "Initiative", desc: "Proactive and self-starting nature" },
    { num: "09", name: "Self Confidence", desc: "Belief in one's own judgement" },
    { num: "10", name: "Speed of Decision", desc: "Quick and sound decision-making" },
    { num: "11", name: "Ability to Influence", desc: "Persuasion and natural authority" },
    { num: "12", name: "Stamina & Determination", desc: "Persistence under stress and fatigue" },
    { num: "13", name: "Courage", desc: "Moral and physical bravery" },
    { num: "14", name: "Liveliness", desc: "Energy and optimism in adversity" },
    { num: "15", name: "Dominating Quality", desc: "Natural leadership and command presence" },
];

export default function OlqShowcase() {
    return (
        <section className="olq-section" id="olqs">
            <ScrollReveal>
                <div className="olq-header">
                    <div>
                        <div className="section-label">OLQ Framework</div>
                        <h2>
                            All 15 Officer Like
                            <br />
                            Qualities Assessed
                        </h2>
                    </div>
                    <p>
                        These are the exact qualities the SSB assesses across the 5-day
                        selection process.
                    </p>
                </div>
            </ScrollReveal>
            <ScrollReveal>
                <div className="olq-grid">
                    {olqs.map((olq) => (
                        <div className="olq-card" key={olq.num}>
                            <div className="olq-card-num">OLQ {olq.num}</div>
                            <div className="olq-card-name">{olq.name}</div>
                            <div className="olq-card-desc">{olq.desc}</div>
                            <div className="olq-card-bar"></div>
                        </div>
                    ))}
                </div>
            </ScrollReveal>
        </section>
    );
}
