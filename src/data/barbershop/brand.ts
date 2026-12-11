export const BARBERSHOP_BRAND = {
    name: "THE GENTLEMEN'S DEN",
    shortName: "TGD",
    tagline: "Modern Grooming. Timeless Character.",
    description:
        "A premium grooming destination for gentlemen who appreciate precision, confidence and timeless style.",
    colors: {
        background: "#171719",
        surface: "#202023",
        surfaceElevated: "#29292D",
        primary: "#B8734E",
        primaryHover: "#C9855F",
        secondary: "#6E2938",
        text: "#F5F0EA",
        muted: "#A69B91",
        border: "#393438",
        warmNeutral: "#D5C4B2",
    },
    contact: {
        phone: "+91 98765 43210",
        email: "hello@gentlemensden.demo",
        address: "Your City, India",
    },
    openingHours: [
        { day: "Monday - Saturday", hours: "10:00 AM - 9:00 PM" },
        { day: "Sunday", hours: "11:00 AM - 7:00 PM" },
    ],
    navigation: [
        { label: "Home", href: "/barbershop" },
        { label: "Services", href: "/barbershop/services" },
        { label: "Our Barbers", href: "/barbershop/barbers" },
        { label: "Gallery", href: "/barbershop/gallery" },
        { label: "Offers", href: "/barbershop/offers" },
        { label: "Contact", href: "/barbershop/contact" },
    ],
} as const;