import Image from "next/image"

type Skill = { name: string; src?: string; short?: string };

export const skills: Skill[] = [
    { name: "Next.js", src: "/nextdotjs.svg" },
    { name: "React", src: "/react.svg" },
    { name: "TypeScript", src: "/typescript.svg" },
    { name: "JavaScript", short: "JS" },
    { name: "Tailwind CSS", src: "/tailwindcss.svg" },
    { name: "Shadcn UI", src: "/shadcnui.svg" },
    { name: "Node.js", short: "N" },
    { name: "Laravel", src: "/laravel.svg" },
    { name: "PHP", src: "/php.svg" },
    { name: "Python", src: "/python.svg" },
    { name: "FastAPI", short: "FA" },
    { name: "MySQL", src: "/mysql.svg" },
    { name: "Supabase", src: "/supabase.svg" },
    { name: "Git", short: "G" },
]

function SkillIcon({ skill, className }: { skill: Skill; className: string }) {
    if (skill.src) {
        return <Image src={skill.src} width={36} height={36} alt="" className={className} />
    }
    return (
        <span aria-hidden className={`${className} grid place-items-center bg-foreground text-background font-mono text-[0.65rem] font-semibold`}>
            {skill.short}
        </span>
    )
}

export default function Skills() {
    return (
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 border-l border-t border-foreground/15">
            {skills.map((skill) => (
                <li
                    key={skill.name}
                    className="group flex flex-col items-start gap-4 border-r border-b border-foreground/15 p-5 transition-colors hover:bg-card"
                >
                    <SkillIcon skill={skill} className="size-8 sm:size-9 shrink-0 grayscale group-hover:grayscale-0 transition-all duration-300" />
                    <span className="text-sm sm:text-base font-medium">{skill.name}</span>
                </li>
            ))}
        </ul>
    )
}

export function SkillsMarquee() {
    const row = [...skills, ...skills];
    return (
        <div
            className="relative overflow-hidden border-y border-foreground/15 py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
            aria-label="Technologies I work with"
        >
            <ul className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                {row.map((skill, i) => (
                    <li key={`${skill.name}-${i}`} aria-hidden={i >= skills.length} className="flex items-center gap-3 px-8 text-2xl sm:text-3xl font-semibold tracking-tight whitespace-nowrap">
                        <SkillIcon skill={skill} className="size-7 sm:size-8" />
                        {skill.name}
                        <span className="ml-8 text-accent font-serif italic font-normal">✦</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}
