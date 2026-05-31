import React, { useState, useEffect } from "react";
import { Head } from "@inertiajs/react";
import NavbarLanding from "@/Components/LandingPage/NavbarLanding";
import HeroAgenda from "@/Components/LandingPage/HeroAgenda";
import AgendaSection from "@/Components/LandingPage/AgendaSection";
import Footer from "@/Components/LandingPage/Footer";

export default function AgendaIndex({
    agendas = [],
    auth,
    pageThumbnail,
    footerSettings,
}) {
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
            <Head title="Agenda - GKI Martadireja" />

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
            `}</style>

            <div
                className={`gki-sans min-h-screen transition-colors duration-300 ${
                    darkMode ? "dark bg-gray-900" : "bg-white"
                }`}
            >
                <NavbarLanding
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                    auth={auth}
                />
                <HeroAgenda darkMode={darkMode} thumbnail={pageThumbnail} />
                <AgendaSection darkMode={darkMode} agendas={agendas} />
                <Footer darkMode={darkMode} footerSettings={footerSettings} />
            </div>
        </>
    );
}
