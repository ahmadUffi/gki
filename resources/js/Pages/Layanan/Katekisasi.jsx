import { Head, usePage } from "@inertiajs/react";
import { useState, useEffect } from "react";
import Navbar from "@/Components/LandingPage/NavbarLanding";
import HeroKatekisasi from "@/Components/LandingPage/HeroKatekisasi";
import KatekisasiContent from "@/Components/LandingPage/KatekisasiContent";
import Footer from "@/Components/LandingPage/Footer";

export default function KatekisasiPage({
    auth,
    pageThumbnail,
    footerSettings,
}) {
    const { appearance, auth: pageAuth } = usePage().props;
    const fontFamily = appearance?.["appearance.font_family"] || "Inter";
    const effectiveAuth = auth || pageAuth;

    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem("darkMode");
        return saved ? JSON.parse(saved) : false;
    });

    useEffect(() => {
        localStorage.setItem("darkMode", JSON.stringify(darkMode));
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [darkMode]);

    return (
        <>
            <Head title="Katekisasi (Sidi) - GKI Martadireja">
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

            <link rel="stylesheet" href="/assets/css/lib/bootstrap.min.css" />

            <style>{`
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-8px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-4px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                .animate-slideDown { animation: slideDown 0.25s ease-out; }
                .animate-fadeIn    { animation: fadeIn 0.15s ease-out; }
                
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
                <Navbar
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                    auth={effectiveAuth}
                />
                <main>
                    <HeroKatekisasi
                        darkMode={darkMode}
                        thumbnail={pageThumbnail}
                    />
                    <KatekisasiContent
                        darkMode={darkMode}
                        auth={effectiveAuth}
                    />
                </main>
                <Footer darkMode={darkMode} footerSettings={footerSettings} />
            </div>
        </>
    );
}
