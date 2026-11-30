import { ImageResponse } from "next/og";

// Mirrors the "F" mark beside the name in the navbar:
// a dark square with an italic Instrument Serif "F".
const INK = "#141311";
const PAPER = "#f5f3ee";

async function loadInstrumentSerifItalic(): Promise<ArrayBuffer | null> {
    try {
        const css = await (
            await fetch("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&text=F")
        ).text();
        const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
        if (!url) return null;
        const res = await fetch(url);
        return res.ok ? await res.arrayBuffer() : null;
    } catch {
        // Offline build: fall back to the default font rather than failing.
        return null;
    }
}

export async function brandIcon(size: number) {
    const font = await loadInstrumentSerifItalic();

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: INK,
                    color: PAPER,
                    fontFamily: font ? "Instrument Serif" : "serif",
                    fontStyle: "italic",
                    fontSize: size * 0.72,
                    lineHeight: 1,
                    // Optically centre the italic glyph.
                    paddingRight: size * 0.04,
                    paddingTop: size * 0.06,
                }}
            >
                F
            </div>
        ),
        {
            width: size,
            height: size,
            fonts: font ? [{ name: "Instrument Serif", data: font, style: "italic", weight: 400 }] : undefined,
        }
    );
}
