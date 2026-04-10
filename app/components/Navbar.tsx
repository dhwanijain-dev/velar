"use client";

export default function Navbar() {
    const handleSmoothScroll = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string
    ) => {
        if (href === "#") return;
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav>
            <a className="nav-logo" href="#">
                <div className="nav-logo-mark">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path
                            d="M9 2L16 6V12L9 16L2 12V6L9 2Z"
                            stroke="#c9a84c"
                            strokeWidth="1.2"
                            fill="none"
                        />
                        <path
                            d="M9 5L13 7.5V12.5L9 15L5 12.5V7.5L9 5Z"
                            fill="rgba(201,168,76,0.2)"
                        />
                    </svg>
                </div>
                <div>
                    <div className="nav-logo-text">Velar</div>
                    <div className="nav-logo-sub">SSB Prep Platform</div>
                </div>
            </a>
            <div className="nav-links">
                <a href="#how" onClick={(e) => handleSmoothScroll(e, "#how")}>
                    How it works
                </a>
                <a href="#olqs" onClick={(e) => handleSmoothScroll(e, "#olqs")}>
                    OLQ Framework
                </a>
                <a
                    href="#features"
                    onClick={(e) => handleSmoothScroll(e, "#features")}
                >
                    Features
                </a>
                <a
                    href="#testimonials"
                    onClick={(e) => handleSmoothScroll(e, "#testimonials")}
                >
                    Success stories
                </a>
            </div>
            <a href="#" className="nav-cta">
                Begin Assessment
            </a>
        </nav>
    );
}
