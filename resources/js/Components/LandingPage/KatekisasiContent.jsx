import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { buildKatekisasiPdf } from "@/Helper/katekisasiPdf";
import KatekisasiModal from "@/Components/LandingPage/KatekisasiModal";

const churchInfo = {
    name: "Gereja Kristen Indonesia (GKI) Martadireja",
    address:
        "Jl. Martadireja 1 No.784, Kejawar, Arcawinangun, Kec. Purwokerto Tim., Kabupaten Banyumas, Jawa Tengah 53312",
    phone: "(0281) 637980",
};

const blankKatekisasiForm = {
    namaLengkap: "",
    tempatLahir: "",
    tanggalLahir: "",
    tempatBaptis: "",
    tanggalBaptis: "",
    alamat: "",
    telepon: "",
    ayahNama: "",
    ayahAnggotaGereja: "",
    ibuNama: "",
    ibuAnggotaGereja: "",
    alamatOrangtua: "",
    tempatPermohonan: "Purwokerto",
    tanggalPermohonan: "",
    pemohonNama: "",
};

const steps = [
    {
        number: "01",
        icon: "ri-user-add-line",
        title: "Daftar",
        description:
            "Klik tombol 'Ajukan Sekarang' di halaman ini, lalu isi formulir pendaftaran katekisasi.",
    },
    {
        number: "02",
        icon: "ri-shield-check-line",
        title: "Verifikasi Admin",
        description:
            "Pengajuan Anda ditinjau oleh admin gereja. Anda akan dihubungi via WhatsApp untuk konfirmasi jadwal.",
    },
    {
        number: "03",
        icon: "ri-book-open-line",
        title: "Ikuti Kelas",
        description:
            "Hadiri kelas katekisasi sesuai jadwal yang telah ditentukan bersama pembimbing rohani.",
    },
    {
        number: "04",
        icon: "ri-award-line",
        title: "Pengakuan Sidi",
        description:
            "Setelah menyelesaikan seluruh kelas, Anda mengikuti ibadah pengakuan sidi secara resmi.",
    },
];

const requirements = [
    "Sudah dibaptis (baptis anak atau dewasa)",
    "Berusia minimal 14 tahun",
    "Bersedia mengikuti seluruh sesi kelas",
    "Memiliki nomor WhatsApp aktif untuk konfirmasi",
];

const faqs = [
    {
        q: "Berapa lama kelas katekisasi berlangsung?",
        a: "Kelas katekisasi biasanya berlangsung selama 3–6 bulan, tergantung jadwal yang ditetapkan gereja.",
    },
    {
        q: "Apakah kelas diadakan setiap minggu?",
        a: "Ya, kelas umumnya diadakan setiap minggu pada hari dan jam yang disepakati bersama peserta.",
    },
    {
        q: "Apakah ada biaya pendaftaran?",
        a: "Tidak ada biaya pendaftaran. Katekisasi adalah pelayanan gereja yang diberikan secara gratis.",
    },
];

// Formulir yang bisa diunduh — di-generate dari helper PDF
const handleDownloadFormulir = async () => {
    const doc = await buildKatekisasiPdf({
        formData: blankKatekisasiForm,
        churchInfo,
        logoUrl: null,
    });
    doc.save("Formulir-Katekisasi-GKI-Martadireja.pdf");
};

