"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { CalendarDays, Clock3, Scissors } from "lucide-react";

import { SALON_SERVICES, SALON_STYLISTS } from "@/lib/salon/data";
import { SALON_STORAGE_KEYS, salonRead, salonWrite } from "@/lib/salon/storage";
import { createSalonId, formatSalonPrice } from "@/lib/salon/utils";

type BookingValues = {
    customerName: string;
    email: string;
    phone: string;
    serviceId: string;
    stylistId: string;
    date: string;
    time: string;
    notes: string;
};

const initialValues: BookingValues = {
    customerName: "",
    email: "",
    phone: "",
    serviceId: "",
    stylistId: "",
    date: "",
    time: "",
    notes: "",
};

const validationSchema = Yup.object({
    customerName: Yup.string()
        .trim()
        .min(2, "Please enter your full name.")
        .max(70, "Name is too long.")
        .required("Your name is required."),
    email: Yup.string()
        .trim()
        .email("Enter a valid email address.")
        .required("Email is required."),
    phone: Yup.string()
        .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number.")
        .required("Mobile number is required."),
    serviceId: Yup.string().required("Please select a service."),
    stylistId: Yup.string().required("Please select a stylist."),
    date: Yup.string().required("Please choose an appointment date."),
    time: Yup.string().required("Please choose a time slot."),
    notes: Yup.string().max(300, "Please keep your note under 300 characters."),
});

const timeSlots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
    "07:00 PM",
];

