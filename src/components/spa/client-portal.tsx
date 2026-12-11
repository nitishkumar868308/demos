
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "motion/react";
import {
    LayoutDashboard, CalendarDays, UserRound, Gem, Heart,
    Settings, LogOut, Menu, X, ArrowUpRight, Clock3,
    CheckCircle2, CalendarCheck, Sparkles, ChevronRight,
    Bell, ShieldCheck, CircleUserRound, Scissors, Search,
    Plus, XCircle, Mail, Phone, MapPin, LockKeyhole,
    History, CreditCard, TrendingUp
} from "lucide-react";

type Client = {
    id: string;
    name: string;
    email: string;
    phone: string;
    password: string;
    joinedAt: string;
};

type Appointment = {
    id: string;
    businessId?: string;
    serviceId?: string;
    serviceName?: string;
    staffName?: string;
    staffId?: string;
    date: string;
    time: string;
    name: string;
    email: string;
    phone?: string;
    notes?: string;
    price?: number;
    duration?: number;
    status: string;
    paymentStatus?: string;
    createdAt?: string;
    packageName?: string;
};

type Tab =
    | "dashboard"
    | "appointments"
    | "history"
    | "memberships"
    | "wishlist"
    | "profile"
    | "settings";

const USERS_KEY = "aurelle_spa_client_users";
const SESSION_KEY = "aurelle_spa_client_session";
const APPOINTMENTS_KEY = "spa_appointments";
const PROFILE_KEY = "aurelle_spa_client_profile";

const navItems: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "dashboard", label: "Overview", icon: LayoutDashboard },
    { id: "appointments", label: "My Appointments", icon: CalendarDays },
    { id: "history", label: "Appointment History", icon: History },
    { id: "memberships", label: "Memberships", icon: Gem },
    { id: "wishlist", label: "My Wishlist", icon: Heart },
    { id: "profile", label: "My Profile", icon: UserRound },
    { id: "settings", label: "Settings", icon: Settings },
];

const wishlistItems = [
    { id: "w1", name: "Signature Relaxation Ritual", category: "Spa Therapy", price: 3500 },
    { id: "w2", name: "Aromatherapy Massage", category: "Massage Therapy", price: 2800 },
    { id: "w3", name: "Luxury Facial Treatment", category: "Skin Care", price: 2200 },
];

