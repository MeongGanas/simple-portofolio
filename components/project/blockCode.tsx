'use client';
import { CodeBlock } from 'react-code-block/shiki';
import { TokensResult } from 'shiki';

function CodeBlockRenderer({ tokens, language }: { tokens: TokensResult, language?: string }) {
    return (
        <figure className="my-10 border border-foreground/15 bg-card overflow-hidden">
            <figcaption className="flex items-center justify-between border-b border-foreground/15 px-4 py-2.5">
                <div className="flex gap-1.5" aria-hidden>
                    <span className="size-2.5 rounded-full bg-foreground/15" />
                    <span className="size-2.5 rounded-full bg-foreground/15" />
                    <span className="size-2.5 rounded-full bg-foreground/15" />
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{language ?? "code"}</span>
            </figcaption>
            <CodeBlock tokens={tokens}>
                <CodeBlock.Code className="p-6 overflow-x-auto !bg-transparent">
                    <div className="table-row">
                        <CodeBlock.LineNumber className="table-cell pr-5 text-sm text-muted-foreground/60 text-right select-none" />
                        <CodeBlock.LineContent className="table-cell text-sm font-mono">
                            <CodeBlock.Token />
                        </CodeBlock.LineContent>
                    </div>
                </CodeBlock.Code>
            </CodeBlock>
        </figure>
    );
}

export default CodeBlockRenderer;
