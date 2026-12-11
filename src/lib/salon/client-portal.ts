"use client";

import {
    SALON_STORAGE_KEYS,
    salonRead,
    salonWrite,
} from "@/lib/salon/storage";

function createSalonId() {
  return `client_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export type SalonClientUser = {
    id: string;
    name: string;
    email: string;
    phone: string;
    password: string;
    createdAt: string;
};

export type SalonClientSession = {
    userId: string;
};

const USERS_KEY = "maison_elan_client_users";
const SESSION_KEY = "maison_elan_client_session";
const FAVORITES_KEY = "maison_elan_client_favorites";
const SETTINGS_KEY = "maison_elan_client_settings";

export function readClientUsers(): SalonClientUser[] {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function saveClientUsers(users: SalonClientUser[]) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getClientSession(): SalonClientSession | null {
    if (typeof window === "undefined") return null;
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

export function getCurrentClient(): SalonClientUser | null {
    const session = getClientSession();
    if (!session) return null;

    return readClientUsers().find((user) => user.id === session.userId) || null;
}

export function registerClient(input: {
    name: string;
    email: string;
    phone: string;
    password: string;
}) {
    const users = readClientUsers();
    const email = input.email.trim().toLowerCase();

    if (users.some((user) => user.email.toLowerCase() === email)) {
        throw new Error("An account with this email already exists.");
    }

    const user: SalonClientUser = {
        id: createSalonId(),
        name: input.name.trim(),
        email,
        phone: input.phone.trim(),
        password: input.password,
        createdAt: new Date().toISOString(),
    };

    saveClientUsers([...users, user]);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));

    return user;
}

export function loginClient(email: string, password: string) {
    const user = readClientUsers().find(
        (item) =>
            item.email.toLowerCase() === email.trim().toLowerCase() &&
            item.password === password
    );

    if (!user) {
        throw new Error("Invalid email or password.");
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
    return user;
}

export function logoutClient() {
    localStorage.removeItem(SESSION_KEY);
}

export function updateClientProfile(
    userId: string,
    updates: Partial<Pick<SalonClientUser, "name" | "email" | "phone">>
) {
    const users = readClientUsers();
    const updated = users.map((user) =>
        user.id === userId ? { ...user, ...updates } : user
    );
    saveClientUsers(updated);
}

export function getClientBookings(user: SalonClientUser) {
    const appointments = salonRead(SALON_STORAGE_KEYS.appointments, []) as any[];

    return appointments.filter((booking) => {
        const emailMatch =
            booking.email?.toLowerCase() === user.email.toLowerCase();
        const phoneMatch = booking.phone === user.phone;
        const userMatch = booking.customerId === user.id;

        return emailMatch || phoneMatch || userMatch;
    });
}

export function cancelClientBooking(bookingId: string) {
    const appointments = salonRead(SALON_STORAGE_KEYS.appointments, []) as any[];

    const updated = appointments.map((booking) =>
        booking.id === bookingId
            ? { ...booking, status: "cancelled", updatedAt: new Date().toISOString() }
            : booking
    );

    salonWrite(SALON_STORAGE_KEYS.appointments, updated);
}

export function getClientFavorites(userId: string): string[] {
    if (typeof window === "undefined") return [];

    const all = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "{}");
    return all[userId] || [];
}

export function toggleClientFavorite(userId: string, itemId: string) {
    const all = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "{}");
    const current: string[] = all[userId] || [];

    all[userId] = current.includes(itemId)
        ? current.filter((id) => id !== itemId)
        : [...current, itemId];

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(all));
    return all[userId] as string[];
}

export function getClientSettings(userId: string) {
    const all =
        typeof window === "undefined"
            ? {}
            : JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");

    return (
        all[userId] || {
            bookingUpdates: true,
            promotionalEmails: false,
            reminders: true,
        }
    );
}

export function saveClientSettings(userId: string, settings: object) {
    const all = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
    all[userId] = settings;
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(all));
}