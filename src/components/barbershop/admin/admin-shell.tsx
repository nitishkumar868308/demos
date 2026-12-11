"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import {
    LayoutDashboard,
    CalendarDays,
    Users,
    Scissors,
    UserRound,
    Tags,
    Images,
    ChartNoAxesCombined,
    Settings,
    LogOut,
    Moon,
    Sun,
    ExternalLink,
    Menu,
} from "lucide-react";
import { Toaster } from "react-hot-toast";
import AdminProvider, { useBarberAdmin } from "./admin-provider";

const navigation = [
    { label: "Overview", href: "/barbershop/admin", icon: LayoutDashboard },
    { label: "Appointments", href: "/barbershop/admin/appointments", icon: CalendarDays },
    { label: "Customers", href: "/barbershop/admin/customers", icon: Users },
    { label: "Services", href: "/barbershop/admin/services", icon: Scissors },
    { label: "Barbers", href: "/barbershop/admin/barbers", icon: UserRound },
    { label: "Offers", href: "/barbershop/admin/offers", icon: Tags },
    { label: "Gallery", href: "/barbershop/admin/gallery", icon: Images },
    { label: "Reports", href: "/barbershop/admin/reports", icon: ChartNoAxesCombined },
    { label: "Settings", href: "/barbershop/admin/settings", icon: Settings },
];

