import { useState, useEffect } from "react";
import { router } from "@inertiajs/react";
import { buildKatekisasiPdf } from "@/Helper/katekisasiPdf";
import { formatDateForInput } from "@/utils/dateFormatter";

const churchInfo = {
    name: "Gereja Kristen Indonesia (GKI) Martadireja",
    address:
        "Jl. Martadireja 1 No.784, Kejawar, Arcawinangun, Kec. Purwokerto Tim., Kabupaten Banyumas, Jawa Tengah 53312",
    phone: "(0281) 637980",
};

const WA_NUMBER = "6281335419743"; // Nomor WhatsApp admin

const buildInitialForm = (user, profile) => ({
    namaLengkap:       user?.full_name        || "",
    tempatLahir:       profile?.birth_place   || "",
    tanggalLahir:      profile?.birth_date    || "",
    tempatBaptis:      profile?.baptism_place || "",
    tanggalBaptis:     profile?.baptism_date  || "",
    alamat:            profile?.address       || "",
    telepon:           user?.whatsapp_number  || "",
    ayahNama:          profile?.father_name   || "",
    ayahAnggotaGereja: "",
    ibuNama:           profile?.mother_name   || "",
    ibuAnggotaGereja:  "",
    alamatOrangtua:    "",
    tempatPermohonan:  "Purwokerto",
    tanggalPermohonan: "",
    pemohonNama:       user?.full_name        || "",
});

