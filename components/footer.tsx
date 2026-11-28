"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { fadeInAnimation } from "@/lib/utils";
import { site } from "@/lib/site";

export default function Footer() {
    return (
        <footer className="bg-foreground text-background" id="contact">
            <motion.div
                className="container min-h-[calc(100svh-80px)] py-10 flex flex-col justify-between gap-20"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeInAnimation}
            >
                <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs sm:text-sm uppercase tracking-widest text-background/60">(03) Contact</span>
                    <span className="font-mono text-xs sm:text-sm uppercase tracking-widest text-background/60 text-right">Have a project in mind?</span>
                </div>

                <div className="space-y-12">
                    <h2 className="text-[clamp(2.75rem,9vw,8.5rem)] leading-[0.92] font-semibold tracking-[-0.04em]">
                        Let&apos;s create
                        <span className="block">
                            great things <span className="font-serif italic font-normal tracking-normal text-accent">together.</span>
                        </span>
                    </h2>
                    <Link
                        href={`mailto:${site.email}`}
                        className="group inline-flex flex-wrap items-center gap-4 text-xl sm:text-3xl border-b border-background/30 pb-2 hover:border-accent transition-colors break-all"
                    >
                        {site.email}
                        <span className="grid size-10 sm:size-12 place-items-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:rotate-45">
                            <ArrowUpRight className="size-5 sm:size-6" />
                        </span>
                    </Link>
                </div>

                <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between border-t border-background/15 pt-6">
                    <span className="text-sm text-background/60">© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
                    <div className="flex flex-wrap items-center gap-6">
                        {site.socials.map((s) => (
                            <Link key={s.label} target="_blank" href={s.href} className="font-mono text-xs sm:text-sm uppercase tracking-widest text-background/60 hover:text-background transition-colors">
                                {s.label}
                            </Link>
                        ))}
                        <Link href="/#home" aria-label="Back to top" className="grid size-9 place-items-center border border-background/30 hover:bg-background hover:text-foreground transition-colors">
                            <ArrowUp className="size-4" />
                        </Link>
                    </div>
                </div>
            </motion.div>
        </footer>
    )
}
