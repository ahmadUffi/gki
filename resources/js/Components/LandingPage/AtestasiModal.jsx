import { useState, useEffect } from "react";
import { buildAtestasiPdf } from "@/Helper/atestasiPdf";
import { formatDateForInput } from "@/utils/dateFormatter";

const churchInfo = {
    name: "Gereja Kristen Indonesia (GKI) Martadireja",
    address:
        "Jl. Martadireja 1 No.784, Kejawar, Arcawinangun, Kec. Purwokerto Tim., Kabupaten Banyumas, Jawa Tengah 53312",
    phone: "(0281) 637980",
};

const WA_NUMBER = "6281335419743"; // Nomor WhatsApp admin

const emptyMember = { name: "", birthPlace: "", birthDate: "", gender: "L", relation: "", user_id: null };

const buildInitialForm = (user, profile) => ({
    tujuanGereja:       "",
    tujuanAlamat:       "",
    tujuanKota:         "",
    tempatTerbit:       "Purwokerto",
    tanggalTerbit:      "",
    tanggalPermohonan:  "",
    anggota: user ? [{
        name:       user.full_name        || "",
        birthPlace: profile?.birth_place  || "",
        birthDate:  profile?.birth_date   || "",
        gender:     profile?.gender       || "L",
        relation:   "Kepala Keluarga",
        user_id:    user.id,
    }] : [],
    keteranganTambahan: "",
    ketuaNama:          "",
    pendetaNama:        "",
    // Untuk PDF header
    nomorSurat:  "",
    lampiran:    "-",
    perihal:     "Surat Attestasi (Pindah Keanggotaan Gereja)",
    kepada:      "Ketua MPH Jemaat",
});

