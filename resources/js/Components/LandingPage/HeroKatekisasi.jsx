import { useEffect, useState } from "react";
import { usePage } from "@inertiajs/react";

export default function HeroKatekisasi({ darkMode, thumbnail }) {
    const { appearance } = usePage().props;
    const [loaded, setLoaded] = useState(false);
    
    const siteName = appearance?.["appearance.site_name"] || "GKI Martadireja";

    useEffect(() => {
        const timer = setTimeout(() => setLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const bgColor = darkMode ? "#0f172a" : "#f9fafb";

    // Use thumbnail from settings or fallback to default
    const backgroundImage = thumbnail
        ? `/storage/${thumbnail}`
        : "/assets/images/bg-gki.jpeg";

    return (
        <section
            className="relative flex items-center justify-center overflow-hidden"
            style={{ minHeight: "70vh" }}
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={backgroundImage}
                    alt="Katekisasi GKI Martadireja"
                    loading="eager"
                    className="w-full h-full object-cover object-center"
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background: "linear-gradient(to bottom, rgba(0,0,0,0.70), rgba(0,0,0,0.80))",
                    }}
                />
            </div>

            {/* Content */}
            <div
                className="container position-relative px-3 px-lg-4"
                style={{ zIndex: 10 }}
            >
                <div
                    className="text-center w-100"
                    style={{
                        opacity: loaded ? 1 : 0,
                        transform: loaded
                            ? "translateY(0)"
                            : "translateY(28px)",
                        transition: "opacity 0.9s ease, transform 0.9s ease",
                    }}
                >
                    {/* Badge */}
                    <div
                        className="d-inline-flex align-items-center gap-2 rounded-pill px-4 py-2 mb-4"
                        style={{
                            background: "rgba(255,255,255,0.12)",
                            backdropFilter: "blur(8px)",
                            border: "1px solid rgba(255,255,255,0.22)",
                            opacity: loaded ? 1 : 0,
                            transform: loaded
                                ? "translateY(0)"
                                : "translateY(12px)",
                            transition:
                                "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
                        }}
                    >
                        <span
                            className="rounded-circle"
                            style={{
                                width: 8,
                                height: 8,
                                backgroundColor: "#fcd34d",
                                display: "inline-block",
                                animation: "pulse 2s infinite",
                            }}
                        />
                        <span
                            className="text-white fw-medium text-uppercase"
                            style={{
                                fontSize: "0.75rem",
                                letterSpacing: "0.1em",
                            }}
                        >
                            Informasi Gereja
                        </span>
                    </div>

                    <h1
                        className="gki-serif fw-bold text-white mb-3"
                        style={{
                            fontSize: "clamp(2.2rem, 5.5vw, 4rem)",
                            lineHeight: 1.12,
                            textShadow: "0 2px 20px rgba(0,0,0,0.4)",
                            opacity: loaded ? 1 : 0,
                            transform: loaded
                                ? "translateY(0)"
                                : "translateY(16px)",
                            transition:
                                "opacity 0.7s ease 0.25s, transform 0.7s ease 0.25s",
                        }}
                    >
                        {appearance?.["appearance.katekisasi_title"] || "Katekisasi (Sidi)"}
                        <span
                            className="d-block mt-1"
                            style={{
                                fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)",
                                color: "#fcd34d",
                            }}
                        >
                            {siteName}
                        </span>
                    </h1>

                    <p
                        className="mx-auto mb-0"
                        style={{
                            color: "rgba(255,255,255,0.85)",
                            fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
                            maxWidth: 540,
                            lineHeight: 1.65,
                            opacity: loaded ? 1 : 0,
                            transform: loaded
                                ? "translateY(0)"
                                : "translateY(12px)",
                            transition:
                                "opacity 0.7s ease 0.35s, transform 0.7s ease 0.35s",
                        }}
                    >
                        {appearance?.["appearance.katekisasi_subtitle"] || "Pendaftaran kelas bina iman menuju pengakuan sidi"}
                    </p>
                </div>
            </div>

            {/* Wave divider */}
            <div
                className="position-absolute bottom-0 start-0 end-0"
                style={{ zIndex: 10, lineHeight: 0 }}
            >
                <svg
                    viewBox="0 0 1440 100"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    style={{ display: "block", width: "100%", height: 80 }}
                >
                    <path
                        d="M0,60 C360,100 1080,20 1440,60 L1440,100 L0,100 Z"
                        fill={bgColor}
                    />
                </svg>
            </div>
        </section>
    );
}
