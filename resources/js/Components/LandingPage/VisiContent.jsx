import { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";

export default function VisiContent({ darkMode }) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 200);
        return () => clearTimeout(timer);
    }, []);

    const visiText = "Menjadi gereja yang terus bertumbuh dalam iman, kasih, dan pengharapan — memuliakan Allah dan memberkati sesama di tengah masyarakat Purwokerto dan sekitarnya.";

    const nilaiItems = [
        {
            label: "Iman",
            desc: "Percaya penuh kepada Allah Tritunggal sebagai dasar hidup dan pelayanan.",
        },
        {
            label: "Kasih",
            desc: "Mengasihi Allah dan sesama sebagai respons atas kasih Allah yang lebih dahulu.",
        },
        {
            label: "Pengharapan",
            desc: "Hidup dalam pengharapan akan janji-janji Allah yang pasti dan teguh.",
        },
        {
            label: "Integritas",
            desc: "Hidup jujur, konsisten, dan bertanggung jawab dalam setiap aspek kehidupan.",
        },
    ];

    return (
        <div className={`py-16 sm:py-20 md:py-24 transition-colors duration-300 ${
            darkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-white'
        }`}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Visi Statement */}
                <div className={`mb-16 sm:mb-20 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                    <div className={`relative rounded-3xl p-8 sm:p-12 overflow-hidden ${
                        darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-white shadow-xl'
                    }`}>
                        {/* Decorative quote */}
                        <div className={`absolute -top-4 -left-2 text-9xl font-serif leading-none select-none ${
                            darkMode ? 'text-amber-500/10' : 'text-amber-200/70'
                        }`}>"</div>
                        
                        <div className="relative">
                            <p
                                className={`text-xl sm:text-2xl md:text-3xl font-medium leading-relaxed italic text-center mb-8 ${
                                    darkMode ? 'text-gray-100' : 'text-gray-800'
                                }`}
                                style={{ fontFamily: "'Georgia', serif" }}
                            >
                                {visiText}
                            </p>
                            
                            <div className="flex justify-center">
                                <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full ${
                                    darkMode ? 'bg-amber-500/20 border border-amber-500/30' : 'bg-amber-600 shadow-lg'
                                }`}>
                                    <span className={`text-sm font-semibold ${
                                        darkMode ? 'text-amber-400' : 'text-white'
                                    }`}>
                                        GKI Martadireja Purwokerto
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Nilai-Nilai Inti */}
                <div className={`transition-all duration-700 delay-300 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                    <div className="text-center mb-10">
                        <h2 className={`text-2xl sm:text-3xl font-bold mb-3 ${
                            darkMode ? 'text-white' : 'text-gray-900'
                        }`} style={{ fontFamily: "'Georgia', serif" }}>
                            Nilai-Nilai Inti
                        </h2>
                        <div className="h-1 w-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {nilaiItems.map((item, index) => (
                            <div
                                key={index}
                                className={`group rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                                    darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'
                                }`}
                            >
                                <div className="h-1.5 mb-1 bg-gradient-to-r from-amber-500 to-orange-500" />
                                <div className="p-6">
                                    <h3 className={`text-lg ml-1 sm:text-xl font-bold mb-2 ${
                                        darkMode ? 'text-white' : 'text-gray-900'
                                    }`} style={{ fontFamily: "'Georgia', serif" }}>
                                        {item.label}
                                    </h3>
                                    <p className={`text-sm ml-1 sm:text-base leading-relaxed ${
                                        darkMode ? 'text-gray-400' : 'text-gray-600'
                                    }`}>
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
