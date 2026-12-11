
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { UserRound, ShieldCheck } from "lucide-react";
import { useBarberClient } from "./client-provider";

const schema = Yup.object({
    name: Yup.string().trim().min(2, "Enter your full name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().matches(/^[0-9]{10}$/, "Enter a valid 10-digit number").required("Phone is required"),
});

const inputClass = "mt-2 w-full border border-[var(--client-border)] bg-[var(--client-bg)] px-4 py-3.5 text-sm text-[var(--client-text)] outline-none focus:border-[var(--client-primary)]";

export default function ClientProfile() {
    const { user, updateProfile } = useBarberClient();

    if (!user) return null;

    return (
        <div className="mx-auto max-w-4xl space-y-7">
            <div>
                <p className="text-xs font-bold uppercase tracking-[.25em] text-[var(--client-primary)]">Personal Information</p>
                <h1 className="mt-3 text-3xl font-bold text-[var(--client-text)]">My Profile</h1>
                <p className="mt-2 text-sm text-[var(--client-muted)]">Keep your account information up to date.</p>
            </div>

            <div className="flex items-center gap-5 border border-[var(--client-border)] bg-[var(--client-surface)] p-7">
                <div className="flex size-16 items-center justify-center rounded-full bg-[var(--client-primary)] text-2xl font-bold text-white">{user.name.charAt(0).toUpperCase()}</div>
                <div><h2 className="text-xl font-bold text-[var(--client-text)]">{user.name}</h2><p className="mt-1 text-sm text-[var(--client-muted)]">{user.email}</p><p className="mt-2 text-xs text-[var(--client-primary)]">Member since {new Date(user.joinedAt).toLocaleDateString("en-IN")}</p></div>
            </div>

            <div className="border border-[var(--client-border)] bg-[var(--client-surface)] p-6 md:p-9">
                <div className="mb-8 flex items-center gap-3"><UserRound className="text-[var(--client-primary)]" /><h2 className="text-lg font-bold text-[var(--client-text)]">Edit Personal Details</h2></div>

                <Formik
                    enableReinitialize
                    initialValues={{ name: user.name, email: user.email, phone: user.phone }}
                    validationSchema={schema}
                    onSubmit={(values, helpers) => {
                        try {
                            updateProfile({ name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim() });
                            toast.success("Profile updated successfully.");
                        } catch (error) {
                            toast.error(error instanceof Error ? error.message : "Unable to update profile.");
                        } finally {
                            helpers.setSubmitting(false);
                        }
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="space-y-6">
                            {[
                                { name: "name", label: "Full Name", type: "text" },
                                { name: "email", label: "Email Address", type: "email" },
                                { name: "phone", label: "Phone Number", type: "tel" },
                            ].map((field) => (
                                <label key={field.name} className="block text-xs font-bold uppercase tracking-widest text-[var(--client-muted)]">
                                    {field.label}
                                    <Field name={field.name} type={field.type} className={inputClass} />
                                    <ErrorMessage name={field.name} component="p" className="mt-1 text-xs text-red-500" />
                                </label>
                            ))}
                            <button type="submit" disabled={isSubmitting} className="bg-[var(--client-primary)] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white disabled:opacity-50">{isSubmitting ? "Saving..." : "Save Changes"}</button>
                        </Form>
                    )}
                </Formik>
            </div>

            <div className="flex items-start gap-4 border border-[var(--client-border)] p-6">
                <ShieldCheck className="mt-1 text-[var(--client-primary)]" size={23} />
                <div><h3 className="font-bold text-[var(--client-text)]">Account privacy</h3><p className="mt-2 text-sm leading-7 text-[var(--client-muted)]">This demo stores your profile details in this browser's LocalStorage. Do not enter real passwords or sensitive information.</p></div>
            </div>
        </div>
    );
}
