import { Link } from "@inertiajs/react";
import { useState } from "react";

export default function WartaSection({ wartaItems = [], darkMode }) {
    const [imageError, setImageError] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    // Jika tidak ada warta, tampilkan pesan
    if (!wartaItems || wartaItems.length === 0) {
        return (
            <div>
                <div className="flex justify-between items-end mb-3">
                    <div>
                        <h2
                            className={`gki-serif h3 mb-1 ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                        >
                            Warta Terbaru
                        </h2>
                        <p
                            className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-500"} mb-0`}
                        >
                            Warta dan informasi terbaru dari jemaat.
                        </p>
                    </div>
                    <Link
                        href="/warta/download"
                        className={`fw-semibold small hover:underline ${darkMode ? "text-amber-300" : "text-amber-800"}`}
                    >
                        Lihat Semua
                    </Link>
                </div>
                <div
                    className={`rounded-2xl p-6 text-center ${
                        darkMode ? "bg-slate-800" : "bg-slate-50"
                    }`}
                >
                    <p
                        className={`mb-0 ${darkMode ? "text-slate-400" : "text-slate-500"}`}
                    >
                        Belum ada warta yang tersedia
                    </p>
                </div>
            </div>
        );
    }

    const warta = wartaItems[0]; // Ambil warta terbaru

    return (
        <div>
            <div className="flex justify-between items-end mb-3">
                <div>
                    <h2
                        className={`gki-serif h3 mb-1 ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                    >
                        Warta Terbaru
                    </h2>
                    <p
                        className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-500"} mb-0`}
                    >
                        Warta dan informasi terbaru dari jemaat.
                    </p>
                </div>
                <Link
                    href="/warta/download"
                    className={`fw-semibold small hover:underline ${darkMode ? "text-amber-300" : "text-amber-800"}`}
                >
                    Lihat Semua
                    <span className="ml-1">→</span>
                </Link>
            </div>

            <div
                className={`rounded-2xl overflow-hidden border shadow-sm group ${
                    darkMode
                        ? "bg-slate-800 border-slate-700"
                        : "bg-white border-slate-100"
                }`}
            >
                {/* Image Section */}
                <div
                    className={`h-72 overflow-hidden ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}
                >
                    {warta.image && !imageError ? (
                        <>
                            <img
                                src={warta.image}
                                alt={warta.title}
                                loading="lazy"
                                className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                                    imageLoaded ? "opacity-100" : "opacity-0"
                                }`}
                                onError={() => setImageError(true)}
                                onLoad={() => setImageLoaded(true)}
                            />
                            {!imageLoaded && !imageError && (
                                <div className="w-full h-full flex items-center justify-center">
                                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-700" />
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <svg
                                className={`w-16 h-16 ${darkMode ? "text-slate-700" : "text-slate-300"}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className="p-3 p-lg-4">
                    <div className="flex items-center gap-3 mb-2">
                        <span
                            className={`small fw-bold px-2.5 py-1.5 rounded-pill text-uppercase ${
                                darkMode
                                    ? "bg-amber-500/15 text-amber-300"
                                    : "bg-amber-100 text-amber-800"
                            }`}
                        >
                            {warta.category}
                        </span>
                        <span
                            className={`small ${darkMode ? "text-slate-400" : "text-slate-500"}`}
                        >
                            {warta.date}
                        </span>
                    </div>

                    <h3
                        className={`gki-serif h6 mb-2 transition-colors ${
                            darkMode
                                ? "text-slate-100 group-hover:text-amber-300"
                                : "text-slate-900 group-hover:text-amber-800"
                        }`}
                    >
                        {warta.title}
                    </h3>

                    {warta.excerpt && (
                        <p
                            className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-500"} mb-3 line-clamp-2`}
                        >
                            {warta.excerpt}
                        </p>
                    )}

                    <div className="d-flex justify-content-end">
                        <a
                            href={warta.pdf_url}
                            download={`${warta.title}.pdf`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`fw-bold text-uppercase small ${
                                darkMode
                                    ? "text-amber-300 hover:text-amber-400"
                                    : "text-slate-900 hover:text-slate-700"
                            } transition-colors`}
                        >
                            Download Warta
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
