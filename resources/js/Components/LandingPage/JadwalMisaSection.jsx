import { motion } from "framer-motion";

export default function JadwalMisaSection({ darkMode }) {
    const jadwalKebaktian = {
        sabtuSore: "18.00",
        mingguPagi: ["07.00", "09.00"],
        mingguSore: "18.00",
    };

    const jadwalLainnya = [
        { nama: "Kebaktian Remaja", hari: "Minggu", waktu: "09.00" },
        { nama: "Sekolah Minggu", hari: "Minggu", waktu: "09.00" },
        { nama: "Persekutuan Doa", hari: "Rabu", waktu: "18.00" },
    ];

    return (
        <section
            id="jadwal"
            className={`py-5 transition-colors duration-300 ${darkMode ? "bg-slate-950" : "bg-white"}`}
        >
            <div className="container px-3 px-lg-4">
                <motion.div
                    className="text-center mb-5"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <h2
                        className={`gki-serif display-6 mb-3 ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                    >
                        Jadwal Kebaktian Mingguan
                    </h2>
                    <div
                        className={`w-20 h-1 mx-auto mb-6 ${darkMode ? "bg-amber-500" : "bg-amber-700"}`}
                    />
                    <p
                        className={`${darkMode ? "text-slate-300" : "text-slate-500"} mb-0`}
                    >
                        Bergabunglah bersama kami dalam persekutuan ibadah yang
                        memberkati.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 gap-md-5">
                    {/* Sabtu Sore */}
                    <motion.div
                        className={`p-4 p-lg-5 rounded-2xl border transition-shadow group ${
                            darkMode
                                ? "bg-slate-900 border-slate-800 hover:shadow-xl hover:shadow-black/30"
                                : "bg-amber-50 border-slate-100 hover:shadow-xl"
                        }`}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <div
                            className={`w-14 h-14 rounded-xl shadow-sm flex items-center justify-center mb-6 transition-colors ${
                                darkMode
                                    ? "bg-slate-950 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950"
                                    : "bg-white text-amber-700 group-hover:bg-amber-700 group-hover:text-white"
                            }`}
                        >
                            <svg
                                className="w-7 h-7"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z"
                                />
                            </svg>
                        </div>
                        <h3
                            className={`gki-serif h3 mb-2 ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                        >
                            Sabtu Sore
                        </h3>
                        <p
                            className={`${darkMode ? "text-amber-400" : "text-amber-700"} fw-bold fs-5 mb-3`}
                        >
                            {jadwalKebaktian.sabtuSore} WIB
                        </p>
                        <p
                            className={`${darkMode ? "text-slate-300" : "text-slate-500"} small mb-0`}
                        >
                            Ibadah penutup pekan dengan suasana yang lebih
                            reflektif dan kontemporer.
                        </p>
                    </motion.div>

                    {/* Minggu Pagi (featured) */}
                    <motion.div
                        className={`p-4 p-lg-5 rounded-2xl text-white shadow-2xl relative overflow-hidden ${
                            darkMode ? "bg-slate-900" : "bg-slate-900"
                        }`}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                            duration: 0.6,
                            ease: "easeOut",
                            delay: 0.05,
                        }}
                    >
                        <div className="absolute -right-6 -top-6 opacity-10">
                            <svg
                                className="w-28 h-28"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 18a6 6 0 100-12 6 6 0 000 12z" />
                                <path
                                    d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                        <div className="w-14 h-14 bg-amber-700 rounded-xl flex items-center justify-center mb-6">
                            <svg
                                className="w-7 h-7"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364l-1.414 1.414M7.05 16.95l-1.414 1.414m0-11.314l1.414 1.414m11.314 11.314l1.414 1.414"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 8a4 4 0 100 8 4 4 0 000-8z"
                                />
                            </svg>
                        </div>
                        <h3 className="gki-serif h3 mb-2">Minggu Pagi</h3>
                        <div className="mb-3">
                            {jadwalKebaktian.mingguPagi.map((w, idx) => (
                                <p
                                    key={idx}
                                    className="text-amber-300 fw-bold fs-5 mb-1"
                                >
                                    {w} WIB
                                </p>
                            ))}
                        </div>
                        <p className="text-slate-300 small mb-0">
                            Ibadah utama jemaat dengan liturgi yang sakral dan
                            penuh sukacita.
                        </p>
                    </motion.div>

                    {/* Minggu Sore */}
                    <motion.div
                        className={`p-4 p-lg-5 rounded-2xl border transition-shadow group text-right ${
                            darkMode
                                ? "bg-slate-900 border-slate-800 hover:shadow-xl hover:shadow-black/30"
                                : "bg-amber-50 border-slate-100 hover:shadow-xl"
                        }`}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                            duration: 0.6,
                            ease: "easeOut",
                            delay: 0.1,
                        }}
                    >
                        <div
                            className={`w-14 h-14 rounded-xl shadow-sm flex items-center justify-center mb-6 ml-auto transition-colors ${
                                darkMode
                                    ? "bg-slate-950 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950"
                                    : "bg-white text-amber-700 group-hover:bg-amber-700 group-hover:text-white"
                            }`}
                        >
                            <svg
                                className="w-7 h-7"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M3 12h3l3-9 4 18 3-9h5"
                                />
                            </svg>
                        </div>
                        <h3
                            className={`gki-serif h3 mb-2 ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                        >
                            Minggu Sore
                        </h3>
                        <p
                            className={`${darkMode ? "text-amber-400" : "text-amber-700"} fw-bold fs-5 mb-3`}
                        >
                            {jadwalKebaktian.mingguSore} WIB
                        </p>
                        <p
                            className={`${darkMode ? "text-slate-300" : "text-slate-500"} small mb-0`}
                        >
                            Mengawali pekan yang baru dengan penyegaran rohani
                            melalui firman Tuhan.
                        </p>
                    </motion.div>
                </div>

                {/* Other ibadah */}
                <motion.div
                    className={`mt-5 p-4 p-lg-5 rounded-2xl d-flex flex-wrap justify-content-center gap-4 gap-md-5 border border-dashed ${
                        darkMode
                            ? "bg-slate-900 border-slate-700"
                            : "bg-slate-50 border-slate-200"
                    }`}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
                >
                    {jadwalLainnya.map((item, idx) => (
                        <div
                            key={idx}
                            className="d-flex align-items-center gap-3"
                        >
                            <svg
                                className={`w-5 h-5 ${darkMode ? "text-amber-400" : "text-amber-700"}`}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 6v6l4 2"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            <div>
                                <p
                                    className={`fw-bold mb-0 ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                                >
                                    {item.nama}
                                </p>
                                <p
                                    className={`${darkMode ? "text-slate-300" : "text-slate-500"} small mb-0`}
                                >
                                    {item.hari}, {item.waktu} WIB
                                </p>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* <div className="mt-4 text-center">
                    <a
                        href="/jadwal"
                        className={`d-inline-flex align-items-center gap-2 fw-semibold hover:underline underline-offset-4 ${
                            darkMode ? "text-amber-300" : "text-amber-700"
                        }`}
                    >
                        Lihat semua jadwal
                        <svg
                            className="w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </a>
                </div> */}
            </div>
        </section>
    );
}
