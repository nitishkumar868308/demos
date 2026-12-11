"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { createSalonId } from "@/lib/salon/utils";
import { SALON_STORAGE_KEYS, salonRead, salonWrite } from "@/lib/salon/storage";

type ContactValues = {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
};

const initialValues: ContactValues = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

const schema = Yup.object({
    name: Yup.string().trim().min(2).max(70).required("Name is required."),
    email: Yup.string().email("Enter a valid email.").required("Email is required."),
    phone: Yup.string()
        .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number.")
        .required("Mobile number is required."),
    subject: Yup.string().required("Please select a subject."),
    message: Yup.string()
        .trim()
        .min(10, "Please enter at least 10 characters.")
        .max(1000, "Message is too long.")
        .required("Message is required."),
});

const fieldClass =
    "mt-2 w-full border border-white/15 bg-[#171513] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#C6A477]";

export function SalonContactForm() {
    return (
        <div className="border border-white/10 bg-[#211E1A] p-6 sm:p-9">
            <h2 className="font-serif text-3xl">Send us a message</h2>
            <p className="mt-3 text-xs leading-6 text-white/45">
                Have a question or a special request? We would love to hear from you.
            </p>

            <Formik
                initialValues={initialValues}
                validationSchema={schema}
                onSubmit={(values, helpers) => {
                    try {
                        const messages = salonRead<Array<Record<string, unknown>>>(
                            SALON_STORAGE_KEYS.settings + "_messages",
                            []
                        );

                        salonWrite(SALON_STORAGE_KEYS.settings + "_messages", [
                            {
                                id: createSalonId("MESSAGE"),
                                ...values,
                                createdAt: new Date().toISOString(),
                                status: "unread",
                            },
                            ...messages,
                        ]);

                        toast.success("Your message has been saved.");
                        helpers.resetForm();
                    } catch {
                        toast.error("Unable to save your message.");
                    } finally {
                        helpers.setSubmitting(false);
                    }
                }}
            >
                {({ isSubmitting }) => (
                    <Form className="mt-8 space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className="text-[10px] uppercase tracking-[0.15em] text-white/60">
                                    Full Name
                                </label>
                                <Field name="name" placeholder="Your name" className={fieldClass} />
                                <ErrorMessage name="name" component="p" className="mt-2 text-xs text-red-400" />
                            </div>
                            <div>
                                <label className="text-[10px] uppercase tracking-[0.15em] text-white/60">
                                    Mobile Number
                                </label>
                                <Field name="phone" maxLength={10} placeholder="10-digit mobile number" className={fieldClass} />
                                <ErrorMessage name="phone" component="p" className="mt-2 text-xs text-red-400" />
                            </div>
                        </div>

                        <div>
                            <label className="text-[10px] uppercase tracking-[0.15em] text-white/60">
                                Email Address
                            </label>
                            <Field name="email" type="email" placeholder="you@example.com" className={fieldClass} />
                            <ErrorMessage name="email" component="p" className="mt-2 text-xs text-red-400" />
                        </div>

                        <div>
                            <label className="text-[10px] uppercase tracking-[0.15em] text-white/60">
                                Subject
                            </label>
                            <Field as="select" name="subject" className={fieldClass}>
                                <option value="">Select a subject</option>
                                <option value="appointment">Appointment enquiry</option>
                                <option value="services">Services and pricing</option>
                                <option value="offers">Offers and packages</option>
                                <option value="feedback">Feedback</option>
                                <option value="other">Other enquiry</option>
                            </Field>
                            <ErrorMessage name="subject" component="p" className="mt-2 text-xs text-red-400" />
                        </div>

                        <div>
                            <label className="text-[10px] uppercase tracking-[0.15em] text-white/60">
                                Your Message
                            </label>
                            <Field
                                as="textarea"
                                name="message"
                                rows={5}
                                placeholder="How can we help?"
                                className={`${fieldClass} resize-none`}
                            />
                            <ErrorMessage name="message" component="p" className="mt-2 text-xs text-red-400" />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="min-h-14 w-full bg-[#C6A477] px-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#211B15] transition hover:bg-[#D7B98E] disabled:opacity-50"
                        >
                            {isSubmitting ? "Sending..." : "Send Message"}
                        </button>

                        <p className="text-[10px] leading-5 text-white/35">
                            Demo form: your message is stored locally in this browser. No
                            email is sent.
                        </p>
                    </Form>
                )}
            </Formik>
        </div>
    );
}