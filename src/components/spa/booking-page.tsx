
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { spaServices, spaPackages, spaTherapists } from "@/data/spa/content";
import { STORAGE_KEYS } from "@/lib/storage/keys";

interface BookingPageProps {
    serviceId?: string;
    packageId?: string;
}

const validationSchema = Yup.object({
    serviceId: Yup.string().when([], {
        is: () => !false,
        then: (schema) => schema.required("Please select a treatment"),
    }),
    staffId: Yup.string().required("Please select a therapist"),
    date: Yup.string().required("Please select a date"),
    time: Yup.string().required("Please select a time"),
    name: Yup.string().min(2).required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string()
        .matches(/^[0-9+\-\s]{8,16}$/, "Invalid phone number")
        .required("Phone number is required"),
    notes: Yup.string().max(500),
});

const inputClass =
    "w-full rounded-xl border border-[#493C48] bg-[#211923] px-4 py-4 text-sm text-[#F8F3EF] outline-none transition focus:border-[#C7A77A] placeholder:text-[#8F858D]";

export function BookingPage({
    serviceId,
    packageId,
}: BookingPageProps) {
    const selectedPackage = spaPackages.find(
        (item) => item.id === packageId
    );

    const initialService = spaServices.find(
        (item) => item.id === serviceId
    );

    return (
        <>
            <section className="relative overflow-hidden border-b border-[#493C48] bg-[#302631] px-6 py-20 text-center sm:py-28">
                <p className="text-[10px] tracking-[0.35em] text-[#C7A77A]">
                    YOUR TIME. YOUR EXPERIENCE.
                </p>
                <h1 className="mx-auto mt-6 max-w-3xl font-serif text-5xl leading-tight text-[#F8F3EF] sm:text-7xl">
                    Reserve your moment.
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#B8AEB5]">
                    Tell us about your preferred treatment and we will create a demo appointment request.
                </p>
            </section>

            <section className="px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_350px]">
                    <div className="border border-[#493C48] bg-[#302631] p-6 sm:p-10">
                        <div className="mb-9">
                            <p className="text-[10px] tracking-[0.3em] text-[#C7A77A]">
                                APPOINTMENT REQUEST
                            </p>
                            <h2 className="mt-3 font-serif text-3xl text-[#F8F3EF]">
                                Let's arrange your experience.
                            </h2>
                        </div>

                        <Formik
                            enableReinitialize
                            initialValues={{
                                serviceId: initialService?.id || "",
                                staffId: "",
                                date: "",
                                time: "",
                                name: "",
                                email: "",
                                phone: "",
                                notes: "",
                            }}
                            validationSchema={validationSchema}
                            onSubmit={(values, helpers) => {
                                const key = STORAGE_KEYS.appointments("spa");
                                const appointments = JSON.parse(
                                    localStorage.getItem(key) || "[]"
                                );

                                const duplicate = appointments.some(
                                    (appointment: {
                                        staffId: string;
                                        date: string;
                                        time: string;
                                        status: string;
                                    }) =>
                                        appointment.staffId === values.staffId &&
                                        appointment.date === values.date &&
                                        appointment.time === values.time &&
                                        !["cancelled", "rejected"].includes(
                                            appointment.status
                                        )
                                );

                                if (duplicate) {
                                    toast.error("This therapist and time slot already have a request.");
                                    helpers.setSubmitting(false);
                                    return;
                                }

                                const service = spaServices.find(
                                    (item) => item.id === values.serviceId
                                );

                                const therapist = spaTherapists.find(
                                    (item) => item.id === values.staffId
                                );

                                const record = {
                                    ...values,
                                    id: crypto.randomUUID(),
                                    businessId: "spa",
                                    serviceName: service?.name || selectedPackage?.name || "",
                                    packageId: selectedPackage?.id || null,
                                    packageName: selectedPackage?.name || null,
                                    staffName: therapist?.name || "",
                                    price: service?.price || selectedPackage?.price || 0,
                                    duration: service?.duration || 0,
                                    status: "pending",
                                    paymentStatus: "unpaid",
                                    createdAt: new Date().toISOString(),
                                };

                                localStorage.setItem(
                                    key,
                                    JSON.stringify([...appointments, record])
                                );

                                helpers.resetForm();
                                helpers.setSubmitting(false);
                                toast.success("Demo appointment request submitted!");
                            }}
                        >
                            {({ isSubmitting, values }) => (
                                <Form className="space-y-7">
                                    <div>
                                        <h3 className="mb-5 font-serif text-xl text-[#E9DCCB]">
                                            01. Your treatment
                                        </h3>

                                        <label className="mb-2 block text-xs text-[#B8AEB5]">
                                            Select treatment
                                        </label>

                                        <Field as="select" name="serviceId" className={inputClass}>
                                            <option value="">Choose a treatment</option>
                                            {spaServices.map((service) => (
                                                <option key={service.id} value={service.id}>
                                                    {service.name} — ₹{service.price}
                                                </option>
                                            ))}
                                        </Field>
                                        <ErrorMessage name="serviceId" component="p" className="mt-2 text-xs text-red-400" />
                                    </div>

                                    <div>
                                        <h3 className="mb-5 font-serif text-xl text-[#E9DCCB]">
                                            02. Your therapist
                                        </h3>

                                        <Field as="select" name="staffId" className={inputClass}>
                                            <option value="">Choose a therapist</option>
                                            {spaTherapists.map((person) => (
                                                <option key={person.id} value={person.id}>
                                                    {person.name} — {person.speciality}
                                                </option>
                                            ))}
                                        </Field>
                                        <ErrorMessage name="staffId" component="p" className="mt-2 text-xs text-red-400" />
                                    </div>

                                    <div>
                                        <h3 className="mb-5 font-serif text-xl text-[#E9DCCB]">
                                            03. Date and time
                                        </h3>

                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div>
                                                <label className="mb-2 block text-xs text-[#B8AEB5]">Preferred date</label>
                                                <Field
                                                    name="date"
                                                    type="date"
                                                    min={new Date().toISOString().split("T")[0]}
                                                    className={inputClass}
                                                />
                                                <ErrorMessage name="date" component="p" className="mt-2 text-xs text-red-400" />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-xs text-[#B8AEB5]">Preferred time</label>
                                                <Field as="select" name="time" className={inputClass}>
                                                    <option value="">Select time</option>
                                                    {[
                                                        "09:00", "10:00", "11:00", "12:00",
                                                        "13:00", "14:00", "15:00", "16:00",
                                                        "17:00", "18:00", "19:00",
                                                    ].map((time) => (
                                                        <option key={time} value={time}>{time}</option>
                                                    ))}
                                                </Field>
                                                <ErrorMessage name="time" component="p" className="mt-2 text-xs text-red-400" />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-5 font-serif text-xl text-[#E9DCCB]">
                                            04. Your details
                                        </h3>

                                        <div className="grid gap-5 sm:grid-cols-2">
                                            {[
                                                { name: "name", label: "Full name", placeholder: "Your name", type: "text" },
                                                { name: "email", label: "Email", placeholder: "you@example.com", type: "email" },
                                                { name: "phone", label: "Phone number", placeholder: "Your phone", type: "tel" },
                                            ].map((field) => (
                                                <div key={field.name}>
                                                    <label className="mb-2 block text-xs text-[#B8AEB5]">{field.label}</label>
                                                    <Field name={field.name} type={field.type} placeholder={field.placeholder} className={inputClass} />
                                                    <ErrorMessage name={field.name} component="p" className="mt-2 text-xs text-red-400" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-xs text-[#B8AEB5]">
                                            Additional preferences (optional)
                                        </label>
                                        <Field
                                            as="textarea"
                                            name="notes"
                                            rows={4}
                                            placeholder="Tell us about any preferences..."
                                            className={inputClass}
                                        />
                                        <ErrorMessage name="notes" component="p" className="mt-2 text-xs text-red-400" />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex w-full items-center justify-center gap-3 bg-[#C7A77A] px-6 py-5 text-xs font-semibold tracking-[0.2em] text-[#211923] transition hover:bg-[#E0C59D] disabled:opacity-50"
                                    >
                                        <CalendarDays size={18} />
                                        {isSubmitting ? "SUBMITTING..." : "SUBMIT APPOINTMENT REQUEST"}
                                    </button>

                                    <p className="text-center text-[10px] leading-6 text-[#8F858D]">
                                        Demo only. Submission creates a pending local appointment request and does not confirm a real-world booking.
                                    </p>
                                </Form>
                            )}
                        </Formik>
                    </div>

                    <aside className="h-fit border border-[#493C48] bg-[#302631] p-7">
                        <p className="text-[10px] tracking-[0.3em] text-[#C7A77A]">
                            YOUR EXPERIENCE
                        </p>
                        <h3 className="mt-5 font-serif text-2xl text-[#F8F3EF]">
                            A little time for yourself.
                        </h3>

                        {selectedPackage && (
                            <div className="mt-7 border-b border-[#493C48] pb-6">
                                <p className="text-xs text-[#B8AEB5]">Selected package</p>
                                <p className="mt-2 font-serif text-xl text-[#E9DCCB]">{selectedPackage.name}</p>
                                <p className="mt-2 text-lg text-[#C7A77A]">₹{selectedPackage.price.toLocaleString("en-IN")}</p>
                            </div>
                        )}

                        <div className="mt-8 space-y-6">
                            <p className="flex items-start gap-3 text-sm leading-7 text-[#B8AEB5]">
                                <CheckCircle2 className="mt-1 shrink-0 text-[#C7A77A]" size={18} />
                                Choose your preferred therapist.
                            </p>
                            <p className="flex items-start gap-3 text-sm leading-7 text-[#B8AEB5]">
                                <CheckCircle2 className="mt-1 shrink-0 text-[#C7A77A]" size={18} />
                                Request a date and time.
                            </p>
                            <p className="flex items-start gap-3 text-sm leading-7 text-[#B8AEB5]">
                                <CheckCircle2 className="mt-1 shrink-0 text-[#C7A77A]" size={18} />
                                Your request is stored locally for the demo.
                            </p>
                        </div>
                    </aside>
                </div>
            </section>
        </>
    );
}