function getLocalDateString(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export function SalonBookingForm() {
    const [minDate, setMinDate] = useState("");

    useEffect(() => {
        setMinDate(getLocalDateString(new Date()));
    }, []);

    const inputClass =
        "mt-2 w-full border border-white/15 bg-[#171513] px-4 py-3.5 text-sm text-[#F5F0E8] outline-none transition placeholder:text-white/30 focus:border-[#C6A477]";

    const labelClass =
        "text-[10px] font-semibold uppercase tracking-[0.17em] text-white/65";

    return (
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#C6A477]">
                    Reserve Your Experience
                </p>

                <h3 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                    Your time.
                    <br />
                    <span className="italic text-[#C6A477]">Your moment.</span>
                </h3>

                <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">
                    Choose your preferred service, stylist and appointment time.
                    Our team will review your request and confirm your booking.
                </p>

                <div className="mt-10 space-y-6 border-t border-white/10 pt-7">
                    <div className="flex gap-4">
                        <Scissors className="mt-1 text-[#C6A477]" size={19} />
                        <div>
                            <p className="text-sm">Personalised services</p>
                            <p className="mt-1 text-xs text-white/40">
                                Choose from our curated beauty experiences.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <CalendarDays className="mt-1 text-[#C6A477]" size={19} />
                        <div>
                            <p className="text-sm">Your preferred date</p>
                            <p className="mt-1 text-xs text-white/40">
                                Select a date that works for you.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <Clock3 className="mt-1 text-[#C6A477]" size={19} />
                        <div>
                            <p className="text-sm">Convenient time slots</p>
                            <p className="mt-1 text-xs text-white/40">
                                Appointments are available from 10 AM to 7 PM.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border border-white/10 bg-[#211E1A] p-6 sm:p-9">
                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={(values, helpers) => {
                        try {
                            const service = SALON_SERVICES.find(
                                (item) => item.id === values.serviceId
                            );

                            if (!service) {
                                toast.error("Please select a valid service.");
                                return;
                            }

                            const selectedDate = new Date(`${values.date}T00:00:00`);
                            const today = new Date();
                            today.setHours(0, 0, 0, 0);

                            if (selectedDate < today) {
                                toast.error("Please choose today or a future date.");
                                return;
                            }

                            const appointments = salonRead<
                                Array<Record<string, unknown>>
                            >(SALON_STORAGE_KEYS.appointments, []);

                            const appointment = {
                                id: createSalonId("BOOKING"),
                                customerName: values.customerName.trim(),
                                email: values.email.trim().toLowerCase(),
                                phone: values.phone,
                                serviceId: service.id,
                                stylistId: values.stylistId,
                                date: values.date,
                                time: values.time,
                                notes: values.notes.trim(),
                                status: "pending" as const,
                                amount: service.price,
                                createdAt: new Date().toISOString(),
                            };

                            salonWrite(SALON_STORAGE_KEYS.appointments, [
                                appointment,
                                ...appointments,
                            ]);

                            const customers = salonRead<
                                Array<Record<string, unknown>>
                            >(SALON_STORAGE_KEYS.customers, []);

                            const existingCustomer = customers.some(
                                (customer) =>
                                    customer.email === appointment.email
                            );

                            if (!existingCustomer) {
                                salonWrite(SALON_STORAGE_KEYS.customers, [
                                    {
                                        id: createSalonId("CUSTOMER"),
                                        name: appointment.customerName,
                                        email: appointment.email,
                                        phone: appointment.phone,
                                        joinedAt: new Date().toISOString(),
                                    },
                                    ...customers,
                                ]);
                            }

                            toast.success("Appointment request submitted!");
                            helpers.resetForm();
                        } catch {
                            toast.error("Unable to save your booking. Please try again.");
                        } finally {
                            helpers.setSubmitting(false);
                        }
                    }}
                >
                    {({ isSubmitting, values }) => {
                        const selectedService = SALON_SERVICES.find(
                            (service) => service.id === values.serviceId
                        );

                        return (
                            <Form className="space-y-6">
                                <div>
                                    <h4 className="font-serif text-2xl">Book an Appointment</h4>
                                    <p className="mt-2 text-xs text-white/40">
                                        Share your details to request an appointment.
                                    </p>
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className={labelClass}>Full Name</label>
                                        <Field
                                            name="customerName"
                                            placeholder="Your full name"
                                            className={inputClass}
                                        />
                                        <ErrorMessage
                                            name="customerName"
                                            component="p"
                                            className="mt-2 text-xs text-red-400"
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>Mobile Number</label>
                                        <Field
                                            name="phone"
                                            type="tel"
                                            inputMode="numeric"
                                            maxLength={10}
                                            placeholder="10-digit mobile number"
                                            className={inputClass}
                                        />
                                        <ErrorMessage
                                            name="phone"
                                            component="p"
                                            className="mt-2 text-xs text-red-400"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={labelClass}>Email Address</label>
                                    <Field
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        className={inputClass}
                                    />
                                    <ErrorMessage
                                        name="email"
                                        component="p"
                                        className="mt-2 text-xs text-red-400"
                                    />
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className={labelClass}>Select Service</label>
                                        <Field as="select" name="serviceId" className={inputClass}>
                                            <option value="">Choose a service</option>
                                            {SALON_SERVICES.map((service) => (
                                                <option key={service.id} value={service.id}>
                                                    {service.name}
                                                </option>
                                            ))}
                                        </Field>
                                        <ErrorMessage
                                            name="serviceId"
                                            component="p"
                                            className="mt-2 text-xs text-red-400"
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>Choose Stylist</label>
                                        <Field as="select" name="stylistId" className={inputClass}>
                                            <option value="">Choose a stylist</option>
                                            {SALON_STYLISTS.map((stylist) => (
                                                <option key={stylist.id} value={stylist.id}>
                                                    {stylist.name}
                                                </option>
                                            ))}
                                        </Field>
                                        <ErrorMessage
                                            name="stylistId"
                                            component="p"
                                            className="mt-2 text-xs text-red-400"
                                        />
                                    </div>
                                </div>

                                {selectedService && (
                                    <div className="border border-[#C6A477]/30 bg-[#C6A477]/5 p-4">
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="text-sm text-white/80">
                                                {selectedService.name}
                                            </span>
                                            <span className="text-sm text-[#D6B88F]">
                                                {formatSalonPrice(selectedService.price)}
                                            </span>
                                        </div>
                                        <p className="mt-2 text-xs text-white/40">
                                            Approx. {selectedService.duration} minutes
                                        </p>
                                    </div>
                                )}

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className={labelClass}>Appointment Date</label>
                                        <Field
                                            name="date"
                                            type="date"
                                            min={minDate}
                                            className={inputClass}
                                        />
                                        <ErrorMessage
                                            name="date"
                                            component="p"
                                            className="mt-2 text-xs text-red-400"
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>Preferred Time</label>
                                        <Field as="select" name="time" className={inputClass}>
                                            <option value="">Select time</option>
                                            {timeSlots.map((time) => (
                                                <option key={time} value={time}>
                                                    {time}
                                                </option>
                                            ))}
                                        </Field>
                                        <ErrorMessage
                                            name="time"
                                            component="p"
                                            className="mt-2 text-xs text-red-400"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={labelClass}>Additional Notes (Optional)</label>
                                    <Field
                                        as="textarea"
                                        name="notes"
                                        rows={3}
                                        placeholder="Any preferences or requests?"
                                        className={`${inputClass} resize-none`}
                                    />
                                    <ErrorMessage
                                        name="notes"
                                        component="p"
                                        className="mt-2 text-xs text-red-400"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex min-h-14 w-full items-center justify-center bg-[#C6A477] px-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#211B15] transition hover:bg-[#D7B98E] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isSubmitting ? "Submitting..." : "Request Appointment"}
                                </button>

                                <p className="text-center text-[10px] leading-5 text-white/35">
                                    Demo booking only. Your request is saved in this browser.
                                    Appointment confirmation is not sent to a real salon.
                                </p>
                            </Form>
                        );
                    }}
                </Formik>
            </div>
        </div>
    );
}