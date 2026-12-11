"use client";

import { Moon, Sun } from "lucide-react";
import { useSalon } from "../providers/salon-provider";

export function SalonThemeToggle() {
    const { theme, toggleTheme, hydrated } = useSalon();

    if (!hydrated) {
        return (
            <div
                className="h-10 w-10 rounded-full border border-white/10"
                aria-hidden="true"
            />
        );
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title="Change appearance"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-current/15 transition hover:border-[#C6A477] hover:text-[#C6A477]"
        >
            {theme === "dark" ? (
                <Sun size={17} strokeWidth={1.5} />
            ) : (
                <Moon size={17} strokeWidth={1.5} />
            )}
        </button>
    );
}