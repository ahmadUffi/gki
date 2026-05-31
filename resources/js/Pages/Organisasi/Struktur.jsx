import { Head } from "@inertiajs/react";
import { useState, useEffect } from "react";
import Navbar from "@/Components/LandingPage/NavbarLanding";
import HeroStrukturOrganisasi from "@/Components/LandingPage/HeroStrukturOrganisasi";
import StrukturOrganisasiContent from "@/Components/LandingPage/StrukturOrganisasiContent";
import Footer from "@/Components/LandingPage/Footer";

export default function StrukturOrganisasi({
    auth,
    pendetas,
    pageThumbnail,
    footerSettings,
}) {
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
            <Head title="Struktur Organisasi - GKI Martadireja" />

            {/* Load landing fonts (scoped via .gki-landing) */}
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link
                rel="preconnect"
                href="https://fonts.gstatic.com"
                crossOrigin="anonymous"
            />
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap"
                rel="stylesheet"
            />

            {/* Ensure Bootstrap utilities win on LandingPage (Tailwind class-name collisions) */}
            <link rel="stylesheet" href="/assets/css/lib/bootstrap.min.css" />

            <style>{`
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-8px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-4px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slideDown  { animation: slideDown 0.25s ease-out; }
                .animate-fadeIn     { animation: fadeIn 0.15s ease-out; }
            `}</style>

            <div
                className={`gki-sans min-h-screen transition-colors duration-300 ${darkMode ? "dark bg-gray-900" : "bg-white"}`}
            >
                <Navbar
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                    auth={auth}
                />

                <main>
                    <HeroStrukturOrganisasi
                        darkMode={darkMode}
                        thumbnail={pageThumbnail}
                    />
                    <StrukturOrganisasiContent
                        darkMode={darkMode}
                        pendetas={pendetas}
                    />
                </main>

                <Footer darkMode={darkMode} footerSettings={footerSettings} />
            </div>
        </>
    );
}
