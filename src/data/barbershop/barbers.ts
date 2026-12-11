import type { BarberProfile } from "./types";

export const BARBERS: BarberProfile[] = [
    {
        id: "barber-001",
        name: "Arjun Mehra",
        role: "Master Barber",
        experience: 9,
        description: "Specialist in precision fades, modern cuts and personalised grooming.",
        specialties: ["Skin Fade", "Classic Cuts", "Hair Styling"],
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        available: true,
    },
    {
        id: "barber-002",
        name: "Kabir Singh",
        role: "Senior Grooming Artist",
        experience: 7,
        description: "Known for detailed beard work and classic gentleman styles.",
        specialties: ["Beard Sculpting", "Hot Towel Shave", "Classic Grooming"],
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
        available: true,
    },
    {
        id: "barber-003",
        name: "Rohan Kapoor",
        role: "Style Specialist",
        experience: 5,
        description: "Brings contemporary trends and creative styling to every appointment.",
        specialties: ["Textured Cuts", "Modern Fades", "Hair Styling"],
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
        available: true,
    },
];