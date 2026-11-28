import { urlFor } from "@/lib/image";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Projects } from "@/sanity.types";
import BackButton from "@/components/backButton";
import { codeToTokens, type BundledLanguage } from 'shiki';
import CodeBlockRenderer from "@/components/project/blockCode";
import ProjectWrapper from "@/components/project/projectWrapper";
import { format } from 'date-fns'
import { ArrowUpRight } from "lucide-react";

const SINGLE_PROJECT_QUERY = `*[_type == "projects" && slug.current == $slug][0] {
    title,
    description,
    thumbnail,
    core_code,
    image_1,
    image_2,
    body,
    publishedAt,
    start_date,
    finish_date,
    deploy_link
}`;

type Block = NonNullable<Projects["body"]>[number];

function blockText(block?: Block) {
    return block?.children?.map((child) => child.text).join("") ?? "";
}

function formatDate(date?: string) {
    return date ? format(new Date(date), "MMM yyyy") : "—";
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const project: Projects | null = await client.fetch(SINGLE_PROJECT_QUERY, { slug }, { next: { tags: ['projects'] } });

    if (!project) {
        notFound();
    }

    const language = project.core_code?.language ?? "javascript";
    const tokens = await codeToTokens(project.core_code?.code ?? "", {
        lang: language as BundledLanguage,
        theme: 'github-light'
    });
    const plainTokens = JSON.parse(JSON.stringify(tokens));

    const body = project.body ?? [];
    const intro = body.slice(0, -2);
    const outro = body.slice(-2);
    const deployLink = project.deploy_link?.startsWith("http") ? project.deploy_link : undefined;

    const meta = [
        { label: "Started", value: formatDate(project.start_date) },
        { label: "Finished", value: formatDate(project.finish_date) },
    ];

    return (
        <article className="pt-36 pb-24">
            <ProjectWrapper>
                <header className="space-y-10">
                    <Link href="/projects" className="eyebrow link-underline">← All projects</Link>
                    <h1 className="text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] font-semibold tracking-[-0.04em]">{project.title}</h1>

                    <div className="grid grid-cols-2 md:grid-cols-3 border-t border-foreground/15">
                        {meta.map((m) => (
                            <div key={m.label} className="py-5 pr-4 space-y-1 border-b border-foreground/15">
                                <p className="eyebrow">{m.label}</p>
                                <p className="text-lg capitalize">{m.value}</p>
                            </div>
                        ))}
                        <div className="py-5 space-y-1 border-b border-foreground/15">
                            <p className="eyebrow">Live site</p>
                            {deployLink ? (
                                <Link href={deployLink} target="_blank" className="group inline-flex items-center gap-1 text-lg hover:text-accent transition-colors">
                                    Visit
                                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </Link>
                            ) : (
                                <p className="text-lg text-muted-foreground">{project.deploy_link || "—"}</p>
                            )}
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {[project.image_1, project.image_2].map((img, i) =>
                        img ? (
                            <div key={i} className="relative aspect-video overflow-hidden bg-muted border border-foreground/15">
                                <Image
                                    src={urlFor(img).width(1400).url()}
                                    fill
                                    alt={`${project.title ?? "Project"} screenshot ${i + 1}`}
                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                    className="object-cover"
                                    priority={i === 0}
                                />
                            </div>
                        ) : null
                    )}
                </div>

                <div className="max-w-3xl mx-auto text-lg leading-relaxed text-muted-foreground space-y-5">
                    {intro.map((block, i) => (
                        <p key={block._key} className={i === 0 ? "text-xl sm:text-2xl text-foreground leading-snug tracking-tight" : ""}>
                            {blockText(block)}
                        </p>
                    ))}

                    {project.core_code?.code && <CodeBlockRenderer tokens={plainTokens} language={language} />}

                    {outro.map((block) => (
                        <p key={block._key}>{blockText(block)}</p>
                    ))}
                </div>

                <div className="max-w-3xl mx-auto flex flex-wrap gap-3 border-t border-foreground/15 pt-10">
                    <BackButton />
                    {deployLink && (
                        <Link
                            href={deployLink}
                            target="_blank"
                            className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 hover:bg-accent transition-colors duration-300"
                        >
                            Visit live site
                            <ArrowUpRight className="size-4" />
                        </Link>
                    )}
                </div>
            </ProjectWrapper>
        </article>
    )
}
