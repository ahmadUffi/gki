import { useEffect, useState } from "react";
import { usePage } from "@inertiajs/react";

export default function HeroStrukturOrganisasi({ darkMode, thumbnail }) {
    const { appearance } = usePage().props;
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    // Use thumbnail from settings or fallback to default
    const backgroundImage = thumbnail
        ? `/storage/${thumbnail}`
        : "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070&auto=format&fit=crop";

    return (
        <section className="relative min-h-[65vh] sm:min-h-[70vh] md:min-h-[75vh] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={backgroundImage}
                    alt="Struktur Organisasi GKI Martadireja"
                    loading="eager"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute inset-0 z-[1]">
                <div className="absolute top-20 left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-700" />
            </div>

            {/* Content */}
            <div className="container position-relative z-10 px-3 px-lg-4">
                <div
                    className={`text-center w-100 transition-all duration-1000 ${
                        loaded
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                    }`}
                >
                    {/* Badge */}
                    <div
                        className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 rounded-full px-4 sm:px-5 py-2 mb-5 sm:mb-6 transition-all duration-700 delay-200 ${
                            loaded
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-4"
                        }`}
                    >
                        <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse flex-shrink-0" />
                        <span className="text-white text-xs sm:text-sm font-medium tracking-wider uppercase">
                            {appearance?.["appearance.struktur_badge"] || "Organisasi Gereja"}
                        </span>
                    </div>

                    <h1
                        className={`gki-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4 sm:mb-5 drop-shadow-2xl transition-all duration-700 delay-300 ${
                            loaded
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-4"
                        }`}
                    >
                        {appearance?.["appearance.struktur_title"] || "Struktur Organisasi"}
                        <span className="block mt-2 text-orange-400 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                            {appearance?.["appearance.struktur_subtitle"] || "GKI Martadireja"}
                        </span>
                    </h1>

                    <p
                        className={`text-sm sm:text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed text-gray-200 drop-shadow transition-all duration-700 delay-400 ${
                            loaded
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-4"
                        }`}
                    >
                        {appearance?.["appearance.struktur_description"] || "Mengenal lebih dekat para gembala dan pilar-pilar yang menopang komunitas iman di GKI Martadireja"}
                    </p>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block z-10">
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-1.5">
                    <div className="w-1.5 h-2 bg-white/50 rounded-full animate-scrollDot" />
                </div>
            </div>

            <style>{`
                @keyframes scrollDot {
                    0%, 100% { opacity: 0; transform: translateY(0); }
                    50% { opacity: 1; transform: translateY(8px); }
                }
                .animate-scrollDot {
                    animation: scrollDot 2s ease-in-out infinite;
                }
            `}</style>

            {/* Bottom divider */}
            <div className="absolute bottom-0 left-0 right-0 w-full z-10">
                <svg
                    viewBox="0 0 1440 120"
                    className="w-full h-[72px] sm:h-[92px] md:h-[110px]"
                    preserveAspectRatio="none"
                    style={{ display: "block" }}
                >
                    <path
                        d="M0,80 C240,120 480,40 720,70 C960,100 1200,30 1440,70 L1440,120 L0,120 Z"
                        fill={darkMode ? "#0f172a" : "#f8f9fa"}
                        opacity="1"
                    />
                </svg>
            </div>
        </section>
    );
}
