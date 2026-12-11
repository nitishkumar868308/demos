import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function BarberBookingCta() {
    return (
        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="relative mx-auto max-w-[1440px] overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186"
                    alt="Premium barbershop grooming setup"
                    fill
                    sizes="100vw"
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-black/75" />

                <div className="relative px-6 py-20 text-center sm:px-12 sm:py-28">
                    <p className="text-[10px] font-bold tracking-[0.35em] text-[#D5A17F]">
                        YOUR CHAIR IS WAITING
                    </p>

                    <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-7xl">
                        Make Time for
                        <br />
                        <span className="italic text-[#D5A17F]">
                            Your Best Look.
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/65">
                        Choose your service, meet your barber and reserve a time
                        that works for you.
                    </p>

                    <Link
                        href="/barbershop/booking"
                        className="mt-9 inline-flex h-14 items-center gap-3 bg-[#B8734E] px-8 text-xs font-bold tracking-[0.17em] text-white transition hover:bg-[#985638]"
                    >
                        BOOK AN APPOINTMENT
                        <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>
        </section>
    );
}