function AdminShellContent({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const {
        authenticated,
        loading,
        theme,
        logout,
        toggleTheme,
    } = useBarberAdmin();

    const isLogin = pathname === "/barbershop/admin/login";

    useEffect(() => {
        if (loading) return;

        if (!authenticated && !isLogin) {
            router.replace("/barbershop/admin/login");
        }

        if (authenticated && isLogin) {
            router.replace("/barbershop/admin");
        }
    }, [authenticated, isLogin, loading, router]);

    if (loading) {
        return (
            <div className="admin-loading">
                <div className="admin-spinner" />
                <p>Preparing your workspace...</p>
            </div>
        );
    }

    if (isLogin) {
        return (
            <>
                <Toaster position="top-right" />
                {children}
            </>
        );
    }

    if (!authenticated) return null;

    return (
        <div className="admin-root">
            <aside className="admin-sidebar">
                <Link href="/barbershop/admin" className="admin-brand">
                    <span className="admin-brand-mark">GD</span>
                    <span>
                        <strong>GENTLEMEN'S DEN</strong>
                        <small>ADMINISTRATION</small>
                    </span>
                </Link>

                <div className="admin-nav-label">WORKSPACE</div>

                <nav className="admin-nav">
                    {navigation.map((item) => {
                        const active =
                            pathname === item.href ||
                            (item.href !== "/barbershop/admin" &&
                                pathname.startsWith(item.href));

                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`admin-nav-link ${active ? "active" : ""}`}
                            >
                                <Icon size={18} strokeWidth={1.8} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="admin-sidebar-bottom">
                    <Link href="/barbershop" target="_blank" className="admin-website-link">
                        <ExternalLink size={17} />
                        View Website
                    </Link>
                    <button
                        className="admin-logout"
                        onClick={() => {
                            logout();
                            router.replace("/barbershop/admin/login");
                        }}
                    >
                        <LogOut size={17} />
                        Sign Out
                    </button>
                    <div className="admin-sidebar-caption">
                        THE GENTLEMEN'S DEN · ADMIN
                    </div>
                </div>
            </aside>

            <main className="admin-main">
                <header className="admin-topbar">
                    <div>
                        <button
                            className="admin-mobile-menu"
                            onClick={() =>
                                document
                                    .querySelector(".admin-sidebar")
                                    ?.classList.toggle("mobile-open")
                            }
                            aria-label="Toggle navigation"
                        >
                            <Menu size={20} />
                        </button>
                        <span className="admin-topbar-eyebrow">MANAGEMENT CONSOLE</span>
                    </div>

                    <div className="admin-topbar-actions">
                        <span className="admin-online">
                            <i /> System Online
                        </span>
                        <button
                            className="admin-icon-button"
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <div className="admin-avatar">AD</div>
                        <div className="admin-account">
                            <strong>Administrator</strong>
                            <small>Store Manager</small>
                        </div>
                    </div>
                </header>

                <div className="admin-content">{children}</div>
            </main>

            <Toaster position="top-right" />
        </div>
    );
}

export default function AdminShell({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AdminProvider>
            <AdminShellContent>{children}</AdminShellContent>
            <style jsx global>{`
        :root {
          --admin-bg: #18191b;
          --admin-surface: #25272a;
          --admin-elevated: #303235;
          --admin-border: #3a3838;
          --admin-text: #f7f4f0;
          --admin-muted: #a8a4a0;
          --admin-primary: #b8734e;
          --admin-accent: #d5c4b2;
          --admin-danger: #d66c6c;
          --admin-success: #72b69a;
        }

        :root[data-admin-theme="light"] {
          --admin-bg: #f5f1ec;
          --admin-surface: #ffffff;
          --admin-elevated: #ebe3da;
          --admin-border: #d8cec5;
          --admin-text: #18191b;
          --admin-muted: #716a65;
          --admin-primary: #985638;
          --admin-accent: #48272d;
          --admin-danger: #bd4545;
          --admin-success: #328267;
        }

        .admin-root, .admin-root * { box-sizing: border-box; }
        .admin-root {
          min-height: 100vh;
          background: var(--admin-bg);
          color: var(--admin-text);
          font-family: Arial, Helvetica, sans-serif;
          display: flex;
        }
        .admin-sidebar {
          width: 258px;
          flex-shrink: 0;
          min-height: 100vh;
          padding: 27px 17px 20px;
          background: var(--admin-surface);
          border-right: 1px solid var(--admin-border);
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 0;
          height: 100vh;
          z-index: 30;
        }
        .admin-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: var(--admin-text);
          padding: 0 8px 30px;
        }
        .admin-brand-mark {
          width: 43px; height: 43px; display: grid; place-items: center;
          background: var(--admin-primary); color: white;
          font-family: Georgia, serif; font-size: 18px;
        }
        .admin-brand strong { display:block; font-size: 11px; letter-spacing: 1.5px; }
        .admin-brand small { display:block; color: var(--admin-muted); font-size: 9px; letter-spacing: 2px; margin-top: 5px; }
        .admin-nav-label { color: var(--admin-muted); font-size: 10px; letter-spacing: 2px; padding: 8px 12px 12px; }
        .admin-nav { display: grid; gap: 5px; }
        .admin-nav-link {
          display:flex; align-items:center; gap:13px; padding: 12px 13px;
          text-decoration:none; color:var(--admin-muted); border-radius:5px;
          font-size:13px; transition: .2s;
        }
        .admin-nav-link:hover { color:var(--admin-text); background:var(--admin-elevated); }
        .admin-nav-link.active { color:var(--admin-text); background:color-mix(in srgb, var(--admin-primary) 18%, transparent); border-left:3px solid var(--admin-primary); }
        .admin-sidebar-bottom { margin-top:auto; display:grid; gap:8px; }
        .admin-website-link, .admin-logout {
          display:flex; gap:11px; align-items:center; padding:11px 13px;
          color:var(--admin-muted); text-decoration:none; font-size:12px;
          border:0; background:transparent; cursor:pointer; text-align:left;
        }
        .admin-website-link:hover, .admin-logout:hover { color:var(--admin-text); }
        .admin-sidebar-caption { border-top:1px solid var(--admin-border); padding:17px 5px 0; color:var(--admin-muted); font-size:9px; letter-spacing:1px; }
        .admin-main { min-width:0; flex:1; }
        .admin-topbar {
          height:75px; padding:0 34px; border-bottom:1px solid var(--admin-border);
          display:flex; align-items:center; justify-content:space-between;
          background:var(--admin-surface);
        }
        .admin-topbar-eyebrow { color:var(--admin-muted); font-size:10px; letter-spacing:2px; }
        .admin-topbar-actions { display:flex; align-items:center; gap:17px; }
        .admin-online { font-size:11px; color:var(--admin-muted); display:flex; align-items:center; gap:7px; }
        .admin-online i { width:7px; height:7px; border-radius:50%; background:var(--admin-success); }
        .admin-icon-button { border:1px solid var(--admin-border); background:transparent; color:var(--admin-text); width:37px; height:37px; display:grid; place-items:center; cursor:pointer; border-radius:4px; }
        .admin-avatar { width:34px; height:34px; border-radius:50%; background:var(--admin-primary); display:grid; place-items:center; color:white; font-size:11px; }
        .admin-account strong { display:block; font-size:11px; }
        .admin-account small { display:block; color:var(--admin-muted); font-size:10px; margin-top:4px; }
        .admin-content { padding:32px 36px 55px; max-width:1600px; margin:auto; }
        .admin-mobile-menu { display:none; }
        .admin-loading { min-height:100vh; display:grid; place-content:center; justify-items:center; gap:14px; background:var(--admin-bg); color:var(--admin-muted); font-size:13px; }
        .admin-spinner { width:28px; height:28px; border:2px solid var(--admin-border); border-top-color:var(--admin-primary); border-radius:50%; animation:admin-spin .8s linear infinite; }
        @keyframes admin-spin { to { transform:rotate(360deg); } }

        .admin-page-heading { display:flex; justify-content:space-between; align-items:flex-end; gap:20px; margin-bottom:27px; }
        .admin-kicker { color:var(--admin-primary); font-size:10px; letter-spacing:2px; margin-bottom:10px; }
        .admin-page-heading h1 { margin:0; font-family:Georgia,serif; font-size:clamp(27px,3vw,36px); font-weight:400; }
        .admin-page-heading p { color:var(--admin-muted); font-size:12px; margin:9px 0 0; line-height:1.7; }
        .admin-btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; border:1px solid var(--admin-primary); background:var(--admin-primary); color:white; padding:11px 16px; font-size:11px; letter-spacing:.4px; cursor:pointer; border-radius:3px; text-decoration:none; }
        .admin-btn:hover { filter:brightness(1.1); }
        .admin-btn.secondary { color:var(--admin-text); background:transparent; border-color:var(--admin-border); }
        .admin-btn.danger { background:var(--admin-danger); border-color:var(--admin-danger); }
        .admin-card { background:var(--admin-surface); border:1px solid var(--admin-border); padding:20px; border-radius:5px; min-width:0; }
        .admin-stat-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:15px; margin-bottom:23px; }
        .admin-stat-label { color:var(--admin-muted); font-size:11px; }
        .admin-stat-value { font-family:Georgia,serif; font-size:30px; margin-top:14px; }
        .admin-stat-note { font-size:10px; color:var(--admin-success); margin-top:8px; }
        .admin-section-title { font-family:Georgia,serif; font-size:19px; font-weight:400; margin:0 0 17px; }
        .admin-panel { background:var(--admin-surface); border:1px solid var(--admin-border); border-radius:5px; padding:21px; margin-bottom:20px; }
        .admin-table-wrap { overflow-x:auto; }
        .admin-table { width:100%; border-collapse:collapse; min-width:650px; }
        .admin-table th { color:var(--admin-muted); font-size:10px; letter-spacing:1px; text-align:left; font-weight:500; padding:13px 12px; border-bottom:1px solid var(--admin-border); }
        .admin-table td { padding:15px 12px; border-bottom:1px solid var(--admin-border); font-size:12px; vertical-align:middle; }
        .admin-table tr:last-child td { border-bottom:0; }
        .admin-muted { color:var(--admin-muted); }
        .admin-status { display:inline-block; padding:5px 8px; font-size:9px; border-radius:20px; background:var(--admin-elevated); color:var(--admin-muted); }
        .admin-status.active, .admin-status.confirmed, .admin-status.completed, .admin-status.published { color:var(--admin-success); }
        .admin-status.pending { color:#d6a45e; }
        .admin-status.cancelled, .admin-status.inactive { color:var(--admin-danger); }
        .admin-actions { display:flex; gap:7px; }
        .admin-small-btn { background:transparent; border:1px solid var(--admin-border); color:var(--admin-muted); padding:7px 9px; font-size:10px; cursor:pointer; border-radius:3px; }
        .admin-small-btn:hover { color:var(--admin-text); border-color:var(--admin-primary); }
        .admin-toolbar { display:flex; justify-content:space-between; gap:12px; margin-bottom:17px; flex-wrap:wrap; }
        .admin-search, .admin-select, .admin-input, .admin-textarea {
          width:100%; background:var(--admin-bg); border:1px solid var(--admin-border);
          color:var(--admin-text); padding:12px 13px; font-size:12px; outline:none; border-radius:3px;
        }
        .admin-search { max-width:300px; }
        .admin-input:focus, .admin-textarea:focus, .admin-select:focus, .admin-search:focus { border-color:var(--admin-primary); }
        .admin-form-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
        .admin-field { display:grid; gap:7px; }
        .admin-field.full { grid-column:1/-1; }
        .admin-field label { color:var(--admin-muted); font-size:10px; letter-spacing:.5px; }
        .admin-field-error { color:var(--admin-danger); font-size:10px; }
        .admin-modal-backdrop { position:fixed; inset:0; background:#000a; z-index:100; display:grid; place-items:center; padding:18px; }
        .admin-modal { width:min(540px,100%); max-height:90vh; overflow:auto; background:var(--admin-surface); border:1px solid var(--admin-border); padding:25px; border-radius:6px; }
        .admin-modal h2 { font-family:Georgia,serif; font-size:23px; font-weight:400; margin:0 0 20px; }
        .admin-modal-actions { display:flex; justify-content:flex-end; gap:9px; margin-top:20px; }
        .admin-empty { padding:35px 15px; text-align:center; color:var(--admin-muted); font-size:12px; }
        .admin-two-col { display:grid; grid-template-columns:1.5fr 1fr; gap:18px; }
        .admin-chart { height:190px; display:flex; align-items:flex-end; gap:12px; padding-top:20px; }
        .admin-chart-item { flex:1; display:grid; justify-items:center; gap:8px; height:100%; }
        .admin-chart-track { height:100%; width:100%; display:flex; align-items:flex-end; }
        .admin-chart-bar { width:100%; background:var(--admin-primary); min-height:4px; border-radius:3px 3px 0 0; }
        .admin-chart-item small { color:var(--admin-muted); font-size:9px; }
        .admin-gallery-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:15px; }
        .admin-gallery-image { width:100%; height:145px; object-fit:cover; display:block; }
        .admin-gallery-card { overflow:hidden; border:1px solid var(--admin-border); background:var(--admin-bg); }
        .admin-gallery-info { padding:12px; }
        .admin-gallery-info strong { font-size:12px; display:block; }
        .admin-gallery-info small { color:var(--admin-muted); font-size:10px; display:block; margin-top:5px; }
        .admin-settings-grid { display:grid; grid-template-columns:1fr 1fr; gap:15px; }
        .admin-checkbox { display:flex; align-items:center; gap:9px; font-size:12px; color:var(--admin-muted); }
        @media(max-width:1050px) {
          .admin-stat-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .admin-content { padding:25px 22px 45px; }
        }
        @media(max-width:760px) {
          .admin-sidebar { position:fixed; left:-270px; transition:left .25s; box-shadow:10px 0 30px #0003; }
          .admin-sidebar.mobile-open { left:0; }
          .admin-mobile-menu { display:inline-grid; place-items:center; background:none; border:0; color:var(--admin-text); margin-right:12px; cursor:pointer; vertical-align:middle; }
          .admin-topbar { padding:0 16px; height:66px; }
          .admin-topbar-eyebrow { font-size:8px; }
          .admin-account, .admin-online { display:none; }
          .admin-content { padding:23px 15px 40px; }
          .admin-page-heading { align-items:flex-start; flex-direction:column; }
          .admin-stat-grid { gap:9px; }
          .admin-card { padding:15px; }
          .admin-stat-value { font-size:25px; }
          .admin-two-col, .admin-settings-grid { grid-template-columns:1fr; }
          .admin-gallery-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .admin-form-grid { grid-template-columns:1fr; }
          .admin-field.full { grid-column:auto; }
        }
      `}</style>
        </AdminProvider>
    );
}