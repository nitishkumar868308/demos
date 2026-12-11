"use client";

import {
    SALON_STORAGE_KEYS,
    salonRead,
    salonWrite,
} from "@/lib/salon/storage";

export type AdminUser = {
    id: string;
    name: string;
    email: string;
};

export type AdminRecord = {
    id: string;
    [key: string]: any;
};

const ADMIN_SESSION = "maison_elan_admin_session";

const DEFAULT_ADMIN = {
    email: "admin@maisonelan.com",
    password: "Admin@123",
    name: "Salon Administrator",
};

export const ADMIN_MODULES = {
    appointments: {
        title: "Appointments",
        description: "Manage salon bookings and appointment status.",
        storageKey: SALON_STORAGE_KEYS.appointments,
        fields: ["customerName", "serviceName", "stylistName", "date", "time", "status"],
        labels: ["Customer", "Service", "Stylist", "Date", "Time", "Status"],
    },
    customers: {
        title: "Customers",
        description: "Manage your salon customer database.",
        storageKey: SALON_STORAGE_KEYS.customers,
        fields: ["name", "email", "phone", "status"],
        labels: ["Name", "Email", "Phone", "Status"],
    },
    services: {
        title: "Services",
        description: "Manage treatments, pricing and service details.",
        storageKey: SALON_STORAGE_KEYS.services,
        fields: ["name", "category", "price", "duration", "status"],
        labels: ["Service", "Category", "Price", "Duration", "Status"],
    },
    stylists: {
        title: "Stylists",
        description: "Manage your salon professionals and team.",
        storageKey: SALON_STORAGE_KEYS.stylists,
        fields: ["name", "speciality", "experience", "status"],
        labels: ["Name", "Speciality", "Experience", "Status"],
    },
    offers: {
        title: "Offers & Coupons",
        description: "Create and manage promotional offers.",
        storageKey: SALON_STORAGE_KEYS.offers,
        fields: ["title", "code", "discount", "expiryDate", "status"],
        labels: ["Offer", "Code", "Discount", "Expiry", "Status"],
    },
    gallery: {
        title: "Gallery",
        description: "Manage salon portfolio and gallery entries.",
        storageKey: SALON_STORAGE_KEYS.gallery,
        fields: ["title", "image", "category", "status"],
        labels: ["Title", "Image URL", "Category", "Status"],
    },
    reviews: {
        title: "Reviews",
        description: "Monitor customer feedback.",
        storageKey: "maison_elan_reviews",
        fields: ["customerName", "rating", "comment", "status"],
        labels: ["Customer", "Rating", "Comment", "Status"],
    },
    messages: {
        title: "Messages",
        description: "Manage customer enquiries.",
        storageKey: "maison_elan_messages",
        fields: ["name", "email", "subject", "message", "status"],
        labels: ["Name", "Email", "Subject", "Message", "Status"],
    },
} as const;

export type AdminModule = keyof typeof ADMIN_MODULES;

export function adminLogin(email: string, password: string) {
    if (
        email.trim().toLowerCase() !== DEFAULT_ADMIN.email ||
        password !== DEFAULT_ADMIN.password
    ) {
        throw new Error("Invalid admin email or password.");
    }

    const admin: AdminUser = {
        id: "maison_admin_001",
        name: DEFAULT_ADMIN.name,
        email: DEFAULT_ADMIN.email,
    };

    salonWrite(ADMIN_SESSION, admin);
    salonWrite(SALON_STORAGE_KEYS.admin, admin);

    return admin;
}

export function getCurrentAdmin(): AdminUser | null {
    return salonRead<AdminUser | null>(ADMIN_SESSION, null);
}

export function adminLogout() {
    localStorage.removeItem(ADMIN_SESSION);
}

export function getAdminRecords(module: AdminModule): AdminRecord[] {
    return salonRead<AdminRecord[]>(
        ADMIN_MODULES[module].storageKey,
        []
    );
}

export function saveAdminRecords(
    module: AdminModule,
    records: AdminRecord[]
) {
    salonWrite(ADMIN_MODULES[module].storageKey, records);
}

export function addAdminRecord(
    module: AdminModule,
    values: Record<string, any>
) {
    const records = getAdminRecords(module);

    const record: AdminRecord = {
        ...values,
        id: `maison_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        createdAt: new Date().toISOString(),
    };

    saveAdminRecords(module, [record, ...records]);
    return record;
}

export function updateAdminRecord(
    module: AdminModule,
    id: string,
    values: Record<string, any>
) {
    const records = getAdminRecords(module);

    saveAdminRecords(
        module,
        records.map((record) =>
            record.id === id ? { ...record, ...values } : record
        )
    );
}

export function deleteAdminRecord(module: AdminModule, id: string) {
    const records = getAdminRecords(module);
    saveAdminRecords(
        module,
        records.filter((record) => record.id !== id)
    );
}

export function updateAppointmentStatus(id: string, status: string) {
    const appointments = getAdminRecords("appointments");

    saveAdminRecords(
        "appointments",
        appointments.map((item) =>
            item.id === id
                ? { ...item, status, updatedAt: new Date().toISOString() }
                : item
        )
    );
}