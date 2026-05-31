import { Head, usePage } from "@inertiajs/react";
import { useState, useEffect } from "react";
import Navbar from "@/Components/LandingPage/NavbarLanding";
import HeroSection from "@/Components/LandingPage/HeroSection";
import JadwalMisaSection from "@/Components/LandingPage/JadwalMisaSection";
import AgendaHomeSection from "@/Components/LandingPage/AgendaHomeSection";
import PastorSection from "@/Components/LandingPage/PastorSection";
import BeritaSection from "@/Components/LandingPage/BeritaSection";
import WartaSection from "@/Components/LandingPage/WartaSection";
import VisiMisiSection from "@/Components/LandingPage/VisiMisiSection";
import DonasiSection from "@/Components/LandingPage/DonasiSection";
import Footer from "@/Components/LandingPage/Footer";

export default function LandingPage({
    agendaItems,
    pastors,
    wartaItems,
    beritaItems,
    visi,
    misiList,
    homepageSettings = {},
    footerSettings = {},
    auth,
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

    const { appearance } = usePage().props;
    const fontFamily = appearance?.["appearance.font_family"] || "Inter";

    return (
        <>
            <Head title="GKI Martadireja - Beranda">
                {/* Load landing fonts (scoped via .gki-landing) */}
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

                {/* Ensure Bootstrap utilities win on LandingPage (Tailwind class-name collisions) */}
                <link
                    rel="stylesheet"
                    href="/assets/css/lib/bootstrap.min.css"
                />
            </Head>

            <style>{`
                @keyframes scrollDot {
                    0%, 100% { transform: translateY(0); opacity: 1; }
                    50% { transform: translateY(6px); opacity: 0.4; }
                }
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
                .animate-scrollDot { animation: scrollDot 1.5s ease-in-out infinite; }
                .animate-slideDown  { animation: slideDown 0.25s ease-out; }
                .animate-fadeIn     { animation: fadeIn 0.15s ease-out; }
                .animate-fadeUp     { animation: fadeUp 0.6s ease-out both; }
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .line-clamp-3 {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .gki-landing {
                    font-family: "${fontFamily}", system-ui, -apple-system, "Segoe UI", Roboto,
                        "Helvetica Neue", Arial, "Noto Sans", "Liberation Sans", sans-serif;
                }

                .gki-landing .gki-serif {
                    font-family: "Playfair Display", Georgia, "Times New Roman", serif;
                }
            `}</style>

            <div
                className={`gki-landing min-vh-100 transition-colors duration-300 ${darkMode ? "dark bg-slate-950 text-slate-100" : "bg-amber-50 text-slate-700"}`}
            >
                <Navbar
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                    auth={auth}
                />

                <main>
                    <HeroSection
                        darkMode={darkMode}
                        homepageSettings={homepageSettings}
                    />

                    {/* Pesan dari Pendeta */}
                    <section
                        className={`py-5 transition-colors duration-300 ${darkMode ? "bg-slate-950" : "bg-amber-50"}`}
                    >
                        <div className="container px-3 px-lg-4">
                            <PastorSection
                                pastors={pastors}
                                darkMode={darkMode}
                                homepageSettings={homepageSettings}
                            />
                        </div>
                    </section>

                    {/* Visi & Misi - Commented out */}
                    {/* <VisiMisiSection
                        darkMode={darkMode}
                        visi={visi}
                        misiList={misiList}
                    /> */}

                    {/* Jadwal Kebaktian */}
                    <JadwalMisaSection darkMode={darkMode} />

                    {/* Warta & Berita & Agenda */}
                    <section
                        className={`py-5 transition-colors duration-300 ${darkMode ? "bg-slate-950" : "bg-amber-50"}`}
                    >
                        <div className="container px-3 px-lg-4">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 gap-lg-5">
                                <WartaSection
                                    wartaItems={wartaItems}
                                    darkMode={darkMode}
                                />
                                <AgendaHomeSection
                                    agendaItems={agendaItems}
                                    darkMode={darkMode}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Donasi */}
                    <DonasiSection darkMode={darkMode} />
                </main>

                <Footer darkMode={darkMode} footerSettings={footerSettings} />
            </div>
        </>
    );
}
