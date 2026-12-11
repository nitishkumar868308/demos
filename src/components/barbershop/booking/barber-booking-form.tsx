
"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { barbers, services } from "@/data/barbershop/public-data";
import { getCurrentClient } from "@/lib/barbershop/client-storage";

const schema = Yup.object({
    name: Yup.string().trim().min(2, "Enter your full name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().matches(/^[0-9]{10}$/, "Enter a valid 10-digit phone number").required("Phone is required"),
    serviceId: Yup.string().required("Please select a service"),
    barberId: Yup.string().required("Please select a barber"),
    date: Yup.string().required("Please select a date"),
    time: Yup.string().required("Please select a time"),
    notes: Yup.string().max(300, "Maximum 300 characters"),
    agree: Yup.boolean().oneOf([true], "Please accept the booking terms"),
});

const slots = ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM"];

const inputClass = "mt-2 w-full border border-[var(--barber-border)] bg-[var(--barber-bg)] px-4 py-3.5 text-sm text-[var(--barber-text)] outline-none focus:border-[var(--barber-primary)]";
const labelClass = "text-xs font-bold uppercase tracking-widest text-[var(--barber-muted)]";

export default function BarberBookingForm() {
    const searchParams = useSearchParams();
    const [ready, setReady] = useState(false);

    const initialService = searchParams.get("service") || "";
    const initialBarber = searchParams.get("barber") || "";

    const minDate = useMemo(() => {
        const date = new Date();
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    }, []);

    useEffect(() => setReady(true), []);

    if (!ready) return <div className="min-h-[500px] animate-pulse bg-[var(--barber-surface)]" />;

    return (
        <Formik
            enableReinitialize
            initialValues={{
                name: "", email: "", phone: "",
                serviceId: services.some((s) => s.id === initialService) ? initialService : "",
                barberId: barbers.some((b) => b.id === initialBarber) ? initialBarber : "",
                date: "", time: "", notes: "", agree: false,
            }}
            validationSchema={schema}
            onSubmit={(values, helpers) => {
                try {
                    const booking = {
                        ...values,
                        id: `BAR-${Date.now()}`,
                        service: services.find((s) => s.id === values.serviceId)?.name,
                        barber: barbers.find((b) => b.id === values.barberId)?.name,
                        status: "Pending",
                        createdAt: new Date().toISOString(),
                        clientId: getCurrentClient()?.id || "",
                    };
                    const existing = JSON.parse(localStorage.getItem("tgd_public_bookings") || "[]");
                    localStorage.setItem("tgd_public_bookings", JSON.stringify([booking, ...existing]));
                    toast.success("Appointment request saved successfully!");
                    helpers.resetForm();
                } catch {
                    toast.error("Unable to save booking. Please try again.");
                } finally {
                    helpers.setSubmitting(false);
                }
            }}
        >
            {({ isSubmitting, values, setFieldValue }) => (
                <Form className="space-y-7">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <label className={labelClass}>Full Name
                            <Field name="name" placeholder="Your full name" className={inputClass} />
                            <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-500" />
                        </label>
                        <label className={labelClass}>Email Address
                            <Field name="email" type="email" placeholder="you@example.com" className={inputClass} />
                            <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-500" />
                        </label>
                        <label className={labelClass}>Phone Number
                            <Field name="phone" placeholder="10-digit mobile number" className={inputClass} />
                            <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-red-500" />
                        </label>
                        <label className={labelClass}>Select Service
                            <Field as="select" name="serviceId" className={inputClass}>
                                <option value="">Choose a service</option>
                                {services.map((s) => <option key={s.id} value={s.id}>{s.name} — ₹{s.price}</option>)}
                            </Field>
                            <ErrorMessage name="serviceId" component="p" className="mt-1 text-xs text-red-500" />
                        </label>
                        <label className={labelClass}>Preferred Barber
                            <Field as="select" name="barberId" className={inputClass}>
                                <option value="">Choose a barber</option>
                                {barbers.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                            </Field>
                            <ErrorMessage name="barberId" component="p" className="mt-1 text-xs text-red-500" />
                        </label>
                        <label className={labelClass}>Appointment Date
                            <Field type="date" name="date" min={minDate} className={inputClass} />
                            <ErrorMessage name="date" component="p" className="mt-1 text-xs text-red-500" />
                        </label>
                    </div>

                    <div>
                        <p className={labelClass}>Choose Your Time</p>
                        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                            {slots.map((slot) => (
                                <button type="button" key={slot} onClick={() => setFieldValue("time", slot)} className={`border px-3 py-3 text-sm transition ${values.time === slot ? "border-[var(--barber-primary)] bg-[var(--barber-primary)] text-white" : "border-[var(--barber-border)] text-[var(--barber-muted)] hover:border-[var(--barber-primary)]"}`}>
                                    {slot}
                                </button>
                            ))}
                        </div>
                        <ErrorMessage name="time" component="p" className="mt-2 text-xs text-red-500" />
                    </div>

                    <label className={labelClass}>Additional Notes
                        <Field as="textarea" name="notes" rows={4} placeholder="Any preferences or instructions?" className={inputClass} />
                        <ErrorMessage name="notes" component="p" className="mt-1 text-xs text-red-500" />
                    </label>

                    <label className="flex items-start gap-3 text-sm text-[var(--barber-muted)]">
                        <Field type="checkbox" name="agree" className="mt-1 accent-[var(--barber-primary)]" />
                        I understand this is a demo appointment request and the booking is not confirmed until the shop approves it.
                    </label>
                    <ErrorMessage name="agree" component="p" className="text-xs text-red-500" />

                    <button disabled={isSubmitting} type="submit" className="w-full bg-[var(--barber-primary)] px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:opacity-85 disabled:opacity-50">
                        {isSubmitting ? "Submitting..." : "Request Appointment"}
                    </button>
                </Form>
            )}
        </Formik>
    );
}
