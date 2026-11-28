"use client"
import { motion, Variants } from 'framer-motion'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'

const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const rise: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

export default function WelcomeSection() {
    return (
        <section className="min-h-svh flex flex-col pt-28 pb-10" id="home">
            <motion.div
                className="container flex-1 flex flex-col justify-between gap-16"
                initial="hidden"
                animate="visible"
                variants={container}
            >
                <motion.div variants={rise} className="flex flex-wrap items-center justify-between gap-4">
                    <span className="eyebrow">Portfolio — {new Date().getFullYear()}</span>
                    <span className="inline-flex items-center gap-2 eyebrow">
                        <span className="relative flex size-2">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
                            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                        </span>
                        Open to opportunities
                    </span>
                </motion.div>

                <div className="space-y-8">
                    <motion.p variants={rise} className="text-lg sm:text-xl text-muted-foreground">
                        Hello, I&apos;m Farrel —
                    </motion.p>
                    <motion.h1
                        variants={rise}
                        className="text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.95] font-semibold tracking-[-0.04em] max-w-6xl"
                    >
                        Fullstack developer
                        <span className="block">
                            &amp; <span className="font-serif italic font-normal tracking-normal text-accent">data</span> engineer.
                        </span>
                    </motion.h1>
                </div>

                <motion.div
                    variants={rise}
                    className="grid gap-10 border-t border-foreground/15 pt-8 md:grid-cols-[1.2fr_1fr] md:items-end"
                >
                    <p className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed">
                        Informatics Engineering student at Universitas Hasanuddin, building web apps with
                        Next.js and Laravel and data pipelines with Python and SQL — from the interface down to the warehouse.
                    </p>

                    <div className="flex flex-col gap-6 md:items-end">
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="#projects"
                                className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 hover:bg-accent transition-colors duration-300"
                            >
                                View my work
                                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
                            </Link>
                            <Link
                                href={site.resume}
                                target="_blank"
                                className="group inline-flex items-center gap-2 border border-foreground px-6 py-3.5 hover:bg-foreground hover:text-background transition-colors duration-300"
                            >
                                Resume
                                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                        </div>
                        <ul className="flex flex-wrap gap-x-6 gap-y-2">
                            {[...site.socials, { label: "Email", href: `mailto:${site.email}` }].map((s) => (
                                <li key={s.label}>
                                    <Link href={s.href} target="_blank" className="group inline-flex items-center gap-1 eyebrow hover:text-foreground transition-colors">
                                        {s.label}
                                        <ArrowUpRight className="size-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    )
}
