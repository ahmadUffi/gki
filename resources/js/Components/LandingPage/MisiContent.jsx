import { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";

export default function MisiContent({ darkMode }) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 200);
        return () => clearTimeout(timer);
    }, []);

    const misiItems = [
        {
            no: "01",
            title: "Peribadahan yang Hidup",
            desc: "Menyelenggarakan ibadah yang autentik, relevan, dan berpusat pada Kristus sehingga setiap jemaat mengalami perjumpaan nyata dengan Allah.",
        },
        {
            no: "02",
            title: "Pembinaan & Pemuridan",
            desc: "Membangun jemaat yang dewasa secara rohani melalui pengajaran Firman Tuhan, kelompok sel, dan program pembinaan iman yang terstruktur.",
        },
        {
            no: "03",
            title: "Persekutuan yang Hangat",
            desc: "Membangun komunitas yang saling mengasihi, mendukung, dan menerima satu sama lain sebagai satu tubuh Kristus.",
        },
        {
            no: "04",
            title: "Pelayanan & Kesaksian",
            desc: "Mewujudkan kasih Kristus secara nyata melalui pelayanan sosial, diakonia, dan kesaksian hidup di tengah masyarakat.",
        },
        {
            no: "05",
            title: "Pengembangan Generasi",
            desc: "Mempersiapkan generasi muda sebagai penerus pelayanan gereja yang berkarakter Kristus dan berdampak bagi bangsa.",
        },
        {
            no: "06",
            title: "Kemitraan Ekumenis",
            desc: "Membangun relasi yang baik dengan gereja-gereja lain dalam semangat persatuan tubuh Kristus dan misi bersama.",
        },
    ];

    return (
        <div className={`py-16 sm:py-20 md:py-24 transition-colors duration-300 ${
            darkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-white'
        }`}>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Misi Grid */}
                <div className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                    <div className="text-center mb-12">
                        <h2 className={`text-2xl sm:text-3xl font-bold mb-3 ${
                            darkMode ? 'text-white' : 'text-gray-900'
                        }`} style={{ fontFamily: "'Georgia', serif" }}>
                            Enam Pilar Misi Kami
                        </h2>
                        <div className="h-1 w-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {misiItems.map((item, index) => (
                            <div
                                key={index}
                                className={`group rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                                    darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'
                                }`}
                                style={{ 
                                    animationDelay: `${index * 100}ms`,
                                    animation: isVisible ? 'fadeInUp 0.6s ease-out forwards' : 'none'
                                }}
                            >
                                <div className="h-1.5 bg-gradient-to-r from-orange-500 to-amber-500" />
                                <div className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                                            darkMode 
                                                ? 'bg-orange-500/20 text-orange-400' 
                                                : 'bg-orange-100 text-orange-600'
                                        }`}>
                                            {item.no}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className={`text-lg sm:text-xl font-bold mb-3 ${
                                                darkMode ? 'text-white' : 'text-gray-900'
                                            }`}>
                                                {item.title}
                                            </h3>
                                            <p className={`text-sm leading-relaxed ${
                                                darkMode ? 'text-gray-400' : 'text-gray-600'
                                            }`}>
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
}
