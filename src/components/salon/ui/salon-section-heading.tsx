type SalonSectionHeadingProps = {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    light?: boolean;
};

export function SalonSectionHeading({
    eyebrow,
    title,
    description,
    align = "center",
    light = false,
}: SalonSectionHeadingProps) {
    return (
        <div className={`${align === "center" ? "mx-auto text-center" : "text-left"} max-w-2xl`}>
            {eyebrow && (
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#B99568]">
                    {eyebrow}
                </p>
            )}

            <h2
                className={`font-serif text-4xl font-normal leading-tight tracking-tight sm:text-5xl ${light ? "text-[#29231E]" : "text-[#F5F0E8]"
                    }`}
            >
                {title}
            </h2>

            {description && (
                <p
                    className={`mt-5 text-sm leading-7 ${light ? "text-[#71675D]" : "text-[#AAA29A]"
                        }`}
                >
                    {description}
                </p>
            )}
        </div>
    );
}