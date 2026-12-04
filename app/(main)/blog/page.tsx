import type { Metadata } from "next";
import ProjectWrapper from "@/components/project/projectWrapper";
import SectionHeading from "@/components/sectionHeading";
import PostCard from "@/components/blog/postCard";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
    title: "Blog — Farrel Giovanni Jaohari",
    description: "Notes and explainers on web development, data engineering and computer science.",
};

export default async function BlogPage() {
    const posts = await getAllPosts();

    return (
        <section className="min-h-screen pt-36 pb-24">
            <ProjectWrapper>
                <SectionHeading
                    index="Blog"
                    title={<>Notes &amp; <span className="font-serif italic font-normal">writing</span></>}
                    aside={<span className="eyebrow">{posts.length} {posts.length === 1 ? "post" : "posts"}</span>}
                />
                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                    Explainers on computer science topics from my coursework, plus things I learn while building for the web
                    and working with data.
                </p>
                <div>
                    {posts.map((post, i) => (
                        <PostCard key={post.slug} post={post} index={i} />
                    ))}
                </div>
            </ProjectWrapper>
        </section>
    );
}
