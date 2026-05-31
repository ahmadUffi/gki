import { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import Navbar from "@/Components/LandingPage/NavbarLanding";
import Footer from "@/Components/LandingPage/Footer";

export default function PublicLayout({ children, title }) {
    const { appearance } = usePage().props;
    const [darkMode, setDarkMode] = useState(false);
    
    const fontFamily = appearance?.["appearance.font_family"] || "Inter";

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [darkMode]);

    return (
        <div
            className={`gki-public min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? "dark bg-gray-900" : "bg-white"}`}
            style={{ fontFamily: `'${fontFamily}', sans-serif` }}
        >
            <style>{`
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-8px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-4px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slideDown { animation: slideDown 0.25s ease-out; }
                .animate-fadeIn    { animation: fadeIn 0.15s ease-out; }
                .animate-fadeUp    { animation: fadeUp 0.6s ease-out both; }
            `}</style>
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            <main className="flex-1 pt-16">{children(darkMode)}</main>
            <Footer darkMode={darkMode} />
        </div>
    );
}
