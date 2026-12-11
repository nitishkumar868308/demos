
import { Suspense } from "react";
import SalonClientBookingDetails from "@/components/salon/client/salon-client-booking-details";

type PageProps = {
    params: Promise<{
        id: string;
    }>;
};

async function BookingPageContent({ params }: PageProps) {
    const { id } = await params;

    return <SalonClientBookingDetails id={id} />;
}

export default function SalonClientBookingPage(props: PageProps) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[350px] items-center justify-center bg-[#171513] text-[#F5F0E8]">
                    <div className="text-center">
                        <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#C6A477]/30 border-t-[#C6A477]" />
                        <p className="mt-4 text-sm text-white/50">
                            Loading booking details...
                        </p>
                    </div>
                </div>
            }
        >
            <BookingPageContent params={props.params} />
        </Suspense>
    );
}
