
export type BusinessId = "spa" | "salon" | "barbershop";

export type DashboardSurface = "website" | "client" | "admin";

export type ThemeMode = "dark" | "light";

export interface BrandColors {
    background: string;
    surface: string;
    surfaceElevated: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    muted: string;
    border: string;
}

export interface BusinessTheme {
    dark: BrandColors;
    light: BrandColors;
}

export interface BusinessService {
    id: string;
    name: string;
    description: string;
    category: string;
    image: string;
    duration: number;
    price: number;
    availableStaffIds: string[];
    includedFeatures: string[];
    isActive: boolean;
}

export interface BusinessStaff {
    id: string;
    name: string;
    designation: string;
    specialization: string[];
    image: string;
    experience: string;
    serviceIds: string[];
    isAvailable: boolean;
}

export interface BusinessNavigationItem {
    label: string;
    href: string;
}

export interface BusinessConfig {
    id: BusinessId;
    type: string;
    displayName: string;
    shortName: string;
    tagline: string;
    description: string;
    logoText: string;
    theme: BusinessTheme;
    typography: {
        heading: string;
        body: string;
    };
    navigation: BusinessNavigationItem[];
    hero: {
        eyebrow: string;
        title: string;
        description: string;
        image: string;
        imageAlt: string;
        primaryCta: string;
        secondaryCta: string;
    };
    services: BusinessService[];
    staff: BusinessStaff[];
    contact: {
        phone: string;
        email: string;
        address: string;
    };
    businessHours: {
        day: string;
        hours: string;
    }[];
    booking: {
        enabled: boolean;
        slotDuration: number;
        advanceBookingDays: number;
    };
}
