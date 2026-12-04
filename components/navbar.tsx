"use client"
import Link from "next/link";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/#about" },
    { label: "Resume", href: site.resume, external: true },
];

function LocalTime() {
    const [time, setTime] = useState<string | null>(null);

    useEffect(() => {
        const fmt = new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Asia/Makassar",
        });
        const tick = () => setTime(fmt.format(new Date()));
        tick();
        const id = setInterval(tick, 30_000);
        return () => clearInterval(id);
    }, []);

    return (
        <span className="eyebrow hidden lg:inline tabular-nums">
            Makassar {time ?? "--:--"} WITA
        </span>
    );
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b",
                scrolled
                    ? "bg-background/80 backdrop-blur-md border-foreground/15 py-4"
                    : "bg-background border-transparent py-6"
            )}
        >
            <div className="container flex items-center justify-between gap-6">
                <Link href={'/'} className="group flex items-center gap-3 font-semibold text-lg sm:text-xl tracking-tight">
                    <span className="grid place-items-center size-9 bg-foreground text-background font-serif italic text-xl font-normal transition-colors group-hover:bg-accent">
                        F
                    </span>
                    <span>{site.name}</span>
                </Link>

                <LocalTime />

                <nav className="hidden sm:block">
                    <ul className="flex items-center gap-7">
                        {links.map((link) => (
                            <li key={link.label}>
                                <Link
                                    href={link.href}
                                    target={link.external ? "_blank" : undefined}
                                    className="link-underline text-base"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                href={'#contact'}
                                className="inline-flex items-center gap-1.5 text-base bg-foreground text-background px-4 py-2 hover:bg-accent transition-colors duration-300"
                            >
                                Contact
                                <ArrowUpRight className="size-4" />
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div className="block sm:hidden">
                    <Hamburger />
                </div>
            </div>
        </header>
    )
}

function Hamburger() {
    const [open, setOpen] = useState(false);
    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <button aria-label="Open menu" className="flex flex-col gap-2 p-2 -mr-2">
                    <span className="bg-foreground w-7 h-0.5 block"></span>
                    <span className="bg-foreground w-5 h-0.5 block ml-auto"></span>
                </button>
            </SheetTrigger>
            <SheetContent className="p-6 bg-background">
                <SheetHeader className="p-0">
                    <SheetTitle className="eyebrow font-normal">Menu</SheetTitle>
                </SheetHeader>
                <ul className="flex flex-col gap-6 mt-8">
                    {[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, ...links.slice(1)].map((link, i) => (
                        <li key={link.label}>
                            <Link
                                href={link.href}
                                target={"external" in link && link.external ? "_blank" : undefined}
                                onClick={() => setOpen(false)}
                                className="text-4xl font-semibold tracking-tight flex items-start gap-3 hover:text-accent transition-colors"
                            >
                                <span className="font-mono text-xs text-muted-foreground mt-2">0{i + 1}</span>
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="mt-auto space-y-4">
                    <div className="flex gap-4">
                        {site.socials.map((s) => (
                            <Link key={s.label} href={s.href} target="_blank" className="eyebrow hover:text-foreground">{s.label}</Link>
                        ))}
                    </div>
                    <Link
                        href={'/#contact'}
                        onClick={() => setOpen(false)}
                        className="block bg-foreground text-background p-4 text-center hover:bg-accent transition-colors"
                    >
                        Get in touch
                    </Link>
                </div>
            </SheetContent>
        </Sheet>
    )
}
