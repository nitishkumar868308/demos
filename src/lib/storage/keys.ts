
import type {
    BusinessId,
    DashboardSurface,
} from "@/types/business";

export const STORAGE_KEYS = {
    theme: (
        business: BusinessId,
        surface: DashboardSurface
    ) => `${business}_${surface}_theme`,

    appointments: (business: BusinessId) =>
        `${business}_appointments`,

    services: (business: BusinessId) =>
        `${business}_services`,

    staff: (business: BusinessId) =>
        `${business}_staff`,

    clients: (business: BusinessId) =>
        `${business}_clients`,

    packages: (business: BusinessId) =>
        `${business}_packages`,

    payments: (business: BusinessId) =>
        `${business}_payments`,

    notifications: (business: BusinessId) =>
        `${business}_notifications`,

    activities: (business: BusinessId) =>
        `${business}_activities`,

    content: (business: BusinessId) =>
        `${business}_content`,

    session: (business: BusinessId) =>
        `${business}_session`,

    demoSeeded: (business: BusinessId) =>
        `${business}_demo_seeded`,
} as const;
