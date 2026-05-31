import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import MemberLayout from "@/Layouts/MemberLayout";

const emptyMember = {
    name: "",
    birthPlace: "",
    birthDate: "",
    gender: "L",
    relation: "",
    user_id: null,
};

export default function CreateAtestasi({ auth, member }) {
    const [formData, setFormData] = useState({
        nomorSurat: "", // DISABLED - only admin can fill
        lampiran: "-",
        perihal: "Surat Attestasi (Pindah Keanggotaan Gereja)",
        kepada: "Ketua MPH Jemaat",
        tujuanGereja: "",
        tujuanAlamat: "",
        tujuanKota: "",
        tempatTerbit: "Purwokerto",
        tanggalTerbit: "",
        tanggalPermohonan: "",
        anggota: [], // Members to be moved
        keteranganTambahan: "",
        ketuaNama: "",
        pendetaNama: "",
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showChoiceModal, setShowChoiceModal] = useState(false);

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

    const handleMemberChange = (index, field, value) => {
        setFormData((prev) => {
            const updatedMembers = prev.anggota.map((memberItem, idx) => {
                if (idx !== index) return memberItem;
                return {
                    ...memberItem,
                    [field]: value,
                };
            });

            return {
                ...prev,
                anggota: updatedMembers,
            };
        });
    };

    const addMember = () => {
        setShowChoiceModal(true);
    };

    const handleManualAdd = () => {
        setFormData((prev) => ({
            ...prev,
            anggota: [...prev.anggota, { ...emptyMember }],
        }));
        setShowChoiceModal(false);
    };

    const handleImportAdd = () => {
        // Import current logged-in user data
        const profile = member.profile || {};
        const newMember = {
            name: member.name || "",
            birthPlace: profile.birth_place || "",
            birthDate: profile.birth_date || "",
            gender:
                profile.gender &&
                (profile.gender === "L" || profile.gender === "P")
                    ? profile.gender
                    : "L",
            relation: "",
            user_id: member.user_id,
        };

        setFormData((prev) => ({
            ...prev,
            anggota: [...prev.anggota, newMember],
        }));

        setShowChoiceModal(false);
    };

    const removeMember = (index) => {
        setFormData((prev) => ({
            ...prev,
            anggota: prev.anggota.filter((_, idx) => idx !== index),
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Validate required fields
        const newErrors = {};
        if (!formData.tujuanGereja)
            newErrors.tujuanGereja = "Tujuan Gereja wajib diisi";
        if (!formData.tujuanKota)
            newErrors.tujuanKota = "Kota Tujuan wajib diisi";

        // Validate at least one member
        if (formData.anggota.length === 0) {
            newErrors.anggota = "Minimal harus ada 1 anggota yang pindah";
        }

        // Validate each member
        formData.anggota.forEach((memberItem, index) => {
            if (!memberItem.name) {
                newErrors[`member_${index}_name`] =
                    `Nama anggota ke-${index + 1} wajib diisi`;
            }
            if (
                !memberItem.gender ||
                (memberItem.gender !== "L" && memberItem.gender !== "P")
            ) {
                newErrors[`member_${index}_gender`] =
                    `Jenis kelamin anggota ke-${index + 1} harus dipilih`;
            }
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setIsSubmitting(false);
            return;
        }

        // Prepare data for backend
        const submitData = {
            destination_church: formData.tujuanGereja,
            destination_city: formData.tujuanKota,
            reason: formData.keteranganTambahan,
            members: formData.anggota.map((memberItem) => ({
                name: memberItem.name,
                birthPlace: memberItem.birthPlace || "",
                birthDate: memberItem.birthDate || "",
                gender: memberItem.gender,
                relation: memberItem.relation || "",
                user_id: memberItem.user_id || null,
            })),
            form_data: formData,
        };

        router.post(
            route("member.pengajuan-layanan.atestasi.store"),
            submitData,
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
        <MemberLayout
            auth={auth}
            active="services"
            title="Ajukan Surat Atestasi"
        >
            {({ darkMode }) => (
                <>
                    <Head title="Ajukan Surat Atestasi" />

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
                                            "member.pengajuan-layanan.atestasi.index",
                                        )}
                                        className="text-decoration-none"
                                    >
                                        Surat Atestasi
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
                                    Ajukan Surat Atestasi
                                </h4>
                                <p className="text-muted mb-0">
                                    Isi formulir di bawah untuk mengajukan surat
                                    atestasi pindah keanggotaan gereja.
                                </p>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit}>
                            <div className="card mx-3">
                                <div className="card-header">
                                    <h5 className="card-title mb-0">
                                        Informasi Surat Atestasi
                                    </h5>
                                </div>
                                <div className="card-body">
                                    <div className="row">
                                        {/* Nomor Surat - DISABLED */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Nomor Surat
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={formData.nomorSurat}
                                                disabled
                                                placeholder="Akan diisi oleh admin"
                                            />
                                            <small className="text-muted">
                                                Nomor surat akan diisi oleh
                                                admin setelah persetujuan
                                            </small>
                                        </div>

                                        {/* Lampiran */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Lampiran
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={formData.lampiran}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "lampiran",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        {/* Perihal */}
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Perihal
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={formData.perihal}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "perihal",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        {/* Kepada */}
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Kepada
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={formData.kepada}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "kepada",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        {/* Tujuan Gereja */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Tujuan Gereja{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.tujuanGereja ? "is-invalid" : ""}`}
                                                value={formData.tujuanGereja}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "tujuanGereja",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama gereja tujuan"
                                                required
                                            />
                                            {errors.tujuanGereja && (
                                                <div className="invalid-feedback">
                                                    {errors.tujuanGereja}
                                                </div>
                                            )}
                                        </div>

                                        {/* Kota Tujuan */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Kota Tujuan{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.tujuanKota ? "is-invalid" : ""}`}
                                                value={formData.tujuanKota}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "tujuanKota",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Kota tujuan"
                                                required
                                            />
                                            {errors.tujuanKota && (
                                                <div className="invalid-feedback">
                                                    {errors.tujuanKota}
                                                </div>
                                            )}
                                        </div>

                                        {/* Keterangan Tambahan */}
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Keterangan Tambahan
                                            </label>
                                            <textarea
                                                className="form-control"
                                                rows="3"
                                                value={
                                                    formData.keteranganTambahan
                                                }
                                                onChange={(e) =>
                                                    handleChange(
                                                        "keteranganTambahan",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Keterangan tambahan (opsional)"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Members Section */}
                            <div className="card mt-4 mx-3">
                                <div className="card-header">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <h5 className="card-title mb-0">
                                            Anggota yang Pindah{" "}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </h5>
                                        <button
                                            type="button"
                                            className="btn btn-primary btn-sm"
                                            onClick={addMember}
                                        >
                                            <i className="ri-add-line me-1"></i>
                                            Tambah Anggota
                                        </button>
                                    </div>
                                    {errors.anggota && (
                                        <div className="text-danger mt-2">
                                            {errors.anggota}
                                        </div>
                                    )}
                                </div>
                                <div className="card-body">
                                    {formData.anggota.length > 0 ? (
                                        <div className="table-responsive">
                                            <table className="table table-bordered">
                                                <thead>
                                                    <tr>
                                                        <th>
                                                            Nama{" "}
                                                            <span className="text-danger">
                                                                *
                                                            </span>
                                                        </th>
                                                        <th>Tempat Lahir</th>
                                                        <th>Tanggal Lahir</th>
                                                        <th>
                                                            Jenis Kelamin{" "}
                                                            <span className="text-danger">
                                                                *
                                                            </span>
                                                        </th>
                                                        <th>Keterangan</th>
                                                        <th>Aksi</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {formData.anggota.map(
                                                        (memberItem, index) => (
                                                            <tr key={index}>
                                                                <td>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control ${errors[`member_${index}_name`] ? "is-invalid" : ""}`}
                                                                        value={
                                                                            memberItem.name
                                                                        }
                                                                        onChange={(
                                                                            e,
                                                                        ) =>
                                                                            handleMemberChange(
                                                                                index,
                                                                                "name",
                                                                                e
                                                                                    .target
                                                                                    .value,
                                                                            )
                                                                        }
                                                                        placeholder="Nama lengkap"
                                                                    />
                                                                    {errors[
                                                                        `member_${index}_name`
                                                                    ] && (
                                                                        <div className="invalid-feedback">
                                                                            {
                                                                                errors[
                                                                                    `member_${index}_name`
                                                                                ]
                                                                            }
                                                                        </div>
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    <input
                                                                        type="text"
                                                                        className="form-control"
                                                                        value={
                                                                            memberItem.birthPlace
                                                                        }
                                                                        onChange={(
                                                                            e,
                                                                        ) =>
                                                                            handleMemberChange(
                                                                                index,
                                                                                "birthPlace",
                                                                                e
                                                                                    .target
                                                                                    .value,
                                                                            )
                                                                        }
                                                                        placeholder="Tempat lahir"
                                                                    />
                                                                </td>
                                                                <td>
                                                                    <input
                                                                        type="date"
                                                                        className="form-control"
                                                                        value={
                                                                            memberItem.birthDate
                                                                        }
                                                                        onChange={(
                                                                            e,
                                                                        ) =>
                                                                            handleMemberChange(
                                                                                index,
                                                                                "birthDate",
                                                                                e
                                                                                    .target
                                                                                    .value,
                                                                            )
                                                                        }
                                                                    />
                                                                </td>
                                                                <td>
                                                                    <select
                                                                        className={`form-select ${errors[`member_${index}_gender`] ? "is-invalid" : ""}`}
                                                                        value={
                                                                            memberItem.gender
                                                                        }
                                                                        onChange={(
                                                                            e,
                                                                        ) =>
                                                                            handleMemberChange(
                                                                                index,
                                                                                "gender",
                                                                                e
                                                                                    .target
                                                                                    .value,
                                                                            )
                                                                        }
                                                                    >
                                                                        <option value="L">
                                                                            Laki-laki
                                                                        </option>
                                                                        <option value="P">
                                                                            Perempuan
                                                                        </option>
                                                                    </select>
                                                                    {errors[
                                                                        `member_${index}_gender`
                                                                    ] && (
                                                                        <div className="invalid-feedback">
                                                                            {
                                                                                errors[
                                                                                    `member_${index}_gender`
                                                                                ]
                                                                            }
                                                                        </div>
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    <input
                                                                        type="text"
                                                                        className="form-control"
                                                                        value={
                                                                            memberItem.relation
                                                                        }
                                                                        onChange={(
                                                                            e,
                                                                        ) =>
                                                                            handleMemberChange(
                                                                                index,
                                                                                "relation",
                                                                                e
                                                                                    .target
                                                                                    .value,
                                                                            )
                                                                        }
                                                                        placeholder="Hubungan keluarga"
                                                                    />
                                                                </td>
                                                                <td>
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-danger btn-sm"
                                                                        onClick={() =>
                                                                            removeMember(
                                                                                index,
                                                                            )
                                                                        }
                                                                    >
                                                                        <i className="ri-delete-bin-line"></i>
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ),
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <div className="text-center py-4">
                                            <div className="mb-3">
                                                <i className="ri-user-add-line display-1 text-muted"></i>
                                            </div>
                                            <p className="text-muted mb-3">
                                                Belum ada anggota yang
                                                ditambahkan
                                            </p>
                                            <button
                                                type="button"
                                                className="btn btn-primary"
                                                onClick={addMember}
                                            >
                                                <i className="ri-add-line me-1"></i>
                                                Tambah Anggota Pertama
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="card mt-4 mx-3">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between">
                                        <Link
                                            href={route(
                                                "member.pengajuan-layanan.atestasi.index",
                                            )}
                                            className="btn btn-secondary"
                                        >
                                            <i className="ri-arrow-left-line me-1"></i>
                                            Kembali
                                        </Link>

                                        <button
                                            type="submit"
                                            className="btn btn-primary"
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

                    {/* Choice Modal */}
                    {showChoiceModal && (
                        <>
                            <div
                                className="modal fade show"
                                style={{ display: "block" }}
                                tabIndex="-1"
                            >
                                <div className="modal-dialog">
                                    <div className="modal-content">
                                        <div className="modal-header">
                                            <h5 className="modal-title">
                                                Pilih Cara Menambah Anggota
                                            </h5>
                                            <button
                                                type="button"
                                                className="btn-close"
                                                onClick={() =>
                                                    setShowChoiceModal(false)
                                                }
                                            ></button>
                                        </div>
                                        <div className="modal-body">
                                            <div className="d-grid gap-3">
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-primary text-start"
                                                    onClick={handleImportAdd}
                                                >
                                                    <div className="d-flex align-items-center">
                                                        <i className="ri-user-line fs-4 me-3"></i>
                                                        <div>
                                                            <div className="fw-medium">
                                                                Import Data Saya
                                                            </div>
                                                            <small className="text-muted">
                                                                Gunakan data
                                                                profil Anda yang
                                                                sudah tersimpan
                                                            </small>
                                                        </div>
                                                    </div>
                                                </button>

                                                <button
                                                    type="button"
                                                    className="btn btn-outline-secondary text-start"
                                                    onClick={handleManualAdd}
                                                >
                                                    <div className="d-flex align-items-center">
                                                        <i className="ri-edit-line fs-4 me-3"></i>
                                                        <div>
                                                            <div className="fw-medium">
                                                                Input Manual
                                                            </div>
                                                            <small className="text-muted">
                                                                Isi data anggota
                                                                secara manual
                                                            </small>
                                                        </div>
                                                    </div>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-backdrop fade show"></div>
                        </>
                    )}
                </>
            )}
        </MemberLayout>
    );
}
