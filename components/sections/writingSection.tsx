import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectWrapper from "../project/projectWrapper";
import SectionHeading from "../sectionHeading";
import PostCard from "../blog/postCard";
import { getAllPosts } from "@/lib/posts";

export default async function WritingSection() {
    const posts = await getAllPosts();
    if (!posts.length) return null;

    return (
        <section className="scroll-mt-20 py-24 sm:py-32 border-t border-foreground/15" id="writing">
            <ProjectWrapper>
                <SectionHeading
                    index="03"
                    title={<>Latest <span className="font-serif italic font-normal">writing</span></>}
                    aside={
                        <Link href="/blog" className="group inline-flex items-center gap-2 text-base link-underline">
                            All posts
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    }
                />
                <div>
                    {posts.slice(0, 3).map((post, i) => (
                        <PostCard key={post.slug} post={post} index={i} />
                    ))}
                </div>
            </ProjectWrapper>
        </section>
    );
}
