
import type {
    BusinessConfig,
    BusinessId,
} from "@/types/business";

import { spaServices, spaStaff } from "@/data/spa/seed";
import { salonServices, salonStaff } from "@/data/salon/seed";
import { barberServices, barberStaff } from "@/data/barbershop/seed";


const spaTheme = {
    dark: {
        background: "#211923",
        surface: "#302631",
        surfaceElevated: "#3C303B",
        primary: "#C7A77A",
        secondary: "#604B59",
        accent: "#E9DCCB",
        text: "#F8F3EF",
        muted: "#B8AEB5",
        border: "#493C48",
    },
    light: {
        background: "#F8F3EF",
        surface: "#FFFFFF",
        surfaceElevated: "#F1E9E2",
        primary: "#92704A",
        secondary: "#E9DCCB",
        accent: "#604B59",
        text: "#211923",
        muted: "#716671",
        border: "#DED2D9",
    },
} as const;

const salonTheme = {
    dark: {
        background: "#171719",
        surface: "#252328",
        surfaceElevated: "#302B31",
        primary: "#C58B9C",
        secondary: "#49323D",
        accent: "#F1DCE1",
        text: "#FAF7F7",
        muted: "#B7AEB3",
        border: "#40363D",
    },
    light: {
        background: "#FBF7F8",
        surface: "#FFFFFF",
        surfaceElevated: "#F4E9ED",
        primary: "#A65D76",
        secondary: "#F1DCE1",
        accent: "#49323D",
        text: "#171719",
        muted: "#756970",
        border: "#E5D5DC",
    },
} as const;

const barberTheme = {
    dark: {
        background: "#18191B",
        surface: "#25272A",
        surfaceElevated: "#303235",
        primary: "#B8734E",
        secondary: "#48272D",
        accent: "#D5C4B2",
        text: "#F7F4F0",
        muted: "#A8A4A0",
        border: "#3A3838",
    },
    light: {
        background: "#F5F1EC",
        surface: "#FFFFFF",
        surfaceElevated: "#EBE3DA",
        primary: "#985638",
        secondary: "#E8D8CF",
        accent: "#48272D",
        text: "#18191B",
        muted: "#716A65",
        border: "#D8CEC5",
    },
} as const;

export const businesses: Record<BusinessId, BusinessConfig> = {
    spa: {
        id: "spa",
        type: "Luxury Spa & Wellness",
        displayName: "AURELLE SPA",
        shortName: "Aurelle",
        tagline: "The Art of Restoring Balance",
        description:
            "A luxury wellness destination focused on relaxation, restoration and mindful experiences.",
        logoText: "AURELLE",
        theme: spaTheme,
        typography: {
            heading: "serif",
            body: "sans-serif",
        },
        navigation: [
            { label: "Home", href: "/spa" },
            { label: "Our Story", href: "/spa/about" },
            { label: "Treatments", href: "/spa/services" },
            { label: "Experiences", href: "/spa/packages" },
            { label: "Our Therapists", href: "/spa/staff" },
            { label: "Contact", href: "/spa/contact" },
        ],
        hero: {
            eyebrow: "A SANCTUARY OF WELLNESS",
            title: "Reconnect With Your Inner Calm.",
            description:
                "Discover thoughtful treatments, peaceful surroundings and experiences designed around your wellbeing.",
            image: "/images/spa/hero.jpg",
            imageAlt: "Luxury spa wellness interior",
            primaryCta: "Explore Treatments",
            secondaryCta: "Book Your Experience",
        },
        services: [],
        staff: [],
        contact: {
            phone: "+91 XXXXX XXXXX",
            email: "hello@example.com",
            address: "Demo Business Address",
        },
        businessHours: [
            { day: "Monday - Saturday", hours: "09:00 AM - 08:00 PM" },
            { day: "Sunday", hours: "10:00 AM - 06:00 PM" },
        ],
        booking: {
            enabled: true,
            slotDuration: 30,
            advanceBookingDays: 30,
        },
    },

    salon: {
        id: "salon",
        type: "Hair & Beauty Salon",
        displayName: "MAISON ÉLAN",
        shortName: "Maison Élan",
        tagline: "Your Style. Your Statement.",
        description:
            "A contemporary hair and beauty destination celebrating personal style and modern elegance.",
        logoText: "MAISON ÉLAN",
        theme: salonTheme,
        typography: {
            heading: "serif",
            body: "sans-serif",
        },
        navigation: [
            { label: "Home", href: "/salon" },
            { label: "Our Salon", href: "/salon/about" },
            { label: "Services", href: "/salon/services" },
            { label: "Pricing", href: "/salon/packages" },
            { label: "Our Stylists", href: "/salon/staff" },
            { label: "Contact", href: "/salon/contact" },
        ],
        hero: {
            eyebrow: "THE ART OF PERSONAL STYLE",
            title: "Beauty That Speaks Your Language.",
            description:
                "Explore modern hair artistry, elevated beauty treatments and personalised styling experiences.",
            image: "/images/salon/hero.jpg",
            imageAlt: "Premium modern hair and beauty salon",
            primaryCta: "Explore Services",
            secondaryCta: "Book Your Appointment",
        },
        services: [],
        staff: [],
        contact: {
            phone: "+91 XXXXX XXXXX",
            email: "hello@example.com",
            address: "Demo Business Address",
        },
        businessHours: [
            { day: "Tuesday - Sunday", hours: "10:00 AM - 08:00 PM" },
            { day: "Monday", hours: "Closed" },
        ],
        booking: {
            enabled: true,
            slotDuration: 30,
            advanceBookingDays: 30,
        },
    },

    barbershop: {
        id: "barbershop",
        type: "Premium Barber Shop",
        displayName: "THE GENTLEMEN'S DEN",
        shortName: "The Gentlemen's Den",
        tagline: "Precision. Character. Craft.",
        description:
            "A premium grooming destination where classic barbering meets contemporary craftsmanship.",
        logoText: "THE GENTLEMEN'S DEN",
        theme: barberTheme,
        typography: {
            heading: "serif",
            body: "sans-serif",
        },
        navigation: [
            { label: "Home", href: "/barbershop" },
            { label: "Our Story", href: "/barbershop/about" },
            { label: "Services", href: "/barbershop/services" },
            { label: "Pricing", href: "/barbershop/packages" },
            { label: "Our Barbers", href: "/barbershop/staff" },
            { label: "Contact", href: "/barbershop/contact" },
        ],
        hero: {
            eyebrow: "THE MODERN GENTLEMAN",
            title: "Where Every Detail Defines Your Style.",
            description:
                "Exceptional cuts, considered grooming and a refined barbering experience.",
            image: "/images/barbershop/hero.jpg",
            imageAlt: "Premium dark luxury barber shop interior",
            primaryCta: "Discover Services",
            secondaryCta: "Book Your Chair",
        },
        services: [],
        staff: [],
        contact: {
            phone: "+91 XXXXX XXXXX",
            email: "hello@example.com",
            address: "Demo Business Address",
        },
        businessHours: [
            { day: "Tuesday - Sunday", hours: "10:00 AM - 09:00 PM" },
            { day: "Monday", hours: "Closed" },
        ],
        booking: {
            enabled: true,
            slotDuration: 30,
            advanceBookingDays: 30,
        },
    },
};

export function getBusinessConfig(
    id: string
): BusinessConfig | undefined {
    if (
        id !== "spa" &&
        id !== "salon" &&
        id !== "barbershop"
    ) {
        return undefined;
    }

    return businesses[id];
}
