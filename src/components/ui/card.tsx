
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    padding?: "none" | "sm" | "md" | "lg";
}

export function Card({
    children,
    padding = "md",
    className,
    ...props
}: CardProps) {
    const paddingStyles = {
        none: "",
        sm: "p-3",
        md: "p-5",
        lg: "p-8",
    };

    return (
        <div
            className={cn(
                "rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)]",
                paddingStyles[padding],
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
