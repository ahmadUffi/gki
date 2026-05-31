import { Link } from "@inertiajs/react";
import { motion } from "framer-motion";

export default function Footer({ darkMode, footerSettings = {} }) {
    // Build social links from settings with fallback to defaults
    const socialLinks = [
        {
            name: "YouTube",
            href:
                footerSettings["footer.youtube_url"] ||
                "https://www.youtube.com/@gkimartadireja6411",
            color: "hover:text-red-400",
            icon: (
                <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
            ),
        },
        {
            name: "Instagram",
            href:
                footerSettings["footer.instagram_url"] ||
                "https://instagram.com/gkimartadireja",
            color: "hover:text-pink-400",
            icon: (
                <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
            ),
        },
        {
            name: "Facebook",
            href:
                footerSettings["footer.facebook_url"] ||
                "https://facebook.com/gkimartadireja",
            color: "hover:text-blue-400",
            icon: (
                <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
            ),
        },
    ].filter((link) => link.href); // Filter out empty links

    // Get contact information from settings with fallbacks
    const phoneNumber =
        footerSettings["footer.phone_number"] || "(0281) 123-456";
    const email = footerSettings["footer.email"] || "info@gkimartadireja.org";

    const quickLinks = [
        { label: "Visi & Misi", href: "/profil/visi" },
        { label: "Sejarah", href: "/profil/sejarah" },
        { label: "Struktur Organisasi", href: "/organisasi/struktur" },
        { label: "Download Warta", href: "/warta/download" },
        { label: "Persembahan", href: "/donasi" },
        { label: "Agenda", href: "/agenda" },
    ];

    return (
        <footer
            className={`border-t transition-colors duration-300 ${
                darkMode
                    ? "bg-slate-950 text-slate-300 border-slate-800"
                    : "bg-white text-slate-600 border-slate-100"
            }`}
        >
            <div className="container px-3 px-lg-4 pt-5 pb-4">
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 gap-lg-5 mb-5"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    {/* Branding */}
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                    darkMode ? "bg-amber-500/15" : "bg-white"
                                }`}
                            >
                                <img
                                    src="/assets/images/logo.png"
                                    alt="GKI"
                                    className="w-12 h-12 object-contain"
                                />
                            </div>
                            <span
                                className={`gki-serif fw-bold mb-0 text-uppercase ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                                style={{ letterSpacing: "0.02em" }}
                            >
                                GKI Martadireja
                            </span>
                        </div>
                        <p
                            className={`small mb-3 ${darkMode ? "text-slate-300" : "text-slate-500"}`}
                        >
                            Bersama bertumbuh dalam iman, kasih, dan pengharapan
                            untuk kemuliaan Tuhan.
                        </p>
                        <div className="d-flex gap-3">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.name}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.name}
                                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                                        darkMode
                                            ? "border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-white"
                                            : "border-slate-200 text-slate-400 hover:bg-slate-900 hover:text-white"
                                    }`}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="flex flex-col items-start justify-start gap-0">
                        <h6
                            className={`fw-bold mb-3 text-uppercase ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                        >
                            Tautan Cepat
                        </h6>
                        <ul
                            className={`d-grid gap-2 small ${darkMode ? "text-slate-300" : "text-slate-500"}`}
                        >
                            {quickLinks.map((link) => (
                                <li key={link.label} className="-ml-7">
                                    <Link
                                        href={link.href}
                                        className={`transition-colors ${darkMode ? "hover:text-black text-white" : "text-black hover:text-white"}`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h6
                            className={`fw-bold mb-3 text-uppercase ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                        >
                            Hubungi Kami
                        </h6>
                        <ul
                            className={`d-grid gap-2 -ml-9 small ${darkMode ? "text-slate-300" : "text-slate-500"}`}
                        >
                            <li className="flex items-start gap-3">
                                <span
                                    className={`${darkMode ? "text-amber-300" : "text-amber-800"} mt-0.5`}
                                >
                                    📍
                                </span>
                                <span>
                                    Jl. Martadireja No. 1, Purwokerto, Jawa
                                    Tengah
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span
                                    className={`${darkMode ? "text-amber-300" : "text-amber-800"}`}
                                >
                                    📞
                                </span>
                                <span>{phoneNumber}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span
                                    className={`${darkMode ? "text-amber-300" : "text-amber-800"}`}
                                >
                                    ✉️
                                </span>
                                <span>{email}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Map */}
                    <div>
                        <h5
                            className={`fw-bold mb-3 text-uppercase ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                        >
                            Lokasi Kami
                        </h5>
                        <div
                            className={`rounded-xl overflow-hidden border ${darkMode ? "border-slate-800" : "border-slate-200"}`}
                        >
                            <iframe
                                title="Lokasi GKI Martadireja"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.3847447891844!2d109.23456!3d-7.42156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e655c0b3b0b0b0b%3A0x0!2sGKI%20Martadireja%20Purwokerto!5e0!3m2!1sid!2sid!4v1234567890"
                                width="100%"
                                height="160"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                        <a
                            href="https://maps.app.goo.gl/XbKnswqbA2mXGcCZ9"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`mt-3 d-inline-flex align-items-center justify-content-center small fw-bold text-uppercase w-100 rounded-xl py-2 transition-colors ${
                                darkMode
                                    ? "bg-slate-900 text-slate-100 hover:bg-slate-800"
                                    : "bg-slate-900 text-white hover:bg-slate-800"
                            }`}
                            style={{ letterSpacing: "0.2em" }}
                        >
                            Buka Google Maps
                        </a>
                    </div>
                </motion.div>

                <div
                    className={`pt-4 border-t flex flex-col md:flex-row justify-between items-center gap-2 small ${
                        darkMode
                            ? "border-slate-800 text-slate-400"
                            : "border-slate-100 text-slate-400"
                    }`}
                >
                    <p>
                        © {new Date().getFullYear()} GKI Martadireja. Hak Cipta
                        Dilindungi.
                    </p>
                    <p className="mb-0">
                        Made by Telkom University Purwokerto X GKI Martadireja
                        Purwokerto
                    </p>
                </div>
            </div>
        </footer>
    );
}
