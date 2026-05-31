import React, { useState, useEffect } from "react";
import { Head, usePage } from "@inertiajs/react";
import NavbarLanding from "@/Components/LandingPage/NavbarLanding";
import HeroDownloadWarta from "@/Components/LandingPage/HeroDownloadWarta";
import DownloadWartaSection from "@/Components/LandingPage/DownloadWartaSection";
import Footer from "@/Components/LandingPage/Footer";

export default function DownloadWarta({
    wartas = [],
    auth,
    pageThumbnail,
    footerSettings,
}) {
    const { appearance } = usePage().props;
    const fontFamily = appearance?.["appearance.font_family"] || "Inter";

    const [darkMode, setDarkMode] = useState(() => {
        // Load dark mode from localStorage
        const saved = localStorage.getItem("darkMode");
        return saved ? JSON.parse(saved) : false;
    });

    useEffect(() => {
        // Save dark mode to localStorage
        localStorage.setItem("darkMode", JSON.stringify(darkMode));

        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [darkMode]);

    return (
        <>
            <Head title="Download Warta - GKI Martadireja">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href={`https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Roboto:wght@300;400;500;700&family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700;800&family=Merriweather:wght@300;400;700&display=swap`}
                    rel="stylesheet"
                />
            </Head>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-4px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-8px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn { animation: fadeIn 0.15s ease-out; }
                .animate-slideDown { animation: slideDown 0.25s ease-out; }
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .gki-landing {
                    font-family: "${fontFamily}", system-ui, -apple-system, "Segoe UI", Roboto,
                        "Helvetica Neue", Arial, "Noto Sans", "Liberation Sans", sans-serif;
                }
            `}</style>

            <div
                className={`gki-landing min-h-screen transition-colors duration-300 ${
                    darkMode ? "dark bg-gray-900" : "bg-white"
                }`}
            >
                <NavbarLanding
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                    auth={auth}
                />
                <HeroDownloadWarta
                    darkMode={darkMode}
                    thumbnail={pageThumbnail}
                />
                <DownloadWartaSection darkMode={darkMode} wartas={wartas} />
                <Footer darkMode={darkMode} footerSettings={footerSettings} />
            </div>
        </>
    );
}
