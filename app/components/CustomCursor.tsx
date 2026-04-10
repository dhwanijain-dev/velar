"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const mouse = useRef({ x: 0, y: 0 });
    const ring = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const cursor = cursorRef.current;
        const ringEl = ringRef.current;
        if (!cursor || !ringEl) return;

        const onMouseMove = (e: MouseEvent) => {
            mouse.current.x = e.clientX;
            mouse.current.y = e.clientY;
            cursor.style.left = e.clientX + "px";
            cursor.style.top = e.clientY + "px";
        };

        let raf: number;
        const animateRing = () => {
            ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
            ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
            ringEl.style.left = ring.current.x + "px";
            ringEl.style.top = ring.current.y + "px";
            raf = requestAnimationFrame(animateRing);
        };

        const interactiveSelectors =
            "a, button, .olq-card, .step, .feature-card, .testimonial";

        const onEnter = () => {
            cursor.style.width = "6px";
            cursor.style.height = "6px";
            ringEl.style.width = "44px";
            ringEl.style.height = "44px";
            ringEl.style.borderColor = "rgba(201,168,76,0.7)";
        };
        const onLeave = () => {
            cursor.style.width = "10px";
            cursor.style.height = "10px";
            ringEl.style.width = "32px";
            ringEl.style.height = "32px";
            ringEl.style.borderColor = "rgba(201,168,76,0.4)";
        };

        document.addEventListener("mousemove", onMouseMove);
        raf = requestAnimationFrame(animateRing);

        const els = document.querySelectorAll(interactiveSelectors);
        els.forEach((el) => {
            el.addEventListener("mouseenter", onEnter);
            el.addEventListener("mouseleave", onLeave);
        });

        return () => {
            document.removeEventListener("mousemove", onMouseMove);
            cancelAnimationFrame(raf);
            els.forEach((el) => {
                el.removeEventListener("mouseenter", onEnter);
                el.removeEventListener("mouseleave", onLeave);
            });
        };
    }, []);

    return (
        <>
            <div className="cursor" ref={cursorRef} />
            <div className="cursor-ring" ref={ringRef} />
        </>
    );
}
