
export type ClientUser = {
    id: string;
    name: string;
    email: string;
    phone: string;
    password: string;
    joinedAt: string;
};

export type ClientBooking = {
    id: string;
    clientId: string;
    name: string;
    email: string;
    phone: string;
    serviceId: string;
    service: string;
    barberId: string;
    barber: string;
    date: string;
    time: string;
    notes?: string;
    status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
    createdAt: string;
};

const USERS_KEY = "tgd_client_users";
const SESSION_KEY = "tgd_client_session";
const BOOKINGS_KEY = "tgd_public_bookings";

function read<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;

    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

function write<T>(key: string, value: T) {
    if (typeof window !== "undefined") {
        localStorage.setItem(key, JSON.stringify(value));
    }
}

export function getUsers(): ClientUser[] {
    return read<ClientUser[]>(USERS_KEY, []);
}

export function getCurrentClient(): ClientUser | null {
    const session = read<{ userId: string } | null>(SESSION_KEY, null);
    if (!session) return null;

    return getUsers().find((user) => user.id === session.userId) || null;
}

export function registerClient(
    values: Omit<ClientUser, "id" | "joinedAt">
) {
    const users = getUsers();

    if (users.some((user) => user.email.toLowerCase() === values.email.toLowerCase())) {
        throw new Error("An account with this email already exists.");
    }

    const user: ClientUser = {
        ...values,
        id: `TGD-CLIENT-${Date.now()}`,
        joinedAt: new Date().toISOString(),
    };

    write(USERS_KEY, [...users, user]);
    write(SESSION_KEY, { userId: user.id });

    return user;
}

export function loginClient(email: string, password: string) {
    const user = getUsers().find(
        (item) =>
            item.email.toLowerCase() === email.toLowerCase() &&
            item.password === password
    );

    if (!user) {
        throw new Error("Invalid email address or password.");
    }

    write(SESSION_KEY, { userId: user.id });
    return user;
}

export function logoutClient() {
    if (typeof window !== "undefined") {
        localStorage.removeItem(SESSION_KEY);
    }
}

export function updateClientProfile(
    clientId: string,
    values: Pick<ClientUser, "name" | "email" | "phone">
) {
    const users = getUsers();

    const duplicate = users.find(
        (user) =>
            user.id !== clientId &&
            user.email.toLowerCase() === values.email.toLowerCase()
    );

    if (duplicate) throw new Error("This email is already registered.");

    const updated = users.map((user) =>
        user.id === clientId ? { ...user, ...values } : user
    );

    write(USERS_KEY, updated);

    return updated.find((user) => user.id === clientId) || null;
}

export function getClientBookings(clientId: string): ClientBooking[] {
    const all = read<ClientBooking[]>(BOOKINGS_KEY, []);
    return all.filter((booking) => booking.clientId === clientId);
}

export function saveClientBooking(booking: ClientBooking) {
    const all = read<ClientBooking[]>(BOOKINGS_KEY, []);
    write(BOOKINGS_KEY, [booking, ...all]);
}

export function updateClientBookingStatus(
    bookingId: string,
    clientId: string,
    status: ClientBooking["status"]
) {
    const all = read<ClientBooking[]>(BOOKINGS_KEY, []);

    write(
        BOOKINGS_KEY,
        all.map((booking) =>
            booking.id === bookingId && booking.clientId === clientId
                ? { ...booking, status }
                : booking
        )
    );
}
