import { Link } from "@inertiajs/react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "gki_member_dark_mode";

const NavItem = ({
    href,
    active,
    icon,
    label,
    isDisabled = false,
    badge = null,
}) => {
    return (
        <Link
            href={isDisabled ? "#" : href}
            className={`flex flex-col items-center justify-center w-full min-w-[3.5rem] py-2 transition-all duration-300 relative rounded-lg ${
                active
                    ? "text-blue-600 scale-105"
                    : isDisabled
                      ? "opacity-30 grayscale cursor-not-allowed pointer-events-none"
                      : "text-slate-400 hover:text-slate-600 hover:bg-slate-50/50"
            }`}
            onClick={(e) => isDisabled && e.preventDefault()}
        >
            {active && (
                <span className="absolute inset-0 bg-blue-50/80 rounded-lg -z-10 animate-fadeIn" />
            )}
            <i
                className={`${icon} text-2xl transition-transform duration-300 ${
                    active ? "-translate-y-0.5 drop-shadow-sm" : ""
                }`}
            ></i>
            <span
                className={`text-[10px] mt-1 font-medium transition-all duration-300 ${
                    active ? "opacity-100" : "opacity-70"
                }`}
            >
                {label}
                {badge && (
                    <span className="block text-[8px] text-gray-500 mt-0.5">
                        {badge}
                    </span>
                )}
                {isDisabled && !badge && (
                    <i className="ri-lock-2-line ml-1 text-[8px]"></i>
                )}
            </span>
        </Link>
    );
};

