export default function SectionHeading({
    index,
    title,
    aside,
}: {
    index: string;
    title: React.ReactNode;
    aside?: React.ReactNode;
}) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-foreground/15 pb-6">
            <div className="space-y-3">
                <span className="eyebrow">({index})</span>
                <h2 className="title">{title}</h2>
            </div>
            {aside}
        </div>
    );
}
