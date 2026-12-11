import { ReactNode } from "react";

export default function AdminPage({
    eyebrow,
    title,
    description,
    action,
    children,
}: {
    eyebrow?: string;
    title: string;
    description?: string;
    action?: ReactNode;
    children?: ReactNode;
}) {
    return (
        <div className="space-y-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    {eyebrow && (
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B9946C]">
                            {eyebrow}
                        </p>
                    )}
                    <h1 className="font-serif text-3xl tracking-tight text-inherit sm:text-4xl">
                        {title}
                    </h1>
                    {description && (
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#968A7E]">
                            {description}
                        </p>
                    )}
                </div>
                {action}
            </div>
            {children}
        </div>
    );
}