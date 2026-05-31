import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { buildAtestasiPdf } from "@/Helper/atestasiPdf";
import AtestasiModal from "@/Components/LandingPage/AtestasiModal";

const churchInfo = {
    name: "Gereja Kristen Indonesia (GKI) Martadireja",
    address:
        "Jl. Martadireja 1 No.784, Kejawar, Arcawinangun, Kec. Purwokerto Tim., Kabupaten Banyumas, Jawa Tengah 53312",
    phone: "(0281) 637980",
};

const blankAtestasiForm = {
    nomorSurat: "",
    lampiran: "-",
    perihal: "Surat Attestasi (Pindah Keanggotaan Gereja)",
    kepada: "Ketua MPH Jemaat",
    tujuanGereja: "",
    tujuanAlamat: "",
    tujuanKota: "",
    tempatTerbit: "Purwokerto",
    tanggalTerbit: "",
    tanggalPermohonan: "",
    anggota: [],
    keteranganTambahan: "",
    ketuaNama: "",
    pendetaNama: "",
};

const steps = [
    {
        number: "01",
        icon: "ri-file-add-line",
        title: "Ajukan",
        description:
            "Klik tombol 'Ajukan Sekarang' di halaman ini, lalu isi formulir pengajuan surat atestasi.",
    },
    {
        number: "02",
        icon: "ri-shield-check-line",
        title: "Verifikasi",
        description:
            "Admin gereja memverifikasi data dan kelengkapan dokumen Anda.",
    },
    {
        number: "03",
        icon: "ri-quill-pen-line",
        title: "Proses Surat",
        description:
            "Surat atestasi diproses dan ditandatangani oleh Pendeta dan Ketua Majelis.",
    },
    {
        number: "04",
        icon: "ri-download-2-line",
        title: "Terima Surat",
        description:
            "Surat siap diunduh atau diambil langsung di sekretariat gereja.",
    },
];

const requirements = [
    "Terdaftar sebagai anggota GKI Martadireja",
    "Memiliki nomor WhatsApp aktif untuk konfirmasi",
    "Menyertakan nama gereja tujuan yang jelas",
    "Mengisi alasan kepindahan",
];

const faqs = [
    {
        q: "Berapa lama proses pembuatan surat atestasi?",
        a: "Proses biasanya memakan waktu 3–7 hari kerja setelah pengajuan diverifikasi oleh admin.",
    },
    {
        q: "Apakah surat bisa diambil langsung?",
        a: "Ya, surat bisa diambil di sekretariat gereja atau diunduh dalam format PDF melalui sistem.",
    },
    {
        q: "Bisakah mengajukan untuk seluruh keluarga sekaligus?",
        a: "Ya, dalam satu pengajuan Anda bisa menambahkan beberapa anggota keluarga yang ikut pindah.",
    },
];

// Formulir di-generate dari helper PDF
const handleDownloadFormulir = async () => {
    const doc = await buildAtestasiPdf({
        formData: blankAtestasiForm,
        churchInfo,
        logoUrl: null,
    });
    doc.save("Formulir-Atestasi-GKI-Martadireja.pdf");
};

export default function AtestasiContent({ darkMode, auth }) {
    const { appearance } = usePage().props;
    const [showModal, setShowModal] = useState(false);
    const ctaHref =
        auth?.user?.role === "member" ? "/member/services" : "/login";
    const accentColor = "#1d4ed8";
    const accentLight = darkMode ? "rgba(29,78,216,0.18)" : "#dbeafe";
    const accentLighter = darkMode ? "rgba(29,78,216,0.10)" : "#eff6ff";

    // Use dynamic steps if available
    let displaySteps = steps;
    try {
        if (appearance?.["appearance.atestasi_steps"]) {
            displaySteps = JSON.parse(appearance["appearance.atestasi_steps"]);
        }
    } catch (e) {
        console.error("Failed to parse atestasi steps", e);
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
                                Apa itu Surat Atestasi?
                            </h2>
                            <div className="mb-4" style={{ width: 56, height: 3, backgroundColor: accentColor, borderRadius: 2 }} />
                            <p className="mb-3 lh-lg" style={{ color: darkMode ? '#f1f5f9' : '#4b5563' }}>
                                Surat Atestasi adalah surat resmi yang dikeluarkan oleh gereja asal
                                sebagai bukti keanggotaan seseorang, yang diperlukan ketika anggota
                                jemaat berpindah domisili dan ingin bergabung dengan gereja lain.
                            </p>
                            <p className="mb-0 lh-lg" style={{ color: darkMode ? '#f1f5f9' : '#4b5563' }}>
                                Surat ini memuat data pribadi, riwayat baptis, dan keterangan
                                keanggotaan yang dibutuhkan oleh gereja tujuan untuk menerima
                                anggota baru secara resmi.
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
                                        Persyaratan Pengajuan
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

            {/* ── Section 2: Alur Pengajuan ── */}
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
                            Alur Pengajuan
                        </p>
                        <h2 className="gki-serif display-6 fw-bold mb-0" style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                            Cara Mengajukan Surat Atestasi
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
                                                        ? "rgba(29,78,216,0.22)"
                                                        : "#bfdbfe",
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
                                                    Formulir Permohonan Atestasi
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
                                        Formulir dalam format PDF. Bawa saat menghadiri sesi pertama.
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
                                        <i className="ri-file-transfer-line" />
                                    </div>
                                    <h3 className="gki-serif fw-bold mb-3" style={{ color: darkMode ? '#f1f5f9' : '#1f2937' }}>
                                        Siap Mengajukan?
                                    </h3>
                                    <p className="mb-4 lh-lg" style={{ color: darkMode ? '#cbd5e1' : '#6b7280' }}>
                                        Isi formulir pengajuan surat atestasi langsung di sini tanpa perlu login.
                                    </p>
                                    <button
                                        onClick={() => setShowModal(true)}
                                        className="btn btn-lg px-5 py-3 rounded-pill fw-semibold text-white shadow-sm"
                                        style={{ backgroundColor: accentColor, border: "none", minWidth: 220 }}
                                        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#1e40af")}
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

            {/* Modal Pengajuan Atestasi */}
        </div>
    );
}
