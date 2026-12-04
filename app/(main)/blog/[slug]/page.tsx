import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatPostDate, getAllPosts, getPost, POSTS_FETCH_OPTIONS } from "@/lib/posts";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/lib/image";
import TableOfContents from "@/components/blog/tableOfContents";
import ReadingProgress from "@/components/blog/readingProgress";
import SanityPostBody, { type BodyItem } from "@/components/blog/sanityPostBody";
import DriveVideo, { type PostVideo } from "@/components/blog/driveVideo";

type Props = { params: Promise<{ slug: string }> };

// New posts published in /studio get a page without a rebuild.
export const dynamicParams = true;

export async function generateStaticParams() {
    return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

const POST_BODY_QUERY = `*[_type == "post" && slug.current == $slug][0] {
    coverImage { ..., "dimensions": asset->metadata.dimensions },
    video { driveUrl, caption, comingSoon },
    body[] { ..., _type == "image" => { ..., "dimensions": asset->metadata.dimensions } }
}`;

type SanityPostBodyResult = {
    coverImage?: { asset?: { _ref: string }; alt?: string; dimensions?: { width: number; height: number } };
    video?: PostVideo | null;
    body?: BodyItem[];
} | null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = await getPost((await params).slug);
    if (!post) return {};
    return {
        title: `${post.title} — Farrel Giovanni Jaohari`,
        description: post.description,
        openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) notFound();

    const data = await client.fetch<SanityPostBodyResult>(POST_BODY_QUERY, { slug }, POSTS_FETCH_OPTIONS);
    if (!data) notFound();
    const cover = data.coverImage;
    const content = <SanityPostBody body={data.body ?? []} lang={post.lang} />;

    return (
        <article lang={post.lang} className="pt-32 pb-24">
            <ReadingProgress targetId="post-body" />

            <header className="container max-w-5xl space-y-8 pb-12 border-b border-foreground/15">
                <Link href="/blog" className="group inline-flex items-center gap-2 eyebrow hover:text-foreground transition-colors">
                    <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                    All posts
                </Link>
                <ul className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                        <li key={tag} className="border border-foreground/15 px-2.5 py-1 font-mono text-xs">
                            {tag}
                        </li>
                    ))}
                </ul>
                <h1 className="text-[clamp(2.25rem,6vw,4.5rem)] leading-[1] font-semibold tracking-[-0.035em]">{post.title}</h1>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl">{post.description}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 eyebrow">
                    <span>Farrel Giovanni Jaohari</span>
                    <span aria-hidden>·</span>
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                    <span aria-hidden>·</span>
                    <span>{post.readingTime}</span>
                </div>
            </header>

            {cover?.asset && (
                <div className="container max-w-5xl pt-12">
                    <Image
                        src={urlFor(cover).width(2000).url()}
                        width={cover.dimensions?.width ?? 2000}
                        height={cover.dimensions?.height ?? 1125}
                        alt={cover.alt ?? ""}
                        sizes="(min-width: 1024px) 1024px, 100vw"
                        priority
                        className="w-full h-auto border border-foreground/15"
                    />
                </div>
            )}

            {data.video && (
                <div className="container max-w-5xl pt-12">
                    <DriveVideo video={data.video} title={post.title} lang={post.lang} />
                </div>
            )}

            <div className="container max-w-5xl grid gap-12 pt-12 lg:grid-cols-[1fr_14rem]">
                <div
                    id="post-body"
                    className="prose prose-lg prose-neutral max-w-none min-w-0 text-foreground
                        prose-headings:tracking-tight prose-headings:font-semibold prose-headings:text-foreground
                        prose-h2:text-3xl prose-h2:mt-16 prose-h2:pt-8 prose-h2:border-t prose-h2:border-foreground/15
                        prose-p:text-foreground/80 prose-li:text-foreground/80 prose-strong:text-foreground
                        prose-a:text-foreground prose-a:decoration-accent prose-a:underline-offset-4 hover:prose-a:text-accent
                        prose-code:font-mono prose-code:text-[0.9em] prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:before:content-none prose-code:after:content-none
                        prose-blockquote:border-accent prose-blockquote:text-foreground/80
                        prose-hr:border-foreground/15 marker:text-accent"
                >
                    {content}
                </div>
                <aside className="hidden lg:block">
                    <div className="sticky top-28">
                        <TableOfContents articleId="post-body" />
                    </div>
                </aside>
            </div>

            <footer className="container max-w-5xl mt-20">
                <Link
                    href="/blog"
                    className="group inline-flex items-center gap-2 border border-foreground px-6 py-3.5 hover:bg-foreground hover:text-background transition-colors duration-300"
                >
                    <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                    Back to all posts
                </Link>
            </footer>
        </article>
    );
}
