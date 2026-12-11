export type AdminRecord = {
    id: string;
    name: string;
    description?: string;
    price?: number;
    duration?: string;
    category?: string;
    image?: string;
    status?: string;
    createdAt?: string;
    [key: string]: unknown;
};

export type AdminAppointment = {
    id: string;
    clientId?: string;
    name?: string;
    email?: string;
    phone?: string;
    service?: string;
    serviceId?: string;
    barber?: string;
    barberId?: string;
    date?: string;
    time?: string;
    notes?: string;
    status?: "Pending" | "Confirmed" | "Completed" | "Cancelled";
    createdAt?: string;
    [key: string]: unknown;
};

export type AdminSettings = {
    businessName: string;
    tagline: string;
    email: string;
    phone: string;
    address: string;
    openingTime: string;
    closingTime: string;
    currency: string;
    allowOnlineBooking: boolean;
};

const KEYS = {
    session: "tgd_admin_session",
    theme: "tgd_admin_theme",
    services: "tgd_admin_services",
    barbers: "tgd_admin_barbers",
    offers: "tgd_admin_offers",
    gallery: "tgd_admin_gallery",
    settings: "tgd_admin_settings",
    bookings: "tgd_public_bookings",
};

const defaultServices: AdminRecord[] = [
    {
        id: "admin-service-1",
        name: "Signature Haircut",
        description: "Precision haircut with consultation and styling.",
        price: 600,
        duration: "45 min",
        category: "Hair",
        status: "Active",
    },
    {
        id: "admin-service-2",
        name: "Premium Beard Grooming",
        description: "Beard shaping, hot towel and finishing treatment.",
        price: 400,
        duration: "30 min",
        category: "Beard",
        status: "Active",
    },
    {
        id: "admin-service-3",
        name: "The Gentleman Package",
        description: "Signature haircut and premium beard grooming.",
        price: 900,
        duration: "75 min",
        category: "Package",
        status: "Active",
    },
];

const defaultBarbers: AdminRecord[] = [
    {
        id: "admin-barber-1",
        name: "Arjun Rathore",
        description: "Senior Barber – Classic and modern haircuts.",
        category: "Senior Barber",
        duration: "5 years experience",
        status: "Active",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    },
    {
        id: "admin-barber-2",
        name: "Kabir Singh",
        description: "Beard specialist and contemporary styling.",
        category: "Style Specialist",
        duration: "3 years experience",
        status: "Active",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    },
];

const defaultOffers: AdminRecord[] = [
    {
        id: "admin-offer-1",
        name: "The First Visit",
        description: "A special welcome offer for first-time customers.",
        price: 15,
        category: "15% OFF",
        status: "Active",
    },
];

const defaultGallery: AdminRecord[] = [
    {
        id: "admin-gallery-1",
        name: "The Classic Cut",
        category: "Haircut",
        image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1",
        status: "Published",
    },
    {
        id: "admin-gallery-2",
        name: "The Art of Grooming",
        category: "Grooming",
        image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033",
        status: "Published",
    },
];

const defaultSettings: AdminSettings = {
    businessName: "THE GENTLEMEN'S DEN",
    tagline: "Precision. Character. Craft.",
    email: "hello@gentlemensden.demo",
    phone: "+91 90000 00000",
    address: "Your business address",
    openingTime: "10:00",
    closingTime: "21:00",
    currency: "INR",
    allowOnlineBooking: true,
};

function read<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;

    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

function write<T>(key: string, value: T): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(key, JSON.stringify(value));
}

export function getAdminSession(): boolean {
    return read<boolean>(KEYS.session, false);
}

export function setAdminSession(value: boolean): void {
    write(KEYS.session, value);
}

export function getAdminTheme(): "dark" | "light" {
    return read<"dark" | "light">(KEYS.theme, "dark");
}

export function saveAdminTheme(theme: "dark" | "light"): void {
    write(KEYS.theme, theme);
}

export function getAdminRecords(
    type: "services" | "barbers" | "offers" | "gallery"
): AdminRecord[] {
    const defaults = {
        services: defaultServices,
        barbers: defaultBarbers,
        offers: defaultOffers,
        gallery: defaultGallery,
    };

    const records = read<AdminRecord[] | null>(KEYS[type], null);
    if (records) return records;

    write(KEYS[type], defaults[type]);
    return defaults[type];
}

export function saveAdminRecords(
    type: "services" | "barbers" | "offers" | "gallery",
    records: AdminRecord[]
): void {
    write(KEYS[type], records);
}

export function getAdminAppointments(): AdminAppointment[] {
    const records = read<AdminAppointment[]>(KEYS.bookings, []);
    return Array.isArray(records) ? records : [];
}

export function saveAdminAppointments(
    appointments: AdminAppointment[]
): void {
    write(KEYS.bookings, appointments);
}

export function getAdminSettings(): AdminSettings {
    const stored = read<AdminSettings | null>(KEYS.settings, null);
    return stored ? { ...defaultSettings, ...stored } : defaultSettings;
}

export function saveAdminSettings(settings: AdminSettings): void {
    write(KEYS.settings, settings);
}