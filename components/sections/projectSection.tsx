import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "../project/projectCard";
import ProjectWrapper from "../project/projectWrapper";
import SectionHeading from "../sectionHeading";
import { client } from "@/sanity/lib/client";
import { Projects } from "@/sanity.types";

const PROJECTS_QUERY = `*[_type == "projects" && defined(finish_date)] | order(finish_date desc)[0...3] {
    _id,
    title,
    "slug": slug.current,
    description,
    thumbnail,
}`;

export default async function ProjectSection() {
    const projects = await client.fetch(
        PROJECTS_QUERY,
        {},
        { next: { tags: ['projects'] } }
    );

    return (
        <section className="scroll-mt-20 py-24 sm:py-32" id="projects">
            <ProjectWrapper>
                <SectionHeading
                    index="01"
                    title={<>Selected <span className="font-serif italic font-normal">work</span></>}
                    aside={
                        <Link href="/projects" className="group hidden sm:inline-flex items-center gap-2 text-base link-underline">
                            All projects
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    }
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                    {projects.map((project: Projects, i: number) => (
                        <ProjectCard key={project._id} project={project} index={i} />
                    ))}
                </div>
                <Link
                    href={"/projects"}
                    className="group flex sm:hidden items-center justify-center gap-2 border border-foreground px-8 py-4 hover:bg-foreground hover:text-background transition-colors duration-300"
                >
                    All projects
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
            </ProjectWrapper>
        </section>
    )
}
