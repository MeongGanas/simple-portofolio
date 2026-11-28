"use client"
import { urlFor } from '@/lib/image';
import { Projects } from '@/sanity.types';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project, index = 0 }: { project: Projects, index?: number }) {
    return (
        <motion.article
            className="h-full"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: (index % 3) * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
            <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
                <div className="relative overflow-hidden bg-muted aspect-[4/3]">
                    {project.thumbnail && (
                        <Image
                            src={urlFor(project.thumbnail).width(1000).url()}
                            fill
                            alt={project.title || ""}
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                    )}
                    <span className="absolute left-3 top-3 bg-background/90 backdrop-blur px-2 py-1 font-mono text-xs">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-accent text-accent-foreground scale-0 transition-transform duration-300 group-hover:scale-100">
                        <ArrowUpRight className="size-5" />
                    </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 border-b border-foreground/15 py-5">
                    <h3 className="text-2xl font-semibold tracking-tight flex items-center justify-between gap-4">
                        <span className="link-underline">{project.title}</span>
                    </h3>
                    <p className="text-muted-foreground text-base leading-relaxed line-clamp-3">{project.description}</p>
                </div>
            </Link>
        </motion.article>
    )
}
