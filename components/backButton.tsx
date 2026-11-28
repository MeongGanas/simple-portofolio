"use client"

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation"

export default function BackButton() {
    const router = useRouter();

    return (
        <button
            className="group inline-flex items-center gap-2 border border-foreground px-6 py-3.5 hover:bg-foreground hover:text-background transition-colors duration-300"
            onClick={() => (window.history.length > 1 ? router.back() : router.push("/projects"))}
        >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to projects</span>
        </button>
    )
}
