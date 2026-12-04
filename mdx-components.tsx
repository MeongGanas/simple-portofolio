import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import Link from "next/link";

function textOf(node: ReactNode): string {
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map(textOf).join("");
    if (node && typeof node === "object" && "props" in node) {
        return textOf((node as { props: { children?: ReactNode } }).props.children);
    }
    return "";
}

export function slugify(node: ReactNode) {
    return textOf(node)
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
}

const components: MDXComponents = {
    h2: ({ children }) => (
        <h2 id={slugify(children)} className="scroll-mt-28 group">
            <a href={`#${slugify(children)}`} className="no-underline">
                {children}
            </a>
        </h2>
    ),
    h3: ({ children }) => (
        <h3 id={slugify(children)} className="scroll-mt-28">
            {children}
        </h3>
    ),
    a: ({ href = "", children }) =>
        href.startsWith("/") || href.startsWith("#") ? (
            <Link href={href}>{children}</Link>
        ) : (
            <a href={href} target="_blank" rel="noreferrer">
                {children}
            </a>
        ),
    table: ({ children }) => (
        <div className="not-prose my-8 overflow-x-auto border border-foreground/15">
            <table className="w-full text-left text-sm sm:text-base [&_th]:bg-muted [&_th]:px-4 [&_th]:py-3 [&_th]:font-semibold [&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_tr]:border-b [&_tr]:border-foreground/10 [&_tbody_tr:last-child]:border-0">
                {children}
            </table>
        </div>
    ),
};

export function useMDXComponents(): MDXComponents {
    return components;
}
