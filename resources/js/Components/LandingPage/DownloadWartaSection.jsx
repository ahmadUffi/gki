import React, { useState } from "react";

export default function DownloadWartaSection({ darkMode, wartas = [] }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("Semua");

    const filteredWarta = wartas.filter((warta) => {
        const matchesSearch = warta.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTab = activeTab === "Semua" || warta.tipe === activeTab;
        return matchesSearch && matchesTab;
    });

    const tabs = ["Semua", "Lengkap", "Khusus"];

    return (
        <section
            className={`pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-12 sm:pb-16 lg:pb-20 transition-colors duration-300 ${
                darkMode ? "bg-gray-900" : "bg-gray-50"
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Tabs & Search Container */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    {/* Tabs */}
                    <div className="flex p-1 bg-gray-200/50 dark:bg-gray-800/50 rounded-xl w-fit">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 ${
                                    activeTab === tab
                                        ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30"
                                        : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                                }`}
                            >
                                {tab === "Semua" ? "Semua Warta" : `Warta ${tab}`}
                            </button>
                        ))}
                    </div>

                    {/* Search Bar */}
                    <div className="relative w-full md:max-w-xs lg:max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <svg
                                className={`w-4 h-4 ${
                                    darkMode ? "text-gray-500" : "text-gray-400"
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>
                        <input
                            type="text"
                            className={`w-full pl-11 pr-4 py-2.5 sm:py-3 rounded-xl border-2 transition-all duration-200 focus:outline-none text-xs sm:text-sm ${
                                darkMode
                                    ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                                    : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 shadow-sm"
                            }`}
                            placeholder="Cari warta..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Warta Grid - Layout Ramping Persegi Panjang */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
                    {filteredWarta.map((warta) => (
                        <div
                            key={warta.id}
                            className={`rounded-xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group ${
                                darkMode
                                    ? "bg-gray-800 border-gray-700 shadow-lg shadow-black/20 hover:border-gray-600"
                                    : "bg-white border-gray-100 shadow-md hover:border-gray-200"
                            }`}
                        >
                            {/* Card Image - Ramping dengan aspect ratio 16:9 */}
                            <div className="relative w-full aspect-[16/9] overflow-hidden">
                                <img
                                    src={
                                        warta.thumbnail_url ||
                                        "/assets/images/bg-gki.jpeg"
                                    }
                                    alt={warta.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                    onError={(e) => {
                                        e.target.src =
                                            "/assets/images/bg-gki.jpeg";
                                    }}
                                />
                                {/* Dark Overlay - only show if no thumbnail */}
                                {!warta.thumbnail_url && (
                                    <>
                                        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60"></div>

                                        {/* Logo - only show if no thumbnail */}
                                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center px-4 w-full">
                                            <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-2 bg-white rounded-full flex items-center justify-center shadow-lg">
                                                <img
                                                    src="/assets/images/logo-icon.png"
                                                    alt="Logo"
                                                    loading="lazy"
                                                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                                                />
                                            </div>
                                            <h5 className="text-white text-xs font-semibold mb-0.5 drop-shadow-lg">
                                                Gereja Kristen Indonesia
                                            </h5>
                                            <h4 className="text-white text-sm font-bold drop-shadow-lg">
                                                Warta GKI Martadireja
                                            </h4>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Card Body - Compact & Clean */}
                            <div className="p-4 ml-1.5">
                                {/* Meta Info */}
                                <div className="flex items-center gap-2 mb-1.5">
                                    <span
                                        className={`text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide ${
                                            darkMode
                                                ? "bg-amber-500/20 text-amber-400"
                                                : "bg-amber-100 text-amber-800"
                                        }`}
                                    >
                                        Warta {warta.tipe}
                                    </span>
                                    <span
                                        className={`text-[10px] sm:text-xs font-medium ${
                                            darkMode
                                                ? "text-gray-300"
                                                : "text-gray-700"
                                        }`}
                                    >
                                        {warta.date}
                                    </span>
                                </div>

                                {/* Title */}
                                <h5
                                    className={`text-lg font-bold mb-1 line-clamp-2 leading-tight transition-colors ${
                                        darkMode
                                            ? "text-white group-hover:text-amber-400"
                                            : "text-black group-hover:text-amber-700"
                                    }`}
                                >
                                    {warta.title}
                                </h5>

                                {/* Description */}
                                {warta.description && (
                                    <p
                                        className={`text-xs sm:text-sm mb-2.5 line-clamp-2 leading-relaxed ${
                                            darkMode
                                                ? "text-gray-300"
                                                : "text-gray-700"
                                        }`}
                                    >
                                        {warta.description}
                                    </p>
                                )}

                                {/* Download Button - Positioned at bottom right */}
                                <div className="flex justify-end mr-1.5 mb-1.5">
                                    <a
                                        href={warta.pdf_url}
                                        download={`${warta.title}.pdf`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg font-semibold text-[10px] sm:text-xs uppercase tracking-wide transition-all duration-200 ${
                                            darkMode
                                                ? "bg-amber-500 text-gray-900 hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/30"
                                                : "bg-amber-500 text-white hover:bg-amber-600 hover:shadow-lg hover:shadow-amber-500/30"
                                        }`}
                                    >
                                        <svg
                                            className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                            />
                                        </svg>
                                        Download Warta
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* No Results */}
                {filteredWarta.length === 0 && (
                    <div className="text-center py-12 sm:py-16 lg:py-20">
                        <div className="mb-4">
                            <svg
                                className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto ${
                                    darkMode ? "text-gray-700" : "text-gray-300"
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                        <p
                            className={`text-sm sm:text-base font-medium ${
                                darkMode ? "text-gray-300" : "text-gray-600"
                            }`}
                        >
                            Tidak ada warta yang ditemukan
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
