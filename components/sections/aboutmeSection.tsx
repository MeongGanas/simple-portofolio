"use client"
import { fadeInAnimation } from "@/lib/utils";
import { motion } from 'framer-motion'
import AboutCard from "../aboutCard";
import Skills from "../skills";
import SectionHeading from "../sectionHeading";

const stats = [
    { value: "3.87", label: "GPA / 4.00" },
    { value: "9th", label: "Athena CTF 2026 · International" },
    { value: "3", label: "Professional roles" },
];

const experience = [
    {
        title: "Data Engineer",
        subtitle: "SatuData Universitas Hasanuddin",
        date: "2026 — 2027",
        description:
            "Design and automate ETL/ELT pipelines and model the data warehouse with Python and SQL, delivering reliable, efficient, analysis-ready data for business analytics.",
    },
    {
        title: "Web Developer",
        subtitle: "PT. Celebes Solusi Digital · Production Team",
        date: "2024 — 2025",
        description:
            "Built and maintained landing pages for both internal use and clients, and contributed to an internal attendance web app for the company.",
    },
    {
        title: "Web Developer",
        subtitle: "Balai Pengelolaan Hutan Lestari Wilayah XV Sulawesi Selatan",
        date: "2024",
        description:
            "Built a website for the sustainable forest management office, sharing information on conservation, forest management and environmental preservation programs.",
    },
];

const activities = [
    {
        title: "PPUPIK Community Service",
        subtitle: "Posko UKM Jasuda",
        date: "2026",
        description:
            "Designed and built a modern e-commerce site for a local small business, replacing their old platform with a smoother checkout experience to grow online sales.",
    },
    {
        title: "Student Council (OSIS)",
        subtitle: "SMK Telkom Makassar",
        date: "2024",
        description:
            "Built the student council's information website, mentored new students during orientation (MPLS), and coordinated competitions at PORSENI.",
    },
];

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay },
});

export default function AboutMeSection() {
    return (
        <section className="scroll-mt-20 py-24 sm:py-32 bg-card/60 border-t border-foreground/15" id="about">
            <div className="container space-y-20">
                <motion.div
                    className="space-y-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInAnimation}
                >
                    <SectionHeading index="02" title={<>About <span className="font-serif italic font-normal">me</span></>} />

                    <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
                        <div className="space-y-6 text-lg sm:text-xl leading-relaxed text-muted-foreground">
                            <p className="text-2xl sm:text-3xl leading-snug text-foreground tracking-tight">
                                I&apos;m an Informatics Engineering student at Universitas Hasanuddin with hands-on experience in
                                full-stack development and data engineering.
                            </p>
                            <p>
                                On the web, I build products end to end — crafting interfaces with React and Next.js and architecting
                                backends with Laravel, Node.js or FastAPI. On the data side, I design ETL/ELT pipelines and model data
                                warehouses with Python and SQL so teams get reliable, analysis-ready data.
                            </p>
                            <p>
                                I&apos;m a problem solver at heart who works well under pressure, always eager to learn new technologies
                                and translate complex requirements into clean, maintainable systems.
                            </p>
                        </div>

                        <dl className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-px bg-foreground/15 border border-foreground/15 self-start">
                            {stats.map((s) => (
                                <div key={s.label} className="bg-background p-6 space-y-1">
                                    <dt className="text-3xl sm:text-4xl font-semibold tracking-tight">{s.value}</dt>
                                    <dd className="eyebrow">{s.label}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    <motion.div {...reveal()}>
                        <h3 className="eyebrow border-b border-foreground pb-3">Experience</h3>
                        {experience.map((item) => (
                            <AboutCard key={item.subtitle} {...item} />
                        ))}
                    </motion.div>

                    <div className="space-y-12">
                        <motion.div {...reveal(0.1)}>
                            <h3 className="eyebrow border-b border-foreground pb-3">Education</h3>
                            <AboutCard
                                title="Universitas Hasanuddin"
                                subtitle="Bachelor of Informatics Engineering · GPA 3.87"
                                date="Aug 2025 — Present"
                                description="Focus on web programming, web development and data engineering. 9th place at Athena CTF 2026, an international Capture The Flag competition."
                            />
                        </motion.div>

                        <motion.div {...reveal(0.2)}>
                            <h3 className="eyebrow border-b border-foreground pb-3">Leadership &amp; Activities</h3>
                            {activities.map((item) => (
                                <AboutCard key={item.title} {...item} />
                            ))}
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInAnimation}
                >
                    <h3 className="eyebrow border-b border-foreground pb-3 mb-8">Toolkit</h3>
                    <Skills />
                </motion.div>
            </div>
        </section>
    )
}
