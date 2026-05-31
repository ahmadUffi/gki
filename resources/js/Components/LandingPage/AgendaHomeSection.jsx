import { Link } from "@inertiajs/react";
import { Icon } from "@iconify/react";

export default function AgendaHomeSection({ agendaItems = [], darkMode }) {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date
            .toLocaleDateString("id-ID", { month: "short" })
            .toUpperCase();
        return { day, month };
    };

    return (
        <div>
            {/* Header */}
            <div className="flex justify-between items-end mb-3">
                <div>
                    <h2
                        className={`gki-serif h3 mb-1 ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                    >
                        Agenda Mendatang
                    </h2>
                    <p
                        className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-500"} mb-0`}
                    >
                        Jangan lewatkan kegiatan-kegiatan gereja.
                    </p>
                </div>
                <Link
                    href="/agenda"
                    className={`fw-semibold small hover:underline ${darkMode ? "text-amber-300" : "text-amber-800"}`}
                >
                    Lihat Semua
                    <span className="ml-1">→</span>
                </Link>
            </div>

            {/* Agenda List - Single Column Layout */}
            {agendaItems && agendaItems.length > 0 ? (
                <div className="grid grid-cols-1 gap-2">
                    {agendaItems.slice(0, 5).map((agenda, index) => {
                        const { day, month } = formatDate(agenda.date);
                        return (
                            <div
                                key={index}
                                className={`flex gap-2.5 p-3 rounded-lg transition-all duration-200 ${
                                    darkMode
                                        ? "bg-slate-800 hover:bg-slate-700 border border-slate-700"
                                        : "bg-white hover:bg-gray-50 border border-gray-200"
                                }`}
                            >
                                {/* Date Box */}
                                <div
                                    className={`flex-shrink-0 flex flex-col items-center justify-center rounded-lg px-2 py-1.5 ${
                                        darkMode
                                            ? "bg-amber-500/20 border border-amber-500/30"
                                            : "bg-amber-100 border border-amber-200"
                                    }`}
                                    style={{ width: "55px", height: "55px" }}
                                >
                                    <span
                                        className={`text-xs font-semibold ${
                                            darkMode
                                                ? "text-amber-400"
                                                : "text-amber-700"
                                        }`}
                                        style={{ letterSpacing: "0.5px" }}
                                    >
                                        {month}
                                    </span>
                                    <span
                                        className={`text-2xl font-bold leading-none ${
                                            darkMode
                                                ? "text-slate-100"
                                                : "text-slate-800"
                                        }`}
                                    >
                                        {day}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <h5
                                        className={`font-semibold text-sm mb-1.5 leading-snug line-clamp-2 ${
                                            darkMode
                                                ? "text-slate-100"
                                                : "text-slate-900"
                                        }`}
                                    >
                                        {agenda.title}
                                    </h5>
                                    <div
                                        className={`flex items-center gap-1.5 mb-1 text-xs ${
                                            darkMode
                                                ? "text-slate-400"
                                                : "text-slate-700"
                                        }`}
                                    >
                                        <Icon
                                            icon={
                                                agenda.isOnline
                                                    ? "mdi:web"
                                                    : "mdi:map-marker"
                                            }
                                            className="flex-shrink-0 w-3.5 h-3.5"
                                        />
                                        <span className="truncate font-medium">
                                            {agenda.isOnline
                                                ? "Online"
                                                : "Offline"}{" "}
                                            | {agenda.location}
                                        </span>
                                    </div>
                                    {(agenda.start_time || agenda.end_time) && (
                                        <div
                                            className={`flex items-center gap-1.5 text-xs ${
                                                darkMode
                                                    ? "text-slate-400"
                                                    : "text-slate-700"
                                            }`}
                                        >
                                            <Icon
                                                icon="mdi:clock-outline"
                                                className="flex-shrink-0 w-3.5 h-3.5"
                                            />
                                            <span className="font-medium">
                                                {agenda.start_time &&
                                                    agenda.start_time}
                                                {agenda.start_time &&
                                                    agenda.end_time &&
                                                    " - "}
                                                {agenda.end_time &&
                                                    agenda.end_time}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="flex items-center justify-center py-20">
                    <div className="text-center">
                        <Icon
                            icon="mdi:calendar-blank-outline"
                            className={`mb-3 text-6xl ${
                                darkMode ? "text-slate-700" : "text-slate-300"
                            }`}
                        />
                        <p
                            className={`text-sm ${
                                darkMode ? "text-slate-500" : "text-slate-500"
                            }`}
                        >
                            Tidak ada agenda yang ditemukan
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