function readStorage<T>(key: string, fallback: T): T {
    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

function saveStorage(key: string, value: unknown) {
    localStorage.setItem(key, JSON.stringify(value));
}

function money(value?: number) {
    return `₹${(value || 0).toLocaleString("en-IN")}`;
}

function formatDate(value: string) {
    if (!value) return "Date not available";
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function isUpcoming(appointment: Appointment) {
    return (
        new Date(`${appointment.date}T${appointment.time || "23:59"}:00`).getTime() >=
        new Date().setHours(0, 0, 0, 0)
    );
}

function StatusPill({ status }: { status: string }) {
    const normalized = status.toLowerCase();
    const style =
        normalized === "confirmed"
            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
            : normalized === "cancelled"
                ? "bg-red-500/10 text-red-400 border-red-500/20"
                : normalized === "completed"
                    ? "bg-sky-500/10 text-sky-400 border-sky-500/20"
                    : "bg-amber-500/10 text-amber-300 border-amber-500/20";

    return (
        <span className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${style}`}>
            {status || "Pending"}
        </span>
    );
}

function AuthScreen({
    onLogin,
}: {
    onLogin: (client: Client) => void;
}) {
    const [mode, setMode] = useState<"login" | "signup">("login");

    const loginSchema = Yup.object({
        email: Yup.string().email("Enter a valid email").required("Email is required"),
        password: Yup.string().required("Password is required"),
    });

    const signupSchema = Yup.object({
        name: Yup.string().min(2, "Enter your full name").required("Name is required"),
        email: Yup.string().email("Enter a valid email").required("Email is required"),
        phone: Yup.string().matches(/^[0-9+\-\s]{8,15}$/, "Enter a valid phone number").required("Phone is required"),
        password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref("password")], "Passwords do not match")
            .required("Confirm your password"),
    });

    const inputClass =
        "w-full rounded-xl border border-[#493C48] bg-[#211923] px-4 py-3 text-sm text-[#F8F3EF] outline-none transition placeholder:text-[#817580] focus:border-[#C7A77A]";

    const handleLogin = (values: { email: string; password: string }) => {
        const users = readStorage<Client[]>(USERS_KEY, []);
        const user = users.find(
            (item) =>
                item.email.toLowerCase() === values.email.toLowerCase() &&
                item.password === values.password
        );

        if (!user) {
            toast.error("Invalid email or password");
            return;
        }

        saveStorage(SESSION_KEY, user.id);
        onLogin(user);
        toast.success("Welcome back!");
    };

    const handleSignup = (values: {
        name: string;
        email: string;
        phone: string;
        password: string;
    }) => {
        const users = readStorage<Client[]>(USERS_KEY, []);
        const exists = users.some(
            (item) => item.email.toLowerCase() === values.email.toLowerCase()
        );

        if (exists) {
            toast.error("An account with this email already exists");
            return;
        }

        const user: Client = {
            id: crypto.randomUUID(),
            name: values.name.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            password: values.password,
            joinedAt: new Date().toISOString(),
        };

        saveStorage(USERS_KEY, [...users, user]);
        saveStorage(SESSION_KEY, user.id);
        onLogin(user);
        toast.success("Your account has been created!");
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#211923] px-4 py-12 text-[#F8F3EF]">
            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#493C48] bg-[#302631] shadow-2xl lg:grid-cols-2">
                <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#604B59] via-[#302631] to-[#211923] p-12 lg:flex">
                    <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#C7A77A]/20" />
                    <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-[#C7A77A]/20" />
                    <Link href="/spa" className="relative z-10 text-sm tracking-[0.28em] text-[#E9DCCB]">
                        AURELLE <span className="text-[#C7A77A]">SPA</span>
                    </Link>
                    <div className="relative z-10 max-w-sm">
                        <Sparkles className="mb-6 text-[#C7A77A]" size={30} />
                        <h1 className="font-serif text-5xl leading-tight">
                            Your moments of calm, all in one place.
                        </h1>
                        <p className="mt-5 text-sm leading-7 text-[#B8AEB5]">
                            Manage your appointments, discover treatments and make time for yourself.
                        </p>
                    </div>
                    <p className="relative z-10 text-xs tracking-widest text-[#B8AEB5]">
                        A MORE BEAUTIFUL WAY TO UNWIND
                    </p>
                </div>

                <div className="flex items-center justify-center p-6 py-12 sm:p-12">
                    <div className="w-full max-w-md">
                        <Link href="/spa" className="mb-10 inline-block text-xs tracking-[0.25em] text-[#C7A77A] lg:hidden">
                            AURELLE SPA
                        </Link>
                        <p className="text-xs uppercase tracking-[0.25em] text-[#C7A77A]">
                            Client Experience
                        </p>
                        <h2 className="mt-3 font-serif text-4xl">
                            {mode === "login" ? "Welcome back" : "Create your account"}
                        </h2>
                        <p className="mt-3 text-sm text-[#B8AEB5]">
                            {mode === "login"
                                ? "Sign in to access your personal spa space."
                                : "Join AURELLE and make every visit special."}
                        </p>

                        <div className="mt-8 grid grid-cols-2 rounded-xl border border-[#493C48] bg-[#211923] p-1">
                            <button
                                type="button"
                                onClick={() => setMode("login")}
                                className={`rounded-lg py-2.5 text-sm transition ${mode === "login" ? "bg-[#C7A77A] text-[#211923]" : "text-[#B8AEB5]"}`}
                            >
                                Sign In
                            </button>
                            <button
                                type="button"
                                onClick={() => setMode("signup")}
                                className={`rounded-lg py-2.5 text-sm transition ${mode === "signup" ? "bg-[#C7A77A] text-[#211923]" : "text-[#B8AEB5]"}`}
                            >
                                Create Account
                            </button>
                        </div>

                        {mode === "login" ? (
                            <Formik
                                initialValues={{ email: "", password: "" }}
                                validationSchema={loginSchema}
                                onSubmit={handleLogin}
                            >
                                {({ isSubmitting }) => (
                                    <Form className="mt-7 space-y-5">
                                        <label className="block text-xs text-[#B8AEB5]">
                                            Email Address
                                            <Field name="email" type="email" placeholder="you@example.com" className={`${inputClass} mt-2`} />
                                            <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-400" />
                                        </label>
                                        <label className="block text-xs text-[#B8AEB5]">
                                            Password
                                            <Field name="password" type="password" placeholder="Enter your password" className={`${inputClass} mt-2`} />
                                            <ErrorMessage name="password" component="p" className="mt-1 text-xs text-red-400" />
                                        </label>
                                        <button disabled={isSubmitting} className="w-full rounded-xl bg-[#C7A77A] py-3.5 text-sm font-semibold text-[#211923] transition hover:bg-[#E9DCCB] disabled:opacity-50">
                                            Sign In to Your Account
                                        </button>
                                    </Form>
                                )}
                            </Formik>
                        ) : (
                            <Formik
                                initialValues={{ name: "", email: "", phone: "", password: "", confirmPassword: "" }}
                                validationSchema={signupSchema}
                                onSubmit={handleSignup}
                            >
                                {({ isSubmitting }) => (
                                    <Form className="mt-7 space-y-4">
                                        {[
                                            { name: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
                                            { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
                                            { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210" },
                                            { name: "password", label: "Password", type: "password", placeholder: "Minimum 6 characters" },
                                            { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "Re-enter password" },
                                        ].map((field) => (
                                            <label key={field.name} className="block text-xs text-[#B8AEB5]">
                                                {field.label}
                                                <Field name={field.name} type={field.type} placeholder={field.placeholder} className={`${inputClass} mt-2`} />
                                                <ErrorMessage name={field.name} component="p" className="mt-1 text-xs text-red-400" />
                                            </label>
                                        ))}
                                        <button disabled={isSubmitting} className="w-full rounded-xl bg-[#C7A77A] py-3.5 text-sm font-semibold text-[#211923] transition hover:bg-[#E9DCCB] disabled:opacity-50">
                                            Create My Account
                                        </button>
                                    </Form>
                                )}
                            </Formik>
                        )}
                        <p className="mt-6 text-center text-[11px] leading-5 text-[#817580]">
                            Demo portal only. Your account and data are stored in this browser.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}

export function SpaClientPortal() {
    const [client, setClient] = useState<Client | null>(null);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [activeTab, setActiveTab] = useState<Tab>("dashboard");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [profile, setProfile] = useState({ name: "", email: "", phone: "" });

    useEffect(() => {
        setMounted(true);
        const sessionId = readStorage<string | null>(SESSION_KEY, null);
        const users = readStorage<Client[]>(USERS_KEY, []);
        const activeClient = users.find((user) => user.id === sessionId) || null;

        if (activeClient) {
            setClient(activeClient);
            setProfile({
                name: activeClient.name,
                email: activeClient.email,
                phone: activeClient.phone,
            });
        }
    }, []);

    useEffect(() => {
        if (!client) return;
        const all = readStorage<Appointment[]>(APPOINTMENTS_KEY, []);
        setAppointments(
            all.filter(
                (appointment) =>
                    appointment.email?.toLowerCase() === client.email.toLowerCase()
            )
        );
    }, [client]);

    const upcoming = useMemo(
        () => appointments.filter((item) => item.status !== "cancelled" && item.status !== "completed" && isUpcoming(item)),
        [appointments]
    );

    const history = useMemo(
        () => appointments.filter((item) => item.status === "completed" || item.status === "cancelled" || !isUpcoming(item)),
        [appointments]
    );

    const logout = () => {
        localStorage.removeItem(SESSION_KEY);
        setClient(null);
        setActiveTab("dashboard");
        toast.success("You have been signed out");
    };

    const cancelAppointment = (id: string) => {
        const all = readStorage<Appointment[]>(APPOINTMENTS_KEY, []);
        const updated = all.map((item) =>
            item.id === id ? { ...item, status: "cancelled" } : item
        );
        saveStorage(APPOINTMENTS_KEY, updated);
        setAppointments(
            updated.filter(
                (item) => item.email?.toLowerCase() === client?.email.toLowerCase()
            )
        );
        toast.success("Appointment cancelled");
    };

    const updateProfile = (values: { name: string; email: string; phone: string }) => {
        if (!client) return;
        const users = readStorage<Client[]>(USERS_KEY, []);
        const updatedClient = { ...client, ...values };
        saveStorage(
            USERS_KEY,
            users.map((item) => item.id === client.id ? updatedClient : item)
        );
        saveStorage(SESSION_KEY, client.id);
        setClient(updatedClient);
        setProfile(values);
        toast.success("Profile updated");
    };

    if (!mounted) {
        return <div className="min-h-screen bg-[#211923]" />;
    }

    if (!client) return <AuthScreen onLogin={setClient} />;

    const pageTitle = navItems.find((item) => item.id === activeTab)?.label || "Overview";

    const cardClass = "rounded-2xl border border-[#493C48] bg-[#302631] p-5";
    const muted = "text-[#B8AEB5]";

    return (
        <div className="min-h-screen bg-[#211923] text-[#F8F3EF]">
            <Toaster position="top-right" toastOptions={{ style: { background: "#302631", color: "#F8F3EF", border: "1px solid #493C48" } }} />

            <div className="flex min-h-screen">
                {sidebarOpen && (
                    <button
                        aria-label="Close sidebar"
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                    />
                )}

                <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#493C48] bg-[#261E28] transition-transform lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                    <div className="flex h-20 items-center justify-between border-b border-[#493C48] px-6">
                        <Link href="/spa" className="font-serif text-xl tracking-[0.16em]">
                            AURELLE <span className="text-[#C7A77A]">SPA</span>
                        </Link>
                        <button onClick={() => setSidebarOpen(false)} className="text-[#B8AEB5] lg:hidden">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="border-b border-[#493C48] p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#604B59] text-[#E9DCCB]">
                                <CircleUserRound size={23} />
                            </div>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold">{client.name}</p>
                                <p className="truncate text-xs text-[#B8AEB5]">AURELLE Member</p>
                            </div>
                        </div>
                    </div>

                    <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#817580]">My Space</p>
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveTab(item.id);
                                        setSidebarOpen(false);
                                    }}
                                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${activeTab === item.id ? "bg-[#604B59] text-[#E9DCCB]" : "text-[#B8AEB5] hover:bg-[#302631] hover:text-white"}`}
                                >
                                    <Icon size={18} />
                                    {item.label}
                                    {item.id === "appointments" && upcoming.length > 0 && (
                                        <span className="ml-auto rounded-full bg-[#C7A77A] px-2 py-0.5 text-[10px] font-bold text-[#211923]">{upcoming.length}</span>
                                    )}
                                </button>
                            );
                        })}
                    </nav>

                    <div className="border-t border-[#493C48] p-4">
                        <Link href="/spa" className="mb-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#B8AEB5] hover:bg-[#302631]">
                            <ArrowUpRight size={18} /> Visit Public Website
                        </Link>
                        <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-300 hover:bg-red-500/10">
                            <LogOut size={18} /> Sign Out
                        </button>
                    </div>
                </aside>

                <main className="min-w-0 flex-1">
                    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#493C48] bg-[#211923]/95 px-4 backdrop-blur-xl sm:px-8">
                        <div className="flex items-center gap-3">
                            <button onClick={() => setSidebarOpen(true)} className="text-[#B8AEB5] lg:hidden">
                                <Menu size={22} />
                            </button>
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C7A77A]">AURELLE SPA / CLIENT</p>
                                <h1 className="font-serif text-xl sm:text-2xl">{pageTitle}</h1>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="hidden text-right sm:block">
                                <p className="text-xs font-medium">{client.name}</p>
                                <p className="text-[10px] text-[#B8AEB5]">Personal Account</p>
                            </div>
                            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#604B59] bg-[#302631] text-[#C7A77A]">
                                <UserRound size={18} />
                            </div>
                        </div>
                    </header>

                    <div className="mx-auto max-w-7xl p-4 sm:p-8">
                        {activeTab === "dashboard" && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-7">
                                <div className="relative overflow-hidden rounded-3xl border border-[#604B59] bg-gradient-to-r from-[#493746] via-[#302631] to-[#604B59] p-7 sm:p-10">
                                    <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border border-[#C7A77A]/20" />
                                    <div className="relative max-w-2xl">
                                        <p className="text-xs uppercase tracking-[0.24em] text-[#E9DCCB]">Your personal sanctuary</p>
                                        <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
                                            Welcome back, {client.name.split(" ")[0]}.
                                        </h2>
                                        <p className="mt-3 max-w-lg text-sm leading-6 text-[#D0C4CD]">
                                            Take a moment for yourself. Your next moment of relaxation is just around the corner.
                                        </p>
                                        <Link href="/spa/book" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C7A77A] px-5 py-3 text-xs font-bold text-[#211923] transition hover:bg-[#E9DCCB]">
                                            Book an Appointment <ArrowUpRight size={15} />
                                        </Link>
                                    </div>
                                    <Sparkles className="absolute bottom-8 right-10 hidden text-[#C7A77A]/60 sm:block" size={70} />
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                    {[
                                        { label: "Total Appointments", value: appointments.length, icon: CalendarCheck },
                                        { label: "Upcoming Visits", value: upcoming.length, icon: Clock3 },
                                        { label: "Completed Visits", value: appointments.filter((a) => a.status === "completed").length, icon: CheckCircle2 },
                                        { label: "Cancelled Visits", value: appointments.filter((a) => a.status === "cancelled").length, icon: XCircle },
                                    ].map((stat) => {
                                        const Icon = stat.icon;
                                        return (
                                            <div key={stat.label} className={cardClass}>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs text-[#B8AEB5]">{stat.label}</span>
                                                    <Icon size={19} className="text-[#C7A77A]" />
                                                </div>
                                                <p className="mt-4 font-serif text-3xl">{stat.value}</p>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
                                    <section className={cardClass}>
                                        <div className="flex items-center justify-between gap-3">
                                            <div>
                                                <h3 className="font-serif text-xl">Upcoming Appointments</h3>
                                                <p className={`mt-1 text-xs ${muted}`}>Your next moments of self-care</p>
                                            </div>
                                            <button onClick={() => setActiveTab("appointments")} className="text-xs text-[#C7A77A]">View all</button>
                                        </div>
                                        {upcoming.length === 0 ? (
                                            <div className="py-12 text-center">
                                                <CalendarDays className="mx-auto text-[#817580]" size={34} />
                                                <p className="mt-3 text-sm">No upcoming appointments</p>
                                                <p className={`mt-1 text-xs ${muted}`}>Your next relaxing visit is waiting.</p>
                                                <Link href="/spa/book" className="mt-5 inline-flex items-center gap-2 text-xs text-[#C7A77A]">Book now <ArrowUpRight size={14} /></Link>
                                            </div>
                                        ) : (
                                            <div className="mt-5 space-y-3">
                                                {upcoming.slice(0, 3).map((appointment) => (
                                                    <AppointmentCard key={appointment.id} appointment={appointment} onCancel={cancelAppointment} />
                                                ))}
                                            </div>
                                        )}
                                    </section>

                                    <section className={`${cardClass} flex flex-col justify-between`}>
                                        <div>
                                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#604B59] text-[#C7A77A]">
                                                <Gem size={22} />
                                            </div>
                                            <h3 className="mt-5 font-serif text-2xl">A little more luxury</h3>
                                            <p className={`mt-2 text-sm leading-6 ${muted}`}>
                                                Explore our curated spa experiences and discover a ritual that feels made for you.
                                            </p>
                                        </div>
                                        <Link href="/spa/packages" className="mt-6 flex items-center justify-between border-t border-[#493C48] pt-4 text-xs text-[#C7A77A]">
                                            Explore Packages <ArrowUpRight size={16} />
                                        </Link>
                                    </section>
                                </div>

                                <section className={cardClass}>
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-serif text-xl">Recent Activity</h3>
                                        <button onClick={() => setActiveTab("history")} className="text-xs text-[#C7A77A]">View history</button>
                                    </div>
                                    {appointments.length === 0 ? (
                                        <p className={`py-8 text-center text-sm ${muted}`}>Your appointment activity will appear here.</p>
                                    ) : (
                                        <div className="mt-4 divide-y divide-[#493C48]">
                                            {[...appointments].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")).slice(0, 4).map((item) => (
                                                <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                                                    <div>
                                                        <p className="text-sm font-medium">{item.serviceName || "Spa Appointment"}</p>
                                                        <p className={`mt-1 text-xs ${muted}`}>{formatDate(item.date)} · {item.time}</p>
                                                    </div>
                                                    <StatusPill status={item.status} />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </section>
                            </motion.div>
                        )}

                        {activeTab === "appointments" && (
                            <section className="space-y-5">
                                <div className="flex flex-wrap items-end justify-between gap-3">
                                    <div>
                                        <h2 className="font-serif text-2xl">Upcoming Appointments</h2>
                                        <p className={`mt-1 text-sm ${muted}`}>Manage your upcoming spa visits.</p>
                                    </div>
                                    <Link href="/spa/book" className="inline-flex items-center gap-2 rounded-xl bg-[#C7A77A] px-4 py-3 text-xs font-bold text-[#211923]"><Plus size={15} /> New Appointment</Link>
                                </div>
                                {upcoming.length === 0 ? <EmptyState title="No upcoming appointments" text="Book your next spa experience with us." /> : (
                                    <div className="grid gap-4 lg:grid-cols-2">
                                        {upcoming.map((item) => <AppointmentCard key={item.id} appointment={item} onCancel={cancelAppointment} />)}
                                    </div>
                                )}
                            </section>
                        )}

                        {activeTab === "history" && (
                            <section className="space-y-5">
                                <div>
                                    <h2 className="font-serif text-2xl">Appointment History</h2>
                                    <p className={`mt-1 text-sm ${muted}`}>Your past and cancelled visits.</p>
                                </div>
                                <div className={cardClass}>
                                    {history.length === 0 ? <EmptyState title="No appointment history yet" text="Your completed and past appointments will appear here." /> : (
                                        <div className="space-y-3">
                                            {history.map((item) => (
                                                <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-[#493C48] py-4 last:border-0">
                                                    <div>
                                                        <p className="text-sm font-semibold">{item.serviceName || "Spa Appointment"}</p>
                                                        <p className={`mt-1 text-xs ${muted}`}>{formatDate(item.date)} · {item.time}</p>
                                                        <p className={`mt-1 text-xs ${muted}`}>Therapist: {item.staffName || "To be assigned"}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <StatusPill status={item.status} />
                                                        <p className="mt-2 text-sm text-[#C7A77A]">{money(item.price)}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </section>
                        )}

                        {activeTab === "memberships" && (
                            <section className="space-y-5">
                                <div>
                                    <h2 className="font-serif text-2xl">Memberships & Packages</h2>
                                    <p className={`mt-1 text-sm ${muted}`}>Discover thoughtful ways to make self-care a ritual.</p>
                                </div>
                                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                                    {[
                                        { name: "Essential Escape", price: "₹4,999", period: "3 months", features: ["Priority appointment access", "10% off selected treatments", "Complimentary consultation"] },
                                        { name: "Signature Indulgence", price: "₹9,999", period: "6 months", features: ["Priority appointment access", "15% off selected treatments", "One complimentary add-on", "Personal wellness consultation"], featured: true },
                                        { name: "Ultimate Sanctuary", price: "₹17,999", period: "12 months", features: ["VIP appointment access", "20% off selected treatments", "Two complimentary add-ons", "Exclusive member experiences"] },
                                    ].map((plan) => (
                                        <div key={plan.name} className={`rounded-2xl border p-6 ${plan.featured ? "border-[#C7A77A] bg-gradient-to-b from-[#493746] to-[#302631]" : "border-[#493C48] bg-[#302631]"}`}>
                                            {plan.featured && <span className="text-[10px] uppercase tracking-[0.2em] text-[#C7A77A]">Most Loved</span>}
                                            <h3 className="mt-3 font-serif text-2xl">{plan.name}</h3>
                                            <p className="mt-4 font-serif text-3xl text-[#C7A77A]">{plan.price}</p>
                                            <p className={`mt-1 text-xs ${muted}`}>For {plan.period}</p>
                                            <ul className="my-6 space-y-3">
                                                {plan.features.map((feature) => <li key={feature} className="flex gap-2 text-xs text-[#D7CDD4]"><CheckCircle2 size={15} className="shrink-0 text-[#C7A77A]" />{feature}</li>)}
                                            </ul>
                                            <Link href="/spa/contact" className="block rounded-xl border border-[#C7A77A]/50 py-3 text-center text-xs font-semibold text-[#C7A77A] hover:bg-[#C7A77A] hover:text-[#211923]">Enquire About Membership</Link>
                                        </div>
                                    ))}
                                </div>
                                <p className={`text-xs ${muted}`}>Memberships are demo presentations. No payment or activation is processed.</p>
                            </section>
                        )}

                        {activeTab === "wishlist" && (
                            <section className="space-y-5">
                                <div>
                                    <h2 className="font-serif text-2xl">My Wishlist</h2>
                                    <p className={`mt-1 text-sm ${muted}`}>A collection of experiences you may love.</p>
                                </div>
                                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                    {wishlistItems.map((item) => (
                                        <div key={item.id} className={cardClass}>
                                            <div className="flex items-start justify-between">
                                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#604B59] text-[#C7A77A]"><Heart size={20} /></div>
                                                <span className="text-sm text-[#C7A77A]">{money(item.price)}</span>
                                            </div>
                                            <h3 className="mt-5 font-serif text-xl">{item.name}</h3>
                                            <p className={`mt-1 text-xs ${muted}`}>{item.category}</p>
                                            <Link href="/spa/services" className="mt-5 flex items-center justify-between border-t border-[#493C48] pt-4 text-xs text-[#C7A77A]">Explore Treatment <ArrowUpRight size={15} /></Link>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {activeTab === "profile" && (
                            <section className="max-w-3xl space-y-5">
                                <div>
                                    <h2 className="font-serif text-2xl">Personal Information</h2>
                                    <p className={`mt-1 text-sm ${muted}`}>Keep your contact details up to date.</p>
                                </div>
                                <div className={cardClass}>
                                    <div className="mb-6 flex items-center gap-4 border-b border-[#493C48] pb-6">
                                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#604B59] text-[#C7A77A]"><UserRound size={30} /></div>
                                        <div>
                                            <h3 className="font-serif text-xl">{client.name}</h3>
                                            <p className={`mt-1 text-xs ${muted}`}>AURELLE Client</p>
                                        </div>
                                    </div>
                                    <Formik
                                        enableReinitialize
                                        initialValues={profile}
                                        validationSchema={Yup.object({
                                            name: Yup.string().min(2).required("Name is required"),
                                            email: Yup.string().email("Enter a valid email").required("Email is required"),
                                            phone: Yup.string().matches(/^[0-9+\-\s]{8,15}$/, "Enter a valid phone number").required("Phone is required"),
                                        })}
                                        onSubmit={updateProfile}
                                    >
                                        {({ isSubmitting }) => (
                                            <Form className="space-y-5">
                                                <ProfileField name="name" label="Full Name" />
                                                <ProfileField name="email" label="Email Address" type="email" />
                                                <ProfileField name="phone" label="Phone Number" />
                                                <button disabled={isSubmitting} className="rounded-xl bg-[#C7A77A] px-6 py-3 text-xs font-bold text-[#211923] hover:bg-[#E9DCCB]">Save Changes</button>
                                            </Form>
                                        )}
                                    </Formik>
                                </div>
                            </section>
                        )}

                        {activeTab === "settings" && (
                            <section className="max-w-3xl space-y-5">
                                <div>
                                    <h2 className="font-serif text-2xl">Account Settings</h2>
                                    <p className={`mt-1 text-sm ${muted}`}>Manage your account preferences.</p>
                                </div>
                                <div className={cardClass}>
                                    <div className="flex items-center gap-4 border-b border-[#493C48] py-4">
                                        <Bell className="text-[#C7A77A]" />
                                        <div><p className="text-sm font-medium">Appointment Notifications</p><p className={`mt-1 text-xs ${muted}`}>Demo notification preferences.</p></div>
                                        <span className="ml-auto text-xs text-[#C7A77A]">Demo</span>
                                    </div>
                                    <div className="flex items-center gap-4 border-b border-[#493C48] py-4">
                                        <ShieldCheck className="text-[#C7A77A]" />
                                        <div><p className="text-sm font-medium">Privacy & Security</p><p className={`mt-1 text-xs ${muted}`}>Your data is stored locally in this browser.</p></div>
                                    </div>
                                    <div className="flex items-center gap-4 py-4">
                                        <CreditCard className="text-[#C7A77A]" />
                                        <div><p className="text-sm font-medium">Payment Preferences</p><p className={`mt-1 text-xs ${muted}`}>No payment method is stored in this demo.</p></div>
                                    </div>
                                </div>
                                <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
                                    <h3 className="text-sm font-semibold text-red-300">Sign out of your account</h3>
                                    <p className={`mt-1 text-xs ${muted}`}>You can sign in again with your email and password.</p>
                                    <button onClick={logout} className="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-400/30 px-4 py-2.5 text-xs text-red-300 hover:bg-red-500/10"><LogOut size={15} /> Sign Out</button>
                                </div>
                            </section>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}

function AppointmentCard({
    appointment,
    onCancel,
}: {
    appointment: Appointment;
    onCancel: (id: string) => void;
}) {
    const [confirming, setConfirming] = useState(false);

    return (
        <div className="rounded-2xl border border-[#493C48] bg-[#211923]/70 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="font-serif text-xl">{appointment.serviceName || "Spa Appointment"}</p>
                    <p className="mt-1 text-xs text-[#B8AEB5]">{appointment.packageName || "AURELLE Spa Experience"}</p>
                </div>
                <StatusPill status={appointment.status} />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2 text-xs text-[#B8AEB5]"><CalendarDays size={15} className="text-[#C7A77A]" />{formatDate(appointment.date)}</div>
                <div className="flex items-center gap-2 text-xs text-[#B8AEB5]"><Clock3 size={15} className="text-[#C7A77A]" />{appointment.time}</div>
                <div className="flex items-center gap-2 text-xs text-[#B8AEB5]"><UserRound size={15} className="text-[#C7A77A]" />{appointment.staffName || "Therapist to be assigned"}</div>
                <div className="flex items-center gap-2 text-xs text-[#B8AEB5]"><CreditCard size={15} className="text-[#C7A77A]" />{money(appointment.price)} · {appointment.paymentStatus || "Unpaid"}</div>
            </div>
            {appointment.status !== "cancelled" && appointment.status !== "completed" && (
                <div className="mt-5 border-t border-[#493C48] pt-4">
                    {confirming ? (
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-xs text-red-300">Cancel this appointment?</p>
                            <div className="flex gap-2">
                                <button onClick={() => setConfirming(false)} className="rounded-lg border border-[#493C48] px-3 py-2 text-xs text-[#B8AEB5]">Keep</button>
                                <button onClick={() => onCancel(appointment.id)} className="rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">Confirm Cancellation</button>
                            </div>
                        </div>
                    ) : (
                        <button onClick={() => setConfirming(true)} className="text-xs text-red-300 hover:text-red-200">Cancel Appointment</button>
                    )}
                </div>
            )}
        </div>
    );
}

function EmptyState({ title, text }: { title: string; text: string }) {
    return (
        <div className="py-12 text-center">
            <CalendarDays className="mx-auto text-[#817580]" size={34} />
            <p className="mt-3 text-sm">{title}</p>
            <p className="mt-1 text-xs text-[#B8AEB5]">{text}</p>
            <Link href="/spa/book" className="mt-5 inline-flex items-center gap-2 text-xs text-[#C7A77A]">Book an Appointment <ArrowUpRight size={14} /></Link>
        </div>
    );
}

function ProfileField({
    name,
    label,
    type = "text",
}: {
    name: string;
    label: string;
    type?: string;
}) {
    return (
        <label className="block text-xs text-[#B8AEB5]">
            {label}
            <Field name={name} type={type} className="mt-2 w-full rounded-xl border border-[#493C48] bg-[#211923] px-4 py-3 text-sm text-[#F8F3EF] outline-none focus:border-[#C7A77A]" />
            <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-400" />
        </label>
    );
}
