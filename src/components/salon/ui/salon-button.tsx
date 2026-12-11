import Link from "next/link";
import type { ReactNode } from "react";

type SalonButtonProps = {
    children: ReactNode;
    href?: string;
    onClick?: () => void;
    variant?: "primary" | "outline" | "text";
    type?: "button" | "submit";
    className?: string;
    disabled?: boolean;
};

export function SalonButton({
    children,
    href,
    onClick,
    variant = "primary",
    type = "button",
    className = "",
    disabled = false,
}: SalonButtonProps) {
    const styles = {
        primary:
            "bg-[#C6A477] text-[#211B15] hover:bg-[#D7B98E]",
        outline:
            "border border-[#C6A477]/60 text-[#E5D3B9] hover:bg-[#C6A477]/10",
        text:
            "text-[#C6A477] hover:text-[#E4C69C]",
    };

    const classes = `inline-flex min-h-12 items-center justify-center gap-2 px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`;

    if (href) {
        return (
            <Link href={href} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={classes}
        >
            {children}
        </button>
    );
}