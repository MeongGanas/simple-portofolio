import ProjectCard from '@/components/project/projectCard';
import ProjectWrapper from '@/components/project/projectWrapper';
import SectionHeading from '@/components/sectionHeading';
import { PROJECTS_QUERY } from '@/lib/query';
import { Projects } from '@/sanity.types';
import { client } from '@/sanity/lib/client';

export const metadata = {
    title: "Projects — Farrel Giovanni Jaohari",
};

export default async function ProjectsPage() {
    const projects = await client.fetch(
        PROJECTS_QUERY,
        {},
        { next: { tags: ['projects'] } }
    );

    return (
        <section className="min-h-screen pt-36 pb-24" id="projects">
            <ProjectWrapper>
                <SectionHeading
                    index="Archive"
                    title={<>All <span className="font-serif italic font-normal">projects</span></>}
                    aside={<span className="eyebrow">{projects.length} projects</span>}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                    {projects.map((project: Projects, i: number) => (
                        <ProjectCard key={project._id} project={project} index={i} />
                    ))}
                </div>
            </ProjectWrapper>
        </section>
    )
}
