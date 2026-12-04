import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
    pageExtensions: ["ts", "tsx", "md", "mdx"],
    allowedDevOrigins: ["192.168.100.126"],
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "cdn.sanity.io",
            },
        ],
    },
};

const withMDX = createMDX({
    options: {
        // Plugins are passed by name so they work with Turbopack.
        remarkPlugins: [["remark-gfm"]],
    },
});

export default withMDX(nextConfig);
