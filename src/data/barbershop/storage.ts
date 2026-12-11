const PREFIX = "the_gentlemens_den_";

export const BARBERSHOP_STORAGE_KEYS = {
    theme: `${PREFIX}theme`,
    appointments: `${PREFIX}appointments`,
    customers: `${PREFIX}customers`,
    services: `${PREFIX}services`,
    barbers: `${PREFIX}barbers`,
    offers: `${PREFIX}offers`,
    gallery: `${PREFIX}gallery`,
    reviews: `${PREFIX}reviews`,
    messages: `${PREFIX}messages`,
    settings: `${PREFIX}settings`,
    clientSession: `${PREFIX}client_session`,
    adminSession: `${PREFIX}admin_session`,
    favorites: `${PREFIX}favorites`,
} as const;

export function barberRead<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;

    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

export function barberWrite<T>(key: string, value: T): void {
    if (typeof window === "undefined") return;

    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("THE GENTLEMEN'S DEN storage error:", error);
    }
}

export function barberRemove(key: string): void {
    if (typeof window === "undefined") return;

    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error("THE GENTLEMEN'S DEN storage error:", error);
    }
}

export function createBarberId(prefix = "item"): string {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}