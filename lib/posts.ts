import { client } from "@/sanity/lib/client";

export type Post = {
    slug: string;
    title: string;
    description: string;
    /** ISO date, e.g. "2026-12-04" */
    date: string;
    tags: string[];
    readingTime: string;
    /** Language of the post body, e.g. "en" or "id". */
    lang: "en" | "id";
};

/** Studio posts appear within a minute even without the revalidate webhook. */
export const POSTS_FETCH_OPTIONS = { next: { tags: ["posts"], revalidate: 60 } };

const POSTS_QUERY = `*[_type == "post" && defined(slug.current) && defined(publishedAt)] | order(publishedAt desc) {
    title,
    "slug": slug.current,
    description,
    "date": publishedAt,
    "tags": coalesce(tags, []),
    "lang": coalesce(language, "id"),
    "text": pt::text(body)
}`;

type SanityPostRow = Omit<Post, "readingTime"> & { text: string | null };

export function readingTime(text: string | null | undefined) {
    const words = text?.trim().split(/\s+/).filter(Boolean).length ?? 0;
    return `${Math.max(1, Math.round(words / 200))} min read`;
}

/** All published posts from /studio, newest first. */
export async function getAllPosts(): Promise<Post[]> {
    try {
        const rows = await client.fetch<SanityPostRow[]>(POSTS_QUERY, {}, POSTS_FETCH_OPTIONS);
        return rows.map(({ text, ...row }) => ({ ...row, readingTime: readingTime(text) }));
    } catch (error) {
        // Keep the blog rendering (empty) if Sanity is unreachable.
        console.error("Failed to load posts from Sanity", error);
        return [];
    }
}

export async function getPost(slug: string) {
    return (await getAllPosts()).find((p) => p.slug === slug);
}

export function formatPostDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}
