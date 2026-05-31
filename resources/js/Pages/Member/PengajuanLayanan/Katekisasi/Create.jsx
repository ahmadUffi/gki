import { Head, Link, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import MemberLayout from "@/Layouts/MemberLayout";

const buildInitialForm = (member) => {
    const profile = member?.profile || {};

    return {
        namaLengkap: member?.name || "",
        tempatLahir: profile.birth_place || "",
        tanggalLahir: profile.birth_date || "",
        tempatBaptis: profile.baptism_place || "",
        tanggalBaptis: profile.baptism_date || "",
        alamat: profile.address || "",
        telepon: member?.whatsapp || "",
        ayahNama: profile.father_name || "",
        ayahAnggotaGereja: "",
        ibuNama: profile.mother_name || "",
        ibuAnggotaGereja: "",
        alamatOrangtua: "",
        tempatPermohonan: "Purwokerto",
        tanggalPermohonan: "",
        pemohonNama: member?.name || "",
    };
};

const hasFormData = (formData) => {
    // Check if any field has been filled (excluding default values)
    return (
        formData.namaLengkap !== "" ||
        formData.tempatLahir !== "" ||
        formData.tanggalLahir !== "" ||
        formData.alamat !== "" ||
        formData.telepon !== "" ||
        formData.ayahNama !== "" ||
        formData.ibuNama !== ""
    );
};

export default function CreateKatekisasi({ auth, member }) {
    const [formData, setFormData] = useState({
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
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [autoFillEnabled, setAutoFillEnabled] = useState(false);

    // Handle toggle change with confirmation
    const handleToggleChange = () => {
        if (!autoFillEnabled) {
            // Turning ON - check if form has data
            if (hasFormData(formData)) {
                if (
                    window.confirm(
                        "Data yang sudah Anda isi akan ditimpa dengan data dari profil. Lanjutkan?",
                    )
                ) {
                    setAutoFillEnabled(true);
                    setFormData(buildInitialForm(member));
                }
            } else {
                setAutoFillEnabled(true);
                setFormData(buildInitialForm(member));
            }
        } else {
            // Turning OFF - just disable, don't clear data
            setAutoFillEnabled(false);
        }
    };

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));

        // Clear error when user starts typing
        if (errors[field]) {
            setErrors((prev) => ({
                ...prev,
                [field]: null,
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Basic validation
        const newErrors = {};
        if (!formData.namaLengkap)
            newErrors.namaLengkap = "Nama lengkap wajib diisi";
        if (!formData.tempatLahir)
            newErrors.tempatLahir = "Tempat lahir wajib diisi";
        if (!formData.tanggalLahir)
            newErrors.tanggalLahir = "Tanggal lahir wajib diisi";
        if (!formData.alamat) newErrors.alamat = "Alamat wajib diisi";
        if (!formData.telepon) newErrors.telepon = "Nomor telepon wajib diisi";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setIsSubmitting(false);
            return;
        }

        router.post(
            route("member.pengajuan-layanan.katekisasi.store"),
            {
                form_data: formData,
            },
            {
                onSuccess: () => {
                    // Redirect handled by controller
                },
                onError: (errors) => {
                    setErrors(errors);
                    setIsSubmitting(false);
                },
                onFinish: () => {
                    setIsSubmitting(false);
                },
            },
        );
    };

    return (
        <MemberLayout auth={auth} active="services" title="Ajukan Katekisasi">
            {({ darkMode }) => (
                <>
                    <Head title="Ajukan Katekisasi" />

                    <div className="w-100">
                        {/* Breadcrumb */}
                        <nav aria-label="breadcrumb" className="mb-3 px-3">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <Link
                                        href={route(
                                            "member.pengajuan-layanan.index",
                                        )}
                                        className="text-decoration-none"
                                    >
                                        Pengajuan Layanan
                                    </Link>
                                </li>
                                <li className="breadcrumb-item">
                                    <Link
                                        href={route(
                                            "member.pengajuan-layanan.katekisasi.index",
                                        )}
                                        className="text-decoration-none"
                                    >
                                        Katekisasi (Sidi)
                                    </Link>
                                </li>
                                <li className="breadcrumb-item active">
                                    Ajukan Baru
                                </li>
                            </ol>
                        </nav>

                        {/* Header */}
                        <div className="card mb-4 mx-3">
                            <div className="card-body">
                                <h4 className="card-title mb-2">
                                    Ajukan Katekisasi (Sidi)
                                </h4>
                                <p className="text-muted mb-0">
                                    Isi formulir di bawah untuk mengajukan
                                    pendaftaran katekisasi (sidi).
                                </p>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit}>
                            <div className="card mx-3">
                                <div className="card-header">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <h5 className="card-title mb-0">
                                            Data Pengajuan Katekisasi
                                        </h5>

                                        {/* Auto-fill Toggle */}
                                        <div className="d-flex align-items-center gap-3">
                                            <style>{`
                                                .custom-toggle {
                                                    position: relative;
                                                    width: 3.5rem;
                                                    height: 1.75rem;
                                                    background-color: #cbd5e1 !important;
                                                    border: 1px solid #94a3b8 !important;
                                                    border-radius: 1rem;
                                                    cursor: pointer;
                                                    transition: background-color 0.2s ease;
                                                    flex-shrink: 0;
                                                }
                                                .custom-toggle.active {
                                                    background-color: #0d6efd !important;
                                                    border-color: #0d6efd !important;
                                                }
                                                .custom-toggle-knob {
                                                    position: absolute !important;
                                                    width: 1.5rem !important;
                                                    height: 1.5rem !important;
                                                    background-color: #ffffff !important;
                                                    background: #ffffff !important;
                                                    border-radius: 50% !important;
                                                    top: 50% !important;
                                                    left: 0.125rem !important;
                                                    transform: translateY(-50%) !important;
                                                    transition: left 0.2s ease !important;
                                                    box-shadow: 0 2px 4px rgba(0,0,0,0.2) !important;
                                                    z-index: 10 !important;
                                                }
                                                .custom-toggle.active .custom-toggle-knob {
                                                    left: calc(100% - 1.625rem) !important;
                                                }
                                            `}</style>
                                            <div
                                                className={`custom-toggle ${autoFillEnabled ? "active" : ""}`}
                                                onClick={handleToggleChange}
                                            >
                                                <div className="custom-toggle-knob"></div>
                                            </div>
                                            <label
                                                style={{
                                                    cursor: "pointer",
                                                    userSelect: "none",
                                                    marginBottom: 0,
                                                }}
                                                onClick={handleToggleChange}
                                            >
                                                Isi Otomatis dari Profil
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <div className="row">
                                        {/* Data Pribadi */}
                                        <div className="col-12 mb-4">
                                            <h6 className="text-primary mb-3">
                                                Data Pribadi
                                            </h6>
                                        </div>

                                        {/* Nama Lengkap */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Nama Lengkap{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.namaLengkap ? "is-invalid" : ""}`}
                                                value={formData.namaLengkap}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "namaLengkap",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama lengkap sesuai KTP"
                                                required
                                            />
                                            {errors.namaLengkap && (
                                                <div className="invalid-feedback">
                                                    {errors.namaLengkap}
                                                </div>
                                            )}
                                        </div>

                                        {/* Tempat Lahir */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Tempat Lahir{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.tempatLahir ? "is-invalid" : ""}`}
                                                value={formData.tempatLahir}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "tempatLahir",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Kota tempat lahir"
                                                required
                                            />
                                            {errors.tempatLahir && (
                                                <div className="invalid-feedback">
                                                    {errors.tempatLahir}
                                                </div>
                                            )}
                                        </div>

                                        {/* Tanggal Lahir */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Tanggal Lahir{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="date"
                                                className={`form-control ${errors.tanggalLahir ? "is-invalid" : ""}`}
                                                value={formData.tanggalLahir}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "tanggalLahir",
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                            {errors.tanggalLahir && (
                                                <div className="invalid-feedback">
                                                    {errors.tanggalLahir}
                                                </div>
                                            )}
                                        </div>

                                        {/* Nomor Telepon */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Nomor Telepon{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="tel"
                                                className={`form-control ${errors.telepon ? "is-invalid" : ""}`}
                                                value={formData.telepon}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "telepon",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nomor WhatsApp aktif"
                                                required
                                            />
                                            {errors.telepon && (
                                                <div className="invalid-feedback">
                                                    {errors.telepon}
                                                </div>
                                            )}
                                        </div>

                                        {/* Alamat */}
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Alamat{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <textarea
                                                className={`form-control ${errors.alamat ? "is-invalid" : ""}`}
                                                rows="3"
                                                value={formData.alamat}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "alamat",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Alamat lengkap tempat tinggal"
                                                required
                                            />
                                            {errors.alamat && (
                                                <div className="invalid-feedback">
                                                    {errors.alamat}
                                                </div>
                                            )}
                                        </div>

                                        {/* Data Baptis */}
                                        <div className="col-12 mb-4 mt-4">
                                            <h6 className="text-primary mb-3">
                                                Data Baptis
                                            </h6>
                                        </div>

                                        {/* Tempat Baptis */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Tempat Baptis
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={formData.tempatBaptis}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "tempatBaptis",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama gereja tempat baptis"
                                            />
                                        </div>

                                        {/* Tanggal Baptis */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Tanggal Baptis
                                            </label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={formData.tanggalBaptis}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "tanggalBaptis",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        {/* Data Orang Tua */}
                                        <div className="col-12 mb-4 mt-4">
                                            <h6 className="text-primary mb-3">
                                                Data Orang Tua
                                            </h6>
                                        </div>

                                        {/* Nama Ayah */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Nama Ayah
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={formData.ayahNama}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "ayahNama",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama lengkap ayah"
                                            />
                                        </div>

                                        {/* Ayah Anggota Gereja */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Ayah Anggota Gereja
                                            </label>
                                            <select
                                                className="form-select"
                                                value={
                                                    formData.ayahAnggotaGereja
                                                }
                                                onChange={(e) =>
                                                    handleChange(
                                                        "ayahAnggotaGereja",
                                                        e.target.value,
                                                    )
                                                }
                                            >
                                                <option value="">
                                                    Pilih...
                                                </option>
                                                <option value="Ya">Ya</option>
                                                <option value="Tidak">
                                                    Tidak
                                                </option>
                                            </select>
                                        </div>

                                        {/* Nama Ibu */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Nama Ibu
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={formData.ibuNama}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "ibuNama",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama lengkap ibu"
                                            />
                                        </div>

                                        {/* Ibu Anggota Gereja */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Ibu Anggota Gereja
                                            </label>
                                            <select
                                                className="form-select"
                                                value={
                                                    formData.ibuAnggotaGereja
                                                }
                                                onChange={(e) =>
                                                    handleChange(
                                                        "ibuAnggotaGereja",
                                                        e.target.value,
                                                    )
                                                }
                                            >
                                                <option value="">
                                                    Pilih...
                                                </option>
                                                <option value="Ya">Ya</option>
                                                <option value="Tidak">
                                                    Tidak
                                                </option>
                                            </select>
                                        </div>

                                        {/* Alamat Orang Tua */}
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Alamat Orang Tua
                                            </label>
                                            <textarea
                                                className="form-control"
                                                rows="3"
                                                value={formData.alamatOrangtua}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "alamatOrangtua",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Alamat lengkap orang tua (jika berbeda)"
                                            />
                                        </div>

                                        {/* Data Permohonan */}
                                        <div className="col-12 mb-4 mt-4">
                                            <h6 className="text-primary mb-3">
                                                Data Permohonan
                                            </h6>
                                        </div>

                                        {/* Tempat Permohonan */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Tempat Permohonan
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    formData.tempatPermohonan
                                                }
                                                onChange={(e) =>
                                                    handleChange(
                                                        "tempatPermohonan",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        {/* Tanggal Permohonan */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Tanggal Permohonan
                                            </label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={
                                                    formData.tanggalPermohonan
                                                }
                                                onChange={(e) =>
                                                    handleChange(
                                                        "tanggalPermohonan",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        {/* Nama Pemohon */}
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Nama Pemohon
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={formData.pemohonNama}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "pemohonNama",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama yang mengajukan permohonan"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="card mt-4 mx-3">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between">
                                        <Link
                                            href={route(
                                                "member.pengajuan-layanan.katekisasi.index",
                                            )}
                                            className="btn btn-secondary"
                                        >
                                            <i className="ri-arrow-left-line me-1"></i>
                                            Kembali
                                        </Link>

                                        <button
                                            type="submit"
                                            className="btn btn-warning"
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                                    Mengirim...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="ri-send-plane-line me-1"></i>
                                                    Ajukan Permohonan
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </>
            )}
        </MemberLayout>
    );
}
