"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import type { ReactNode } from "react";
import type { SalonTheme } from "@/lib/salon/types";
import { SALON_STORAGE_KEYS, salonRead, salonWrite } from "@/lib/salon/storage";

type SalonContextType = {
    theme: SalonTheme;
    toggleTheme: () => void;
    setTheme: (theme: SalonTheme) => void;
    hydrated: boolean;
};

const SalonContext = createContext<SalonContextType | null>(null);

export function SalonProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<SalonTheme>("dark");
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const savedTheme = salonRead<SalonTheme>(
            SALON_STORAGE_KEYS.theme,
            "dark"
        );

        setThemeState(savedTheme);
        setHydrated(true);
    }, []);

    useEffect(() => {
        document.documentElement.dataset.salonTheme = theme;
    }, [theme]);

    const setTheme = useCallback((nextTheme: SalonTheme) => {
        setThemeState(nextTheme);
        salonWrite(SALON_STORAGE_KEYS.theme, nextTheme);
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme(theme === "dark" ? "light" : "dark");
    }, [theme, setTheme]);

    const value = useMemo(
        () => ({ theme, toggleTheme, setTheme, hydrated }),
        [theme, toggleTheme, setTheme, hydrated]
    );

    return (
        <SalonContext.Provider value={value}>
            <div
                data-salon-theme={theme}
                className="min-h-screen bg-[#171513] text-[#F5F0E8] transition-colors duration-500 data-[salon-theme=light]:bg-[#F7F3ED] data-[salon-theme=light]:text-[#26221F]"
            >
                {children}
            </div>
        </SalonContext.Provider>
    );
}

export function useSalon() {
    const context = useContext(SalonContext);

    if (!context) {
        throw new Error("useSalon must be used inside SalonProvider");
    }

    return context;
}