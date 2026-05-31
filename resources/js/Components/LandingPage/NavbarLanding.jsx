import { useState, useRef, useEffect } from "react";
import { Link, usePage } from "@inertiajs/react";
import { Icon } from "@iconify/react";

// ─── Dropdown ────────────────────────────────────────────────────────────────
function DropdownMenu({ label, items, darkMode, scrolled }) {
    const [isOpen, setIsOpen] = useState(false);
    const timeoutRef = useRef(null);

    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setIsOpen(false);
        }, 150);
    };

    const textColor = scrolled
        ? darkMode
            ? "text-gray-200 hover:text-amber-400"
            : "text-gray-700 hover:text-amber-600"
        : "text-white/90 hover:text-white";

    return (
        <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <button
                className={`d-flex align-items-center gap-1 px-3 py-2 small fw-medium rounded-lg transition-colors duration-150 ${textColor} ${
                    isOpen
                        ? darkMode
                            ? "bg-white/10"
                            : scrolled
                              ? "bg-amber-50"
                              : "bg-white/10"
                        : "hover:bg-white/10"
                } ${scrolled && !darkMode ? "hover:bg-amber-50 " : ""}`}
            >
                {label}
                <Icon
                    icon="mdi:chevron-down"
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {isOpen && (
                <div
                    className={`absolute top-full left-0 mt-2 w-56 rounded-2xl shadow-2xl border py-2 z-[9999] animate-fadeIn ${
                        darkMode
                            ? "bg-gray-800 border-gray-700/60"
                            : "bg-white border-gray-100 shadow-gray-200/80"
                    }`}
                    style={{ pointerEvents: "auto" }}
                >
                    {items.map((item, i) => (
                        <a
                            key={i}
                            style={{
                                borderRadius: "10px",
                            }}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150  ${
                                darkMode
                                    ? "text-gray-300 hover:text-amber-400 hover:bg-gray-700/60"
                                    : "text-gray-600 hover:text-amber-700 hover:bg-amber-50"
                            }`}
                        >
                            {item.icon && (
                                <span
                                    className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                        darkMode
                                            ? "bg-gray-700 text-amber-400"
                                            : "bg-amber-50 text-amber-600"
                                    }`}
                                >
                                    <Icon
                                        icon={item.icon}
                                        className="w-4 h-4"
                                    />
                                </span>
                            )}
                            <span>{item.label}</span>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
export default function Navbar({ darkMode, setDarkMode, auth }) {
    const { appearance } = usePage().props;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    
    const siteName = appearance?.["appearance.site_name"] || "GKI Martadireja";

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close mobile menu on resize to desktop
    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 768) setMobileOpen(false);
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    // Close profile menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                profileMenuOpen &&
                !event.target.closest(".profile-menu-container")
            ) {
                setProfileMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, [profileMenuOpen]);

    const navItems = [
        {
            label: "Beranda",
            href: auth?.user?.role === "admin" ? "/beranda" : "/",
            isLink: true,
        },
        {
            label: "Profil",
            items: [
                {
                    label: "Visi & Misi",
                    href: "/profil/visi",
                    icon: "mdi:eye-outline",
                },
                {
                    label: "Sejarah",
                    href: "/profil/sejarah",
                    icon: "mdi:book-open-page-variant-outline",
                },
            ],
        },
        {
            label: "Organisasi",
            items: [
                {
                    label: "Struktur Organisasi",
                    href: "/organisasi/struktur",
                    icon: "mdi:sitemap-outline",
                },
            ],
        },
        {
            label: "Warta & Agenda",
            items: [
                {
                    label: "Warta",
                    href: "/warta/download",
                    icon: "mdi:newspaper-variant-outline",
                },
                {
                    label: "Agenda",
                    href: "/agenda",
                    icon: "mdi:calendar-month-outline",
                },
            ],
        },
        {
            label: "Informasi",
            items: [
                {
                    label: "Persembahan",
                    href: "/donasi",
                    icon: "mdi:hand-heart-outline",
                },
                {
                    label: "Katekisasi",
                    href: "/layanan/katekisasi",
                    icon: "mdi:book-open-variant",
                },
                {
                    label: "Atestasi",
                    href: "/layanan/atestasi",
                    icon: "mdi:medical-bag",
                },
            ],
        },
    ];

    // Navbar background logic
    const navBg = scrolled
        ? darkMode
            ? "bg-gray-900/95 backdrop-blur-lg shadow-lg shadow-black/20 border-b border-gray-800"
            : "bg-white/95 backdrop-blur-lg shadow-md shadow-gray-200/60 border-b border-gray-100"
        : "bg-transparent";

    const logoNameColor = scrolled
        ? darkMode
            ? "text-amber-400"
            : "text-amber-700"
        : "text-white";

    const logoSubColor = scrolled
        ? darkMode
            ? "text-gray-400"
            : "text-gray-500"
        : "text-white/65";

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${navBg}`}
        >
            <div className="container px-3 px-lg-4">
                <div
                    className="d-flex align-items-center justify-content-between py-2"
                    style={{ minHeight: 64 }}
                >
                    {/* ── Logo ── */}
                    <Link
                        href="/beranda"
                        className="flex items-center gap-3 group flex-shrink-0"
                    >
                        <div
                            className={`rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-105 logo-container ${
                                scrolled
                                    ? darkMode
                                        ? "bg-gray-800"
                                        : "bg-amber-100"
                                    : "bg-amber-500/20"
                            }`}
                        >
                            <img
                                src="/assets/images/logo.png"
                                alt="GKI"
                                className="object-contain logo-image"
                            />
                        </div>
                        <div
                            className="hidden sm:block logo-text"
                            style={{ lineHeight: "1.25" }}
                        >
                            <p
                                className={`gki-serif fw-bold mb-0 transition-colors duration-300 logo-title ${logoNameColor}`}
                            >
                                {siteName}
                            </p>
                            <p
                                className={`mb-0 transition-colors duration-300 logo-subtitle ${logoSubColor}`}
                            >
                                Purwokerto
                            </p>
                        </div>
                    </Link>

                    <style>{`
                        .logo-container {
                            width: 48px;
                            height: 48px;
                        }
                        .logo-image {
                            width: 36px;
                            height: 36px;
                        }
                        .logo-title {
                            font-size: 1rem;
                            letter-spacing: 0.02em;
                        }
                        .logo-subtitle {
                            font-size: 0.8rem;
                            margin-top: 2px;
                        }

                        @media (max-width: 768px) {
                            .logo-container {
                                width: 44px;
                                height: 44px;
                            }
                            .logo-image {
                                width: 32px;
                                height: 32px;
                            }
                            .logo-title {
                                font-size: 0.95rem;
                            }
                            .logo-subtitle {
                                font-size: 0.75rem;
                            }
                        }

                        @media (max-width: 576px) {
                            .logo-container {
                                width: 40px;
                                height: 40px;
                            }
                            .logo-image {
                                width: 30px;
                                height: 30px;
                            }
                        }
                    `}</style>

                    {/* ── Desktop Nav ── */}
                    <div className="hidden md:flex items-center gap-0.5">
                        {navItems.map((item) =>
                            item.isLink ? (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
                                        scrolled
                                            ? darkMode
                                                ? "text-gray-200 hover:text-amber-400 hover:bg-white/10"
                                                : "text-gray-700 hover:text-amber-600 hover:bg-amber-50"
                                            : "text-white/90 hover:text-white hover:bg-white/10"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <DropdownMenu
                                    key={item.label}
                                    label={item.label}
                                    items={item.items}
                                    darkMode={darkMode}
                                    scrolled={scrolled}
                                />
                            ),
                        )}
                    </div>

                    {/* ── Right Actions ── */}
                    <div className="hidden md:flex items-center gap-2">
                        {/* Dark mode toggle */}
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            aria-label="Toggle dark mode"
                            className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-150 ${
                                scrolled
                                    ? darkMode
                                        ? "text-amber-400 hover:bg-gray-800"
                                        : "text-gray-500 hover:bg-gray-100"
                                    : "text-white/80 hover:bg-white/10"
                            }`}
                        >
                            <Icon
                                icon={
                                    darkMode
                                        ? "mdi:white-balance-sunny"
                                        : "mdi:moon-waning-crescent"
                                }
                                className="w-[18px] h-[18px]"
                            />
                        </button>

                        {/* Login or Profile */}
                        {auth?.user ? (
                            <div className="relative profile-menu-container">
                                <button
                                    onClick={() =>
                                        setProfileMenuOpen(!profileMenuOpen)
                                    }
                                    className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-150 ${
                                        scrolled
                                            ? darkMode
                                                ? "text-amber-400 hover:bg-gray-800"
                                                : "text-gray-600 hover:bg-gray-100"
                                            : "text-white/80 hover:bg-white/10"
                                    }`}
                                >
                                    <Icon
                                        icon="mdi:account-circle"
                                        className="w-6 h-6"
                                    />
                                </button>

                                {profileMenuOpen && (
                                    <div
                                        className={`absolute right-0 top-full mt-2 w-56 rounded-2xl shadow-2xl border py-2 z-[9999] animate-fadeIn ${
                                            darkMode
                                                ? "bg-gray-800 border-gray-700/60"
                                                : "bg-white border-gray-100 shadow-gray-200/80"
                                        }`}
                                    >
                                        <div
                                            className={`px-4 py-3 border-b ${darkMode ? "border-gray-700" : "border-gray-100"}`}
                                        >
                                            <p
                                                className={`text-sm font-semibold ${darkMode ? "text-gray-200" : "text-gray-800"}`}
                                            >
                                                {auth.user.full_name}
                                            </p>
                                            <p
                                                className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                                            >
                                                {auth.user.email}
                                            </p>
                                        </div>
                                        <Link
                                            href={
                                                auth.user.role === "admin"
                                                    ? route("admin.dashboard")
                                                    : route("member.profile")
                                            }
                                            className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150 ${
                                                darkMode
                                                    ? "text-gray-300 hover:text-amber-400 hover:bg-gray-700/60"
                                                    : "text-gray-600 hover:text-amber-700 hover:bg-amber-50"
                                            }`}
                                        >
                                            <Icon
                                                icon="mdi:account"
                                                className="w-5 h-5"
                                            />
                                            <span>
                                                {auth.user.role === "admin"
                                                    ? "Dashboard Admin"
                                                    : "Profil Saya"}
                                            </span>
                                        </Link>
                                        <Link
                                            href={route("logout")}
                                            method="post"
                                            as="button"
                                            className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150 w-full text-left ${
                                                darkMode
                                                    ? "text-red-400 hover:bg-gray-700/60"
                                                    : "text-red-600 hover:bg-red-50"
                                            }`}
                                        >
                                            <Icon
                                                icon="mdi:logout-variant"
                                                className="w-5 h-5"
                                            />
                                            <span>Logout</span>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                className={`inline-flex items-center justify-center px-8 py-2.5 text-sm font-semibold rounded-full transition-all duration-150 active:scale-95 ${
                                    scrolled
                                        ? darkMode
                                            ? "bg-amber-500 text-gray-900 hover:bg-amber-400"
                                            : "bg-amber-700 text-white hover:bg-amber-800 shadow-sm"
                                        : "bg-amber-700 text-white hover:bg-amber-800 shadow-md"
                                }`}
                            >
                                Masuk
                            </Link>
                        )}
                    </div>

                    {/* ── Mobile Actions ── */}
                    <div className="md:hidden flex items-center gap-1">
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            aria-label="Toggle dark mode"
                            className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${
                                scrolled
                                    ? darkMode
                                        ? "text-amber-400 hover:bg-gray-800"
                                        : "text-gray-500 hover:bg-gray-100"
                                    : "text-white/80 hover:bg-white/10"
                            }`}
                        >
                            <Icon
                                icon={
                                    darkMode
                                        ? "mdi:white-balance-sunny"
                                        : "mdi:moon-waning-crescent"
                                }
                                className="w-[18px] h-[18px]"
                            />
                        </button>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle menu"
                            className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${
                                scrolled
                                    ? darkMode
                                        ? "text-gray-300 hover:bg-gray-800"
                                        : "text-gray-600 hover:bg-gray-100"
                                    : "text-white/80 hover:bg-white/10"
                            }`}
                        >
                            <Icon
                                icon={mobileOpen ? "mdi:close" : "mdi:menu"}
                                className="w-5 h-5"
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Mobile Menu ── */}
            {mobileOpen && (
                <div
                    className={`md:hidden border-t animate-slideDown ${
                        darkMode
                            ? "bg-gray-900 border-gray-800"
                            : "bg-white border-gray-100"
                    }`}
                >
                    <div className="px-4 pt-3 pb-2 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
                        {/* Profile Card - Show for both logged in and guest users */}
                        {auth?.user ? (
                            <Link
                                href={
                                    auth.user.role === "admin"
                                        ? route("admin.dashboard")
                                        : route("member.profile")
                                }
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-3 transition-all duration-200 ${
                                    darkMode
                                        ? "bg-gradient-to-r from-amber-500/20 to-amber-600/20 hover:from-amber-500/30 hover:to-amber-600/30 border border-amber-500/30"
                                        : "bg-gradient-to-r from-amber-50 to-amber-100 hover:from-amber-100 hover:to-amber-200 border border-amber-200"
                                }`}
                            >
                                <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                                        darkMode
                                            ? "bg-amber-500/30 text-amber-400"
                                            : "bg-amber-200 text-amber-700"
                                    }`}
                                >
                                    <Icon
                                        icon="mdi:account-circle"
                                        className="w-7 h-7"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p
                                        className={`text-sm font-bold truncate ${
                                            darkMode
                                                ? "text-amber-400"
                                                : "text-amber-800"
                                        }`}
                                    >
                                        {auth.user.full_name}
                                    </p>
                                    <p
                                        className={`text-xs truncate ${
                                            darkMode
                                                ? "text-gray-400"
                                                : "text-gray-600"
                                        }`}
                                    >
                                        {auth.user.role === "admin"
                                            ? "Administrator"
                                            : "Member"}
                                    </p>
                                </div>
                                <Icon
                                    icon="mdi:chevron-right"
                                    className={`w-5 h-5 flex-shrink-0 ${
                                        darkMode
                                            ? "text-amber-400"
                                            : "text-amber-600"
                                    }`}
                                />
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-3 transition-all duration-200 ${
                                    darkMode
                                        ? "bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 border border-gray-700"
                                        : "bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 border border-gray-200"
                                }`}
                            >
                                <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                                        darkMode
                                            ? "bg-gray-700 text-gray-400"
                                            : "bg-gray-200 text-gray-600"
                                    }`}
                                >
                                    <Icon
                                        icon="mdi:account-outline"
                                        className="w-7 h-7"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p
                                        className={`text-sm font-bold ${
                                            darkMode
                                                ? "text-gray-300"
                                                : "text-gray-700"
                                        }`}
                                    >
                                        Tamu
                                    </p>
                                    <p
                                        className={`text-xs ${
                                            darkMode
                                                ? "text-gray-500"
                                                : "text-gray-500"
                                        }`}
                                    >
                                        Klik untuk masuk
                                    </p>
                                </div>
                                <Icon
                                    icon="mdi:login-variant"
                                    className={`w-5 h-5 flex-shrink-0 ${
                                        darkMode
                                            ? "text-gray-400"
                                            : "text-gray-600"
                                    }`}
                                />
                            </Link>
                        )}

                        {navItems.map((group) =>
                            group.isLink ? (
                                <Link
                                    key={group.label}
                                    href={group.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors min-h-[44px] ${
                                        darkMode
                                            ? "text-gray-300 hover:text-amber-400 hover:bg-gray-800"
                                            : "text-gray-700 hover:text-amber-700 hover:bg-amber-50"
                                    }`}
                                >
                                    {group.label}
                                </Link>
                            ) : (
                                <div key={group.label}>
                                    <p
                                        className={`px-2 pt-3 pb-1.5 text-[10px] font-bold uppercase tracking-widest ${
                                            darkMode
                                                ? "text-gray-500"
                                                : "text-gray-400"
                                        }`}
                                    >
                                        {group.label}
                                    </p>
                                    {group.items.map((item, i) => (
                                        <Link
                                            key={i}
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-colors min-h-[44px] ${
                                                darkMode
                                                    ? "text-gray-300 hover:text-amber-400 hover:bg-gray-800"
                                                    : "text-gray-700 hover:text-amber-700 hover:bg-amber-50"
                                            }`}
                                        >
                                            {item.icon && (
                                                <span
                                                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                                        darkMode
                                                            ? "bg-gray-700 text-amber-400"
                                                            : "bg-amber-50 text-amber-600"
                                                    }`}
                                                >
                                                    <Icon
                                                        icon={item.icon}
                                                        className="w-4 h-4"
                                                    />
                                                </span>
                                            )}
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            ),
                        )}
                    </div>
                    <div
                        className={`px-4 pb-4 pt-3 border-t ${darkMode ? "border-gray-800" : "border-gray-100"}`}
                    >
                        {auth?.user ? (
                            <div className="space-y-2">
                                <div
                                    className={`px-3 py-2 rounded-lg ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}
                                >
                                    <p
                                        className={`text-sm font-semibold ${darkMode ? "text-gray-200" : "text-gray-800"}`}
                                    >
                                        {auth.user.full_name}
                                    </p>
                                    <p
                                        className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                                    >
                                        {auth.user.email}
                                    </p>
                                </div>
                                <Link
                                    href={
                                        auth.user.role === "admin"
                                            ? route("admin.dashboard")
                                            : route("member.profile")
                                    }
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center justify-center gap-2 w-full py-3.5 text-sm font-semibold rounded-xl transition-colors min-h-[44px] ${
                                        darkMode
                                            ? "bg-amber-500 text-gray-900 hover:bg-amber-400"
                                            : "bg-amber-600 text-white hover:bg-amber-700"
                                    }`}
                                >
                                    <Icon
                                        icon="mdi:account"
                                        className="w-4 h-4"
                                    />
                                    {auth.user.role === "admin"
                                        ? "Dashboard Admin"
                                        : "Profil Saya"}
                                </Link>
                                <Link
                                    href={route("logout")}
                                    method="post"
                                    as="button"
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center justify-center gap-2 w-full py-3.5 text-sm font-semibold rounded-xl transition-colors min-h-[44px] ${
                                        darkMode
                                            ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                                            : "bg-red-50 text-red-600 hover:bg-red-100"
                                    }`}
                                >
                                    <Icon
                                        icon="mdi:logout-variant"
                                        className="w-4 h-4"
                                    />
                                    Logout
                                </Link>
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center justify-center w-full py-4 text-sm font-semibold rounded-xl transition-colors min-h-[48px] ${
                                    darkMode
                                        ? "bg-amber-500 text-gray-900 hover:bg-amber-400"
                                        : "bg-amber-600 text-white hover:bg-amber-700"
                                }`}
                            >
                                Masuk
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
