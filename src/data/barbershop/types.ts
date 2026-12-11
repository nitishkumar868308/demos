export type BarberService = {
    id: string;
    name: string;
    slug: string;
    category: string;
    description: string;
    duration: number;
    price: number;
    featured: boolean;
    image: string;
};

export type BarberProfile = {
    id: string;
    name: string;
    role: string;
    experience: number;
    description: string;
    specialties: string[];
    rating: number;
    image: string;
    available: boolean;
};

export type BarberOffer = {
    id: string;
    title: string;
    description: string;
    discount: string;
    code: string;
    validUntil: string;
    active: boolean;
};

export type BarberGalleryItem = {
    id: string;
    title: string;
    category: string;
    image: string;
};

export type BarberReview = {
    id: string;
    customerName: string;
    rating: number;
    comment: string;
    service: string;
    date: string;
};