export type SalonTheme = "dark" | "light";

export type SalonService = {
    id: string;
    name: string;
    category: string;
    description: string;
    duration: number;
    price: number;
    image: string;
    popular?: boolean;
};

export type SalonStylist = {
    id: string;
    name: string;
    role: string;
    experience: string;
    image: string;
    specialties: string[];
};

export type SalonAppointment = {
    id: string;
    customerName: string;
    email: string;
    phone: string;
    serviceId: string;
    stylistId: string;
    date: string;
    time: string;
    status: "pending" | "confirmed" | "completed" | "cancelled";
    amount: number;
    createdAt: string;
};

export type SalonCustomer = {
    id: string;
    name: string;
    email: string;
    phone: string;
    joinedAt: string;
};