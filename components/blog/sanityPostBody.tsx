import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents, type PortableTextBlock } from "@portabletext/react";
import { codeToTokens, type BundledLanguage, type TokensResult } from "shiki";
import { urlFor } from "@/lib/image";
import { slugify } from "@/mdx-components";
import CodeBlockRenderer from "@/components/project/blockCode";
import { Callout, Definition } from "@/components/blog/mdx";

type Lang = "en" | "id";

type SanityImage = {
    _type: "image";
    _key: string;
    asset?: { _ref: string };
    alt?: string;
    caption?: string;
    dimensions?: { width: number; height: number };
};

type CodeBlock = {
    _type: "code";
    _key: string;
    code?: string;
    language?: string;
    filename?: string;
    tokens?: TokensResult;
};

type TableBlock = { _type: "table"; _key: string; rows?: { _key: string; cells?: string[] }[] };
type BoxBlock = { _type: "definition" | "callout"; _key: string; term?: string; title?: string; content?: PortableTextBlock[] };

export type BodyItem = PortableTextBlock | SanityImage | CodeBlock | TableBlock | BoxBlock;

function blockText(value: PortableTextBlock) {
    return (value.children as { text?: string }[] | undefined)?.map((c) => c.text ?? "").join("") ?? "";
}

/** Syntax-highlights every code block ahead of rendering (Shiki is async). */
async function withHighlightedCode(body: BodyItem[]): Promise<BodyItem[]> {
    return Promise.all(
        body.map(async (item) => {
            if (item._type !== "code") return item;
            const code = item as CodeBlock;
            try {
                const tokens = await codeToTokens(code.code ?? "", {
                    lang: (code.language || "text") as BundledLanguage,
                    theme: "github-light",
                });
                return { ...code, tokens: JSON.parse(JSON.stringify(tokens)) };
            } catch {
                // Unknown language: fall back to plain text.
                const tokens = await codeToTokens(code.code ?? "", { lang: "text", theme: "github-light" });
                return { ...code, tokens: JSON.parse(JSON.stringify(tokens)) };
            }
        })
    );
}

const simpleComponents: PortableTextComponents = {
    marks: {
        link: ({ value, children }) => <a href={value?.href} target="_blank" rel="noreferrer" className="underline underline-offset-4 decoration-accent">{children}</a>,
    },
};

function components(lang: Lang): PortableTextComponents {
    return {
        block: {
            h2: ({ value, children }) => {
                const id = slugify(blockText(value));
                return (
                    <h2 id={id} className="scroll-mt-28">
                        <a href={`#${id}`} className="no-underline">{children}</a>
                    </h2>
                );
            },
            h3: ({ value, children }) => (
                <h3 id={slugify(blockText(value))} className="scroll-mt-28">
                    {children}
                </h3>
            ),
        },
        marks: {
            link: ({ value, children }) => {
                const href: string = value?.href ?? "";
                return href.startsWith("/") || href.startsWith("#") ? (
                    <Link href={href}>{children}</Link>
                ) : (
                    <a href={href} target="_blank" rel="noreferrer">
                        {children}
                    </a>
                );
            },
        },
        types: {
            image: ({ value }: { value: SanityImage }) => {
                if (!value.asset) return null;
                const { width = 1600, height = 900 } = value.dimensions ?? {};
                return (
                    <figure className="not-prose my-10">
                        <Image
                            src={urlFor(value).width(1600).url()}
                            width={width}
                            height={height}
                            alt={value.alt ?? ""}
                            sizes="(min-width: 1024px) 720px, 100vw"
                            className="w-full h-auto border border-foreground/15"
                        />
                        {value.caption && (
                            <figcaption className="mt-3 text-sm text-muted-foreground">{value.caption}</figcaption>
                        )}
                    </figure>
                );
            },
            code: ({ value }: { value: CodeBlock }) =>
                value.tokens ? (
                    <div className="not-prose">
                        <CodeBlockRenderer tokens={value.tokens} language={value.filename || value.language} />
                    </div>
                ) : null,
            definition: ({ value }: { value: BoxBlock }) => (
                <Definition lang={lang} term={value.term ?? ""}>
                    <PortableText value={value.content ?? []} components={simpleComponents} />
                </Definition>
            ),
            callout: ({ value }: { value: BoxBlock }) => (
                <Callout lang={lang} title={value.title}>
                    <PortableText value={value.content ?? []} components={simpleComponents} />
                </Callout>
            ),
            table: ({ value }: { value: TableBlock }) => {
                const [head, ...rows] = value.rows ?? [];
                if (!head) return null;
                return (
                    <div className="not-prose my-8 overflow-x-auto border border-foreground/15">
                        <table className="w-full text-left text-sm sm:text-base">
                            <thead>
                                <tr className="border-b border-foreground/10">
                                    {head.cells?.map((cell, i) => (
                                        <th key={i} className="bg-muted px-4 py-3 font-semibold">{cell}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row) => (
                                    <tr key={row._key} className="border-b border-foreground/10 last:border-0">
                                        {row.cells?.map((cell, i) => (
                                            <td key={i} className="px-4 py-3 align-top">{cell}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
            },
        },
    };
}

export default async function SanityPostBody({ body, lang }: { body: BodyItem[]; lang: Lang }) {
    const value = await withHighlightedCode(body);
    return <PortableText value={value as PortableTextBlock[]} components={components(lang)} />;
}
