import { Link, usePage } from "@inertiajs/react";
import { motion } from "framer-motion";

export default function HeroSection({ darkMode, homepageSettings = {} }) {
    const { appearance } = usePage().props;
    
    const siteName = appearance?.["appearance.site_name"] || "GKI Martadireja";
    const homeTitle = appearance?.["appearance.home_title"] || "Bersama Bertumbuh dalam Iman, Kasih, & Pengharapan";
    const homeSubtitle = appearance?.["appearance.home_subtitle"] || "Melayani dengan sepenuh hati untuk kemuliaan Tuhan dan menjadi berkat bagi sesama di kota Purwokerto.";

    // Get hero background from settings or use default
    const heroBackground = homepageSettings["homepage.hero_background"]
        ? `/storage/${homepageSettings["homepage.hero_background"]}`
        : "/assets/images/bg-gki.jpeg";

    return (
        <section className="position-relative min-vh-100 d-flex align-items-center justify-content-center overflow-hidden z-0">
            {/* Background Image */}
            <div className="position-absolute top-0 start-0 end-0 bottom-0 z-0">
                <img
                    src={heroBackground}
                    alt="GKI Martadireja"
                    loading="eager"
                    className="w-full h-full object-cover object-center"
                />
                <div
                    className={`absolute inset-0 ${darkMode ? "bg-gradient-to-b from-black/75 via-black/65 to-black/85" : "bg-gradient-to-b from-slate-900/75 via-slate-900/60 to-slate-900/80"}`}
                />
            </div>

            {/* Content */}
            <motion.div
                className="container position-relative z-1"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
            >
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-9 text-center">
                        <motion.small
                            className="d-block text-uppercase fw-bold mb-3 text-amber-400"
                            style={{ letterSpacing: "0.3em" }}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: 0.1,
                                ease: "easeOut",
                            }}
                        >
                            Selamat Datang di {siteName}
                        </motion.small>

                        <motion.h1
                            className="gki-serif display-3 mb-4 lh-1 text-white"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.7,
                                delay: 0.15,
                                ease: "easeOut",
                            }}
                        >
                            {homeTitle}
                        </motion.h1>

                        <motion.p
                            className="lead mb-5 text-slate-200 fw-light mx-auto"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.7,
                                delay: 0.25,
                                ease: "easeOut",
                            }}
                            style={{ maxWidth: 720 }}
                        >
                            {homeSubtitle}
                        </motion.p>

                        <motion.div
                            className="d-flex flex-column flex-sm-row gap-3 justify-content-center"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.7,
                                delay: 0.35,
                                ease: "easeOut",
                            }}
                        >
                            <a
                                href="#jadwal"
                                className="bg-amber-700 text-white px-4 py-3 rounded-pill fw-semibold hover:scale-105 transition-transform d-inline-flex align-items-center justify-content-center gap-2"
                            >
                                <svg
                                    className="w-5 h-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                    />
                                </svg>
                                Jadwal Kebaktian
                            </a>
                            <Link
                                href="/warta/download"
                                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-3 rounded-pill fw-semibold hover:bg-white/20 transition-all d-inline-flex align-items-center justify-content-center gap-2"
                            >
                                <svg
                                    className="w-5 h-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M12 3v10m0 0l4-4m-4 4l-4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"
                                    />
                                </svg>
                                Download Warta
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                className="position-absolute start-50 translate-middle-x d-none d-sm-block"
                style={{ bottom: "2rem" }}
                animate={{ y: [0, 10, 0] }}
                transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-1.5">
                    <motion.div
                        className="w-1 h-1.5 sm:w-1.5 sm:h-2 bg-white/60 rounded-full"
                        animate={{ y: [0, 6, 0], opacity: [1, 0.4, 1] }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                </div>
            </motion.div>

            {/* Bottom divider (SVG) */}
            <div
                className={`absolute -bottom-1 left-0 right-0 w-full ${darkMode ? "text-slate-950" : "text-amber-50"}`}
            >
                <svg
                    viewBox="0 0 1440 120"
                    className="w-full h-[72px] sm:h-[92px] md:h-[110px]"
                    preserveAspectRatio="none"
                >
                    <motion.path
                        d="M0,80 C240,120 480,40 720,70 C960,100 1200,30 1440,70 L1440,120 L0,120 Z"
                        fill="currentColor"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    />
                </svg>
            </div>
        </section>
    );
}
