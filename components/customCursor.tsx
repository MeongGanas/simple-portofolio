"use client";

import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label';

export default function Cursor() {
    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = cursorRef.current;
        if (!el) return;

        const pos = { x: -100, y: -100 };
        const target = { x: -100, y: -100 };
        let scale = 1;
        let targetScale = 1;
        let pressed = false;
        let frame = 0;

        const onMove = (e: MouseEvent) => {
            target.x = e.clientX;
            target.y = e.clientY;
            const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
            targetScale = hit ? 2.4 : 1;
            el.style.opacity = '1';
        };
        const onLeave = () => { el.style.opacity = '0'; };
        const onDown = () => { pressed = true; };
        const onUp = () => { pressed = false; };

        const loop = () => {
            pos.x += (target.x - pos.x) * 0.25;
            pos.y += (target.y - pos.y) * 0.25;
            const s = pressed ? targetScale * 0.7 : targetScale;
            scale += (s - scale) * 0.2;
            el.style.transform = `translate3d(${pos.x - 10}px, ${pos.y - 10}px, 0) scale(${scale})`;
            frame = requestAnimationFrame(loop);
        };

        window.addEventListener('mousemove', onMove);
        document.addEventListener('mouseleave', onLeave);
        window.addEventListener('mousedown', onDown);
        window.addEventListener('mouseup', onUp);
        frame = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseleave', onLeave);
            window.removeEventListener('mousedown', onDown);
            window.removeEventListener('mouseup', onUp);
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            id="cursor"
            aria-hidden
            className="fixed top-0 left-0 hidden [@media(pointer:fine)_and_(min-width:1024px)]:block size-5 rounded-full bg-white mix-blend-difference z-[70] pointer-events-none opacity-0 transition-opacity"
            style={{ willChange: 'transform' }}
        />
    );
}
