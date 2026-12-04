import type { ReactNode } from "react";

type Lang = "en" | "id";

const copy = {
    en: {
        definition: "Definition",
        note: "Note",
        neqTitle: "If P ≠ NP",
        neqSubtitle: "What almost everyone believes",
        eqTitle: "If P = NP",
        eqSubtitle: "Every NP problem becomes easy",
        insideP: "(all inside P)",
        ariaSuffix: "diagram of complexity classes",
        caption:
            "NP-Complete is exactly where NP and NP-Hard overlap. NP-Hard keeps going beyond NP, because it also contains problems that are not even decidable, such as the halting problem.",
    },
    id: {
        definition: "Definisi",
        note: "Catatan",
        neqTitle: "Jika P ≠ NP",
        neqSubtitle: "Yang diyakini hampir semua orang",
        eqTitle: "Jika P = NP",
        eqSubtitle: "Semua masalah NP menjadi mudah",
        insideP: "(semua di dalam P)",
        ariaSuffix: "diagram kelas kompleksitas",
        caption:
            "NP-Complete adalah tepat irisan antara NP dan NP-Hard. NP-Hard terus melebar ke luar NP, karena juga memuat masalah yang bahkan tidak decidable, seperti halting problem.",
    },
} satisfies Record<Lang, Record<string, string>>;

export function Definition({ term, children, lang = "en" }: { term: string; children: ReactNode; lang?: Lang }) {
    return (
        <div className="not-prose text-foreground my-8 border-l-2 border-accent bg-card px-6 py-5">
            <p className="eyebrow mb-2">{copy[lang].definition} · {term}</p>
            <div className="text-base sm:text-lg leading-relaxed text-foreground [&_p+p]:mt-3 [&_code]:font-mono [&_code]:text-[0.9em]">
                {children}
            </div>
        </div>
    );
}

export function Callout({ title, children, lang = "en" }: { title?: string; children: ReactNode; lang?: Lang }) {
    return (
        <aside className="not-prose text-foreground my-8 border border-foreground/15 px-6 py-5">
            <p className="font-semibold mb-1.5">{title ?? copy[lang].note}</p>
            <div className="text-muted-foreground leading-relaxed [&_p+p]:mt-3 [&_strong]:text-foreground [&_code]:font-mono [&_code]:text-[0.9em]">
                {children}
            </div>
        </aside>
    );
}

/** Euler diagram of P, NP, NP-Complete and NP-Hard in both possible worlds. */
export function ComplexityDiagram({ lang = "en" }: { lang?: Lang }) {
    const t = copy[lang];
    return (
        <figure className="not-prose text-foreground my-10 border border-foreground/15 bg-card">
            <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-foreground/15">
                <Panel title={t.neqTitle} subtitle={t.neqSubtitle} equal={false} lang={lang} />
                <Panel title={t.eqTitle} subtitle={t.eqSubtitle} equal lang={lang} />
            </div>
            <figcaption className="border-t border-foreground/15 px-5 py-3 text-sm text-muted-foreground">
                {t.caption}
            </figcaption>
        </figure>
    );
}

function Panel({ title, subtitle, equal, lang }: { title: string; subtitle: string; equal: boolean; lang: Lang }) {
    const id = equal ? "eq" : "neq";
    return (
        <div className="p-5">
            <p className="font-semibold">{title}</p>
            <p className="eyebrow mt-1">{subtitle}</p>
            <svg viewBox="0 0 320 250" className="mt-4 w-full h-auto" role="img" aria-label={`${title}: ${copy[lang].ariaSuffix}`}>
                <defs>
                    <clipPath id={`np-${id}`}>
                        <ellipse cx="120" cy="150" rx="105" ry="85" />
                    </clipPath>
                </defs>

                {/* NP-Hard */}
                <ellipse cx="215" cy="105" rx="95" ry="90" className="fill-foreground/[0.04] stroke-foreground/60" strokeDasharray="5 4" strokeWidth="1.5" />
                {/* NP ∩ NP-Hard = NP-Complete */}
                <ellipse cx="215" cy="105" rx="95" ry="90" clipPath={`url(#np-${id})`} className="fill-accent/25" />
                {/* NP */}
                <ellipse cx="120" cy="150" rx="105" ry="85" className="fill-none stroke-foreground" strokeWidth="1.5" />

                {equal ? (
                    <>
                        <text x="62" y="160" className="fill-foreground text-[15px] font-semibold" textAnchor="middle">P = NP</text>
                        <text x="178" y="146" className="fill-foreground text-[10px] font-semibold" textAnchor="middle">NP-Complete</text>
                        <text x="178" y="160" className="fill-muted-foreground text-[9px]" textAnchor="middle">{copy[lang].insideP}</text>
                    </>
                ) : (
                    <>
                        {/* P */}
                        <ellipse cx="72" cy="168" rx="40" ry="38" className="fill-foreground/10 stroke-foreground" strokeWidth="1.5" />
                        <text x="72" y="174" className="fill-foreground text-[16px] font-semibold" textAnchor="middle">P</text>
                        <text x="60" y="112" className="fill-foreground text-[15px] font-semibold" textAnchor="middle">NP</text>
                        <text x="178" y="152" className="fill-foreground text-[10px] font-semibold" textAnchor="middle">NP-Complete</text>
                    </>
                )}
                <text x="258" y="55" className="fill-foreground text-[13px] font-semibold" textAnchor="middle">NP-Hard</text>
            </svg>
        </div>
    );
}
