import { Link } from "@inertiajs/react";
import { useState } from "react";
import { motion } from "framer-motion";

const defaultBerita = [
    {
        title: "Perayaan Paskah 2025: Kebangkitan yang Membawa Harapan Baru",
        excerpt:
            "Ribuan jemaat berkumpul dalam sukacita merayakan Kebangkitan Kristus.",
        date: "20 Apr 2025",
        slug: "perayaan-paskah-2025",
        image: "berita2.png",
    },
];

function FeaturedBeritaCard({
    title,
    excerpt,
    date,
    category,
    image,
    slug,
    darkMode,
}) {
    const [imageError, setImageError] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    const imagePath = image ? `/assets/images/${image}` : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div
                className={`bg-white rounded-2xl overflow-hidden border shadow-sm group block ${
                    darkMode
                        ? "bg-slate-900 border-slate-800"
                        : "bg-white border-slate-100"
                }`}
            >
                <div
                    className={`h-64 overflow-hidden ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}
                >
                    {imagePath && !imageError ? (
                        <>
                            <img
                                src={imagePath}
                                alt={title}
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

                <div className="p-4 p-lg-5">
                    <div className="flex items-center gap-4 mb-4">
                        <span
                            className={`small fw-bold px-3 py-2 rounded-pill text-uppercase ${
                                darkMode
                                    ? "bg-amber-500/15 text-amber-300"
                                    : "bg-amber-100 text-amber-800"
                            }`}
                        >
                            {category || "Warta"}
                        </span>
                        <span
                            className={`small ${darkMode ? "text-slate-400" : "text-slate-400"}`}
                        >
                            {date}
                        </span>
                    </div>
                    <h3
                        className={`gki-serif h6 mb-3 transition-colors ${
                            darkMode
                                ? "text-slate-100 group-hover:text-amber-300"
                                : "text-slate-900 group-hover:text-amber-800"
                        }`}
                    >
                        {title}
                    </h3>
                    <p
                        className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-500"} mb-4 line-clamp-2`}
                    >
                        {excerpt}
                    </p>
                    <span
                        className={`d-inline-flex align-items-center gap-2 fw-bold hover:gap-4 transition-all text-uppercase small ${
                            darkMode ? "text-amber-300" : "text-slate-900"
                        }`}
                    >
                        Baca Selengkapnya
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </span>
                </div>
            </div>
        </motion.div>
    );
}

export default function BeritaSection({ beritaItems = [], darkMode }) {
    const items = beritaItems.length > 0 ? beritaItems : defaultBerita;
    const featured = items[0];

    return (
        <div>
            <div className="flex justify-between items-end mb-4">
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
                    href="/warta"
                    className={`fw-semibold small hover:underline ${darkMode ? "text-amber-300" : "text-amber-800"}`}
                >
                    Lihat Semua
                    <span className="ml-1">→</span>
                </Link>
            </div>

            {featured && (
                <FeaturedBeritaCard {...featured} darkMode={darkMode} />
            )}
        </div>
    );
}
