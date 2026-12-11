
import type {
    BusinessService,
    BusinessStaff,
} from "@/types/business";

export const salonServices: BusinessService[] = [
    {
        id: "salon-svc-001",
        name: "Signature Haircut & Styling",
        description: "A personalised haircut and styling session.",
        category: "Hair Styling",
        image: "/images/salon/haircut.jpg",
        duration: 60,
        price: 1499,
        availableStaffIds: ["salon-staff-001"],
        includedFeatures: ["Hair consultation", "Styling finish"],
        isActive: true,
    },
    {
        id: "salon-svc-002",
        name: "Premium Hair Colour",
        description: "A personalised professional hair colour service.",
        category: "Hair Colour",
        image: "/images/salon/hair-colour.jpg",
        duration: 120,
        price: 3499,
        availableStaffIds: ["salon-staff-002"],
        includedFeatures: ["Colour consultation", "Styling finish"],
        isActive: true,
    },
];

export const salonStaff: BusinessStaff[] = [
    {
        id: "salon-staff-001",
        name: "Rhea Mehta",
        designation: "Senior Stylist",
        specialization: ["Haircut", "Hair Styling"],
        image: "/images/salon/staff-01.jpg",
        experience: "Demo profile",
        serviceIds: ["salon-svc-001"],
        isAvailable: true,
    },
    {
        id: "salon-staff-002",
        name: "Kiara Malhotra",
        designation: "Beauty Professional",
        specialization: ["Hair Colour"],
        image: "/images/salon/staff-02.jpg",
        experience: "Demo profile",
        serviceIds: ["salon-svc-002"],
        isAvailable: true,
    },
];