export default function AtestasiModal({ show, onClose, auth, darkMode }) {
    const user    = auth?.user;
    const profile = user?.profile || null;

    const [step, setStep]         = useState("form");
    const [formData, setFormData] = useState(() => buildInitialForm(user, profile));
    const [loading, setLoading]   = useState(false);
    const [error, setError]       = useState(null);
    const [result, setResult]     = useState(null);
    const [pdfDownloaded, setPdfDownloaded] = useState(false); // Track apakah PDF sudah di-download

    useEffect(() => {
        if (show) {
            setStep("form");
            setFormData(buildInitialForm(user, profile));
            setError(null);
            setResult(null);
            setPdfDownloaded(false);
        }
    }, [show]);

    useEffect(() => {
        document.body.style.overflow = show ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [show]);

    if (!show) return null;

    const handleChange = (field, value) =>
        setFormData((prev) => ({ ...prev, [field]: value }));

    const handleMemberChange = (index, field, value) =>
        setFormData((prev) => {
            const updated = prev.anggota.map((m, i) => i === index ? { ...m, [field]: value } : m);
            return { ...prev, anggota: updated };
        });

    const addMember = () =>
        setFormData((prev) => ({ ...prev, anggota: [...prev.anggota, { ...emptyMember }] }));

    const removeMember = (index) =>
        setFormData((prev) => ({ ...prev, anggota: prev.anggota.filter((_, i) => i !== index) }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.anggota.length === 0) {
            setError("Minimal harus ada 1 anggota yang pindah.");
            setLoading(false);
            return;
        }
        
        // Validasi field wajib
        if (!formData.tujuanGereja.trim()) {
            setError("Gereja Tujuan wajib diisi.");
            setLoading(false);
            return;
        }
        if (!formData.tujuanKota.trim()) {
            setError("Kota Tujuan wajib diisi.");
            setLoading(false);
            return;
        }
        if (!formData.tujuanAlamat.trim()) {
            setError("Alamat Gereja Tujuan wajib diisi.");
            setLoading(false);
            return;
        }
        if (!formData.tanggalPermohonan) {
            setError("Tanggal Permohonan wajib diisi.");
            setLoading(false);
            return;
        }
        
        // Validasi data anggota
        for (let i = 0; i < formData.anggota.length; i++) {
            const member = formData.anggota[i];
            if (!member.name.trim()) {
                setError(`Nama anggota ke-${i + 1} wajib diisi.`);
                setLoading(false);
                return;
            }
            if (!member.birthPlace.trim()) {
                setError(`Tempat lahir anggota ke-${i + 1} wajib diisi.`);
                setLoading(false);
                return;
            }
            if (!member.birthDate) {
                setError(`Tanggal lahir anggota ke-${i + 1} wajib diisi.`);
                setLoading(false);
                return;
            }
            if (!member.relation.trim()) {
                setError(`Keterangan/Relasi anggota ke-${i + 1} wajib diisi.`);
                setLoading(false);
                return;
            }
        }
        
        setLoading(true);
        setError(null);

        // Tidak perlu koneksi DB, langsung ke success dengan data form
        try {
            // Simulasi nomor pengajuan (bisa diganti dengan logic lain jika perlu)
            const atestasiNumber = `ATS-${Date.now()}`;
            
            setResult({
                atestasi_number: atestasiNumber,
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
        const doc = await buildAtestasiPdf({ formData: fd, churchInfo, logoUrl: null });
        doc.save(`${result?.atestasi_number || "surat-atestasi"}.pdf`);
        setPdfDownloaded(true); // Enable tombol kirim ke admin
    };

    const handleWhatsApp = () => {
        const msg = encodeURIComponent(
            `Halo GKI Martadireja, saya ${user?.full_name} telah mengajukan Surat Atestasi dengan nomor *${result?.atestasi_number}*. Mohon konfirmasinya. Terima kasih.`
        );
        window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, "_blank");
    };

    const bg     = darkMode ? "rgb(15, 23, 42)" : "#ffffff";
    const text   = darkMode ? "rgb(241, 245, 249)" : "rgb(15, 23, 42)";
    const muted  = darkMode ? "rgb(148, 163, 184)" : "rgb(75, 85, 99)";
    const accent = "#1d4ed8";
    const inputBg = darkMode ? "rgb(30, 41, 59)" : "rgb(249, 250, 251)";
    const inputBorder = darkMode ? "rgb(51, 65, 85)" : "rgb(209, 213, 219)";
    const labelColor = darkMode ? "#cbd5e1" : "#1e293b";
    const cardBg = darkMode ? "rgb(30, 41, 59)" : "#ffffff";
    const inputStyle = {
        background: inputBg,
        color: text,
        borderColor: inputBorder,
    };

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
                    padding: "1rem", overflowY: "auto",
                }}
            >
                <div
                    style={{
                        background: bg, color: text,
                        borderRadius: 20, width: "100%", maxWidth: 720,
                        maxHeight: "90vh", overflowY: "auto",
                        boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
                        position: "relative",
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div style={{
                        padding: "1.25rem 1.5rem",
                        borderBottom: `1px solid ${darkMode ? "#334155" : "#e5e7eb"}`,
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        position: "sticky", top: 0, background: bg, zIndex: 1,
                        borderRadius: "20px 20px 0 0",
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{
                                width: 40, height: 40, borderRadius: "50%",
                                backgroundColor: darkMode ? "rgba(29,78,216,0.2)" : "#dbeafe",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                color: accent, fontSize: 20,
                            }}>
                                <i className="ri-file-transfer-line" />
                            </div>
                            <div>
                                <h5 style={{ margin: 0, fontWeight: 700, fontSize: "1rem", color: text }}>
                                    Pengajuan Surat Atestasi
                                </h5>
                                <p style={{ margin: 0, fontSize: "0.78rem", color: muted }}>
                                    GKI Martadireja
                                </p>
                            </div>
                        </div>
                        <button onClick={onClose} style={{
                            background: "none", border: "none", cursor: "pointer",
                            color: muted, fontSize: 22, lineHeight: 1, padding: 4,
                        }}>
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
                                        background: darkMode ? "rgba(239, 68, 68, 0.15)" : "#fee2e2",
                                        color: darkMode ? "#fca5a5" : "#b91c1c",
                                        border: `1px solid ${darkMode ? "rgba(239, 68, 68, 0.3)" : "#fecaca"}`,
                                        borderRadius: 10, padding: "0.75rem 1rem",
                                        marginBottom: "1rem", fontSize: "0.85rem",
                                    }}>
                                        <i className="ri-error-warning-line me-2" />{error}
                                    </div>
                                )}

                                <div className="row g-3">
                                    {/* Tujuan */}
                                    <div className="col-12">
                                        <p className="small fw-semibold mb-1" style={{ color: muted }}>Informasi Gereja Tujuan</p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Gereja Tujuan <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            placeholder="Nama gereja tujuan"
                                            value={formData.tujuanGereja}
                                            onChange={(e) => handleChange("tujuanGereja", e.target.value)}
                                            required style={inputStyle}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Kota Tujuan <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            placeholder="Kota / Kecamatan"
                                            value={formData.tujuanKota}
                                            onChange={(e) => handleChange("tujuanKota", e.target.value)}
                                            required style={inputStyle}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Alamat Gereja Tujuan <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="text" className="form-control"
                                            placeholder="Alamat lengkap gereja tujuan"
                                            value={formData.tujuanAlamat}
                                            onChange={(e) => handleChange("tujuanAlamat", e.target.value)}
                                            required style={inputStyle}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>
                                            Tanggal Permohonan <span style={{ color: "#ef4444" }}>*</span>
                                        </label>
                                        <input type="date" className="form-control"
                                            value={formatDateForInput(formData.tanggalPermohonan)}
                                            onChange={(e) => handleChange("tanggalPermohonan", e.target.value)}
                                            required style={inputStyle}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold small" style={{ color: labelColor }}>Keterangan Tambahan</label>
                                        <input type="text" className="form-control"
                                            placeholder="Opsional"
                                            value={formData.keteranganTambahan}
                                            onChange={(e) => handleChange("keteranganTambahan", e.target.value)}
                                            style={inputStyle}
                                        />
                                    </div>

                                    {/* Tabel Anggota */}
                                    <div className="col-12">
                                        <hr style={{ borderColor: darkMode ? "#334155" : "#e5e7eb", margin: "0.25rem 0" }} />
                                        <div className="d-flex align-items-center justify-content-between mb-2 mt-2">
                                            <p className="small fw-semibold mb-0" style={{ color: muted }}>
                                                Data Jemaat Pindah <span style={{ color: "#ef4444" }}>*</span>
                                            </p>
                                            <button type="button"
                                                onClick={addMember}
                                                className="btn btn-sm rounded-pill fw-semibold"
                                                style={{ backgroundColor: darkMode ? "rgba(29,78,216,0.15)" : "#dbeafe", color: accent, border: "none", fontSize: "0.78rem" }}
                                            >
                                                <i className="ri-add-line me-1" />Tambah Anggota
                                            </button>
                                        </div>

                                        {formData.anggota.length === 0 && (
                                            <p className="small text-center py-3" style={{ color: muted }}>
                                                Belum ada anggota. Klik "Tambah Anggota".
                                            </p>
                                        )}

                                        {formData.anggota.map((member, index) => (
                                            <div key={index}
                                                className="p-3 mb-2 rounded-3"
                                                style={{ background: inputBg, border: `1px solid ${inputBorder}` }}
                                            >
                                                <div className="d-flex justify-content-between align-items-center mb-2">
                                                    <span className="small fw-semibold" style={{ color: accent }}>Anggota {index + 1}</span>
                                                    <button type="button" onClick={() => removeMember(index)}
                                                        className="btn btn-sm"
                                                        style={{ color: "#ef4444", background: "none", border: "none", padding: "0 4px" }}
                                                    >
                                                        <i className="ri-delete-bin-line" />
                                                    </button>
                                                </div>
                                                <div className="row g-2">
                                                    <div className="col-12 col-md-5">
                                                        <input type="text" className="form-control form-control-sm"
                                                            placeholder="Nama lengkap *"
                                                            value={member.name}
                                                            onChange={(e) => handleMemberChange(index, "name", e.target.value)}
                                                            required style={inputStyle}
                                                        />
                                                    </div>
                                                    <div className="col-6 col-md-3">
                                                        <input type="text" className="form-control form-control-sm"
                                                            placeholder="Tempat lahir *"
                                                            value={member.birthPlace}
                                                            onChange={(e) => handleMemberChange(index, "birthPlace", e.target.value)}
                                                            required style={inputStyle}
                                                        />
                                                    </div>
                                                    <div className="col-6 col-md-4">
                                                        <input type="date" className="form-control form-control-sm"
                                                            placeholder="Tanggal lahir *"
                                                            value={formatDateForInput(member.birthDate)}
                                                            onChange={(e) => handleMemberChange(index, "birthDate", e.target.value)}
                                                            required style={inputStyle}
                                                        />
                                                    </div>
                                                    <div className="col-4 col-md-2">
                                                        <select className="form-select form-select-sm"
                                                            value={member.gender}
                                                            onChange={(e) => handleMemberChange(index, "gender", e.target.value)}
                                                            required style={inputStyle}
                                                        >
                                                            <option value="L">L</option>
                                                            <option value="P">P</option>
                                                        </select>
                                                    </div>
                                                    <div className="col-8 col-md-10">
                                                        <input type="text" className="form-control form-control-sm"
                                                            placeholder="Keterangan (Kepala Keluarga / Anak) *"
                                                            value={member.relation}
                                                            onChange={(e) => handleMemberChange(index, "relation", e.target.value)}
                                                            required style={inputStyle}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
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
                                    backgroundColor: darkMode ? "rgba(29,78,216,0.15)" : "#dbeafe",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    margin: "0 auto 1.25rem",
                                    fontSize: 36, color: accent,
                                }}>
                                    <i className="ri-checkbox-circle-line" />
                                </div>
                                <h4 style={{ fontWeight: 700, color: text, marginBottom: "0.5rem" }}>
                                    Selamat Permohonan Atestasi Berhasil Dibuat!
                                </h4>
                                <p style={{ color: muted, marginBottom: "0.25rem", fontSize: "0.9rem" }}>
                                    Nomor pengajuan Anda:
                                </p>
                                <p style={{
                                    fontWeight: 700, fontSize: "1.1rem", color: accent,
                                    background: darkMode ? "rgba(29,78,216,0.1)" : "#dbeafe",
                                    borderRadius: 8, padding: "0.4rem 1rem", display: "inline-block",
                                    marginBottom: "1rem",
                                }}>
                                    {result?.atestasi_number}
                                </p>
                                <p style={{ color: muted, fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                                    Silakan download PDF terlebih dahulu, kemudian kirim ke admin untuk verifikasi.
                                </p>
                                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                                    <button onClick={handleDownloadPdf}
                                        className="btn rounded-pill px-4 fw-semibold text-white"
                                        style={{ backgroundColor: accent, border: "none" }}
                                    >
                                        <i className="ri-download-2-line me-2" />1. Download PDF
                                    </button>
                                    <button onClick={handleWhatsApp}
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
                                <button onClick={onClose}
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
