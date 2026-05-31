import React, { useState } from "react";

export default function AgendaSection({ darkMode, agendas = [] }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [filter, setFilter] = useState("all");
    const [selectedAgenda, setSelectedAgenda] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const handleCardClick = (agenda) => {
        setSelectedAgenda(agenda);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setTimeout(() => setSelectedAgenda(null), 300);
    };

    const filteredAgenda = agendas.filter((agenda) => {
        const matchesSearch = agenda.title
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        const matchesFilter = filter === "all" || agenda.kategori === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <section
            className={`pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-12 sm:pb-16 lg:pb-20 transition-colors duration-300 ${
                darkMode ? "bg-gray-900" : "bg-gray-50"
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Search Bar */}
                <div className="mb-6 sm:mb-8 lg:mb-10">
                    <div className="relative max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto">
                        <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                            <svg
                                className={`w-4 h-4 sm:w-5 sm:h-5 ${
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
                            className={`w-full pl-10 sm:pl-12 pr-4 sm:pr-5 py-3 sm:py-3.5 md:py-4 rounded-xl sm:rounded-2xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 text-sm sm:text-base ${
                                darkMode
                                    ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:ring-amber-500 focus:border-amber-500"
                                    : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-amber-500 focus:border-amber-500 shadow-sm hover:border-gray-300"
                            }`}
                            placeholder="Cari agenda yang Anda inginkan..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Filter Buttons */}
                <div className="flex justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 lg:mb-12">
                    <button
                        onClick={() => setFilter("all")}
                        className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm uppercase tracking-wide transition-all duration-200 ${
                            filter === "all"
                                ? darkMode
                                    ? "bg-amber-500 text-gray-900 shadow-lg shadow-amber-500/30"
                                    : "bg-amber-500 text-white shadow-lg shadow-amber-500/30"
                                : darkMode
                                  ? "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700"
                                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                        }`}
                    >
                        Semua
                    </button>
                    <button
                        onClick={() => setFilter("offline")}
                        className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm uppercase tracking-wide transition-all duration-200 ${
                            filter === "offline"
                                ? darkMode
                                    ? "bg-amber-500 text-gray-900 shadow-lg shadow-amber-500/30"
                                    : "bg-amber-500 text-white shadow-lg shadow-amber-500/30"
                                : darkMode
                                  ? "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700"
                                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                        }`}
                    >
                        Offline
                    </button>
                    <button
                        onClick={() => setFilter("online")}
                        className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm uppercase tracking-wide transition-all duration-200 ${
                            filter === "online"
                                ? darkMode
                                    ? "bg-amber-500 text-gray-900 shadow-lg shadow-amber-500/30"
                                    : "bg-amber-500 text-white shadow-lg shadow-amber-500/30"
                                : darkMode
                                  ? "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700"
                                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                        }`}
                    >
                        Online
                    </button>
                </div>

                {/* Agenda Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-4 lg:gap-5">
                    {filteredAgenda.map((agenda) => (
                        <div
                            key={agenda.id}
                            onClick={() => handleCardClick(agenda)}
                            className={`rounded-xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group cursor-pointer ${
                                darkMode
                                    ? "bg-gray-800 border-gray-700 shadow-lg shadow-black/20 hover:border-gray-600"
                                    : "bg-white border-gray-100 shadow-md hover:border-gray-200"
                            }`}
                        >
                            {/* Card Image */}
                            <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-100">
                                {agenda.thumbnail_url ? (
                                    <img
                                        src={agenda.thumbnail_url}
                                        alt={agenda.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = "";
                                            e.target.style.display = "none";
                                        }}
                                    />
                                ) : (
                                    <div
                                        className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-out relative"
                                        style={{
                                            backgroundImage:
                                                "url('/assets/images/bg-gki.jpeg')",
                                        }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60"></div>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                                            <div
                                                className="bg-white rounded-full flex items-center justify-center shadow-lg"
                                                style={{
                                                    width: "45px",
                                                    height: "45px",
                                                    marginBottom: "6px",
                                                }}
                                            >
                                                <img
                                                    src="/assets/images/logo-icon.png"
                                                    alt="Logo GKI"
                                                    loading="lazy"
                                                    className="object-contain"
                                                    style={{
                                                        width: "84px",
                                                        height: "84px",
                                                    }}
                                                />
                                            </div>
                                            <h5 className="text-white font-semibold drop-shadow-lg leading-tight text-xs">
                                                Gereja Kristen Indonesia
                                            </h5>
                                            <h4 className="text-white font-bold drop-shadow-lg leading-tight text-sm">
                                                Agenda GKI Martadireja
                                            </h4>
                                        </div>
                                    </div>
                                )}

                                {/* Category Badge */}
                                <div className="absolute top-3 right-3">
                                    <span
                                        className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wide shadow-lg ${
                                            agenda.kategori === "online"
                                                ? "bg-blue-500 text-white"
                                                : "bg-green-500 text-white"
                                        }`}
                                    >
                                        {agenda.kategori === "online"
                                            ? "Online"
                                            : "Offline"}
                                    </span>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-4 ml-1.5">
                                <div className="flex items-center gap-2 mb-1.5">
                                    <svg
                                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 ${darkMode ? "text-amber-400" : "text-amber-600"}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                        />
                                    </svg>
                                    <span
                                        className={`text-[10px] sm:text-xs font-medium flex items-center ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                    >
                                        {agenda.date}
                                        {(agenda.start_time ||
                                            agenda.end_time) && (
                                            <>
                                                <span className="mx-2.5">
                                                    |
                                                </span>
                                                <svg
                                                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 ${darkMode ? "text-amber-400" : "text-amber-600"}`}
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                    />
                                                </svg>
                                                <span className="ml-1">
                                                    {agenda.start_time &&
                                                        agenda.start_time}
                                                    {agenda.start_time &&
                                                        agenda.end_time &&
                                                        " - "}
                                                    {agenda.end_time &&
                                                        agenda.end_time}
                                                </span>
                                            </>
                                        )}
                                    </span>
                                </div>
                                <h5
                                    className={`text-xs sm:text-sm font-bold mb-4 line-clamp-2 leading-tight transition-colors ${darkMode ? "text-white group-hover:text-amber-400" : "text-black group-hover:text-amber-700"}`}
                                >
                                    {agenda.title}
                                </h5>
                                <div className="flex items-start gap-2 mb-4">
                                    <svg
                                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        {agenda.kategori === "online" ? (
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                                            />
                                        ) : (
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                            />
                                        )}
                                    </svg>
                                    <span
                                        className={`text-xs sm:text-sm line-clamp-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                    >
                                        {agenda.location_url}
                                    </span>
                                </div>
                                {agenda.description && (
                                    <p
                                        className={`text-xs sm:text-sm mb-4 line-clamp-2 leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                    >
                                        {agenda.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* No Results */}
                {filteredAgenda.length === 0 && (
                    <div className="text-center py-12 sm:py-16 lg:py-20">
                        <div className="mb-4">
                            <svg
                                className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto ${darkMode ? "text-gray-700" : "text-gray-300"}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                        </div>
                        <p
                            className={`text-sm sm:text-base font-medium ${darkMode ? "text-gray-300" : "text-gray-600"}`}
                        >
                            Tidak ada agenda yang ditemukan
                        </p>
                    </div>
                )}
            </div>

            {/* Modal Detail */}
            {showModal && selectedAgenda && (
                <>
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                        onClick={closeModal}
                    >
                        <div
                            className={`relative w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl ${
                                darkMode ? "bg-gray-800" : "bg-white"
                            }`}
                            style={{ maxHeight: "80vh" }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={closeModal}
                                className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 hover:bg-white transition-colors"
                            >
                                <svg
                                    className="w-5 h-5 text-gray-700"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>

                            <div
                                className="flex flex-col sm:flex-row"
                                style={{ maxHeight: "80vh" }}
                            >
                                <div className="sm:w-5/12 relative flex-shrink-0 bg-gray-100">
                                    {selectedAgenda.thumbnail_url ? (
                                        <img
                                            src={selectedAgenda.thumbnail_url}
                                            alt={selectedAgenda.title}
                                            loading="lazy"
                                            className="w-full h-40 sm:h-full object-cover"
                                            style={{ minHeight: "160px" }}
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.style.display = "none";
                                            }}
                                        />
                                    ) : (
                                        <div
                                            className="w-full h-40 sm:h-full bg-cover bg-center relative"
                                            style={{
                                                minHeight: "160px",
                                                backgroundImage:
                                                    "url('/assets/images/bg-gki.jpeg')",
                                            }}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60"></div>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                                                <div className="w-16 h-16 mb-2 bg-white rounded-full flex items-center justify-center shadow-lg">
                                                    <img
                                                        src="/assets/images/logo-icon.png"
                                                        alt="Logo GKI"
                                                        loading="lazy"
                                                        className="w-12 h-12 object-contain"
                                                    />
                                                </div>
                                                <h5 className="text-white text-xs font-semibold mb-1 drop-shadow-lg">
                                                    Gereja Kristen Indonesia
                                                </h5>
                                                <h4 className="text-white text-sm font-bold drop-shadow-lg">
                                                    Agenda GKI Martadireja
                                                </h4>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div
                                    className="sm:w-7/12 p-6 overflow-y-auto"
                                    style={{ maxHeight: "80vh" }}
                                >
                                    {/* Badge */}
                                    <div className="mb-4">
                                        <span
                                            className={`inline-flex items-center px-3 py-1.5 rounded-full font-semibold uppercase tracking-wide ${selectedAgenda.kategori === "online" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`}
                                            style={{
                                                fontSize: "0.65rem",
                                                letterSpacing: "0.5px",
                                            }}
                                        >
                                            {selectedAgenda.kategori ===
                                            "online"
                                                ? "Online"
                                                : "Offline"}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h4
                                        className={`font-bold mb-3 ${darkMode ? "text-white" : "text-gray-900"}`}
                                        style={{
                                            fontSize: "0.875rem",
                                            lineHeight: "1.4",
                                        }}
                                    >
                                        {selectedAgenda.title}
                                    </h4>

                                    {/* Short Description */}
                                    {selectedAgenda.description && (
                                        <p
                                            className={`mb-3 ${darkMode ? "text-gray-300" : "text-gray-600"}`}
                                            style={{
                                                fontSize: "0.875rem",
                                                lineHeight: "1.6",
                                            }}
                                        >
                                            {selectedAgenda.description}
                                        </p>
                                    )}

                                    {/* Date */}
                                    <div className="flex items-start gap-3 mb-3">
                                        <svg
                                            className={`w-5 h-5 mt-0.5 flex-shrink-0 ${darkMode ? "text-amber-400" : "text-amber-600"}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                            />
                                        </svg>
                                        <span
                                            className={`flex items-center ${darkMode ? "text-gray-300" : "text-gray-600"}`}
                                            style={{
                                                fontSize: "0.875rem",
                                                lineHeight: "1.5",
                                            }}
                                        >
                                            <strong>
                                                {selectedAgenda.date}
                                            </strong>
                                            {(selectedAgenda.start_time ||
                                                selectedAgenda.end_time) && (
                                                <>
                                                    <span className="mx-2.5">
                                                        |
                                                    </span>
                                                    <svg
                                                        className={`w-4 h-4 flex-shrink-0 ${darkMode ? "text-amber-400" : "text-amber-600"}`}
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                        />
                                                    </svg>
                                                    <span className="ml-1.5">
                                                        {selectedAgenda.start_time &&
                                                            selectedAgenda.start_time}
                                                        {selectedAgenda.start_time &&
                                                            selectedAgenda.end_time &&
                                                            " - "}
                                                        {selectedAgenda.end_time &&
                                                            selectedAgenda.end_time}
                                                    </span>
                                                </>
                                            )}
                                        </span>
                                    </div>

                                    {/* Location/URL */}
                                    <div className="flex items-start gap-3 mb-3">
                                        <svg
                                            className={`w-5 h-5 mt-0.5 flex-shrink-0 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            {selectedAgenda.kategori ===
                                            "online" ? (
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                                                />
                                            ) : (
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                                />
                                            )}
                                        </svg>
                                        <span
                                            className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}
                                            style={{
                                                fontSize: "0.875rem",
                                                lineHeight: "1.5",
                                            }}
                                        >
                                            {selectedAgenda.location_url}
                                        </span>
                                    </div>

                                    {/* Full Description Box */}
                                    {selectedAgenda.full_description && (
                                        <div
                                            className="mb-4"
                                            style={{
                                                borderLeft: `3px solid ${darkMode ? "#fbbf24" : "#d97706"}`,
                                                backgroundColor: darkMode
                                                    ? "#1e293b"
                                                    : "#f8f9fa",
                                                borderRadius: "6px",
                                                padding: "14px 16px",
                                            }}
                                        >
                                            <p
                                                className={`italic mb-0 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                                                style={{
                                                    fontSize: "0.875rem",
                                                    lineHeight: "1.6",
                                                }}
                                            >
                                                {
                                                    selectedAgenda.full_description
                                                }
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </section>
    );
}
