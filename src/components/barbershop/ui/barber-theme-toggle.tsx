"use client";

import { Moon, Sun } from "lucide-react";
import { useBarberTheme } from "../providers/barber-theme-provider";

export function BarberThemeToggle() {
    const { theme, toggleTheme } = useBarberTheme();

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 hover:scale-105"
            style={{
                borderColor: "var(--barber-border)",
                background: "var(--barber-surface)",
                color: "var(--barber-text)",
            }}
        >
            {theme === "dark" ? (
                <Sun size={17} />
            ) : (
                <Moon size={17} />
            )}
        </button>
    );
}