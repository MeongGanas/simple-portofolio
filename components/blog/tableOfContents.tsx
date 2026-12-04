"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Heading = { id: string; text: string };

/** Builds a table of contents from the article's h2s and highlights the one in view. */
export default function TableOfContents({ articleId }: { articleId: string }) {
    const [headings, setHeadings] = useState<Heading[]>([]);
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const nodes = Array.from(document.querySelectorAll<HTMLHeadingElement>(`#${articleId} h2[id]`));
        // Read the rendered headings after paint, then render the list from them.
        const frame = requestAnimationFrame(() =>
            setHeadings(nodes.map((n) => ({ id: n.id, text: n.textContent ?? "" })))
        );

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting);
                if (visible.length) setActive(visible[0].target.id);
            },
            { rootMargin: "-20% 0px -70% 0px" }
        );
        nodes.forEach((n) => observer.observe(n));
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [articleId]);

    if (!headings.length) return null;

    return (
        <nav aria-label="Table of contents" className="space-y-4">
            <p className="eyebrow">On this page</p>
            <ol className="space-y-1 border-l border-foreground/15">
                {headings.map((h, i) => (
                    <li key={h.id}>
                        <a
                            href={`#${h.id}`}
                            className={cn(
                                "-ml-px flex gap-3 border-l py-1.5 pl-4 text-sm transition-colors",
                                active === h.id
                                    ? "border-accent text-foreground"
                                    : "border-transparent text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <span className="font-mono text-xs pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                            {h.text}
                        </a>
                    </li>
                ))}
            </ol>
        </nav>
    );
}
