
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";

const schema = Yup.object({
    name: Yup.string().trim().min(2, "Enter your name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    subject: Yup.string().required("Please select a subject"),
    message: Yup.string().trim().min(10, "Message must be at least 10 characters").max(1000).required("Message is required"),
});

const inputClass = "mt-2 w-full border border-[var(--barber-border)] bg-[var(--barber-bg)] px-4 py-3.5 text-sm text-[var(--barber-text)] outline-none focus:border-[var(--barber-primary)]";

export default function BarberContactForm() {
    return (
        <Formik
            initialValues={{ name: "", email: "", subject: "", message: "" }}
            validationSchema={schema}
            onSubmit={(values, helpers) => {
                try {
                    const existing = JSON.parse(localStorage.getItem("tgd_contact_messages") || "[]");
                    const message = {
                        ...values,
                        id: `MSG-${Date.now()}`,
                        createdAt: new Date().toISOString(),
                        status: "New",
                    };
                    localStorage.setItem("tgd_contact_messages", JSON.stringify([message, ...existing]));
                    toast.success("Your message has been saved!");
                    helpers.resetForm();
                } catch {
                    toast.error("Unable to save your message.");
                } finally {
                    helpers.setSubmitting(false);
                }
            }}
        >
            {({ isSubmitting }) => (
                <Form className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-[var(--barber-muted)]">
                            Your Name
                            <Field name="name" placeholder="Full name" className={inputClass} />
                            <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-500" />
                        </label>

                        <label className="text-xs font-bold uppercase tracking-widest text-[var(--barber-muted)]">
                            Email Address
                            <Field name="email" type="email" placeholder="you@example.com" className={inputClass} />
                            <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-500" />
                        </label>
                    </div>

                    <label className="block text-xs font-bold uppercase tracking-widest text-[var(--barber-muted)]">
                        Subject
                        <Field as="select" name="subject" className={inputClass}>
                            <option value="">Select subject</option>
                            <option value="Appointment">Appointment</option>
                            <option value="Services">Services</option>
                            <option value="Feedback">Feedback</option>
                            <option value="General Enquiry">General Enquiry</option>
                        </Field>
                        <ErrorMessage name="subject" component="p" className="mt-1 text-xs text-red-500" />
                    </label>

                    <label className="block text-xs font-bold uppercase tracking-widest text-[var(--barber-muted)]">
                        Your Message
                        <Field as="textarea" name="message" rows={6} placeholder="How can we help you?" className={inputClass} />
                        <ErrorMessage name="message" component="p" className="mt-1 text-xs text-red-500" />
                    </label>

                    <button type="submit" disabled={isSubmitting} className="w-full bg-[var(--barber-primary)] px-8 py-4 text-sm font-bold uppercase tracking-widest text-white hover:opacity-85 disabled:opacity-50">
                        {isSubmitting ? "Sending..." : "Send Message"}
                    </button>
                </Form>
            )}
        </Formik>
    );
}
