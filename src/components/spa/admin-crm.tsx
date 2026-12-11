
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import {
    LayoutDashboard, CalendarDays, Scissors, Users, Gem,
    Image as ImageIcon, Tag, BarChart3, Settings, LogOut,
    Menu, X, Search, Plus, Trash2, Edit3, Check, XCircle,
    Clock3, IndianRupee, TrendingUp, UserRound, ArrowUpRight,
    ChevronDown, Eye, Save, CalendarCheck, CircleDollarSign
} from "lucide-react";
import {
    ResponsiveContainer, AreaChart, Area, CartesianGrid,
    XAxis, YAxis, Tooltip, PieChart, Pie, Cell
} from "recharts";

type Appointment = {
    id: string;
    name: string;
    email: string;
    phone?: string;
    serviceId?: string;
    serviceName?: string;
    staffId?: string;
    staffName?: string;
    date: string;
    time: string;
    notes?: string;
    status: string;
    paymentStatus?: string;
    price?: number;
    createdAt?: string;
};

type Service = {
    id: string;
    name: string;
    category: string;
    price: number;
    duration: number;
    description: string;
    active: boolean;
};

type Staff = {
    id: string;
    name: string;
    role: string;
    email: string;
    phone: string;
    active: boolean;
};

type Offer = {
    id: string;
    code: string;
    title: string;
    discount: number;
    active: boolean;
};

type Tab =
    | "dashboard" | "appointments" | "services" | "staff"
    | "customers" | "memberships" | "gallery" | "offers"
    | "reports" | "settings";

const APPOINTMENTS_KEY = "spa_appointments";
const SERVICES_KEY = "aurelle_spa_admin_services";
const STAFF_KEY = "aurelle_spa_admin_staff";
const OFFERS_KEY = "aurelle_spa_admin_offers";
const GALLERY_KEY = "aurelle_spa_admin_gallery";
const ADMIN_SESSION = "aurelle_spa_admin_session";
const USERS_KEY = "aurelle_spa_client_users";

const navigation: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "dashboard", label: "Overview", icon: LayoutDashboard },
    { id: "appointments", label: "Appointments", icon: CalendarDays },
    { id: "services", label: "Services", icon: Scissors },
    { id: "staff", label: "Therapists & Staff", icon: Users },
    { id: "customers", label: "Customers", icon: UserRound },
    { id: "memberships", label: "Memberships", icon: Gem },
    { id: "gallery", label: "Gallery", icon: ImageIcon },
    { id: "offers", label: "Offers & Coupons", icon: Tag },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
];

const seedServices: Service[] = [
    { id: "srv-1", name: "Signature Relaxation Massage", category: "Massage", price: 3500, duration: 60, description: "A restorative full-body relaxation ritual.", active: true },
    { id: "srv-2", name: "Aromatherapy Massage", category: "Massage", price: 2800, duration: 60, description: "A calming aromatic massage experience.", active: true },
    { id: "srv-3", name: "Luxury Facial Treatment", category: "Skin Care", price: 2200, duration: 45, description: "A rejuvenating facial care ritual.", active: true },
    { id: "srv-4", name: "Deep Tissue Therapy", category: "Therapy", price: 4200, duration: 75, description: "Targeted therapeutic massage.", active: true },
];

const seedStaff: Staff[] = [
    { id: "staff-1", name: "Ananya Sharma", role: "Senior Spa Therapist", email: "ananya@aurelle.demo", phone: "+91 98765 10001", active: true },
    { id: "staff-2", name: "Meera Kapoor", role: "Wellness Specialist", email: "meera@aurelle.demo", phone: "+91 98765 10002", active: true },
    { id: "staff-3", name: "Riya Malhotra", role: "Skin Care Expert", email: "riya@aurelle.demo", phone: "+91 98765 10003", active: true },
];

const seedOffers: Offer[] = [
    { id: "offer-1", code: "WELCOME10", title: "Welcome Offer", discount: 10, active: true },
    { id: "offer-2", code: "RELAX15", title: "Relaxation Special", discount: 15, active: true },
];

