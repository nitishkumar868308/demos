const PREFIX = "maison_elan_";

export const SALON_STORAGE_KEYS = {
    theme: `${PREFIX}theme`,
    appointments: `${PREFIX}appointments`,
    customers: `${PREFIX}customers`,
    wishlist: `${PREFIX}wishlist`,
    profile: `${PREFIX}profile`,
    services: `${PREFIX}services`,
    stylists: `${PREFIX}stylists`,
    offers: `${PREFIX}offers`,
    gallery: `${PREFIX}gallery`,
    admin: `${PREFIX}admin`,
    settings: `${PREFIX}settings`,
} as const;

export function salonRead<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;

    try {
        const stored = localStorage.getItem(key);
        return stored ? (JSON.parse(stored) as T) : fallback;
    } catch {
        return fallback;
    }
}

export function salonWrite<T>(key: string, value: T): void {
    if (typeof window === "undefined") return;

    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("MAISON ÉLAN storage error:", error);
    }
}

export function salonRemove(key: string): void {
    if (typeof window !== "undefined") {
        localStorage.removeItem(key);
    }
}