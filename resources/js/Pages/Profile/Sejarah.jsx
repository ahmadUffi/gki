import { Head } from "@inertiajs/react";
import { useState, useEffect } from "react";
import NavbarLanding from "@/Components/LandingPage/NavbarLanding";
import HeroSejarah from "@/Components/LandingPage/HeroSejarah";
import SejarahContent from "@/Components/LandingPage/SejarahContent";
import Footer from "@/Components/LandingPage/Footer";

export default function SejarahPage({ auth, pageThumbnail, footerSettings }) {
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
            <Head title="Sejarah - GKI Martadireja" />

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
            `}</style>

            <div
                className={`gki-sans min-h-screen transition-colors duration-300 ${darkMode ? "dark bg-gray-900" : "bg-white"}`}
            >
                <NavbarLanding
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                    auth={auth}
                />

                <main>
                    <HeroSejarah
                        darkMode={darkMode}
                        thumbnail={pageThumbnail}
                    />
                    <SejarahContent darkMode={darkMode} />
                </main>

                <Footer darkMode={darkMode} footerSettings={footerSettings} />
            </div>
        </>
    );
}
