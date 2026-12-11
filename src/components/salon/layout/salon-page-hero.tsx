import Image from "next/image";

type Props = {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
};

export function SalonPageHero({
    eyebrow,
    title,
    description,
    image,
}: Props) {
    return (
        <section className="relative flex min-h-[420px] items-center overflow-hidden sm:min-h-[500px]">
            <Image
                src={image}
                alt={title}
                fill
                priority
                sizes="100vw"
                className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#171513] via-[#171513]/80 to-[#171513]/30" />

            <div className="relative mx-auto w-full max-w-7xl px-5 py-24 lg:px-8">
                <div className="max-w-3xl">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#C6A477]">
                        {eyebrow}
                    </p>
                    <h1 className="mt-6 font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">
                        {title}
                    </h1>
                    <p className="mt-6 max-w-xl text-sm leading-8 text-white/60">
                        {description}
                    </p>
                </div>
            </div>
        </section>
    );
}