
import type {
    BusinessId,
    DashboardSurface,
    ThemeMode,
} from "@/types/business";

import { STORAGE_KEYS } from "@/lib/storage/keys";
import {
    getStorageItem,
    setStorageItem,
} from "@/lib/storage/storage";

export function getBusinessTheme(
    business: BusinessId,
    surface: DashboardSurface
): ThemeMode {
    return getStorageItem<ThemeMode>(
        STORAGE_KEYS.theme(business, surface),
        "dark"
    );
}

export function saveBusinessTheme(
    business: BusinessId,
    surface: DashboardSurface,
    theme: ThemeMode
): boolean {
    return setStorageItem(
        STORAGE_KEYS.theme(business, surface),
        theme
    );
}
