import { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";

export default function DonasiContent({
    darkMode,
    donationSettings,
    bankAccounts,
}) {
    const { appearance } = usePage().props;
    const [isVisible, setIsVisible] = useState(false);
    const [copiedAccount, setCopiedAccount] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 200);
        return () => clearTimeout(timer);
    }, []);

    const copyToClipboard = (text, accountName) => {
        navigator.clipboard.writeText(text);
        setCopiedAccount(accountName);
        setTimeout(() => setCopiedAccount(null), 2000);
    };

    // Build contact info from settings with fallback to defaults
    const kontakInfo = [
        {
            label: "Alamat",
            value:
                donationSettings["donation.address"] ||
                "Jl. Jenderal Sudirman No. 123, Purwokerto, Jawa Tengah, 53116 Indonesia",
        },
        {
            label: "Jam Pelayanan",
            value:
                donationSettings["donation.service_hours"] ||
                "Senin - Jumat, 08.00 - 15.00 WIB",
        },
        {
            label: "Telepon",
            value:
                donationSettings["donation.phone_number"] || "(0281) 123-4567",
        },
        {
            label: "WhatsApp",
            value:
                donationSettings["donation.whatsapp_number"] ||
                "0812-3456-7890",
        },
        {
            label: "Email",
            value:
                donationSettings["donation.email"] || "info@gkimartadireja.org",
            isEmail: true,
        },
    ];

    // Use bank accounts from props with fallback to hardcoded data
    const rekeningInfo =
        bankAccounts.length > 0
            ? bankAccounts
            : [
                  {
                      bank: "BCA",
                      type: "Operasional",
                      number: "358.698.9999",
                      cardColor: "from-blue-950 via-blue-900 to-blue-800",
                      logo: "🏦",
                  },
                  {
                      bank: "BCA",
                      type: "Pembangunan & Pemeliharaan",
                      number: "046.333.8181",
                      cardColor: "from-blue-900 via-blue-800 to-sky-700",
                      logo: "🏦",
                  },
                  {
                      bank: "BCA",
                      type: "Bejana Kasih",
                      number: "046.789.8811",
                      cardColor: "from-blue-800 via-sky-700 to-sky-500",
                      logo: "🏦",
                  },
              ];

    // Get QR code path from settings
    const qrCodePath = donationSettings["donation.qr_code"]
        ? `/storage/${donationSettings["donation.qr_code"]}`
        : "/assets/images/qr-code.jpeg";

    const formatAccountForCard = (accountNumber) => {
        const digits = String(accountNumber || "").replace(/\D/g, "");
        if (!digits) return accountNumber;
        if (digits.length <= 4) return digits;

        const last4 = digits.slice(-4);
        const mid3 = digits.slice(-7, -4);
        const head = digits.slice(0, -7);

        return [head, mid3, last4].filter(Boolean).join(" ");
    };

    return (
        <div
            className={`py-16 sm:py-20 md:py-24 transition-colors duration-300 ${
                darkMode
                    ? "bg-gray-900"
                    : "bg-gradient-to-b from-gray-50 to-white"
            }`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Intro Section */}
                <div
                    className={`mb-12 sm:mb-16 text-center transition-all duration-700 ${
                        isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                    }`}
                >
                    <h2
                        className={`gki-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-4 ${
                            darkMode ? "text-white" : "text-gray-900"
                        }`}
                    >
                        {appearance?.["appearance.persembahan_content_title"] || "Berbagi Berkat untuk Pelayanan"}
                    </h2>
                    <p
                        className={`sm:text-lg max-w-3xl mx-auto leading-relaxed ${
                            darkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                    >
                        {appearance?.["appearance.persembahan_content_subtitle"] || "Setiap persembahan Anda adalah bagian dari pelayanan gereja untuk memuliakan Tuhan dan memberkati sesama. Terima kasih atas dukungan dan kepercayaan Anda."}
                    </p>
                </div>

                {/* Kontak & Lokasi Section */}
                <div
                    className={`mb-12 sm:mb-16 transition-all duration-700 delay-100 ${
                        isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                    }`}
                >
                    <div className="text-center mb-10">
                        <h2
                            className={`gki-serif text-2xl sm:text-3xl font-bold mb-3 ${
                                darkMode ? "text-white" : "text-gray-900"
                            }`}
                        >
                            Kontak & Lokasi
                        </h2>
                        <div className="h-1 w-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto" />
                        <p
                            className={`mt-4 text-sm sm:text-base ${
                                darkMode ? "text-gray-400" : "text-gray-600"
                            }`}
                        >
                            Kami siap membantu dan terhubung dengan Anda.
                            Temukan informasi kontak, alamat, dan jam
                            operasional sekretariat paroki di sini.
                        </p>
                    </div>

                    <div
                        className={`rounded-3xl overflow-hidden shadow-xl ${
                            darkMode
                                ? "bg-gradient-to-br from-gray-800 to-gray-900"
                                : "bg-white"
                        }`}
                    >
                        <div className="p-8 sm:p-10 md:p-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {kontakInfo.map((item, index) => (
                                    <div
                                        key={index}
                                        className={`p-5 rounded-2xl border ${
                                            darkMode
                                                ? "bg-gray-800/50 border-gray-700"
                                                : "bg-gray-50 border-gray-200"
                                        }`}
                                    >
                                        <p
                                            className={`text-xs font-semibold mb-2 uppercase tracking-wider ${
                                                darkMode
                                                    ? "text-amber-400"
                                                    : "text-amber-600"
                                            }`}
                                        >
                                            {item.label}
                                        </p>
                                        {item.isEmail ? (
                                            <a
                                                href={`mailto:${item.value}`}
                                                className={`text-sm sm:text-base font-medium hover:underline ${
                                                    darkMode
                                                        ? "text-gray-200 hover:text-amber-400"
                                                        : "text-gray-800 hover:text-amber-600"
                                                }`}
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p
                                                className={`text-sm sm:text-base font-medium ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                {item.value}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Rekening Section */}
                <div
                    className={`mb-12 sm:mb-16 transition-all duration-700 delay-200 ${
                        isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                    }`}
                >
                    <div className="text-center mb-8">
                        <h2
                            className={`gki-serif text-2xl sm:text-3xl font-bold mb-3 ${
                                darkMode ? "text-white" : "text-gray-900"
                            }`}
                        >
                            Persembahan dan Bejana Kasih
                        </h2>
                        <div className="h-1 w-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto" />
                        <p
                            className={`mt-4 text-sm sm:text-base max-w-2xl mx-auto ${
                                darkMode ? "text-gray-400" : "text-gray-600"
                            }`}
                        >
                            Anda dapat menyalurkan persembahan melalui rekening
                            berikut
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {rekeningInfo.map((rekening, index) => (
                            <div key={index} className="group perspective-1000">
                                {/* Credit Card Design */}
                                <div
                                    className={`relative rounded-2xl overflow-hidden shadow-2xl transition-transform duration-300 hover:-translate-y-2 hover:shadow-3xl bg-gradient-to-br ${rekening.cardColor}`}
                                    style={{ aspectRatio: "1.586/1" }}
                                >
                                    {/* Subtle SVG pattern */}
                                    <svg
                                        className="absolute inset-0 w-full h-full opacity-[0.14] gki-float-slow"
                                        viewBox="0 0 600 380"
                                        preserveAspectRatio="none"
                                    >
                                        <defs>
                                            <linearGradient
                                                id={`gkiCardGrid-${index}`}
                                                x1="0"
                                                y1="0"
                                                x2="1"
                                                y2="1"
                                            >
                                                <stop
                                                    offset="0"
                                                    stopColor="rgba(255,255,255,0.55)"
                                                />
                                                <stop
                                                    offset="1"
                                                    stopColor="rgba(255,255,255,0.08)"
                                                />
                                            </linearGradient>
                                        </defs>
                                        <path
                                            d="M0 90 C 120 120 170 30 300 70 C 430 110 480 40 600 85"
                                            fill="none"
                                            stroke={`url(#gkiCardGrid-${index})`}
                                            strokeWidth="2"
                                        />
                                        <path
                                            d="M0 250 C 130 210 210 310 320 270 C 430 230 480 320 600 270"
                                            fill="none"
                                            stroke={`url(#gkiCardGrid-${index})`}
                                            strokeWidth="2"
                                        />
                                        <circle
                                            cx="500"
                                            cy="80"
                                            r="90"
                                            fill="rgba(255,255,255,0.10)"
                                        />
                                        <circle
                                            cx="120"
                                            cy="320"
                                            r="120"
                                            fill="rgba(255,255,255,0.08)"
                                        />
                                    </svg>

                                    {/* Shine overlay */}
                                    <div
                                        className="absolute top-0 bottom-0 pointer-events-none gki-card-shine"
                                        style={{
                                            width: "60%",
                                            left: "-60%",
                                            background:
                                                "linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 45%, rgba(255,255,255,0) 80%)",
                                        }}
                                    />

                                    {/* Card Content */}
                                    <div className="relative h-full p-2 sm:p-8 md:p-10 d-flex flex-column justify-content-between text-white">
                                        {/* Top: bank + brand */}
                                        <div className="d-flex align-items-start justify-content-between">
                                            <div className="min-w-0">
                                                <p className="text-white/80 text-xs sm:text-sm mb-1 text-uppercase tracking-widest">
                                                    {rekening.type}
                                                </p>
                                                <h3 className="gki-serif text-2xl sm:text-3xl fw-bold mb-0 tracking-wide">
                                                    {rekening.bank}
                                                </h3>
                                            </div>

                                            {/* Contactless */}
                                            <div className="ms-3 flex-shrink-0">
                                                <svg
                                                    className="w-10 h-10 opacity-90"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="1.8"
                                                        d="M8 9c1.5 1.5 1.5 4.5 0 6"
                                                    />
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="1.8"
                                                        d="M11 7c3 3 3 7 0 10"
                                                    />
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="1.8"
                                                        d="M14 5c4.5 4.5 4.5 9.5 0 14"
                                                    />
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Middle: chip */}
                                        <div className="d-flex align-items-center justify-content-between mt-4">
                                            <svg
                                                className="w-16 h-12"
                                                viewBox="0 0 64 48"
                                                fill="none"
                                            >
                                                <defs>
                                                    <linearGradient
                                                        id={`chip-${index}`}
                                                        x1="0"
                                                        y1="0"
                                                        x2="1"
                                                        y2="1"
                                                    >
                                                        <stop
                                                            offset="0"
                                                            stopColor="#FDE68A"
                                                        />
                                                        <stop
                                                            offset="1"
                                                            stopColor="#F59E0B"
                                                        />
                                                    </linearGradient>
                                                </defs>
                                                <rect
                                                    x="4"
                                                    y="6"
                                                    width="56"
                                                    height="36"
                                                    rx="8"
                                                    fill={`url(#chip-${index})`}
                                                    opacity="0.95"
                                                />
                                                <path
                                                    d="M18 14h28M18 24h28M18 34h28"
                                                    stroke="rgba(15,23,42,0.35)"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                />
                                                <path
                                                    d="M26 10v32M38 10v32"
                                                    stroke="rgba(15,23,42,0.35)"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                />
                                            </svg>

                                            <div className="text-end">
                                                <p className="text-white/60 text-xs mb-1 text-uppercase tracking-wider">
                                                    Cardholder
                                                </p>
                                                <p className="text-white fw-semibold text-sm mb-0 tracking-wide">
                                                    {rekening.account_holder_name ||
                                                        "GKI MARTADIREJA"}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Bottom: account number styled like card number */}
                                        <div className="mt-4">
                                            <p className="text-white/70 text-xs sm:text-sm mb-2 text-uppercase tracking-widest">
                                                Nomor Rekening
                                            </p>
                                            <p className="text-2xl sm:text-3xl fw-bold tracking-widest font-mono mb-0">
                                                {formatAccountForCard(
                                                    rekening.number,
                                                )}
                                            </p>
                                        </div>

                                        {/* Network mark */}
                                        <div
                                            className="position-absolute"
                                            style={{ right: 18, bottom: 18 }}
                                        >
                                            <svg
                                                width="56"
                                                height="24"
                                                viewBox="0 0 56 24"
                                                fill="none"
                                            >
                                                <circle
                                                    cx="20"
                                                    cy="12"
                                                    r="10"
                                                    fill="rgba(255,255,255,0.28)"
                                                />
                                                <circle
                                                    cx="36"
                                                    cy="12"
                                                    r="10"
                                                    fill="rgba(255,255,255,0.20)"
                                                />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                {/* Copy Button Below Card */}
                                <button
                                    onClick={() =>
                                        copyToClipboard(
                                            rekening.number.replace(/\./g, ""),
                                            rekening.bank +
                                                " - " +
                                                rekening.type,
                                        )
                                    }
                                    className={`w-full mt-4 py-3.5 px-4 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                                        copiedAccount ===
                                        rekening.bank + " - " + rekening.type
                                            ? darkMode
                                                ? "bg-green-500/20 text-green-400 border-2 border-green-500/30"
                                                : "bg-green-50 text-green-600 border-2 border-green-200"
                                            : darkMode
                                              ? "bg-gray-800 text-gray-300 border-2 border-gray-700 hover:bg-gray-700"
                                              : "bg-white text-gray-700 border-2 border-gray-200 hover:bg-gray-50 shadow-md"
                                    }`}
                                >
                                    {copiedAccount ===
                                    rekening.bank + " - " + rekening.type ? (
                                        <>
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                            Tersalin!
                                        </>
                                    ) : (
                                        <>
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                                />
                                            </svg>
                                            Salin Nomor Rekening
                                        </>
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cara Scan QR Code Section */}
                <div
                    className={`mb-12 transition-all duration-700 delay-250 ${
                        isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                    }`}
                >
                    <div className="text-center mb-8">
                        <h2
                            className={`gki-serif text-2xl sm:text-3xl font-bold mb-3 ${
                                darkMode ? "text-white" : "text-gray-900"
                            }`}
                        >
                            CARA 3: SCAN QR CODE
                        </h2>
                        <div className="h-1 w-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto" />
                        <p
                            className={`mt-4 text-sm sm:text-base max-w-2xl mx-auto ${
                                darkMode ? "text-gray-400" : "text-gray-600"
                            }`}
                        >
                            Scan QR Code di samping melalui aplikasi
                        </p>
                    </div>

                    {/* QR Code & Apps Grid - 2 Columns Layout */}
                    <div
                        className={`rounded-3xl overflow-hidden shadow-xl max-w-5xl mx-auto ${
                            darkMode
                                ? "bg-gradient-to-br from-gray-800 to-gray-900"
                                : "bg-white"
                        }`}
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 sm:p-10 md:p-12">
                            {/* Left Side - QR Code */}
                            <div className="flex flex-col items-center justify-center">
                                <div
                                    className={`relative p-6 rounded-3xl ${
                                        darkMode
                                            ? "bg-gray-800"
                                            : "bg-gradient-to-br from-gray-50 to-gray-100"
                                    } shadow-lg`}
                                >
                                    {/* QR Code Image */}
                                    <div className="relative">
                                        <img
                                            src={qrCodePath}
                                            alt="QR Code GKI Martadireja"
                                            loading="lazy"
                                            className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 object-contain rounded-2xl"
                                        />
                                        {/* Decorative corners */}
                                        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-amber-500 rounded-tl-2xl"></div>
                                        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-amber-500 rounded-tr-2xl"></div>
                                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-amber-500 rounded-bl-2xl"></div>
                                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-amber-500 rounded-br-2xl"></div>
                                    </div>
                                </div>
                                <p
                                    className={`mt-6 text-center text-sm sm:text-base font-medium ${
                                        darkMode
                                            ? "text-gray-300"
                                            : "text-gray-700"
                                    }`}
                                >
                                    Scan untuk transfer langsung
                                </p>
                            </div>

                            {/* Right Side - Apps */}
                            <div className="flex flex-col justify-center">
                                {/* Bank Apps */}
                                <div className="mb-8">
                                    <h3
                                        className={`text-lg sm:text-xl font-bold mb-6 flex items-center gap-2 ${
                                            darkMode
                                                ? "text-white"
                                                : "text-gray-900"
                                        }`}
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                                            <svg
                                                className="w-5 h-5 text-white"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                                                />
                                            </svg>
                                        </div>
                                        Aplikasi Bank
                                    </h3>
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
                                        {/* BCA Mobile */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-blue-50 hover:bg-blue-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-md">
                                                <span className="text-lg font-bold text-white">
                                                    BCA
                                                </span>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                BCA Mobile
                                            </p>
                                        </div>

                                        {/* CIMB Niaga */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-red-50 hover:bg-red-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-md">
                                                <span className="text-[10px] font-bold text-white text-center leading-tight">
                                                    CIMB
                                                    <br />
                                                    NIAGA
                                                </span>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                CIMB Niaga
                                            </p>
                                        </div>

                                        {/* Maybank */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-yellow-50 hover:bg-yellow-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center shadow-md">
                                                <span className="text-lg font-bold text-white">
                                                    M
                                                </span>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                Maybank
                                            </p>
                                        </div>

                                        {/* Bank Mega */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-orange-50 hover:bg-orange-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-md">
                                                <span className="text-lg font-bold text-white">
                                                    M
                                                </span>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                Bank Mega
                                            </p>
                                        </div>

                                        {/* Danamon */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-orange-50 hover:bg-orange-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center shadow-md">
                                                <span className="text-xs font-bold text-white">
                                                    DNA
                                                </span>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                Danamon
                                            </p>
                                        </div>

                                        {/* Bank Sinarmas */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-red-50 hover:bg-red-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center shadow-md">
                                                <span className="text-[9px] font-bold text-white text-center leading-tight">
                                                    Bank
                                                    <br />
                                                    Sinarmas
                                                </span>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                Sinarmas
                                            </p>
                                        </div>

                                        {/* Permata Bank */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-green-50 hover:bg-green-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center shadow-md">
                                                <span className="text-[9px] font-bold text-white text-center leading-tight">
                                                    Permata
                                                    <br />
                                                    Bank
                                                </span>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                Permata
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* E-Wallet Apps */}
                                <div>
                                    <h3
                                        className={`text-lg sm:text-xl font-bold mb-6 flex items-center gap-2 ${
                                            darkMode
                                                ? "text-white"
                                                : "text-gray-900"
                                        }`}
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                                            <svg
                                                className="w-5 h-5 text-white"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                                                />
                                            </svg>
                                        </div>
                                        E-Wallet & Payment
                                    </h3>
                                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4">
                                        {/* OVO */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-purple-50 hover:bg-purple-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center shadow-md">
                                                <svg
                                                    className="w-8 h-8"
                                                    viewBox="0 0 24 24"
                                                    fill="white"
                                                >
                                                    <circle
                                                        cx="8"
                                                        cy="12"
                                                        r="3"
                                                    />
                                                    <circle
                                                        cx="16"
                                                        cy="12"
                                                        r="3"
                                                    />
                                                    <path d="M8 9c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm8 0c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                                                </svg>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                OVO
                                            </p>
                                        </div>

                                        {/* ShopeePay */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-orange-50 hover:bg-orange-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-md">
                                                <svg
                                                    className="w-7 h-7"
                                                    viewBox="0 0 24 24"
                                                    fill="white"
                                                >
                                                    <path d="M21 7h-3V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v3H3c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM8 4h8v3H8V4zm13 16H3V9h18v11z" />
                                                    <circle
                                                        cx="12"
                                                        cy="15"
                                                        r="2"
                                                    />
                                                </svg>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                ShopeePay
                                            </p>
                                        </div>

                                        {/* DANA */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-blue-50 hover:bg-blue-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-md">
                                                <svg
                                                    className="w-7 h-7"
                                                    viewBox="0 0 24 24"
                                                    fill="white"
                                                >
                                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                                                    <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
                                                </svg>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                DANA
                                            </p>
                                        </div>

                                        {/* GoPay */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-teal-50 hover:bg-teal-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-md">
                                                <svg
                                                    className="w-7 h-7"
                                                    viewBox="0 0 24 24"
                                                    fill="white"
                                                >
                                                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 18c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" />
                                                    <circle
                                                        cx="12"
                                                        cy="14"
                                                        r="3"
                                                    />
                                                </svg>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                GoPay
                                            </p>
                                        </div>

                                        {/* LinkAja */}
                                        <div
                                            className={`p-3 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                                                darkMode
                                                    ? "bg-gray-800 hover:bg-gray-700"
                                                    : "bg-red-50 hover:bg-red-100"
                                            }`}
                                        >
                                            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-md">
                                                <span className="text-[9px] font-bold text-white text-center leading-tight">
                                                    Link
                                                    <br />
                                                    Aja
                                                </span>
                                            </div>
                                            <p
                                                className={`text-xs font-semibold ${
                                                    darkMode
                                                        ? "text-gray-200"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                LinkAja
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Note Section */}
                <div
                    className={`transition-all duration-700 delay-300 ${
                        isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                    }`}
                >
                    <div
                        className={`rounded-2xl p-6 sm:p-8 border-l-4 border-amber-500 max-w-5xl mx-auto ${
                            darkMode
                                ? "bg-gray-800/50"
                                : "bg-amber-50 border border-amber-200"
                        }`}
                    >
                        <div className="flex items-start gap-4">
                            <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                                    darkMode
                                        ? "bg-amber-500/20"
                                        : "bg-amber-100"
                                }`}
                            >
                                <svg
                                    className={`w-6 h-6 ${darkMode ? "text-amber-400" : "text-amber-600"}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h3
                                    className={`text-lg font-bold mb-2 ${
                                        darkMode
                                            ? "text-white"
                                            : "text-gray-900"
                                    }`}
                                >
                                    Catatan Penting
                                </h3>
                                <p
                                    className={`text-sm sm:text-base leading-relaxed ${
                                        darkMode
                                            ? "text-gray-300"
                                            : "text-gray-700"
                                    }`}
                                >
                                    Mohon konfirmasi donasi Anda melalui
                                    WhatsApp atau email sekretariat untuk
                                    memudahkan pencatatan dan administrasi
                                    gereja. Tuhan memberkati kemurahan hati
                                    Anda.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
