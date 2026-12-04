import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type Post } from "@/lib/posts";

export default function PostCard({ post, index }: { post: Post; index: number }) {
    return (
        <Link
            href={`/blog/${post.slug}`}
            className="group grid gap-4 border-b border-foreground/15 py-8 md:grid-cols-[6rem_1fr_auto] md:items-start md:gap-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
            <span className="font-mono text-sm text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
            <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 eyebrow">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                    <span aria-hidden>·</span>
                    <span>{post.readingTime}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight transition-colors group-hover:text-accent">
                    {post.title}
                </h3>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl">{post.description}</p>
                <ul className="flex flex-wrap gap-2 pt-1">
                    {post.tags.map((tag) => (
                        <li key={tag} className="border border-foreground/15 px-2.5 py-1 font-mono text-xs">
                            {tag}
                        </li>
                    ))}
                </ul>
            </div>
            <span className="hidden md:grid size-12 place-items-center rounded-full border border-foreground/15 transition-all duration-300 group-hover:bg-accent group-hover:border-accent group-hover:text-accent-foreground group-hover:rotate-45">
                <ArrowUpRight className="size-5" />
            </span>
        </Link>
    );
}
