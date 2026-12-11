
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    fullWidth?: boolean;
}

export function Button({
    children,
    variant = "primary",
    fullWidth = false,
    className,
    ...props
}: ButtonProps) {
    const variants = {
        primary:
            "bg-[var(--brand-primary)] text-[#211923] hover:brightness-110",
        secondary:
            "bg-[var(--brand-secondary)] text-[var(--brand-text)] hover:brightness-125",
        outline:
            "border border-[var(--brand-border)] text-[var(--brand-text)] hover:bg-white/10",
        ghost:
            "text-[var(--brand-text)] hover:bg-white/10",
    };

    return (
        <button
            className={cn(
                "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 disabled:opacity-50",
                variants[variant],
                fullWidth && "w-full",
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