export default function KatekisasiModal({ show, onClose, auth, darkMode }) {
    const user    = auth?.user;
    const profile = user?.profile || null;

    const [step, setStep]         = useState("form"); // "form" | "success"
    const [formData, setFormData] = useState(() => buildInitialForm(user, profile));
    const [loading, setLoading]   = useState(false);
    const [error, setError]       = useState(null);
    const [result, setResult]     = useState(null); // { katekisasi_number, form_data }
    const [pdfDownloaded, setPdfDownloaded] = useState(false); // Track apakah PDF sudah di-download

    // Reset saat modal dibuka
    useEffect(() => {
        if (show) {
            setStep("form");
            setFormData(buildInitialForm(user, profile));
            setError(null);
            setResult(null);
            setPdfDownloaded(false);
        }
    }, [show]);

    // Lock scroll saat modal terbuka
    useEffect(() => {
        document.body.style.overflow = show ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [show]);

    if (!show) return null;

    const handleChange = (field, value) =>
        setFormData((prev) => ({ ...prev, [field]: value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // Validasi field wajib
        if (!formData.namaLengkap.trim()) {
            setError("Nama Lengkap wajib diisi.");
            setLoading(false);
            return;
        }

        // Tidak perlu koneksi DB, langsung ke success dengan data form
        try {
            // Simulasi nomor pengajuan (bisa diganti dengan logic lain jika perlu)
            const katekisasiNumber = `KAT-${Date.now()}`;
            
            setResult({
                katekisasi_number: katekisasiNumber,
                form_data: formData
            });
            setStep("success");
        } catch {
            setError("Terjadi kesalahan. Coba lagi.");
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadPdf = async () => {
        const fd = result?.form_data || formData;
        const doc = await buildKatekisasiPdf({ formData: fd, churchInfo, logoUrl: null });
        doc.save(`${result?.katekisasi_number || "formulir-katekisasi"}.pdf`);
        setPdfDownloaded(true); // Enable tombol kirim ke admin
    };

    const handleWhatsApp = () => {
        const msg = encodeURIComponent(
            `Halo GKI Martadireja, saya ${formData.namaLengkap} telah mengajukan pendaftaran Katekisasi dengan nomor *${result?.katekisasi_number}*. Mohon konfirmasinya. Terima kasih.`
        );
        window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, "_blank");
    };

    const bg   = darkMode ? "rgb(15, 23, 42)" : "#ffffff";
    const text = darkMode ? "rgb(241, 245, 249)" : "rgb(15, 23, 42)";
    const muted = darkMode ? "rgb(148, 163, 184)" : "rgb(75, 85, 99)";
    const accent = "#d97706";
    const inputBg = darkMode ? "rgb(30, 41, 59)" : "rgb(249, 250, 251)";
    const inputBorder = darkMode ? "rgb(51, 65, 85)" : "rgb(209, 213, 219)";
    const labelColor = darkMode ? "#cbd5e1" : "#1e293b";
    const cardBg = darkMode ? "rgb(30, 41, 59)" : "#ffffff";

    return (
        <>
            {/* Backdrop */}
            <div
                onClick={onClose}
                style={{
                    position: "fixed", inset: 0, zIndex: 1050,
                    backgroundColor: "rgba(0,0,0,0.55)",
                    backdropFilter: "blur(3px)",
                }}
            />

            {/* Modal */}
            <div
                style={{
                    position: "fixed", inset: 0, zIndex: 1055,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: "1rem",
                    overflowY: "auto",
                }}
            >
                <div
                    style={{
                        background: bg, color: text,
                        borderRadius: 20, width: "100%", maxWidth: 680,
                        maxHeight: "90vh", overflowY: "auto",
                        boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
                        position: "relative",
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div
                        style={{
                            padding: "1.25rem 1.5rem",
                            borderBottom: `1px solid ${darkMode ? "#334155" : "#e5e7eb"}`,
                            display: "flex", alignItems: "center", justifyContent: "space-between",
                            position: "sticky", top: 0, background: bg, zIndex: 1, borderRadius: "20px 20px 0 0",
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{
                                width: 40, height: 40, borderRadius: "50%",
                                backgroundColor: darkMode ? "rgba(217,119,6,0.2)" : "#fef3c7",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                color: accent, fontSize: 20,
                            }}>
                                <i className="ri-book-open-line" />
                            </div>
                            <div>
                                <h5 style={{ margin: 0, fontWeight: 700, fontSize: "1rem", color: text }}>
                                    Pendaftaran Katekisasi
                                </h5>
                                <p style={{ margin: 0, fontSize: "0.78rem", color: muted }}>
                                    GKI Martadireja
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            style={{
                                background: "none", border: "none", cursor: "pointer",
                                color: muted, fontSize: 22, lineHeight: 1, padding: 4,
                            }}
                        >
                            <i className="ri-close-line" />
                        </button>
                    </div>

                    {/* Body */}
                    <div style={{ padding: "1.5rem" }}>

                        {/* ── STEP: FORM ── */}
                        {step === "form" && (
                            <form onSubmit={handleSubmit}>
                                {error && (
                                    <div style={{
                                        background: "#fee2e2", color: "#b91c1c",
                                        borderRadius: 10, padding: "0.75rem 1rem",
                                        marginBottom: "1rem", fontSize: "0.85rem",
                                    }}>
                                        <i className="ri-error-warning-line me-2" />{error}
                                    </div>
                                )}

                                <div className="row g-3">
                                    {/* Nama Lengkap */}
                                    <div className="col-12">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Nama Lengkap <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={formData.namaLengkap}
                                            onChange={(e) => handleChange("namaLengkap", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>

                                    {/* Tempat & Tanggal Lahir */}
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Tempat Lahir <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            value={formData.tempatLahir}
                                            onChange={(e) => handleChange("tempatLahir", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Tanggal Lahir <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="date" className="form-control"
                                            value={formatDateForInput(formData.tanggalLahir)}
                                            onChange={(e) => handleChange("tanggalLahir", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>

                                    {/* Tempat & Tanggal Baptis */}
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Tempat Baptis <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            value={formData.tempatBaptis}
                                            onChange={(e) => handleChange("tempatBaptis", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Tanggal Baptis <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="date" className="form-control"
                                            value={formatDateForInput(formData.tanggalBaptis)}
                                            onChange={(e) => handleChange("tanggalBaptis", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>

                                    {/* Alamat & Telepon */}
                                    <div className="col-md-8">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Alamat Jelas <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            value={formData.alamat}
                                            onChange={(e) => handleChange("alamat", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            No. Telp / HP <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            value={formData.telepon}
                                            onChange={(e) => handleChange("telepon", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>

                                    {/* Orang Tua */}
                                    <div className="col-12">
                                        <hr style={{ borderColor: darkMode ? "#334155" : "#e5e7eb", margin: "0.25rem 0" }} />
                                        <p className="small fw-semibold mb-2 mt-2" style={{ color: muted }}>Data Orang Tua</p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Nama Ayah <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            value={formData.ayahNama}
                                            onChange={(e) => handleChange("ayahNama", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Anggota Gereja (Ayah) <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            value={formData.ayahAnggotaGereja}
                                            onChange={(e) => handleChange("ayahAnggotaGereja", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Nama Ibu <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            value={formData.ibuNama}
                                            onChange={(e) => handleChange("ibuNama", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Anggota Gereja (Ibu) <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            value={formData.ibuAnggotaGereja}
                                            onChange={(e) => handleChange("ibuAnggotaGereja", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Alamat Orang Tua <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            value={formData.alamatOrangtua}
                                            onChange={(e) => handleChange("alamatOrangtua", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>

                                    {/* Tanggal Permohonan */}
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Tanggal Permohonan <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="date" className="form-control"
                                            value={formatDateForInput(formData.tanggalPermohonan)}
                                            onChange={(e) => handleChange("tanggalPermohonan", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Nama Pemohon (ttd) <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            value={formData.pemohonNama}
                                            onChange={(e) => handleChange("pemohonNama", e.target.value)}
                                            required
                                            style={{ background: inputBg, color: text, borderColor: inputBorder }}
                                        />
                                    </div>
                                </div>

                                {/* Footer */}
                                <div style={{
                                    marginTop: "1.5rem", paddingTop: "1rem",
                                    borderTop: `1px solid ${darkMode ? "#334155" : "#e5e7eb"}`,
                                    display: "flex", gap: 12, justifyContent: "flex-end",
                                }}>
                                    <button type="button" onClick={onClose}
                                        className="btn btn-outline-secondary rounded-pill px-4"
                                        style={{ fontSize: "0.9rem" }}
                                    >
                                        Batal
                                    </button>
                                    <button type="submit" disabled={loading}
                                        className="btn rounded-pill px-5 fw-semibold text-white"
                                        style={{ backgroundColor: accent, border: "none", fontSize: "0.9rem" }}
                                    >
                                        {loading ? (
                                            <><span className="spinner-border spinner-border-sm me-2" />Menyimpan...</>
                                        ) : (
                                            <><i className="ri-send-plane-line me-2" />Kirim Pengajuan</>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* ── STEP: SUCCESS ── */}
                        {step === "success" && (
                            <div className="text-center py-3">
                                <div style={{
                                    width: 80, height: 80, borderRadius: "50%",
                                    backgroundColor: darkMode ? "rgba(217,119,6,0.15)" : "#fef3c7",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    margin: "0 auto 1.25rem",
                                    fontSize: 36, color: accent,
                                }}>
                                    <i className="ri-checkbox-circle-line" />
                                </div>
                                <h4 style={{ fontWeight: 700, color: text, marginBottom: "0.5rem" }}>
                                    Selamat Permohonan Katekisasi Berhasil Dibuat!
                                </h4>
                                <p style={{ color: muted, marginBottom: "0.25rem", fontSize: "0.9rem" }}>
                                    Nomor pengajuan Anda:
                                </p>
                                <p style={{
                                    fontWeight: 700, fontSize: "1.1rem", color: accent,
                                    background: darkMode ? "rgba(217,119,6,0.1)" : "#fef3c7",
                                    borderRadius: 8, padding: "0.4rem 1rem", display: "inline-block",
                                    marginBottom: "1rem",
                                }}>
                                    {result?.katekisasi_number}
                                </p>
                                <p style={{ color: muted, fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                                    Silakan download PDF terlebih dahulu, kemudian kirim ke admin untuk verifikasi.
                                </p>
                                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                                    <button
                                        onClick={handleDownloadPdf}
                                        className="btn rounded-pill px-4 fw-semibold text-white"
                                        style={{ backgroundColor: accent, border: "none" }}
                                    >
                                        <i className="ri-download-2-line me-2" />1. Download PDF
                                    </button>
                                    <button
                                        onClick={handleWhatsApp}
                                        disabled={!pdfDownloaded}
                                        className="btn rounded-pill px-4 fw-semibold text-white"
                                        style={{ 
                                            backgroundColor: pdfDownloaded ? "#25d366" : "#94a3b8", 
                                            border: "none",
                                            cursor: pdfDownloaded ? "pointer" : "not-allowed",
                                            opacity: pdfDownloaded ? 1 : 0.6
                                        }}
                                        title={!pdfDownloaded ? "Download PDF terlebih dahulu" : ""}
                                    >
                                        <i className="ri-whatsapp-line me-2" />2. Kirim ke Admin
                                    </button>
                                </div>
                                {!pdfDownloaded && (
                                    <p style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: "0.75rem", marginBottom: 0 }}>
                                        <i className="ri-information-line me-1" />
                                        Tombol "Kirim ke Admin" akan aktif setelah Anda download PDF
                                    </p>
                                )}
                                <button
                                    onClick={onClose}
                                    className="btn btn-link mt-3"
                                    style={{ color: muted, fontSize: "0.85rem" }}
                                >
                                    Tutup
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
