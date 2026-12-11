
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { registerClient } from "@/lib/barbershop/client-storage";
import { useBarberClient } from "./client-provider";

const schema = Yup.object({
    name: Yup.string().trim().min(2, "Name must have at least 2 characters").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().matches(/^[0-9]{10}$/, "Enter a valid 10-digit number").required("Phone is required"),
    password: Yup.string().min(8, "Minimum 8 characters").required("Password is required"),
    confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords do not match").required("Confirm your password"),
    agree: Yup.boolean().oneOf([true], "Please accept the terms"),
});

const inputClass = "mt-2 w-full border border-[var(--client-border)] bg-[var(--client-bg)] px-4 py-3.5 text-sm text-[var(--client-text)] outline-none focus:border-[var(--client-primary)]";

export default function ClientSignupForm() {
    const router = useRouter();
    const { refreshUser } = useBarberClient();

    return (
        <Formik
            initialValues={{ name: "", email: "", phone: "", password: "", confirmPassword: "", agree: false }}
            validationSchema={schema}
            onSubmit={(values, helpers) => {
                try {
                    registerClient({
                        name: values.name.trim(),
                        email: values.email.trim(),
                        phone: values.phone.trim(),
                        password: values.password,
                    });
                    refreshUser();
                    toast.success("Your account has been created!");
                    router.replace("/barbershop/client");
                } catch (error) {
                    toast.error(error instanceof Error ? error.message : "Unable to create account.");
                } finally {
                    helpers.setSubmitting(false);
                }
            }}
        >
            {({ isSubmitting }) => (
                <Form className="space-y-4">
                    {[
                        { name: "name", label: "Full Name", placeholder: "Your full name", type: "text" },
                        { name: "email", label: "Email Address", placeholder: "you@example.com", type: "email" },
                        { name: "phone", label: "Phone Number", placeholder: "10-digit mobile number", type: "tel" },
                        { name: "password", label: "Password", placeholder: "Minimum 8 characters", type: "password" },
                        { name: "confirmPassword", label: "Confirm Password", placeholder: "Re-enter password", type: "password" },
                    ].map((field) => (
                        <label key={field.name} className="block text-xs font-bold uppercase tracking-widest text-[var(--client-muted)]">
                            {field.label}
                            <Field name={field.name} type={field.type} placeholder={field.placeholder} className={inputClass} />
                            <ErrorMessage name={field.name} component="p" className="mt-1 text-xs text-red-500" />
                        </label>
                    ))}

                    <label className="flex items-start gap-3 text-xs leading-6 text-[var(--client-muted)]">
                        <Field type="checkbox" name="agree" className="mt-1 accent-[var(--client-primary)]" />
                        I agree to the demo portal terms and understand that this is a frontend-only account.
                    </label>
                    <ErrorMessage name="agree" component="p" className="text-xs text-red-500" />

                    <button type="submit" disabled={isSubmitting} className="w-full bg-[var(--client-primary)] px-6 py-4 text-sm font-bold uppercase tracking-widest text-white hover:opacity-85 disabled:opacity-50">
                        {isSubmitting ? "Creating Account..." : "Create Account"}
                    </button>

                    <p className="pt-2 text-center text-sm text-[var(--client-muted)]">Already a member? <Link href="/barbershop/client/login" className="font-bold text-[var(--client-primary)]">Sign In</Link></p>
                </Form>
            )}
        </Formik>
    );
}