export default function KatekisasiContent({ darkMode, auth }) {
    const { appearance } = usePage().props;
    const [showModal, setShowModal] = useState(false);
    const ctaHref = auth?.user?.role === "member" ? null : "/login";
    const accentColor = "#d97706";
    const accentLight = darkMode ? "rgba(217,119,6,0.18)" : "#fef3c7";
    const accentLighter = darkMode ? "rgba(217,119,6,0.10)" : "#fffbeb";

    // Use dynamic steps if available
    let displaySteps = steps;
    try {
        if (appearance?.["appearance.katekisasi_steps"]) {
            displaySteps = JSON.parse(appearance["appearance.katekisasi_steps"]);
        }
    } catch (e) {
        console.error("Failed to parse katekisasi steps", e);
    }

    return (
        <div className={darkMode ? "bg-slate-900" : "bg-light"}>
            {/* ── Section 1: Penjelasan + Persyaratan ── */}
            <section
                className={`py-5 ${darkMode ? "bg-slate-900" : "bg-light"}`}
            >
                <div className="container py-4 py-lg-5">
                    <div className="row g-4 g-lg-5 align-items-center">
                        {/* Kiri: Penjelasan */}
                        <div className="col-lg-6">
                            <p
                                className="text-uppercase fw-semibold small mb-2"
                                style={{
                                    color: accentColor,
                                    letterSpacing: "0.1em",
                                }}
                            >
                                Tentang Informasi
                            </p>
                            <h2 className={`gki-serif display-6 fw-bold mb-3`} style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                                Apa itu Katekisasi?
                            </h2>
                            <div className="mb-4" style={{ width: 56, height: 3, backgroundColor: accentColor, borderRadius: 2 }} />
                            <p className="mb-3 lh-lg" style={{ color: darkMode ? '#f1f5f9' : '#4b5563' }}>
                                Katekisasi adalah program pembinaan iman yang diberikan kepada anggota
                                jemaat yang ingin mengikrarkan pengakuan iman secara resmi melalui
                                ibadah Sidi. Program ini mencakup pengajaran dasar-dasar iman Kristen,
                                doktrin gereja, dan kehidupan bergereja.
                            </p>
                            <p className="mb-0 lh-lg" style={{ color: darkMode ? '#f1f5f9' : '#4b5563' }}>
                                Melalui katekisasi, peserta dipersiapkan untuk menjadi anggota gereja
                                yang dewasa secara iman, aktif dalam persekutuan, dan siap melayani
                                sesama.
                            </p>
                        </div>

                        {/* Kanan: Persyaratan */}
                        <div className="col-lg-6">
                            <div
                                className="card border-0 shadow-sm h-100"
                                style={{ 
                                    borderRadius: 20, 
                                    borderTop: `4px solid ${accentColor}`,
                                    backgroundColor: darkMode ? '#1e293b' : '#ffffff'
                                }}
                            >
                                <div className="card-body p-4 p-lg-5">
                                    <h5 className="fw-bold mb-4" style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                                        <i className="ri-checkbox-circle-line me-2" style={{ color: accentColor }} />
                                        Persyaratan Peserta
                                    </h5>
                                    <div className="d-flex flex-column gap-3">
                                        {requirements.map((req, i) => (
                                            <div
                                                key={i}
                                                className="d-flex align-items-start gap-3"
                                            >
                                                <div
                                                    className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 mt-1"
                                                    style={{
                                                        width: 28,
                                                        height: 28,
                                                        backgroundColor:
                                                            accentLight,
                                                        color: accentColor,
                                                    }}
                                                >
                                                    <i
                                                        className="ri-check-line"
                                                        style={{ fontSize: 13 }}
                                                    />
                                                </div>
                                                <p className="mb-0 small lh-base" style={{ color: darkMode ? '#f1f5f9' : '#4b5563' }}>
                                                    {req}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Section 2: Alur Pendaftaran ── */}
            <section
                className={`py-5 ${darkMode ? "bg-slate-800" : "bg-white"}`}
            >
                <div className="container py-4 py-lg-5">
                    <div className="text-center mb-5">
                        <p
                            className="text-uppercase fw-semibold small mb-2"
                            style={{
                                color: accentColor,
                                letterSpacing: "0.1em",
                            }}
                        >
                            Alur Pendaftaran
                        </p>
                        <h2 className="gki-serif display-6 fw-bold mb-0" style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                            Cara Mendaftar Katekisasi
                        </h2>
                        <div className="d-flex justify-content-center mt-2">
                            <div
                                style={{
                                    width: 56,
                                    height: 3,
                                    backgroundColor: accentColor,
                                    borderRadius: 2,
                                }}
                            />
                        </div>
                    </div>

                    <div className="row g-4">
                        {displaySteps.map((step, i) => (
                            <div key={i} className="col-sm-6 col-lg-3">
                                <div
                                    className="card border-0 shadow-sm h-100"
                                    style={{ 
                                        borderRadius: 20,
                                        backgroundColor: darkMode ? '#0f172a' : '#f9fafb'
                                    }}
                                >
                                    <div className="card-body p-4">
                                        <div className="d-flex align-items-center gap-3 mb-3">
                                            <span
                                                className="fw-black lh-1"
                                                style={{
                                                    fontSize: "2.4rem",
                                                    color: darkMode
                                                        ? "rgba(217,119,6,0.22)"
                                                        : "#fde68a",
                                                }}
                                            >
                                                {step.number}
                                            </span>
                                            <div
                                                className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                                                style={{
                                                    width: 44,
                                                    height: 44,
                                                    backgroundColor:
                                                        accentLight,
                                                    color: accentColor,
                                                    fontSize: 20,
                                                }}
                                            >
                                                <i className={step.icon} />
                                            </div>
                                        </div>
                                        <h6 className="fw-bold mb-2" style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                                            {step.title}
                                        </h6>
                                        <p className="small mb-0 lh-base" style={{ color: darkMode ? '#cbd5e1' : '#6b7280' }}>
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Section 3: FAQ ── */}
            <section
                className={`py-5 ${darkMode ? "bg-slate-900" : "bg-light"}`}
            >
                <div className="container py-4 py-lg-5">
                    <div className="text-center mb-5">
                        <h2 className="gki-serif display-6 fw-bold mb-0" style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                            Pertanyaan Umum
                        </h2>
                        <div className="d-flex justify-content-center mt-2">
                            <div
                                style={{
                                    width: 56,
                                    height: 3,
                                    backgroundColor: accentColor,
                                    borderRadius: 2,
                                }}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="d-flex flex-column gap-3">
                                {faqs.map((faq, i) => (
                                    <div
                                        key={i}
                                        className="card border-0 shadow-sm"
                                        style={{ 
                                            borderRadius: 16,
                                            backgroundColor: darkMode ? '#1e293b' : '#ffffff'
                                        }}
                                    >
                                        <div className="card-body p-4">
                                            <div className="d-flex gap-3">
                                                <div
                                                    className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 mt-1"
                                                    style={{
                                                        width: 32,
                                                        height: 32,
                                                        backgroundColor:
                                                            accentLight,
                                                        color: accentColor,
                                                        fontSize: 13,
                                                        fontWeight: 700,
                                                    }}
                                                >
                                                    Q
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-2" style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                                                        {faq.q}
                                                    </h6>
                                                    <p className="small mb-0 lh-base" style={{ color: darkMode ? '#cbd5e1' : '#4b5563' }}>
                                                        {faq.a}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Section 4: Download Formulir + CTA ── */}
            <section className={`py-5 ${darkMode ? "bg-slate-800" : "bg-white"}`}>
                <div className="container py-4 py-lg-5">
                    <div className="row g-4 g-lg-5 align-items-stretch">

                        {/* Kiri: Download Formulir */}
                        <div className="col-lg-6">
                            <div
                                className="card border-0 shadow-sm h-100"
                                style={{ 
                                    borderRadius: 20,
                                    backgroundColor: darkMode ? '#0f172a' : '#f9fafb'
                                }}
                            >
                                <div className="card-body p-4 p-lg-5">
                                    <div className="d-flex align-items-center gap-3 mb-4">
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                                            style={{ width: 52, height: 52, backgroundColor: accentLight, color: accentColor, fontSize: 24 }}
                                        >
                                            <i className="ri-download-2-line" />
                                        </div>
                                        <div>
                                            <h5 className="fw-bold mb-0" style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                                                Unduh Formulir
                                            </h5>
                                            <p className="small mb-0" style={{ color: darkMode ? '#cbd5e1' : '#6b7280' }}>
                                                Formulir resmi GKI Martadireja
                                            </p>
                                        </div>
                                    </div>

                                    <div className="d-flex flex-column gap-3">
                                        {/* Tombol download formulir kosong */}
                                        <button
                                            type="button"
                                            onClick={handleDownloadFormulir}
                                            className="d-flex align-items-center gap-3 p-3 rounded-3 text-decoration-none border-0 w-100 text-start"
                                            style={{
                                                border: `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "#e5e7eb"}`,
                                                transition: "all 0.2s ease",
                                                cursor: "pointer",
                                                backgroundColor: darkMode ? '#1e293b' : '#ffffff'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.borderColor = accentColor;
                                                e.currentTarget.style.backgroundColor = accentLighter;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.borderColor = darkMode ? "rgba(255,255,255,0.08)" : "#e5e7eb";
                                                e.currentTarget.style.backgroundColor = darkMode ? "#1e293b" : "#ffffff";
                                            }}
                                        >
                                            <div
                                                className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                style={{ width: 44, height: 44, backgroundColor: accentLight, color: accentColor, fontSize: 20 }}
                                            >
                                                <i className="ri-file-text-line" />
                                            </div>
                                            <div className="flex-grow-1 min-w-0">
                                                <p className="fw-semibold small mb-0" style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                                                    Formulir Pendaftaran Katekisasi
                                                </p>
                                                <p className="small mb-0"
                                                    style={{ fontSize: "0.8rem", color: darkMode ? '#cbd5e1' : '#6b7280' }}>
                                                    Formulir resmi GKI Martadireja — format PDF
                                                </p>
                                            </div>
                                            <div
                                                className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                                                style={{ width: 32, height: 32, backgroundColor: accentLight, color: accentColor }}
                                            >
                                                <i className="ri-download-line" style={{ fontSize: 14 }} />
                                            </div>
                                        </button>
                                    </div>

                                    <p className="small mt-3 mb-0"
                                        style={{ fontSize: "0.8rem", color: darkMode ? '#cbd5e1' : '#6b7280' }}>
                                        <i className="ri-information-line me-1" />
                                        Formulir dalam format PDF. Cetak dan isi sebelum menghadiri kelas pertama.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Kanan: CTA */}
                        <div className="col-lg-6">
                            <div
                                className="card border-0 shadow-sm h-100 text-center"
                                style={{ 
                                    borderRadius: 20, 
                                    borderTop: `4px solid ${accentColor}`,
                                    backgroundColor: darkMode ? '#0f172a' : '#f9fafb'
                                }}
                            >
                                <div className="card-body p-4 p-lg-5 d-flex flex-column align-items-center justify-content-center">
                                    <div
                                        className="rounded-circle d-flex align-items-center justify-content-center mb-4"
                                        style={{ width: 72, height: 72, backgroundColor: accentLight, color: accentColor, fontSize: 32 }}
                                    >
                                        <i className="ri-book-open-line" />
                                    </div>
                                    <h3 className="gki-serif fw-bold mb-3" style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                                        Siap Mendaftar?
                                    </h3>
                                    <p className="mb-4 lh-lg" style={{ color: darkMode ? '#cbd5e1' : '#6b7280' }}>
                                        Isi formulir pendaftaran katekisasi langsung di sini tanpa perlu login.
                                    </p>
                                    <button
                                        onClick={() => setShowModal(true)}
                                        className="btn btn-lg px-5 py-3 rounded-pill fw-semibold text-white shadow-sm"
                                        style={{ backgroundColor: accentColor, border: "none", minWidth: 220 }}
                                        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#b45309")}
                                        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = accentColor)}
                                    >
                                        <i className="ri-file-add-line me-2" />Ajukan Sekarang
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modal Pengajuan Katekisasi */}
        </div>
    );
}
