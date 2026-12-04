import { defineArrayMember, defineField, defineType } from "sanity";

/** Simple rich text used inside callouts and definitions. */
const simpleBlock = defineArrayMember({
    type: "block",
    styles: [{ title: "Normal", value: "normal" }],
    lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
    ],
});

export const postType = defineType({
    name: "post",
    title: "Blog post",
    type: "document",
    fields: [
        defineField({
            name: "title",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "slug",
            type: "slug",
            description: "The URL of the post: /blog/<slug>. Click Generate to create it from the title.",
            options: { source: "title", maxLength: 96 },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "description",
            type: "text",
            rows: 3,
            description: "Short summary shown on the blog list and in search results.",
            validation: (rule) => rule.required().max(300),
        }),
        defineField({
            name: "publishedAt",
            title: "Published date",
            type: "date",
            initialValue: () => new Date().toISOString().slice(0, 10),
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "language",
            type: "string",
            options: {
                list: [
                    { title: "Bahasa Indonesia", value: "id" },
                    { title: "English", value: "en" },
                ],
                layout: "radio",
                direction: "horizontal",
            },
            initialValue: "id",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "tags",
            type: "array",
            of: [{ type: "string" }],
            options: { layout: "tags" },
        }),
        defineField({
            name: "coverImage",
            title: "Cover image",
            type: "image",
            options: { hotspot: true },
            fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
        }),
        defineField({
            name: "video",
            title: "Explainer video (Google Drive)",
            type: "object",
            description: "Shown above the article: an embedded player plus an \"Open in Google Drive\" link.",
            options: { collapsible: true, collapsed: false },
            fields: [
                defineField({
                    name: "driveUrl",
                    title: "Google Drive link",
                    type: "url",
                    description:
                        "Paste the share link (drive.google.com/file/d/…/view). In Drive, set General access to \"Anyone with the link\" or the video won't play for visitors.",
                    validation: (rule) =>
                        rule.uri({ scheme: ["https"] }).custom((value) => {
                            if (!value) return true;
                            return /drive\.google\.com/.test(value) && /\/file\/d\/|[?&]id=/.test(value)
                                ? true
                                : "Use a Google Drive file link, e.g. https://drive.google.com/file/d/<id>/view";
                        }),
                }),
                defineField({
                    name: "caption",
                    type: "string",
                    description: "Optional, e.g. \"Video penjelasan (12 menit)\".",
                }),
                defineField({
                    name: "comingSoon",
                    title: "Show \"video coming soon\" while there is no link",
                    type: "boolean",
                    initialValue: false,
                }),
            ],
        }),
        defineField({
            name: "body",
            type: "array",
            validation: (rule) => rule.required(),
            of: [
                defineArrayMember({
                    type: "block",
                    styles: [
                        { title: "Normal", value: "normal" },
                        { title: "Heading 2 (shows in table of contents)", value: "h2" },
                        { title: "Heading 3", value: "h3" },
                        { title: "Quote", value: "blockquote" },
                    ],
                    marks: {
                        decorators: [
                            { title: "Bold", value: "strong" },
                            { title: "Italic", value: "em" },
                            { title: "Code", value: "code" },
                            { title: "Underline", value: "underline" },
                        ],
                        annotations: [
                            defineArrayMember({
                                name: "link",
                                type: "object",
                                title: "Link",
                                fields: [
                                    defineField({
                                        name: "href",
                                        type: "url",
                                        validation: (rule) =>
                                            rule.uri({ allowRelative: true, scheme: ["http", "https", "mailto"] }),
                                    }),
                                ],
                            }),
                        ],
                    },
                }),
                defineArrayMember({
                    type: "image",
                    options: { hotspot: true },
                    fields: [
                        defineField({ name: "alt", title: "Alt text", type: "string" }),
                        defineField({ name: "caption", type: "string" }),
                    ],
                }),
                defineArrayMember({
                    type: "code",
                    options: { withFilename: true },
                }),
                defineArrayMember({
                    name: "definition",
                    title: "Definition box",
                    type: "object",
                    fields: [
                        defineField({ name: "term", type: "string", validation: (rule) => rule.required() }),
                        defineField({ name: "content", type: "array", of: [simpleBlock] }),
                    ],
                    preview: { select: { title: "term" }, prepare: ({ title }) => ({ title: `Definition: ${title}` }) },
                }),
                defineArrayMember({
                    name: "callout",
                    title: "Callout / note",
                    type: "object",
                    fields: [
                        defineField({ name: "title", type: "string" }),
                        defineField({ name: "content", type: "array", of: [simpleBlock] }),
                    ],
                    preview: { select: { title: "title" }, prepare: ({ title }) => ({ title: `Callout: ${title ?? "Note"}` }) },
                }),
                defineArrayMember({
                    name: "table",
                    title: "Table",
                    type: "object",
                    fields: [
                        defineField({
                            name: "rows",
                            type: "array",
                            description: "The first row is used as the header.",
                            of: [
                                defineArrayMember({
                                    name: "row",
                                    type: "object",
                                    fields: [defineField({ name: "cells", type: "array", of: [{ type: "string" }] })],
                                    preview: {
                                        select: { cells: "cells" },
                                        prepare: ({ cells }) => ({ title: (cells as string[] | undefined)?.join("  |  ") ?? "Empty row" }),
                                    },
                                }),
                            ],
                        }),
                    ],
                    preview: {
                        select: { rows: "rows" },
                        prepare: ({ rows }) => ({ title: `Table (${(rows as unknown[] | undefined)?.length ?? 0} rows)` }),
                    },
                }),
            ],
        }),
    ],
    orderings: [{ title: "Newest first", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
    preview: {
        select: { title: "title", subtitle: "publishedAt", media: "coverImage" },
    },
});
