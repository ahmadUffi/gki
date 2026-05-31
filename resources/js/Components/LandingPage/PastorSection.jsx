import { motion } from "framer-motion";

const defaultPastors = [
    {
        name: "Pnt. Rahel Fenina Deborah, S.Fil",
        title: "Pendeta Jemaat",
        motto: '"Karena bagi Allah tidak ada yang mustahil." — Lukas 1:37',
        email: "rahel.deborah@gkimartadireja.org",
        phone: "0896 0945 2407",
        location: "Graha Timur 5 no 9B Purwokerto",
        image: "/assets/images/pndt1.jpeg",
        initials: "RD",
        color: "from-amber-600 to-orange-700",
    },
];

export default function PastorSection({
    pastors = [],
    darkMode,
    homepageSettings = {},
}) {
    const items = pastors.length > 0 ? pastors : defaultPastors;
    const pastor = items[0];

    // Get church interior photo from settings or use default
    const churchInteriorPhoto = homepageSettings[
        "homepage.church_interior_photo"
    ]
        ? `/storage/${homepageSettings["homepage.church_interior_photo"]}`
        : "/assets/images/bg-gki.jpeg";

    return (
        <div className="relative overflow-hidden">
            {/* Decorations */}
            <div className="absolute top-0 right-8 sm:right-10 opacity-10 pointer-events-none">
                <svg
                    className={`w-28 h-28 ${darkMode ? "text-amber-400" : "text-amber-700"}`}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M11 2h2v8h8v2h-8v10h-2V12H3v-2h8V2z" />
                </svg>
            </div>
            <div className="absolute bottom-0 left-1/4 opacity-10 pointer-events-none">
                <svg
                    className={`w-24 h-24 ${darkMode ? "text-amber-400" : "text-amber-700"}`}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M6 3h12a2 2 0 012 2v15a1 1 0 01-1.447.894L12 17.118l-6.553 3.776A1 1 0 014 20V5a2 2 0 012-2z" />
                </svg>
            </div>

            <motion.div
                className="grid grid-cols-1 lg:grid-cols-3 gap-4 gap-lg-5 items-center relative"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
            >
                {/* Left image */}
                <motion.div
                    className="lg:col-span-1"
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    <div className="relative">
                        <div
                            className={`absolute -top-4 -left-4 w-full h-full border-2 rounded-2xl ${darkMode ? "border-amber-500/60" : "border-amber-700/60"}`}
                        />
                        <img
                            src={churchInteriorPhoto}
                            alt="Bangunan Gereja"
                            loading="lazy"
                            className={`relative z-10 w-full h-[420px] sm:h-[520px] object-cover rounded-2xl shadow-2xl ${darkMode ? "opacity-90" : "opacity-100"}`}
                        />
                    </div>
                </motion.div>

                {/* Content */}
                <motion.div
                    className="lg:col-span-2"
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
                >
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                        <div
                            className={`d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill border small fw-bold text-uppercase mb-4 ${
                                darkMode
                                    ? "border-amber-500/70 text-amber-400"
                                    : "border-amber-700/70 text-amber-700"
                            }`}
                        >
                            <span
                                className={`w-2 h-2 rounded-full ${darkMode ? "bg-amber-400" : "bg-amber-700"} animate-pulse`}
                            />
                            Bersama dalam Kristus
                        </div>

                        <h2
                            className={`gki-serif display-5 lh-1 mb-4 text-uppercase ${
                                darkMode ? "text-slate-100" : "text-slate-900"
                            }`}
                        >
                            Pesan Hangat dari <br />
                            <span
                                className={`${darkMode ? "text-amber-400" : "text-amber-700"} italic`}
                            >
                                Pendeta Gereja Kami
                            </span>
                        </h2>

                        <div className="relative max-w-2xl">
                            <p
                                className={`fs-5 lh-base mb-4 ${
                                    darkMode
                                        ? "text-slate-300"
                                        : "text-slate-600"
                                }`}
                            >
                                Kami adalah komunitas orang percaya yang hangat
                                dan ramah, berkomitmen untuk bertumbuh bersama
                                di dalam gereja, melayani sesama, dan membagikan
                                kasih Kristus yang tak terbatas. Baik Anda
                                sedang mencari tempat untuk beribadah pertama
                                kali atau mencari keluarga iman yang baru, kami
                                mengundang Anda untuk merasakan sukacita
                                persekutuan di GKI Martadireja.
                            </p>

                            {/* Mini image */}
                            <div className="flex justify-center lg:justify-end">
                                <motion.div
                                    className={`w-44 h-44 sm:w-56 sm:h-56 rounded-2xl overflow-hidden shadow-xl border-4 rotate-2 hover:rotate-0 transition-transform duration-500 ${darkMode ? "border-slate-900" : "border-white"}`}
                                    whileHover={{ rotate: 0, scale: 1.02 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 260,
                                        damping: 18,
                                    }}
                                >
                                    <img
                                        src={
                                            pastor?.image ||
                                            "/assets/images/bg-gki.jpeg"
                                        }
                                        alt={pastor?.name || "Pendeta"}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                </motion.div>
                            </div>
                            <div className="flex justify-center lg:justify-end">
                                <div className="mt-4">
                                    <p
                                        className={`gki-serif h5 fw-bold mb-1 ${darkMode ? "text-slate-100" : "text-slate-900"}`}
                                    >
                                        {pastor?.name || "Pdt. -"}
                                    </p>
                                    <p
                                        className={`small fw-semibold text-uppercase ${darkMode ? "text-amber-400" : "text-amber-700"}`}
                                        style={{ letterSpacing: "0.2em" }}
                                    >
                                        {pastor?.title || "Pendeta Jemaat"}
                                    </p>
                                    {pastor?.motto && (
                                        <p
                                            className={`mt-3 fst-italic ${darkMode ? "text-slate-300" : "text-slate-600"}`}
                                        >
                                            {pastor.motto}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}
