import type { BarberOffer } from "./types";

export const BARBER_OFFERS: BarberOffer[] = [
    {
        id: "offer-001",
        title: "The First Cut",
        description: "Enjoy a special welcome discount on your first visit.",
        discount: "20% OFF",
        code: "FIRSTCUT20",
        validUntil: "2027-03-31",
        active: true,
    },
    {
        id: "offer-002",
        title: "The Complete Gentleman",
        description: "Special pricing on our signature haircut and beard combo.",
        discount: "15% OFF",
        code: "GENT15",
        validUntil: "2027-03-31",
        active: true,
    },
    {
        id: "offer-003",
        title: "Bring Your Bro",
        description: "Visit together and enjoy an exclusive grooming offer.",
        discount: "10% OFF",
        code: "BRO10",
        validUntil: "2027-03-31",
        active: true,
    },
];