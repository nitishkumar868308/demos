
import type {
    BusinessService,
    BusinessStaff,
} from "@/types/business";

export const barberServices: BusinessService[] = [
    {
        id: "barber-svc-001",
        name: "Signature Haircut",
        description: "A precision haircut tailored to your style.",
        category: "Haircut",
        image: "/images/barbershop/haircut.jpg",
        duration: 45,
        price: 799,
        availableStaffIds: ["barber-staff-001"],
        includedFeatures: ["Hair consultation", "Precision styling"],
        isActive: true,
    },
    {
        id: "barber-svc-002",
        name: "Premium Beard Grooming",
        description: "A complete beard trimming and grooming session.",
        category: "Beard Care",
        image: "/images/barbershop/beard-grooming.jpg",
        duration: 40,
        price: 599,
        availableStaffIds: ["barber-staff-002"],
        includedFeatures: ["Beard shaping", "Grooming finish"],
        isActive: true,
    },
];

export const barberStaff: BusinessStaff[] = [
    {
        id: "barber-staff-001",
        name: "Arjun Rathore",
        designation: "Master Barber",
        specialization: ["Haircuts", "Skin Fades"],
        image: "/images/barbershop/staff-01.jpg",
        experience: "Demo profile",
        serviceIds: ["barber-svc-001"],
        isAvailable: true,
    },
    {
        id: "barber-staff-002",
        name: "Kabir Singh",
        designation: "Grooming Specialist",
        specialization: ["Beard Styling"],
        image: "/images/barbershop/staff-02.jpg",
        experience: "Demo profile",
        serviceIds: ["barber-svc-002"],
        isAvailable: true,
    },
];
