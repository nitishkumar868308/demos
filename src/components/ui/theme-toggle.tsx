
"use client";

import { Moon, Sun } from "lucide-react";
import type { ThemeMode } from "@/types/business";

interface ThemeToggleProps {
    theme: ThemeMode;
    onToggle: () => void;
}

export function ThemeToggle({
    theme,
    onToggle,
}: ThemeToggleProps) {
    const isDark = theme === "dark";

    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            className="flex items-center gap-2 rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-2.5 text-sm text-[var(--brand-text)] transition hover:opacity-80"
        >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}

            <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
        </button>
    );
}