export default function MemberLayout({
    auth,
    active = "dashboard",
    title,
    children,
}) {
    const [darkMode, setDarkMode] = useState(() => {
        try {
            return localStorage.getItem(STORAGE_KEY) === "1";
        } catch {
            return false;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, darkMode ? "1" : "0");
            if (darkMode) {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
        } catch {
            // ignore
        }
    }, [darkMode]);

    const user = auth?.user;
    const isApproved = user?.status === "approved";

    const sidebarLinks = [
        {
            name: "beranda",
            label: "Beranda",
            href: "/beranda",
            icon: "ri-home-line",
            requireApproval: false,
        },
        {
            name: "dashboard",
            label: "Dashboard",
            href: route("member.dashboard"),
            icon: "ri-dashboard-line",
            requireApproval: true,
        },
        {
            name: "profile",
            label: "Profil Saya",
            href: route("member.profile"),
            icon: "ri-user-3-line",
            requireApproval: false,
        },
        {
            name: "family",
            label: "Keluarga (Family Hub)",
            href: route("member.family"),
            icon: "ri-team-line",
            requireApproval: true,
        },
        {
            name: "directory",
            label: "Daftar Jemaat",
            href: route("member.directory"),
            icon: "ri-group-line",
            requireApproval: true,
        },
        {
            name: "services",
            label: "Pengajuan Layanan",
            href: route("member.pengajuan-layanan.index"),
            icon: "ri-file-list-3-line",
            requireApproval: true,
        },
        // DISABLED - Under Development
        {
            name: "ibadah",
            label: "Jadwal Ibadah",
            href: "#",
            icon: "ri-church-line",
            requireApproval: true,
            disabled: true,
            badge: "Coming Soon",
        },
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200 p-8">
            {/* Desktop Sidebar (hidden on mobile) */}
            <aside className="hidden lg:flex flex-col fixed inset-y-0 left-0 w-72 bg-white/70 backdrop-blur-3xl border-r border-slate-200/50 z-40">
                <div className="p-8">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-blue-700 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                            <i className="ri-building-4-fill text-xl"></i>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold tracking-tight text-slate-900">
                                Sanctuary
                            </h2>
                            <p className="text-xs text-slate-500 font-medium tracking-wider uppercase">
                                Portal Jemaat
                            </p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-6 space-y-2 mt-4">
                    {sidebarLinks.map((link) => {
                        const isDisabled =
                            link.disabled ||
                            (link.requireApproval && !isApproved);
                        const isActive = active === link.name;

                        return (
                            <Link
                                key={link.name}
                                href={isDisabled ? "#" : link.href}
                                className={`flex items-center gap-4 px-4 py-3.5 rounded-lg transition-all duration-300 font-medium ${
                                    isActive
                                        ? "bg-blue-50 text-blue-700 shadow-sm shadow-blue-100"
                                        : isDisabled
                                          ? "opacity-50 grayscale cursor-not-allowed pointer-events-none"
                                          : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                                }`}
                                onClick={(e) =>
                                    isDisabled && e.preventDefault()
                                }
                            >
                                <i className={`${link.icon} text-xl`}></i>
                                {link.label}
                                {link.badge && (
                                    <span className="ml-auto text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded">
                                        {link.badge}
                                    </span>
                                )}
                                {isDisabled && !link.badge && (
                                    <i className="ri-lock-2-line ml-auto text-xs opacity-60"></i>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-6">
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-100 text-center">
                        <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center mx-auto mb-3 font-bold text-slate-600">
                            {(user?.full_name || "M")
                                .substring(0, 2)
                                .toUpperCase()}
                        </div>
                        <p className="text-sm font-bold text-slate-800 truncate mb-1">
                            {user?.full_name}
                        </p>
                        <p className="text-xs text-slate-500 truncate mb-3">
                            {user?.email}
                        </p>
                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 transition-all duration-300 font-medium text-sm border border-red-100 hover:border-red-200"
                        >
                            <i className="ri-logout-box-line text-base"></i>
                            Logout
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Mobile Header */}
            <header className="lg:hidden fixed top-0 inset-x-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
                <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                            <i className="ri-building-4-fill text-sm"></i>
                        </div>
                        <h5 className="text-xl text-font-bold tracking-tight text-slate-800">
                            {title || "Sanctuary"}
                        </h5>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            className="w-9 h-9 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-600 hover:text-red-700 transition-all duration-300 border border-red-100"
                        >
                            <i className="ri-logout-box-line text-lg"></i>
                        </Link>
                        <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center font-bold text-slate-600 text-sm">
                            {(user?.full_name || "M")
                                .substring(0, 1)
                                .toUpperCase()}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="lg:pl-72 pt-20 pb-32 lg:pt-8 lg:pb-12 min-h-screen">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
                    {/* Desktop Only Page Title */}
                    <div className="hidden lg:flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                                {title}
                            </h1>
                            <p className="text-slate-500 mt-1">
                                Kelola pelayanan dan profil keanggotaan Anda.
                            </p>
                        </div>
                    </div>

                    <div className="animate-slideDown">
                        {typeof children === "function"
                            ? children({ darkMode, setDarkMode })
                            : children}
                    </div>
                </div>
            </main>

            {/* Floating Mobile Bottom Navigation */}
            <div className="lg:hidden fixed bottom-6 inset-x-4 z-40 pointer-events-none pb-safe">
                <nav className="pointer-events-auto max-w-md mx-auto bg-white/90 backdrop-blur-2xl border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-lg px-2 py-2 flex items-center justify-between overflow-hidden">
                    {sidebarLinks.map((link) => (
                        <NavItem
                            key={link.name}
                            href={link.href}
                            active={active === link.name}
                            icon={link.icon}
                            label={
                                link.name === "dashboard"
                                    ? "Home"
                                    : link.label.split(" ")[0]
                            }
                            isDisabled={
                                link.disabled ||
                                (link.requireApproval && !isApproved)
                            }
                            badge={link.badge}
                        />
                    ))}
                </nav>
            </div>

            {/* Safe area spacing for iOS Notch/Home indicator */}
            <style
                dangerouslySetInnerHTML={{
                    __html: `
                    @supports (padding-bottom: env(safe-area-inset-bottom)) {
                        .pb-safe {
                            padding-bottom: env(safe-area-inset-bottom);
                        }
                    }
                `,
                }}
            />
        </div>
    );
}
