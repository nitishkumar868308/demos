
"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import {
    getCurrentClient,
    logoutClient,
    type ClientUser,
    updateClientProfile,
} from "@/lib/barbershop/client-storage";

type ClientContextType = {
    user: ClientUser | null;
    loading: boolean;
    theme: "dark" | "light";
    setTheme: (theme: "dark" | "light") => void;
    logout: () => void;
    refreshUser: () => void;
    updateProfile: (
        values: Pick<ClientUser, "name" | "email" | "phone">
    ) => ClientUser | null;
};

const ClientContext = createContext<ClientContextType | null>(null);
const THEME_KEY = "tgd_client_portal_theme";

export function useBarberClient() {
    const context = useContext(ClientContext);
    if (!context) throw new Error("useBarberClient must be used inside ClientProvider");
    return context;
}

export default function ClientProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<ClientUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [theme, setThemeState] = useState<"dark" | "light">("dark");

    useEffect(() => {
        setUser(getCurrentClient());

        const savedTheme = localStorage.getItem(THEME_KEY);
        if (savedTheme === "light" || savedTheme === "dark") {
            setThemeState(savedTheme);
        }

        setLoading(false);
    }, []);

    const setTheme = useCallback((value: "dark" | "light") => {
        setThemeState(value);
        localStorage.setItem(THEME_KEY, value);
    }, []);

    const logout = useCallback(() => {
        logoutClient();
        setUser(null);
    }, []);

    const refreshUser = useCallback(() => {
        setUser(getCurrentClient());
    }, []);

    const updateProfile = useCallback(
        (values: Pick<ClientUser, "name" | "email" | "phone">) => {
            if (!user) return null;
            const updated = updateClientProfile(user.id, values);
            setUser(updated);
            return updated;
        },
        [user]
    );

    return (
        <ClientContext.Provider
            value={{ user, loading, theme, setTheme, logout, refreshUser, updateProfile }}
        >
            <div
                data-client-theme={theme}
                className="min-h-screen"
                style={{
                    background: theme === "dark" ? "#18191B" : "#F5F1EC",
                    color: theme === "dark" ? "#F7F4F0" : "#18191B",
                    colorScheme: theme,
                    ["--client-bg" as string]: theme === "dark" ? "#18191B" : "#F5F1EC",
                    ["--client-surface" as string]: theme === "dark" ? "#25272A" : "#FFFFFF",
                    ["--client-border" as string]: theme === "dark" ? "#3A3838" : "#D8CEC5",
                    ["--client-text" as string]: theme === "dark" ? "#F7F4F0" : "#18191B",
                    ["--client-muted" as string]: theme === "dark" ? "#A8A4A0" : "#716A65",
                    ["--client-primary" as string]: theme === "dark" ? "#B8734E" : "#985638",
                }}
            >
                {children}
            </div>
        </ClientContext.Provider>
    );
}
