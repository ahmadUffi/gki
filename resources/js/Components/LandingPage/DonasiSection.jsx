import { motion } from "framer-motion";

export default function DonasiSection({ darkMode }) {
    return (
        <section
            className={`relative py-5 overflow-hidden transition-colors duration-300 ${
                darkMode ? "bg-slate-950 text-white" : "bg-slate-900 text-white"
            }`}
        >
            {/* Animated SVG background */}
            <motion.div
                className="absolute inset-0 opacity-10 pointer-events-none text-white"
                animate={{ y: [0, -8, 0] }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <svg
                    className="w-full h-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0 100 C 20 0 50 0 100 100 Z"
                        fill="currentColor"
                    ></path>
                </svg>
            </motion.div>

            <div className="container text-center position-relative px-3 px-lg-4">
                <motion.h4
                    className="gki-serif display-6 mb-4 text-uppercase"
                    style={{ letterSpacing: "0.02em" }}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    Persembahan dan Bejana Kasih
                </motion.h4>
                <motion.p
                    className="lead text-slate-300 mb-4 mb-lg-5 text-md"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.05, ease: "easeOut" }}
                >
                    Setiap persembahan kasih yang Anda berikan akan menjadi
                    saluran berkat yang menopang seluruh karya dan pelayanan
                    gereja. Dukungan tulus dari Anda digunakan untuk kegiatan
                    pastoral, pengembangan iman umat, serta pelayanan diakonia
                    bagi mereka yang membutuhkan.
                </motion.p>

                <motion.a
                    href="/donasi"
                    className="bg-amber-700 hover:bg-amber-600 text-white px-4 px-md-5 py-3 rounded-pill fw-bold fs-5 transition-all shadow-xl d-inline-flex align-items-center gap-3 mx-auto text-uppercase"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <svg
                        className="w-6 h-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 21s-7-4.438-7-10a4 4 0 017-2 4 4 0 017 2c0 5.562-7 10-7 10z"
                        />
                    </svg>
                    Persembahan Online
                </motion.a>
                <p className="mt-4 small text-slate-400 fst-italic mb-0">
                    "Berilah, maka kamu akan diberi..." — Lukas 6:38
                </p>
            </div>
        </section>
    );
}
