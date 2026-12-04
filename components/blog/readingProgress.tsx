"use client";

import { useEffect, useRef } from "react";

export default function ReadingProgress({ targetId }: { targetId: string }) {
    const bar = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const update = () => {
            const el = document.getElementById(targetId);
            if (!el || !bar.current) return;
            const { top, height } = el.getBoundingClientRect();
            const progress = Math.min(1, Math.max(0, -top / (height - window.innerHeight)));
            bar.current.style.transform = `scaleX(${progress})`;
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [targetId]);

    return (
        <div aria-hidden className="fixed inset-x-0 top-0 z-50 h-0.5">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
        </div>
    );
}