const seedGallery = [
    { id: "gallery-1", title: "Signature Spa Suite", category: "Interiors", url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900" },
    { id: "gallery-2", title: "Relaxation Experience", category: "Treatments", url: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900" },
    { id: "gallery-3", title: "Wellness Ritual", category: "Treatments", url: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=900" },
];

function readData<T>(key: string, fallback: T): T {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) as T : fallback;
    } catch {
        return fallback;
    }
}

function writeData(key: string, value: unknown) {
    localStorage.setItem(key, JSON.stringify(value));
}

function currency(value = 0) {
    return `₹${value.toLocaleString("en-IN")}`;
}

function dateLabel(value: string) {
    if (!value) return "—";
    const parsed = new Date(`${value}T00:00:00`);
    return Number.isNaN(parsed.getTime())
        ? value
        : parsed.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function Status({ value }: { value: string }) {
    const status = value?.toLowerCase() || "pending";
    const classes =
        status === "confirmed" || status === "completed" || status === "active"
            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
            : status === "cancelled" || status === "inactive"
                ? "border-red-500/20 bg-red-500/10 text-red-400"
                : "border-amber-500/20 bg-amber-500/10 text-amber-300";

    return <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${classes}`}>{value || "Pending"}</span>;
}

function Login({ onLogin }: { onLogin: () => void }) {
    const schema = Yup.object({
        email: Yup.string().email("Enter a valid email").required("Email is required"),
        password: Yup.string().required("Password is required"),
    });

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#211923] px-4 text-[#F8F3EF]">
            <div className="w-full max-w-md rounded-3xl border border-[#493C48] bg-[#302631] p-8 shadow-2xl">
                <Link href="/spa" className="text-xs tracking-[0.25em] text-[#C7A77A]">AURELLE SPA</Link>
                <p className="mt-10 text-xs uppercase tracking-[0.22em] text-[#C7A77A]">Administration</p>
                <h1 className="mt-3 font-serif text-4xl">Welcome back</h1>
                <p className="mt-2 text-sm text-[#B8AEB5]">Sign in to manage your spa business.</p>

                <Formik
                    initialValues={{ email: "admin@aurelle.demo", password: "admin123" }}
                    validationSchema={schema}
                    onSubmit={() => {
                        writeData(ADMIN_SESSION, true);
                        onLogin();
                        toast.success("Welcome to AURELLE Admin");
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="mt-8 space-y-5">
                            <label className="block text-xs text-[#B8AEB5]">
                                Email Address
                                <Field name="email" type="email" className="mt-2 w-full rounded-xl border border-[#493C48] bg-[#211923] px-4 py-3 text-sm text-white outline-none focus:border-[#C7A77A]" />
                                <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-400" />
                            </label>
                            <label className="block text-xs text-[#B8AEB5]">
                                Password
                                <Field name="password" type="password" className="mt-2 w-full rounded-xl border border-[#493C48] bg-[#211923] px-4 py-3 text-sm text-white outline-none focus:border-[#C7A77A]" />
                                <ErrorMessage name="password" component="p" className="mt-1 text-xs text-red-400" />
                            </label>
                            <button disabled={isSubmitting} className="w-full rounded-xl bg-[#C7A77A] py-3.5 text-sm font-bold text-[#211923] hover:bg-[#E9DCCB]">Sign In to Admin</button>
                        </Form>
                    )}
                </Formik>
                <div className="mt-6 rounded-xl border border-[#493C48] bg-[#211923] p-4 text-xs text-[#B8AEB5]">
                    Demo credentials<br />
                    Email: <strong className="text-[#E9DCCB]">admin@aurelle.demo</strong><br />
                    Password: <strong className="text-[#E9DCCB]">admin123</strong>
                </div>
                <p className="mt-4 text-center text-[10px] text-[#817580]">Demo access only. Not production authentication.</p>
            </div>
        </main>
    );
}

export function SpaAdminCRM() {
    const [mounted, setMounted] = useState(false);
    const [authenticated, setAuthenticated] = useState(false);
    const [activeTab, setActiveTab] = useState<Tab>("dashboard");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [services, setServices] = useState<Service[]>([]);
    const [staff, setStaff] = useState<Staff[]>([]);
    const [offers, setOffers] = useState<Offer[]>([]);
    const [gallery, setGallery] = useState<typeof seedGallery>([]);
    const [search, setSearch] = useState("");
    const [modal, setModal] = useState<"service" | "staff" | "offer" | "gallery" | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
    const [businessName, setBusinessName] = useState("AURELLE SPA");

    useEffect(() => {
        setMounted(true);
        setAuthenticated(readData<boolean>(ADMIN_SESSION, false));
        const storedServices = readData<Service[]>(SERVICES_KEY, seedServices);
        const storedStaff = readData<Staff[]>(STAFF_KEY, seedStaff);
        const storedOffers = readData<Offer[]>(OFFERS_KEY, seedOffers);
        const storedGallery = readData<typeof seedGallery>(GALLERY_KEY, seedGallery);
        setServices(storedServices);
        setStaff(storedStaff);
        setOffers(storedOffers);
        setGallery(storedGallery);
        setAppointments(readData<Appointment[]>(APPOINTMENTS_KEY, []));
        writeData(SERVICES_KEY, storedServices);
        writeData(STAFF_KEY, storedStaff);
        writeData(OFFERS_KEY, storedOffers);
        writeData(GALLERY_KEY, storedGallery);
    }, []);

    const customers = useMemo(() => {
        const map = new Map<string, { name: string; email: string; phone: string; count: number }>();
        appointments.forEach((item) => {
            const key = item.email?.toLowerCase();
            if (!key) return;
            const previous = map.get(key);
            map.set(key, {
                name: item.name || previous?.name || "Customer",
                email: item.email,
                phone: item.phone || previous?.phone || "",
                count: (previous?.count || 0) + 1,
            });
        });
        return [...map.values()];
    }, [appointments]);

    const revenue = appointments
        .filter((item) => item.status === "completed" && item.paymentStatus?.toLowerCase() === "paid")
        .reduce((sum, item) => sum + (item.price || 0), 0);

    const pendingAppointments = appointments.filter((item) => item.status !== "cancelled" && item.status !== "completed");
    const confirmedAppointments = appointments.filter((item) => item.status === "confirmed");
    const completedAppointments = appointments.filter((item) => item.status === "completed");

    const filteredAppointments = appointments.filter((item) => {
        const term = search.toLowerCase();
        return [item.name, item.email, item.serviceName, item.phone].some((value) => value?.toLowerCase().includes(term));
    });

    const persistAppointments = (updated: Appointment[]) => {
        setAppointments(updated);
        writeData(APPOINTMENTS_KEY, updated);
    };

    const updateAppointment = (id: string, status: string) => {
        const updated = appointments.map((item) => item.id === id ? { ...item, status } : item);
        persistAppointments(updated);
        setSelectedAppointment(null);
        toast.success(`Appointment ${status}`);
    };

    const deleteAppointment = (id: string) => {
        persistAppointments(appointments.filter((item) => item.id !== id));
        setSelectedAppointment(null);
        toast.success("Appointment deleted");
    };

    const persistServices = (items: Service[]) => {
        setServices(items);
        writeData(SERVICES_KEY, items);
    };

    const persistStaff = (items: Staff[]) => {
        setStaff(items);
        writeData(STAFF_KEY, items);
    };

    const persistOffers = (items: Offer[]) => {
        setOffers(items);
        writeData(OFFERS_KEY, items);
    };

    const persistGallery = (items: typeof seedGallery) => {
        setGallery(items);
        writeData(GALLERY_KEY, items);
    };

    const logout = () => {
        localStorage.removeItem(ADMIN_SESSION);
        setAuthenticated(false);
        toast.success("Signed out successfully");
    };

    if (!mounted) return <div className="min-h-screen bg-[#211923]" />;
    if (!authenticated) return <><Toaster position="top-right" /><Login onLogin={() => setAuthenticated(true)} /></>;

    const currentTitle = navigation.find((item) => item.id === activeTab)?.label || "Overview";
    const panel = "rounded-2xl border border-[#493C48] bg-[#302631] p-5";

    const openModal = (type: typeof modal, id?: string) => {
        setEditingId(id || null);
        setModal(type);
    };

    return (
        <div className="min-h-screen bg-[#211923] text-[#F8F3EF]">
            <Toaster position="top-right" toastOptions={{ style: { background: "#302631", color: "#F8F3EF", border: "1px solid #493C48" } }} />
            <div className="flex min-h-screen">
                {sidebarOpen && <button aria-label="Close navigation" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />}
                <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#493C48] bg-[#261E28] transition-transform lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                    <div className="flex h-20 items-center justify-between border-b border-[#493C48] px-6">
                        <Link href="/spa" className="font-serif text-xl tracking-[0.15em]">AURELLE <span className="text-[#C7A77A]">SPA</span></Link>
                        <button onClick={() => setSidebarOpen(false)} className="lg:hidden"><X size={20} /></button>
                    </div>
                    <div className="border-b border-[#493C48] p-5">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#C7A77A]">Management Suite</p>
                        <p className="mt-2 text-sm font-semibold">Administrator</p>
                        <p className="mt-1 text-xs text-[#B8AEB5]">admin@aurelle.demo</p>
                    </div>
                    <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                        <p className="mb-3 px-3 text-[10px] uppercase tracking-[0.2em] text-[#817580]">Workspace</p>
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            return (
                                <button key={item.id} onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${activeTab === item.id ? "bg-[#604B59] text-[#E9DCCB]" : "text-[#B8AEB5] hover:bg-[#302631] hover:text-white"}`}>
                                    <Icon size={18} />{item.label}
                                    {item.id === "appointments" && pendingAppointments.length > 0 && <span className="ml-auto rounded-full bg-[#C7A77A] px-2 py-0.5 text-[10px] font-bold text-[#211923]">{pendingAppointments.length}</span>}
                                </button>
                            );
                        })}
                    </nav>
                    <div className="border-t border-[#493C48] p-4">
                        <Link href="/spa" className="mb-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#B8AEB5] hover:bg-[#302631]"><ArrowUpRight size={17} /> View Website</Link>
                        <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-300 hover:bg-red-500/10"><LogOut size={17} /> Sign Out</button>
                    </div>
                </aside>

                <main className="min-w-0 flex-1">
                    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#493C48] bg-[#211923]/95 px-4 backdrop-blur-xl sm:px-8">
                        <div className="flex items-center gap-3">
                            <button onClick={() => setSidebarOpen(true)} className="lg:hidden"><Menu size={22} /></button>
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C7A77A]">AURELLE SPA / ADMIN</p>
                                <h1 className="font-serif text-xl sm:text-2xl">{currentTitle}</h1>
                            </div>
                        </div>
                        <div className="hidden items-center gap-3 sm:flex">
                            <span className="text-xs text-[#B8AEB5]">{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#604B59] text-[#C7A77A]"><UserRound size={18} /></div>
                        </div>
                    </header>

                    <div className="mx-auto max-w-[1500px] space-y-6 p-4 sm:p-8">
                        {activeTab === "dashboard" && (
                            <>
                                <div className="flex flex-wrap items-end justify-between gap-3">
                                    <div><p className="text-xs text-[#C7A77A]">BUSINESS OVERVIEW</p><h2 className="mt-2 font-serif text-3xl">Good day, Administrator.</h2><p className="mt-2 text-sm text-[#B8AEB5]">Here is what is happening at your spa.</p></div>
                                    <button onClick={() => setActiveTab("appointments")} className="rounded-xl bg-[#C7A77A] px-4 py-3 text-xs font-bold text-[#211923]">Manage Appointments <ArrowUpRight className="ml-2 inline" size={14} /></button>
                                </div>
                                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                    {[
                                        { label: "Total Appointments", value: appointments.length, icon: CalendarCheck },
                                        { label: "Pending / Active", value: pendingAppointments.length, icon: Clock3 },
                                        { label: "Total Customers", value: customers.length, icon: Users },
                                        { label: "Collected Revenue", value: currency(revenue), icon: IndianRupee },
                                    ].map((stat) => { const Icon = stat.icon; return <div key={stat.label} className={panel}><div className="flex items-center justify-between"><span className="text-xs text-[#B8AEB5]">{stat.label}</span><Icon size={19} className="text-[#C7A77A]" /></div><p className="mt-4 font-serif text-3xl">{stat.value}</p></div>; })}
                                </div>
                                <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
                                    <section className={panel}>
                                        <div className="flex items-center justify-between"><div><h3 className="font-serif text-xl">Appointment Overview</h3><p className="mt-1 text-xs text-[#B8AEB5]">Current booking status</p></div><BarChart3 className="text-[#C7A77A]" /></div>
                                        <div className="mt-6 grid gap-4 sm:grid-cols-3">
                                            {[{ label: "Pending", value: pendingAppointments.filter(a => a.status === "pending").length }, { label: "Confirmed", value: confirmedAppointments.length }, { label: "Completed", value: completedAppointments.length }].map((item) => <div key={item.label} className="rounded-xl bg-[#211923] p-4"><p className="text-xs text-[#B8AEB5]">{item.label}</p><p className="mt-2 font-serif text-2xl">{item.value}</p></div>)}
                                        </div>
                                        <div className="mt-6 space-y-3">
                                            {appointments.slice(0, 5).map((item) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-[#493C48] py-3 last:border-0"><div><p className="text-sm">{item.name}</p><p className="mt-1 text-xs text-[#B8AEB5]">{item.serviceName || "Spa service"} · {dateLabel(item.date)}</p></div><Status value={item.status} /></div>)}
                                            {appointments.length === 0 && <p className="py-8 text-center text-sm text-[#B8AEB5]">No appointments recorded yet.</p>}
                                        </div>
                                    </section>
                                    <section className={panel}>
                                        <h3 className="font-serif text-xl">Business Snapshot</h3>
                                        <p className="mt-1 text-xs text-[#B8AEB5]">Current demo data</p>
                                        <div className="mt-6 space-y-5">
                                            {[{ label: "Active Services", value: services.filter(s => s.active).length }, { label: "Active Staff", value: staff.filter(s => s.active).length }, { label: "Active Offers", value: offers.filter(o => o.active).length }, { label: "Gallery Images", value: gallery.length }].map((item) => <div key={item.label} className="flex items-center justify-between border-b border-[#493C48] pb-4 last:border-0"><span className="text-sm text-[#B8AEB5]">{item.label}</span><strong className="font-serif text-xl">{item.value}</strong></div>)}
                                        </div>
                                    </section>
                                </div>
                            </>
                        )}

                        {activeTab === "appointments" && (
                            <section className="space-y-5">
                                <div><h2 className="font-serif text-2xl">Appointment Management</h2><p className="mt-1 text-sm text-[#B8AEB5]">Review, confirm and manage customer bookings.</p></div>
                                <div className={panel}>
                                    <div className="mb-5 flex items-center gap-3 rounded-xl border border-[#493C48] bg-[#211923] px-4"><Search size={17} className="text-[#817580]" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customer, email or service..." className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#817580]" /></div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full min-w-[850px] text-left text-sm">
                                            <thead className="text-[10px] uppercase tracking-wider text-[#817580]"><tr><th className="pb-4">Customer</th><th className="pb-4">Service</th><th className="pb-4">Date & Time</th><th className="pb-4">Amount</th><th className="pb-4">Status</th><th className="pb-4">Actions</th></tr></thead>
                                            <tbody>{filteredAppointments.map((item) => <tr key={item.id} className="border-t border-[#493C48]"><td className="py-4"><p>{item.name}</p><p className="mt-1 text-xs text-[#B8AEB5]">{item.email}</p></td><td className="py-4">{item.serviceName || "Spa service"}</td><td className="py-4">{dateLabel(item.date)}<p className="mt-1 text-xs text-[#B8AEB5]">{item.time}</p></td><td className="py-4">{currency(item.price)}</td><td className="py-4"><Status value={item.status} /></td><td className="py-4"><button onClick={() => setSelectedAppointment(item)} className="rounded-lg border border-[#493C48] p-2 text-[#C7A77A] hover:bg-[#604B59]"><Eye size={16} /></button></td></tr>)}</tbody>
                                        </table>
                                        {filteredAppointments.length === 0 && <p className="py-10 text-center text-sm text-[#B8AEB5]">No matching appointments found.</p>}
                                    </div>
                                </div>
                            </section>
                        )}

                        {activeTab === "services" && (
                            <section className="space-y-5">
                                <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-serif text-2xl">Services & Treatments</h2><p className="mt-1 text-sm text-[#B8AEB5]">Manage your spa treatment catalogue.</p></div><button onClick={() => openModal("service")} className="rounded-xl bg-[#C7A77A] px-4 py-3 text-xs font-bold text-[#211923]"><Plus className="mr-1 inline" size={15} /> Add Service</button></div>
                                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                    {services.map((item) => <div key={item.id} className={panel}><div className="flex items-start justify-between"><span className="rounded-full bg-[#604B59] px-3 py-1 text-[10px] text-[#E9DCCB]">{item.category}</span><Status value={item.active ? "Active" : "Inactive"} /></div><h3 className="mt-4 font-serif text-xl">{item.name}</h3><p className="mt-2 min-h-10 text-xs leading-5 text-[#B8AEB5]">{item.description}</p><div className="mt-5 flex items-center justify-between border-t border-[#493C48] pt-4"><div><p className="font-serif text-xl text-[#C7A77A]">{currency(item.price)}</p><p className="mt-1 text-[10px] text-[#B8AEB5]">{item.duration} minutes</p></div><div className="flex gap-2"><button onClick={() => openModal("service", item.id)} className="rounded-lg border border-[#493C48] p-2 text-[#C7A77A]"><Edit3 size={15} /></button><button onClick={() => persistServices(services.filter(s => s.id !== item.id))} className="rounded-lg border border-red-500/20 p-2 text-red-300"><Trash2 size={15} /></button></div></div></div>)}
                                </div>
                            </section>
                        )}

                        {activeTab === "staff" && (
                            <section className="space-y-5">
                                <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-serif text-2xl">Therapists & Staff</h2><p className="mt-1 text-sm text-[#B8AEB5]">Manage your wellness team.</p></div><button onClick={() => openModal("staff")} className="rounded-xl bg-[#C7A77A] px-4 py-3 text-xs font-bold text-[#211923]"><Plus className="mr-1 inline" size={15} /> Add Staff</button></div>
                                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                    {staff.map((item) => <div key={item.id} className={panel}><div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#604B59] text-[#C7A77A]"><UserRound /></div><Status value={item.active ? "Active" : "Inactive"} /></div><h3 className="mt-4 font-serif text-xl">{item.name}</h3><p className="mt-1 text-xs text-[#C7A77A]">{item.role}</p><p className="mt-4 text-xs text-[#B8AEB5]">{item.email}</p><p className="mt-1 text-xs text-[#B8AEB5]">{item.phone}</p><div className="mt-5 flex gap-2 border-t border-[#493C48] pt-4"><button onClick={() => openModal("staff", item.id)} className="flex-1 rounded-lg border border-[#493C48] py-2 text-xs text-[#C7A77A]"><Edit3 className="mr-1 inline" size={13} /> Edit</button><button onClick={() => persistStaff(staff.filter(s => s.id !== item.id))} className="rounded-lg border border-red-500/20 px-3 text-red-300"><Trash2 size={15} /></button></div></div>)}
                                </div>
                            </section>
                        )}

                        {activeTab === "customers" && (
                            <section className="space-y-5">
                                <div><h2 className="font-serif text-2xl">Customer Directory</h2><p className="mt-1 text-sm text-[#B8AEB5]">Customers are collected from appointment records.</p></div>
                                <div className={panel}>
                                    <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="text-[10px] uppercase tracking-wider text-[#817580]"><tr><th className="pb-4">Customer</th><th className="pb-4">Phone</th><th className="pb-4">Appointments</th><th className="pb-4">Last Visit</th></tr></thead><tbody>{customers.map((item) => { const last = appointments.filter(a => a.email?.toLowerCase() === item.email.toLowerCase()).sort((a, b) => b.date.localeCompare(a.date))[0]; return <tr key={item.email} className="border-t border-[#493C48]"><td className="py-4"><p>{item.name}</p><p className="mt-1 text-xs text-[#B8AEB5]">{item.email}</p></td><td className="py-4 text-[#B8AEB5]">{item.phone || "—"}</td><td className="py-4">{item.count}</td><td className="py-4">{last ? dateLabel(last.date) : "—"}</td></tr>; })}</tbody></table>{customers.length === 0 && <p className="py-10 text-center text-sm text-[#B8AEB5]">Customer records will appear when appointments are booked.</p>}</div>
                                </div>
                            </section>
                        )}

                        {activeTab === "memberships" && (
                            <section className="space-y-5">
                                <div><h2 className="font-serif text-2xl">Membership Plans</h2><p className="mt-1 text-sm text-[#B8AEB5]">Demo membership catalogue.</p></div>
                                <div className="grid gap-4 md:grid-cols-3">
                                    {[{ name: "Essential Escape", price: 4999, period: "3 months" }, { name: "Signature Indulgence", price: 9999, period: "6 months" }, { name: "Ultimate Sanctuary", price: 17999, period: "12 months" }].map((plan) => <div key={plan.name} className={panel}><Gem className="text-[#C7A77A]" /><h3 className="mt-4 font-serif text-xl">{plan.name}</h3><p className="mt-3 font-serif text-2xl text-[#C7A77A]">{currency(plan.price)}</p><p className="mt-1 text-xs text-[#B8AEB5]">{plan.period}</p><p className="mt-5 border-t border-[#493C48] pt-4 text-xs text-[#B8AEB5]">Membership sales and activations are not connected to a payment gateway.</p></div>)}
                                </div>
                            </section>
                        )}

                        {activeTab === "gallery" && (
                            <section className="space-y-5">
                                <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-serif text-2xl">Gallery Management</h2><p className="mt-1 text-sm text-[#B8AEB5]">Manage showcase image links.</p></div><button onClick={() => openModal("gallery")} className="rounded-xl bg-[#C7A77A] px-4 py-3 text-xs font-bold text-[#211923]"><Plus className="mr-1 inline" size={15} /> Add Image</button></div>
                                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{gallery.map((item) => <div key={item.id} className="overflow-hidden rounded-2xl border border-[#493C48] bg-[#302631]"><img src={item.url} alt={item.title} className="h-48 w-full object-cover" /><div className="flex items-center justify-between p-4"><div><p className="text-sm">{item.title}</p><p className="mt-1 text-xs text-[#B8AEB5]">{item.category}</p></div><button onClick={() => persistGallery(gallery.filter(g => g.id !== item.id))} className="rounded-lg border border-red-500/20 p-2 text-red-300"><Trash2 size={15} /></button></div></div>)}</div>
                            </section>
                        )}

                        {activeTab === "offers" && (
                            <section className="space-y-5">
                                <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-serif text-2xl">Offers & Coupons</h2><p className="mt-1 text-sm text-[#B8AEB5]">Manage promotional codes for your demo store.</p></div><button onClick={() => openModal("offer")} className="rounded-xl bg-[#C7A77A] px-4 py-3 text-xs font-bold text-[#211923]"><Plus className="mr-1 inline" size={15} /> Add Coupon</button></div>
                                <div className="grid gap-4 md:grid-cols-2">{offers.map((item) => <div key={item.id} className={panel}><div className="flex items-center justify-between"><Tag className="text-[#C7A77A]" /><Status value={item.active ? "Active" : "Inactive"} /></div><p className="mt-4 font-serif text-2xl">{item.code}</p><p className="mt-1 text-xs text-[#B8AEB5]">{item.title}</p><div className="mt-5 flex items-center justify-between border-t border-[#493C48] pt-4"><p className="text-xl text-[#C7A77A]">{item.discount}% OFF</p><button onClick={() => persistOffers(offers.filter(o => o.id !== item.id))} className="rounded-lg border border-red-500/20 p-2 text-red-300"><Trash2 size={15} /></button></div></div>)}</div>
                            </section>
                        )}

                        {activeTab === "reports" && (
                            <section className="space-y-5">
                                <div><h2 className="font-serif text-2xl">Business Reports</h2><p className="mt-1 text-sm text-[#B8AEB5]">A simple overview from your locally stored demo appointments.</p></div>
                                <div className="grid gap-4 sm:grid-cols-3"><div className={panel}><p className="text-xs text-[#B8AEB5]">Collected Revenue</p><p className="mt-3 font-serif text-2xl">{currency(revenue)}</p></div><div className={panel}><p className="text-xs text-[#B8AEB5]">Completed Visits</p><p className="mt-3 font-serif text-2xl">{completedAppointments.length}</p></div><div className={panel}><p className="text-xs text-[#B8AEB5]">Average Paid Booking</p><p className="mt-3 font-serif text-2xl">{currency(completedAppointments.length ? Math.round(revenue / completedAppointments.length) : 0)}</p></div></div>
                                <div className={panel}><h3 className="font-serif text-xl">Appointment Status Breakdown</h3><div className="mt-6 h-[300px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={[{ name: "Pending", value: appointments.filter(a => a.status === "pending").length }, { name: "Confirmed", value: confirmedAppointments.length }, { name: "Completed", value: completedAppointments.length }, { name: "Cancelled", value: appointments.filter(a => a.status === "cancelled").length }]} dataKey="value" nameKey="name" outerRadius={105} label>{["#C7A77A", "#7D9A83", "#7697B8", "#B96E72"].map((color, index) => <Cell key={index} fill={color} />)}</Pie><Tooltip contentStyle={{ background: "#302631", border: "1px solid #493C48", borderRadius: 12, color: "#F8F3EF" }} /></PieChart></ResponsiveContainer></div></div>
                            </section>
                        )}

                        {activeTab === "settings" && (
                            <section className="max-w-2xl space-y-5">
                                <div><h2 className="font-serif text-2xl">Business Settings</h2><p className="mt-1 text-sm text-[#B8AEB5]">Configure the demo admin workspace.</p></div>
                                <div className={panel}><Formik initialValues={{ businessName }} enableReinitialize validationSchema={Yup.object({ businessName: Yup.string().min(2).required("Business name is required") })} onSubmit={(values) => { setBusinessName(values.businessName); writeData("aurelle_spa_business_name", values.businessName); toast.success("Settings saved"); }}><Form className="space-y-4"><label className="block text-xs text-[#B8AEB5]">Business Display Name<Field name="businessName" className="mt-2 w-full rounded-xl border border-[#493C48] bg-[#211923] px-4 py-3 text-sm text-white outline-none focus:border-[#C7A77A]" /></label><ErrorMessage name="businessName" component="p" className="text-xs text-red-400" /><button className="rounded-xl bg-[#C7A77A] px-5 py-3 text-xs font-bold text-[#211923]"><Save className="mr-1 inline" size={14} /> Save Settings</button></Form></Formik></div>
                                <div className={panel}><h3 className="text-sm font-semibold">Demo data management</h3><p className="mt-2 text-xs leading-5 text-[#B8AEB5]">Reset the demo admin catalogue to its starter data. Customer appointment records will not be deleted.</p><button onClick={() => { persistServices(seedServices); persistStaff(seedStaff); persistOffers(seedOffers); persistGallery(seedGallery); toast.success("Demo catalogue restored"); }} className="mt-4 rounded-xl border border-red-500/30 px-4 py-3 text-xs text-red-300 hover:bg-red-500/10">Restore Default Catalogue</button></div>
                            </section>
                        )}
                    </div>
                </main>
            </div>

            {selectedAppointment && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4">
                    <div className="w-full max-w-lg rounded-2xl border border-[#493C48] bg-[#302631] p-6">
                        <div className="flex items-start justify-between"><div><p className="text-xs uppercase tracking-widest text-[#C7A77A]">Booking details</p><h3 className="mt-2 font-serif text-2xl">{selectedAppointment.name}</h3></div><button onClick={() => setSelectedAppointment(null)}><X /></button></div>
                        <div className="mt-6 space-y-3 text-sm"><p><span className="text-[#B8AEB5]">Email:</span> {selectedAppointment.email}</p><p><span className="text-[#B8AEB5]">Phone:</span> {selectedAppointment.phone || "—"}</p><p><span className="text-[#B8AEB5]">Service:</span> {selectedAppointment.serviceName || "Spa service"}</p><p><span className="text-[#B8AEB5]">Date:</span> {dateLabel(selectedAppointment.date)} · {selectedAppointment.time}</p><p><span className="text-[#B8AEB5]">Amount:</span> {currency(selectedAppointment.price)}</p><p><span className="text-[#B8AEB5]">Status:</span> <Status value={selectedAppointment.status} /></p><p><span className="text-[#B8AEB5]">Notes:</span> {selectedAppointment.notes || "No notes"}</p></div>
                        <div className="mt-6 flex flex-wrap gap-2 border-t border-[#493C48] pt-5">
                            {selectedAppointment.status !== "confirmed" && <button onClick={() => updateAppointment(selectedAppointment.id, "confirmed")} className="rounded-lg bg-emerald-500/15 px-3 py-2 text-xs text-emerald-300">Confirm</button>}
                            {selectedAppointment.status !== "completed" && <button onClick={() => updateAppointment(selectedAppointment.id, "completed")} className="rounded-lg bg-sky-500/15 px-3 py-2 text-xs text-sky-300">Mark Completed</button>}
                            {selectedAppointment.status !== "cancelled" && <button onClick={() => updateAppointment(selectedAppointment.id, "cancelled")} className="rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">Cancel</button>}
                            <button onClick={() => deleteAppointment(selectedAppointment.id)} className="ml-auto rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-300">Delete</button>
                        </div>
                    </div>
                </div>
            )}

            {modal && (
                <EntityModal
                    type={modal}
                    initial={
                        modal === "service" ? services.find(x => x.id === editingId) :
                            modal === "staff" ? staff.find(x => x.id === editingId) :
                                modal === "offer" ? offers.find(x => x.id === editingId) :
                                    gallery.find(x => x.id === editingId)
                    }
                    onClose={() => { setModal(null); setEditingId(null); }}
                    onSave={(value) => {
                        if (modal === "service") {
                            const item = value as Service;
                            persistServices(editingId ? services.map(x => x.id === editingId ? item : x) : [...services, item]);
                        } else if (modal === "staff") {
                            const item = value as Staff;
                            persistStaff(editingId ? staff.map(x => x.id === editingId ? item : x) : [...staff, item]);
                        } else if (modal === "offer") {
                            const item = value as Offer;
                            persistOffers(editingId ? offers.map(x => x.id === editingId ? item : x) : [...offers, item]);
                        } else {
                            const item = value as typeof seedGallery[number];
                            persistGallery(editingId ? gallery.map(x => x.id === editingId ? item : x) : [...gallery, item]);
                        }
                        setModal(null);
                        setEditingId(null);
                        toast.success("Changes saved successfully");
                    }}
                />
            )}
        </div>
    );
}

function EntityModal({
    type, initial, onClose, onSave
}: {
    type: "service" | "staff" | "offer" | "gallery";
    initial: any;
    onClose: () => void;
    onSave: (value: any) => void;
}) {
    const service = type === "service";
    const staff = type === "staff";
    const offer = type === "offer";
    const title = service ? "Service" : staff ? "Staff Member" : offer ? "Coupon" : "Gallery Image";

    const fields = service
        ? [{ name: "name", label: "Service Name" }, { name: "category", label: "Category" }, { name: "price", label: "Price", type: "number" }, { name: "duration", label: "Duration (minutes)", type: "number" }, { name: "description", label: "Description" }]
        : staff
            ? [{ name: "name", label: "Full Name" }, { name: "role", label: "Role" }, { name: "email", label: "Email", type: "email" }, { name: "phone", label: "Phone" }]
            : offer
                ? [{ name: "code", label: "Coupon Code" }, { name: "title", label: "Offer Title" }, { name: "discount", label: "Discount (%)", type: "number" }]
                : [{ name: "title", label: "Image Title" }, { name: "category", label: "Category" }, { name: "url", label: "Image URL" }];

    const defaults = service
        ? { name: "", category: "Massage", price: 0, duration: 60, description: "", active: true }
        : staff
            ? { name: "", role: "Spa Therapist", email: "", phone: "", active: true }
            : offer
                ? { code: "", title: "", discount: 10, active: true }
                : { title: "", category: "Interiors", url: "" };

    const validation = Yup.object(
        Object.fromEntries(fields.map((field) => [
            field.name,
            field.type === "number"
                ? Yup.number().min(0).required(`${field.label} is required`)
                : Yup.string().required(`${field.label} is required`)
        ]))
    );

    return (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#493C48] bg-[#302631] p-6">
                <div className="flex items-center justify-between"><h3 className="font-serif text-2xl">{initial ? "Edit" : "Add"} {title}</h3><button onClick={onClose}><X /></button></div>
                <Formik
                    enableReinitialize
                    initialValues={{ ...defaults, ...(initial || {}) }}
                    validationSchema={validation}
                    onSubmit={(values) => onSave({ ...values, id: initial?.id || crypto.randomUUID() })}
                >
                    {({ isSubmitting }) => (
                        <Form className="mt-6 space-y-4">
                            {fields.map((field) => <label key={field.name} className="block text-xs text-[#B8AEB5]">{field.label}<Field name={field.name} type={field.type || "text"} as={field.name === "description" ? "textarea" : "input"} className="mt-2 w-full rounded-xl border border-[#493C48] bg-[#211923] px-4 py-3 text-sm text-white outline-none focus:border-[#C7A77A]" /><ErrorMessage name={field.name} component="p" className="mt-1 text-xs text-red-400" /></label>)}
                            <button disabled={isSubmitting} className="w-full rounded-xl bg-[#C7A77A] py-3 text-sm font-bold text-[#211923]">Save {title}</button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}
