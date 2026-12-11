"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";
import {
    getAdminSession,
    getAdminTheme,
    saveAdminTheme,
    setAdminSession,
} from "@/lib/barbershop/admin-storage";

type AdminContextType = {
    authenticated: boolean;
    loading: boolean;
    theme: "dark" | "light";
    login: () => void;
    logout: () => void;
    toggleTheme: () => void;
};

const AdminContext = createContext<AdminContextType | null>(null);

export function useBarberAdmin() {
    const context = useContext(AdminContext);
    if (!context) {
        throw new Error("useBarberAdmin must be used inside AdminProvider");
    }
    return context;
}

export default function AdminProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [authenticated, setAuthenticated] = useState(false);
    const [theme, setTheme] = useState<"dark" | "light">("dark");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setAuthenticated(getAdminSession());
        setTheme(getAdminTheme());
        setLoading(false);
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute("data-admin-theme", theme);
        saveAdminTheme(theme);
    }, [theme]);

    const login = useCallback(() => {
        setAdminSession(true);
        setAuthenticated(true);
    }, []);

    const logout = useCallback(() => {
        setAdminSession(false);
        setAuthenticated(false);
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme((current) => (current === "dark" ? "light" : "dark"));
    }, []);

    return (
        <AdminContext.Provider
            value={{
                authenticated,
                loading,
                theme,
                login,
                logout,
                toggleTheme,
            }}
        >
            {children}
        </AdminContext.Provider>
    );
}