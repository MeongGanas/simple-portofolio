export default function AboutCard({ title, subtitle, date, description }: { title: string, subtitle: string, date: string, description?: string }) {
    return (
        <div className="group grid gap-2 sm:grid-cols-[1fr_auto] sm:gap-8 border-b border-foreground/15 py-6">
            <div className="space-y-1.5">
                <h4 className="text-xl sm:text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent">{title}</h4>
                <p className="text-base sm:text-lg">{subtitle}</p>
                {description && <p className="text-muted-foreground text-base leading-relaxed max-w-xl pt-1">{description}</p>}
            </div>
            <span className="font-mono text-xs sm:text-sm text-muted-foreground uppercase tracking-wider sm:text-right sm:pt-2 order-first sm:order-none">
                {date}
            </span>
        </div>
    )
}
