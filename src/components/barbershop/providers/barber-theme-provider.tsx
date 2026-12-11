"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type CSSProperties,
    type ReactNode,
} from "react";

type BarberTheme = "dark" | "light";

type BarberThemeContextType = {
    theme: BarberTheme;
    toggleTheme: () => void;
};

const BarberThemeContext =
    createContext<BarberThemeContextType | undefined>(undefined);

const themeVariables: Record<BarberTheme, CSSProperties> = {
    dark: {
        "--barber-bg": "#18191B",
        "--barber-surface": "#25272A",
        "--barber-elevated": "#303235",
        "--barber-primary": "#B8734E",
        "--barber-primary-hover": "#C9855F",
        "--barber-secondary": "#48272D",
        "--barber-accent": "#D5C4B2",
        "--barber-text": "#F7F4F0",
        "--barber-muted": "#A8A4A0",
        "--barber-border": "#3A3838",
    } as CSSProperties,
    light: {
        "--barber-bg": "#F5F1EC",
        "--barber-surface": "#FFFFFF",
        "--barber-elevated": "#EBE3DA",
        "--barber-primary": "#985638",
        "--barber-primary-hover": "#7D432B",
        "--barber-secondary": "#E8D8CF",
        "--barber-accent": "#48272D",
        "--barber-text": "#18191B",
        "--barber-muted": "#716A65",
        "--barber-border": "#D8CEC5",
    } as CSSProperties,
};

export function BarberThemeProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [theme, setTheme] = useState<BarberTheme>("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem(
            "the_gentlemens_den_theme"
        );

        if (savedTheme === "dark" || savedTheme === "light") {
            setTheme(savedTheme);
        }

        setMounted(true);
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme((current) => {
            const next = current === "dark" ? "light" : "dark";
            localStorage.setItem("the_gentlemens_den_theme", next);
            return next;
        });
    }, []);

    const value = useMemo(
        () => ({ theme, toggleTheme }),
        [theme, toggleTheme]
    );

    return (
        <BarberThemeContext.Provider value={value}>
            <div
                data-barber-theme={theme}
                style={{
                    ...themeVariables[theme],
                    backgroundColor: "var(--barber-bg)",
                    color: "var(--barber-text)",
                    minHeight: "100vh",
                }}
                className="barbershop-theme"
                suppressHydrationWarning
            >
                {children}
            </div>
        </BarberThemeContext.Provider>
    );
}

export function useBarberTheme() {
    const context = useContext(BarberThemeContext);

    if (!context) {
        throw new Error(
            "useBarberTheme must be used inside BarberThemeProvider"
        );
    }

    return context;
}