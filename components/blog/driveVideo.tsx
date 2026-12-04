import { ArrowUpRight, Clapperboard } from "lucide-react";

type Lang = "en" | "id";

export type PostVideo = {
    driveUrl?: string;
    caption?: string;
    comingSoon?: boolean;
};

const copy = {
    en: {
        label: "Explainer video",
        open: "Open in Google Drive",
        soonTitle: "Video coming soon",
        soonBody: "The explainer video for this post is still being made. It will play right here once it is ready.",
        player: "Explainer video player",
    },
    id: {
        label: "Video penjelasan",
        open: "Buka di Google Drive",
        soonTitle: "Video segera hadir",
        soonBody: "Video penjelasan untuk tulisan ini sedang dibuat. Nanti videonya bisa diputar langsung di sini.",
        player: "Pemutar video penjelasan",
    },
} satisfies Record<Lang, Record<string, string>>;

/** Pulls the file id out of the usual Drive link shapes: /file/d/<id>/view, open?id=<id>, uc?id=<id>. */
export function driveFileId(url: string | undefined) {
    if (!url) return null;
    try {
        const u = new URL(url);
        if (!u.hostname.endsWith("drive.google.com")) return null;
        const fromPath = u.pathname.match(/\/file\/d\/([\w-]+)/)?.[1];
        return fromPath ?? u.searchParams.get("id");
    } catch {
        return null;
    }
}

export default function DriveVideo({ video, title, lang = "en" }: { video?: PostVideo | null; title: string; lang?: Lang }) {
    const t = copy[lang];
    const id = driveFileId(video?.driveUrl);

    if (!id) {
        if (!video?.comingSoon) return null;
        return (
            <figure className="flex aspect-video w-full flex-col items-center justify-center gap-4 border border-dashed border-foreground/25 bg-card px-6 text-center">
                <Clapperboard className="size-8 text-accent" aria-hidden />
                <div className="space-y-2">
                    <p className="eyebrow">{t.label}</p>
                    <p className="text-xl sm:text-2xl font-semibold tracking-tight">{t.soonTitle}</p>
                    <p className="mx-auto max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">{t.soonBody}</p>
                </div>
            </figure>
        );
    }

    const viewUrl = `https://drive.google.com/file/d/${id}/view`;

    return (
        <figure className="space-y-3">
            <div className="relative aspect-video w-full overflow-hidden border border-foreground/15 bg-foreground">
                <iframe
                    src={`https://drive.google.com/file/d/${id}/preview`}
                    title={`${t.player}: ${title}`}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    loading="lazy"
                    className="absolute inset-0 size-full"
                />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <span className="eyebrow">{video?.caption || t.label}</span>
                <a
                    href={viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-mono text-sm underline decoration-accent underline-offset-4 hover:text-accent transition-colors"
                >
                    {t.open}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
            </figcaption>
        </figure>
    );
}
