
export type BarberService = {
    id: string;
    slug: string;
    name: string;
    category: string;
    description: string;
    details: string;
    duration: number;
    price: number;
    image: string;
    features: string[];
};

export type BarberProfile = {
    id: string;
    slug: string;
    name: string;
    role: string;
    bio: string;
    experience: string;
    image: string;
    specialties: string[];
};

export const services: BarberService[] = [
    {
        id: "svc-01",
        slug: "signature-haircut",
        name: "Signature Haircut",
        category: "Hair",
        description: "A personalised haircut designed around your face shape and style.",
        details: "From the consultation to the final styling, enjoy a precision haircut tailored to your individual look.",
        duration: 45,
        price: 799,
        image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033",
        features: ["Style consultation", "Precision haircut", "Hair wash", "Finishing and styling"],
    },
    {
        id: "svc-02",
        slug: "skin-fade",
        name: "Premium Skin Fade",
        category: "Hair",
        description: "A clean, seamless fade with carefully blended detailing.",
        details: "A contemporary fade crafted with attention to blending, proportions and clean finishing.",
        duration: 50,
        price: 899,
        image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1",
        features: ["Fade consultation", "Precision blending", "Detail finishing", "Styling"],
    },
    {
        id: "svc-03",
        slug: "beard-grooming",
        name: "Beard Grooming",
        category: "Beard",
        description: "Professional beard shaping and a clean, polished finish.",
        details: "Shape, define and refine your beard with a grooming session built around your preferred look.",
        duration: 40,
        price: 599,
        image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c",
        features: ["Beard consultation", "Shape and trim", "Edge detailing", "Finishing care"],
    },
    {
        id: "svc-04",
        slug: "hair-and-beard",
        name: "Hair & Beard Combo",
        category: "Combo",
        description: "A complete haircut and beard grooming experience.",
        details: "Refresh your complete look with a coordinated haircut and beard grooming session.",
        duration: 75,
        price: 1199,
        image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a",
        features: ["Hair consultation", "Precision haircut", "Beard shaping", "Final styling"],
    },
    {
        id: "svc-05",
        slug: "head-massage",
        name: "Relaxing Head Massage",
        category: "Care",
        description: "A relaxing grooming break to help you unwind.",
        details: "Take a moment for yourself with a relaxing head massage in a comfortable setting.",
        duration: 20,
        price: 399,
        image: "https://images.unsplash.com/photo-1512690459411-b9245aed614b",
        features: ["Relaxing session", "Gentle massage", "Comfortable experience"],
    },
    {
        id: "svc-06",
        slug: "classic-shave",
        name: "Classic Shave",
        category: "Beard",
        description: "A traditional clean shave with detailed finishing.",
        details: "A classic shaving experience with careful preparation and a smooth finish.",
        duration: 30,
        price: 499,
        image: "https://images.unsplash.com/photo-1621607512214-68297480165e",
        features: ["Skin preparation", "Traditional shave", "After-shave finishing"],
    },
];

export const barbers: BarberProfile[] = [
    {
        id: "barber-01",
        slug: "arjun-rathore",
        name: "Arjun Rathore",
        role: "Master Barber",
        bio: "Focused on precision cuts, clean fades and personalised styling.",
        experience: "Haircut & Fade Specialist",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
        specialties: ["Signature Haircuts", "Skin Fades", "Modern Styling"],
    },
    {
        id: "barber-02",
        slug: "kabir-singh",
        name: "Kabir Singh",
        role: "Grooming Specialist",
        bio: "Dedicated to beard shaping, classic grooming and refined finishing.",
        experience: "Beard & Grooming Specialist",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        specialties: ["Beard Styling", "Classic Shave", "Hair & Beard Combos"],
    },
    {
        id: "barber-03",
        slug: "vivaan-mehra",
        name: "Vivaan Mehra",
        role: "Senior Barber",
        bio: "Combines contemporary styling with classic barbering techniques.",
        experience: "Contemporary Hair Specialist",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
        specialties: ["Textured Cuts", "Modern Styling", "Classic Cuts"],
    },
];

export const galleryImages = [
    {
        src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1",
        alt: "Barber shop interior",
        category: "Interior",
    },
    {
        src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033",
        alt: "Precision haircut",
        category: "Haircuts",
    },
    {
        src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c",
        alt: "Barber grooming session",
        category: "Grooming",
    },
    {
        src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a",
        alt: "Professional haircut",
        category: "Haircuts",
    },
    {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
        alt: "Gentleman portrait",
        category: "Style",
    },
    {
        src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f",
        alt: "Barber studio",
        category: "Interior",
    },
];

export const offers = [
    {
        id: "offer-01",
        title: "The Gentleman Combo",
        description: "Signature haircut with premium beard grooming.",
        price: 1199,
        originalPrice: 1398,
        code: "GENTLEMAN",
        validity: "Demo offer – terms to be configured",
    },
    {
        id: "offer-02",
        title: "Fresh Fade Special",
        description: "Premium skin fade with a personalised consultation.",
        price: 799,
        originalPrice: 899,
        code: "FRESHFADE",
        validity: "Demo offer – terms to be configured",
    },
];
