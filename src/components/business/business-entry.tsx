
"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
    ArrowDown,
    ArrowRight,
    Sparkles,
} from "lucide-react";

import type {
    BusinessConfig,
    DashboardSurface,
    ThemeMode,
} from "@/types/business";

import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
    getBusinessTheme,
    saveBusinessTheme,
} from "@/lib/theme/theme";

interface BusinessEntryProps {
    business: BusinessConfig;
}

export function BusinessEntry({
    business,
}: BusinessEntryProps) {
    const [theme, setTheme] = useState<ThemeMode>("dark");

    useEffect(() => {
        setTheme(
            getBusinessTheme(business.id, "website")
        );
    }, [business.id]);

    const colors = business.theme[theme];

    const brandStyle = {
        "--brand-background": colors.background,
        "--brand-surface": colors.surface,
        "--brand-primary": colors.primary,
        "--brand-secondary": colors.secondary,
        "--brand-accent": colors.accent,
        "--brand-text": colors.text,
        "--brand-muted": colors.muted,
        "--brand-border": colors.border,
    } as CSSProperties;

    const toggleTheme = () => {
        const nextTheme: ThemeMode =
            theme === "dark" ? "light" : "dark";

        setTheme(nextTheme);

        const surface: DashboardSurface = "website";

        saveBusinessTheme(
            business.id,
            surface,
            nextTheme
        );
    };

    const isSpa = business.id === "spa";
    const isSalon = business.id === "salon";

    return (
        <main
            data-theme={theme}
            style={{
                ...brandStyle,
                backgroundColor: colors.background,
                color: colors.text,
            }}
            className="min-h-screen overflow-hidden transition-colors duration-500"
        >
            <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
                <Link
                    href={`/${business.id}`}
                    className="text-xl font-semibold tracking-[0.16em]"
                >
                    {business.logoText}
                </Link>

                <div className="flex items-center gap-3">
                    <ThemeToggle
                        theme={theme}
                        onToggle={toggleTheme}
                    />

                    <Link
                        href="#foundation"
                        className="hidden rounded-full border border-[var(--brand-border)] px-5 py-3 text-sm transition hover:border-[var(--brand-primary)] sm:block"
                    >
                        Discover <ArrowRight className="ml-2 inline" size={15} />
                    </Link>
                </div>
            </header>

            <section className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-6 py-20 lg:px-12">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-1/2 h-[450px] w-[450px] -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
                    style={{ backgroundColor: colors.primary }}
                />

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative max-w-4xl"
                >
                    <div
                        className="mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs tracking-[0.2em]"
                        style={{
                            borderColor: colors.border,
                            color: colors.primary,
                        }}
                    >
                        <Sparkles size={14} />
                        {business.hero.eyebrow}
                    </div>

                    <h1
                        className={`max-w-4xl text-5xl leading-[1.12] tracking-tight sm:text-6xl lg:text-8xl ${isSpa || isSalon
                                ? "font-serif"
                                : "font-bold"
                            }`}
                    >
                        {business.hero.title}
                    </h1>

                    <p
                        className="mt-8 max-w-2xl text-base leading-8 sm:text-lg"
                        style={{ color: colors.muted }}
                    >
                        {business.hero.description}
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            href="#foundation"
                            className="inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold transition hover:brightness-110"
                            style={{
                                backgroundColor: colors.primary,
                                color: colors.background,
                            }}
                        >
                            {business.hero.primaryCta}
                            <ArrowRight size={17} />
                        </Link>

                        <Link
                            href="#foundation"
                            className="inline-flex items-center gap-3 rounded-full border px-7 py-4 text-sm transition hover:bg-white/5"
                            style={{ borderColor: colors.border }}
                        >
                            {business.hero.secondaryCta}
                        </Link>
                    </div>
                </motion.div>

                <div className="absolute bottom-8 left-6 flex items-center gap-3 lg:left-12">
                    <div
                        className="h-px w-12"
                        style={{ backgroundColor: colors.primary }}
                    />
                    <span
                        className="text-xs tracking-[0.2em]"
                        style={{ color: colors.muted }}
                    >
                        ESTABLISH YOUR EXPERIENCE
                    </span>
                </div>
            </section>

            <section
                id="foundation"
                className="border-t px-6 py-20 lg:px-12"
                style={{ borderColor: colors.border }}
            >
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                        <div>
                            <p
                                className="text-xs tracking-[0.25em]"
                                style={{ color: colors.primary }}
                            >
                                OUR IDENTITY
                            </p>

                            <h2 className="mt-4 max-w-2xl font-serif text-3xl sm:text-5xl">
                                {business.tagline}
                            </h2>
                        </div>

                        <p
                            className="max-w-md text-sm leading-7"
                            style={{ color: colors.muted }}
                        >
                            {business.description}
                        </p>
                    </div>

                    <div className="mt-14 grid gap-5 md:grid-cols-3">
                        {[
                            {
                                title: "Independent Brand",
                                description:
                                    "A dedicated identity, theme and business configuration.",
                            },
                            {
                                title: "Connected Experience",
                                description:
                                    "A future-ready website, client portal and admin CRM.",
                            },
                            {
                                title: "Isolated Business Data",
                                description:
                                    "Independent records and preferences for this business.",
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.12 }}
                                className="rounded-2xl border p-7"
                                style={{
                                    borderColor: colors.border,
                                    backgroundColor: colors.surface,
                                }}
                            >
                                <div
                                    className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl"
                                    style={{
                                        backgroundColor: colors.secondary,
                                        color: colors.primary,
                                    }}
                                >
                                    <Sparkles size={19} />
                                </div>

                                <h3 className="text-lg font-semibold">
                                    {item.title}
                                </h3>

                                <p
                                    className="mt-3 text-sm leading-7"
                                    style={{ color: colors.muted }}
                                >
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 flex items-center gap-2 text-sm" style={{ color: colors.muted }}>
                        <ArrowDown size={16} />
                        {business.type} · Foundation Preview
                    </div>
                </div>
            </section>

            <footer
                className="border-t px-6 py-8 text-center text-xs"
                style={{
                    borderColor: colors.border,
                    color: colors.muted,
                }}
            >
                {business.displayName} · Independent Business Experience · Demo
            </footer>
        </main>
    );
}
