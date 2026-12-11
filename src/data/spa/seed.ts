
import type {
    BusinessService,
    BusinessStaff,
} from "@/types/business";

export const spaServices: BusinessService[] = [
    {
        id: "spa-svc-001",
        name: "Signature Full Body Massage",
        description: "A relaxing full-body wellness experience.",
        category: "Massage Therapy",
        image: "/images/spa/full-body-massage.jpg",
        duration: 60,
        price: 2499,
        availableStaffIds: ["spa-staff-001"],
        includedFeatures: ["Full body treatment", "Relaxation session"],
        isActive: true,
    },
    {
        id: "spa-svc-002",
        name: "Aromatherapy Experience",
        description: "A calming treatment using aromatic oils.",
        category: "Wellness",
        image: "/images/spa/aromatherapy.jpg",
        duration: 75,
        price: 2999,
        availableStaffIds: ["spa-staff-002"],
        includedFeatures: ["Aromatic oils", "Relaxation treatment"],
        isActive: true,
    },
];

export const spaStaff: BusinessStaff[] = [
    {
        id: "spa-staff-001",
        name: "Mira Sen",
        designation: "Spa Therapist",
        specialization: ["Massage Therapy"],
        image: "/images/spa/staff-01.jpg",
        experience: "Demo profile",
        serviceIds: ["spa-svc-001"],
        isAvailable: true,
    },
    {
        id: "spa-staff-002",
        name: "Anaya Kapoor",
        designation: "Wellness Professional",
        specialization: ["Aromatherapy"],
        image: "/images/spa/staff-02.jpg",
        experience: "Demo profile",
        serviceIds: ["spa-svc-002"],
        isAvailable: true,
    },
];
