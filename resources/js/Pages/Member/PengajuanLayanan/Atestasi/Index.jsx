import { Head, Link, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import MemberLayout from "@/Layouts/MemberLayout";
import { buildAtestasiPdf } from "@/Helper/atestasiPdf";

// Modal Components
const PreviewModal = ({ isOpen, onClose, atestasi }) => {
    if (!isOpen || !atestasi) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-slate-200 p-6 z-10">
                    <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold text-slate-900">
                            Preview Pengajuan Atestasi
                        </h3>
                        <button
                            onClick={onClose}
                            className="text-slate-400 hover:text-slate-600 transition-colors"
                        >
                            <i className="ri-close-line text-2xl"></i>
                        </button>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    {/* Informasi Surat */}
                    <div className="bg-slate-50 rounded-lg p-5">
                        <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <i className="ri-file-text-line text-blue-600"></i>
                            Informasi Surat
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-600">
                                    Nomor Surat:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {atestasi.atestasi_number || "-"}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600">
                                    Status:
                                </label>
                                <div className="mt-1">
                                    <span
                                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                                            atestasi.status === "approved"
                                                ? "bg-green-100 text-green-800"
                                                : atestasi.status === "rejected"
                                                  ? "bg-red-100 text-red-800"
                                                  : "bg-yellow-100 text-yellow-800"
                                        }`}
                                    >
                                        {atestasi.statusLabel}
                                    </span>
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-sm font-medium text-slate-600">
                                    Perihal:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    Surat Attestasi (Pindah Keanggotaan Gereja)
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600">
                                    Gereja Tujuan:
                                </label>
                                <p className="text-slate-900 mt-1 font-medium">
                                    {atestasi.destination_church}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600">
                                    Kota Tujuan:
                                </label>
                                <p className="text-slate-900 mt-1 font-medium">
                                    {atestasi.destination_city}
                                </p>
                            </div>
                            {atestasi.reason && (
                                <div className="md:col-span-2">
                                    <label className="text-sm font-medium text-slate-600">
                                        Keterangan Tambahan:
                                    </label>
                                    <p className="text-slate-900 mt-1">
                                        {atestasi.reason}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Daftar Anggota */}
                    {atestasi.members_data &&
                        atestasi.members_data.length > 0 && (
                            <div className="bg-slate-50 rounded-lg p-5">
                                <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                    <i className="ri-group-line text-blue-600"></i>
                                    Daftar Anggota yang Pindah (
                                    {atestasi.members_data.length})
                                </h4>
                                <div className="space-y-3">
                                    {atestasi.members_data.map(
                                        (member, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-lg p-4 border border-slate-200"
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold text-sm">
                                                        {index + 1}
                                                    </div>
                                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                                                        <div>
                                                            <label className="text-xs font-medium text-slate-500">
                                                                Nama Lengkap
                                                            </label>
                                                            <p className="text-slate-900 font-medium">
                                                                {member.name ||
                                                                    "-"}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <label className="text-xs font-medium text-slate-500">
                                                                Jenis Kelamin
                                                            </label>
                                                            <p className="text-slate-900">
                                                                {member.gender ===
                                                                "L"
                                                                    ? "Laki-laki"
                                                                    : "Perempuan"}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <label className="text-xs font-medium text-slate-500">
                                                                Tempat Lahir
                                                            </label>
                                                            <p className="text-slate-900">
                                                                {member.birthPlace ||
                                                                    "-"}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <label className="text-xs font-medium text-slate-500">
                                                                Tanggal Lahir
                                                            </label>
                                                            <p className="text-slate-900">
                                                                {member.birthDate ||
                                                                    "-"}
                                                            </p>
                                                        </div>
                                                        {member.relation && (
                                                            <div className="md:col-span-2">
                                                                <label className="text-xs font-medium text-slate-500">
                                                                    Keterangan
                                                                </label>
                                                                <p className="text-slate-900">
                                                                    {
                                                                        member.relation
                                                                    }
                                                                </p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>
                        )}

                    {/* Rejection Reason */}
                    {atestasi.status === "rejected" &&
                        atestasi.rejection_reason && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
                                <h4 className="text-lg font-semibold text-red-800 mb-2 flex items-center gap-2">
                                    <i className="ri-error-warning-line"></i>
                                    Alasan Penolakan
                                </h4>
                                <p className="text-red-900">
                                    {atestasi.rejection_reason}
                                </p>
                            </div>
                        )}
                </div>

                <div className="sticky bottom-0 bg-white border-t border-slate-200 p-6">
                    <div className="flex justify-end">
                        <button
                            onClick={onClose}
                            className="px-6 py-2.5 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors font-medium"
                        >
                            Tutup
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const EditModal = ({ isOpen, onClose, atestasi, onSave, auth }) => {
    const [formData, setFormData] = useState({
        tujuanGereja: atestasi?.destination_church || "",
        tujuanKota: atestasi?.destination_city || "",
        keteranganTambahan: atestasi?.reason || "",
        anggota: atestasi?.members_data || [],
    });
    const [errors, setErrors] = useState({});
    const [showChoiceModal, setShowChoiceModal] = useState(false);

    const emptyMember = {
        name: "",
        birthPlace: "",
        birthDate: "",
        gender: "L",
        relation: "",
    };

    // Update formData when atestasi changes
    useEffect(() => {
        if (atestasi) {
            setFormData({
                tujuanGereja: atestasi.destination_church || "",
                tujuanKota: atestasi.destination_city || "",
                keteranganTambahan: atestasi.reason || "",
                anggota: atestasi.members_data || [],
            });
        }
    }, [atestasi]);

    if (!isOpen || !atestasi) return null;

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const handleMemberChange = (index, field, value) => {
        setFormData((prev) => {
            const updatedMembers = prev.anggota.map((member, idx) => {
                if (idx !== index) return member;
                return { ...member, [field]: value };
            });
            return { ...prev, anggota: updatedMembers };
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
        // Import current logged-in user data from auth
        const user = auth?.user;
        const profile = user?.profile || {};
        const newMember = {
            name: user?.name || "",
            birthPlace: profile.birth_place || "",
            birthDate: profile.birth_date || "",
            gender:
                profile.gender &&
                (profile.gender === "L" || profile.gender === "P")
                    ? profile.gender
                    : "L",
            relation: "",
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

        const newErrors = {};
        if (!formData.tujuanGereja)
            newErrors.tujuanGereja = "Tujuan Gereja wajib diisi";
        if (!formData.tujuanKota)
            newErrors.tujuanKota = "Kota Tujuan wajib diisi";
        if (formData.anggota.length === 0)
            newErrors.anggota = "Minimal harus ada 1 anggota";

        formData.anggota.forEach((member, index) => {
            if (!member.name)
                newErrors[`member_${index}_name`] =
                    `Nama anggota ke-${index + 1} wajib diisi`;
            if (
                !member.gender ||
                (member.gender !== "L" && member.gender !== "P")
            ) {
                newErrors[`member_${index}_gender`] =
                    `Jenis kelamin anggota ke-${index + 1} harus dipilih`;
            }
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onSave(atestasi.id, {
            destination_church: formData.tujuanGereja,
            destination_city: formData.tujuanKota,
            reason: formData.keteranganTambahan,
            members: formData.anggota,
        });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-slate-200 p-6 z-10">
                    <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold text-slate-900">
                            Edit Pengajuan Atestasi
                        </h3>
                        <button
                            onClick={onClose}
                            className="text-slate-400 hover:text-slate-600 transition-colors"
                        >
                            <i className="ri-close-line text-2xl"></i>
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="p-6 space-y-6">
                        {/* Informasi Surat */}
                        <div className="bg-slate-50 rounded-lg p-5">
                            <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                <i className="ri-file-text-line text-blue-600"></i>
                                Informasi Surat
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Nomor Surat:
                                    </label>
                                    <p className="text-slate-900 bg-white px-3 py-2 rounded border border-slate-200">
                                        {atestasi.atestasi_number || "-"}
                                    </p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Status:
                                    </label>
                                    <div>
                                        <span
                                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                                                atestasi.status === "approved"
                                                    ? "bg-green-100 text-green-800"
                                                    : atestasi.status ===
                                                        "rejected"
                                                      ? "bg-red-100 text-red-800"
                                                      : "bg-yellow-100 text-yellow-800"
                                            }`}
                                        >
                                            {atestasi.statusLabel}
                                        </span>
                                    </div>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Perihal:
                                    </label>
                                    <p className="text-slate-900 bg-white px-3 py-2 rounded border border-slate-200">
                                        Surat Attestasi (Pindah Keanggotaan
                                        Gereja)
                                    </p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Gereja Tujuan:{" "}
                                        <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.tujuanGereja}
                                        onChange={(e) =>
                                            handleChange(
                                                "tujuanGereja",
                                                e.target.value,
                                            )
                                        }
                                        className={`w-full px-4 py-2.5 border ${errors.tujuanGereja ? "border-red-500" : "border-slate-300"} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        placeholder="Nama gereja tujuan"
                                    />
                                    {errors.tujuanGereja && (
                                        <p className="text-red-600 text-xs mt-1">
                                            {errors.tujuanGereja}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Kota Tujuan:{" "}
                                        <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.tujuanKota}
                                        onChange={(e) =>
                                            handleChange(
                                                "tujuanKota",
                                                e.target.value,
                                            )
                                        }
                                        className={`w-full px-4 py-2.5 border ${errors.tujuanKota ? "border-red-500" : "border-slate-300"} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        placeholder="Kota tujuan"
                                    />
                                    {errors.tujuanKota && (
                                        <p className="text-red-600 text-xs mt-1">
                                            {errors.tujuanKota}
                                        </p>
                                    )}
                                </div>
                                <div className="md:col-span-2">
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Keterangan Tambahan:
                                    </label>
                                    <textarea
                                        value={formData.keteranganTambahan}
                                        onChange={(e) =>
                                            handleChange(
                                                "keteranganTambahan",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        rows="3"
                                        placeholder="Keterangan tambahan (opsional)"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Daftar Anggota */}
                        <div className="bg-slate-50 rounded-lg p-5">
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                                    <i className="ri-group-line text-blue-600"></i>
                                    Daftar Anggota yang Pindah (
                                    {formData.anggota.length}){" "}
                                    <span className="text-red-600">*</span>
                                </h4>
                                <button
                                    type="button"
                                    onClick={addMember}
                                    className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1"
                                >
                                    <i className="ri-add-line"></i>
                                    Tambah
                                </button>
                            </div>
                            {errors.anggota && (
                                <p className="text-red-600 text-sm mb-3">
                                    {errors.anggota}
                                </p>
                            )}
                            <div className="space-y-3">
                                {formData.anggota.map((member, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-lg p-4 border border-slate-200"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold text-sm">
                                                {index + 1}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-end mb-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeMember(index)
                                                        }
                                                        className="text-red-600 hover:text-red-700 transition-colors"
                                                    >
                                                        <i className="ri-delete-bin-line text-lg"></i>
                                                    </button>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                    <div>
                                                        <label className="text-xs font-medium text-slate-500 mb-1 block">
                                                            Nama Lengkap{" "}
                                                            <span className="text-red-600">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={
                                                                member.name ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                handleMemberChange(
                                                                    index,
                                                                    "name",
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                            className={`w-full px-4 py-2.5 text-sm border ${errors[`member_${index}_name`] ? "border-red-500" : "border-slate-300"} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                                            placeholder="Nama lengkap"
                                                        />
                                                        {errors[
                                                            `member_${index}_name`
                                                        ] && (
                                                            <p className="text-red-600 text-xs mt-1">
                                                                {
                                                                    errors[
                                                                        `member_${index}_name`
                                                                    ]
                                                                }
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <label className="text-xs font-medium text-slate-500 mb-1 block">
                                                            Jenis Kelamin{" "}
                                                            <span className="text-red-600">
                                                                *
                                                            </span>
                                                        </label>
                                                        <select
                                                            value={
                                                                member.gender ||
                                                                "L"
                                                            }
                                                            onChange={(e) =>
                                                                handleMemberChange(
                                                                    index,
                                                                    "gender",
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                            className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                        >
                                                            <option value="L">
                                                                Laki-laki
                                                            </option>
                                                            <option value="P">
                                                                Perempuan
                                                            </option>
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="text-xs font-medium text-slate-500 mb-1 block">
                                                            Tempat Lahir
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={
                                                                member.birthPlace ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                handleMemberChange(
                                                                    index,
                                                                    "birthPlace",
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                            className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            placeholder="Tempat lahir"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="text-xs font-medium text-slate-500 mb-1 block">
                                                            Tanggal Lahir
                                                        </label>
                                                        <input
                                                            type="date"
                                                            value={
                                                                member.birthDate ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                handleMemberChange(
                                                                    index,
                                                                    "birthDate",
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                            className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                        />
                                                    </div>
                                                    <div className="md:col-span-2">
                                                        <label className="text-xs font-medium text-slate-500 mb-1 block">
                                                            Keterangan
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={
                                                                member.relation ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                handleMemberChange(
                                                                    index,
                                                                    "relation",
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                            className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            placeholder="Hubungan/keterangan"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="sticky bottom-0 bg-white border-t border-slate-200 p-6">
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-6 py-2.5 text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                            >
                                Simpan Perubahan
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            {/* Choice Modal */}
            {showChoiceModal && (
                <>
                    <div
                        className="modal fade show"
                        style={{ display: "block", zIndex: 1060 }}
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
                                                        Gunakan data profil Anda
                                                        yang sudah tersimpan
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
                                                        Isi data anggota secara
                                                        manual
                                                    </small>
                                                </div>
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        className="modal-backdrop fade show"
                        style={{ zIndex: 1055 }}
                    ></div>
                </>
            )}
        </div>
    );
};

export default function AtestasiIndex({ auth, atestasiList, statistics }) {
    const [previewModal, setPreviewModal] = useState({
        isOpen: false,
        atestasi: null,
    });
    const [editModal, setEditModal] = useState({
        isOpen: false,
        atestasi: null,
    });

    const handleCardClick = (atestasi) => {
        setPreviewModal({ isOpen: true, atestasi });
    };

    const handleEditClick = (e, atestasi) => {
        e.stopPropagation(); // Prevent card click
        setEditModal({ isOpen: true, atestasi });
    };

    const handleDownloadPDF = async (e, atestasiId) => {
        e.stopPropagation(); // Prevent card click

        // Find the atestasi data
        const atestasi = atestasiList.find((a) => a.id === atestasiId);
        if (!atestasi || !atestasi.members_data) {
            alert("Data pengajuan tidak lengkap");
            return;
        }

        // Prepare formData for PDF generation (same format as admin)
        const formData = {
            nomorSurat: atestasi.atestasi_number || "-",
            lampiran: "-",
            perihal: "Surat Attestasi (Pindah Keanggotaan Gereja)",
            kepada: "Ketua MPH Jemaat",
            tujuanGereja: atestasi.destination_church || "-",
            tujuanAlamat: "-",
            tujuanKota: atestasi.destination_city || "-",
            tempatTerbit: "Purwokerto",
            tanggalTerbit: atestasi.created_at || new Date().toISOString(),
            anggota: atestasi.members_data || [],
            keteranganTambahan: atestasi.reason || "",
            ketuaNama: "",
            pendetaNama: "",
        };

        const churchInfo = {
            name: "Gereja Kristen Indonesia Martadireja",
            address: "Jl. Martadireja No. 784, Purwokerto - 53113",
            phone: "(0281) 123456",
        };

        const logoUrl = null;

        try {
            const doc = await buildAtestasiPdf({
                formData,
                churchInfo,
                logoUrl,
            });
            doc.save(`Atestasi_${atestasi.atestasi_number || atestasi.id}.pdf`);
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("Gagal membuat PDF. Silakan coba lagi.");
        }
    };

    const handleSaveEdit = (atestasiId, formData) => {
        router.put(
            route("member.pengajuan-layanan.atestasi.update", atestasiId),
            formData,
            {
                onSuccess: () => {
                    setEditModal({ isOpen: false, atestasi: null });
                },
                onError: (errors) => {
                    console.error("Error updating atestasi:", errors);
                },
            },
        );
    };

    return (
        <MemberLayout auth={auth} active="services" title="Pengajuan Atestasi">
            {({ darkMode }) => (
                <>
                    <Head title="Pengajuan Atestasi" />
                    <style>{`
                        .nama-pengaju-text {
                            color: #000000 !important;
                            font-weight: bold !important;
                        }
                    `}</style>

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
                                <li className="breadcrumb-item active">
                                    Surat Atestasi
                                </li>
                            </ol>
                        </nav>

                        {/* Header */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm mb-6 mx-3 overflow-hidden">
                            <div className="p-6 md:p-8">
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                                    <div className="flex-1">
                                        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                                            Pengajuan Surat Atestasi
                                        </h1>
                                        <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-2xl">
                                            Daftar pengajuan surat atestasi yang
                                            telah Anda ajukan. Surat atestasi
                                            diperlukan untuk perpindahan
                                            keanggotaan gereja.
                                        </p>
                                    </div>

                                    <div className="flex-shrink-0">
                                        <Link
                                            href={route(
                                                "member.pengajuan-layanan.atestasi.create",
                                            )}
                                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full sm:w-auto"
                                        >
                                            <i className="ri-add-line text-lg"></i>
                                            <span className="whitespace-nowrap">
                                                Ajukan Surat Atestasi
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Statistics Cards */}
                        <div className="mb-6 mx-3">
                            <div className="bg-white rounded-xl p-4 md:p-6 lg:p-8 border border-slate-200 shadow-sm">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                                    <div className="text-center">
                                        <div className="text-slate-500 font-semibold text-xs uppercase tracking-wider mb-2">
                                            Total
                                        </div>
                                        <div className="text-3xl md:text-4xl font-bold text-blue-600">
                                            {statistics.totalActive}
                                        </div>
                                    </div>

                                    <div className="text-center md:border-x md:border-slate-200">
                                        <div className="text-slate-500 font-semibold text-xs uppercase tracking-wider mb-2">
                                            Menunggu
                                        </div>
                                        <div className="text-3xl md:text-4xl font-bold text-amber-500">
                                            {statistics.pending}
                                        </div>
                                    </div>

                                    <div className="text-center">
                                        <div className="text-slate-500 font-semibold text-xs uppercase tracking-wider mb-2">
                                            Selesai
                                        </div>
                                        <div className="text-3xl md:text-4xl font-bold text-emerald-500">
                                            {statistics.approved}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* List Header */}
                        <div className="mx-3 mb-6">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-2">
                                <h2 className="text-xl font-bold text-slate-800">
                                    List Pengajuan Atestasi
                                </h2>
                                <div className="flex items-center gap-3">
                                    <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors">
                                        <i className="ri-filter-3-line"></i>
                                        <span>Filter</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Atestasi List */}
                        <div className="mx-3">
                            {atestasiList.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {atestasiList.map((atestasi) => (
                                        <div
                                            key={atestasi.id}
                                            className="bg-white rounded-lg border border-slate-200 hover:shadow-md transition-all duration-200 cursor-pointer"
                                            style={{ padding: "16px" }}
                                            onClick={() =>
                                                handleCardClick(atestasi)
                                            }
                                        >
                                            <div
                                                style={{
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: "12px",
                                                }}
                                            >
                                                {/* Name */}
                                                <div>
                                                    <div
                                                        style={{
                                                            fontSize: "11px",
                                                            color: "#94a3b8",
                                                            marginBottom: "4px",
                                                            fontWeight: "500",
                                                        }}
                                                    >
                                                        Nama Pengaju Pertama
                                                    </div>
                                                    <h6
                                                        className="nama-pengaju-text"
                                                        style={{
                                                            fontSize: "12px",
                                                            fontWeight: "600",
                                                            color: "#000000 !important",
                                                            lineHeight: "1.3",
                                                            margin: "0",
                                                        }}
                                                    >
                                                        {atestasi.user_name ||
                                                            "Tidak ada nama"}
                                                    </h6>
                                                </div>

                                                {/* Date and Status Row */}
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        alignItems: "flex-end",
                                                        justifyContent:
                                                            "space-between",
                                                        paddingTop: "8px",
                                                    }}
                                                >
                                                    <div>
                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "13px",
                                                                fontWeight:
                                                                    "500",
                                                                color: "#1e293b",
                                                                marginBottom:
                                                                    "2px",
                                                            }}
                                                        >
                                                            {
                                                                atestasi.submissionDate
                                                            }
                                                        </div>
                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "11px",
                                                                color: "#94a3b8",
                                                            }}
                                                        >
                                                            Tanggal Pengajuan
                                                        </div>
                                                    </div>

                                                    <div>
                                                        {atestasi.status ===
                                                            "approved" && (
                                                            <span
                                                                style={{
                                                                    display:
                                                                        "inline-flex",
                                                                    alignItems:
                                                                        "center",
                                                                    padding:
                                                                        "4px 8px",
                                                                    borderRadius:
                                                                        "4px",
                                                                    fontSize:
                                                                        "12px",
                                                                    fontWeight:
                                                                        "500",
                                                                    backgroundColor:
                                                                        "#dcfce7",
                                                                    color: "#166534",
                                                                }}
                                                            >
                                                                Selesai
                                                            </span>
                                                        )}
                                                        {atestasi.status ===
                                                            "pending" && (
                                                            <span
                                                                style={{
                                                                    display:
                                                                        "inline-flex",
                                                                    alignItems:
                                                                        "center",
                                                                    padding:
                                                                        "4px 8px",
                                                                    borderRadius:
                                                                        "4px",
                                                                    fontSize:
                                                                        "12px",
                                                                    fontWeight:
                                                                        "500",
                                                                    backgroundColor:
                                                                        "#fef3c7",
                                                                    color: "#92400e",
                                                                }}
                                                            >
                                                                Menunggu
                                                            </span>
                                                        )}
                                                        {atestasi.status ===
                                                            "rejected" && (
                                                            <span
                                                                style={{
                                                                    display:
                                                                        "inline-flex",
                                                                    alignItems:
                                                                        "center",
                                                                    padding:
                                                                        "4px 8px",
                                                                    borderRadius:
                                                                        "4px",
                                                                    fontSize:
                                                                        "12px",
                                                                    fontWeight:
                                                                        "500",
                                                                    backgroundColor:
                                                                        "#fee2e2",
                                                                    color: "#991b1b",
                                                                }}
                                                            >
                                                                Ditolak
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Status Information Messages */}
                                                {/* Approved Status */}
                                                {atestasi.status ===
                                                    "approved" && (
                                                    <div
                                                        style={{
                                                            paddingTop: "8px",
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "11px",
                                                                color: "#166534",
                                                                fontWeight:
                                                                    "500",
                                                                marginBottom:
                                                                    "4px",
                                                            }}
                                                        >
                                                            Informasi:
                                                        </div>
                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "11px",
                                                                color: "#166534",
                                                                backgroundColor:
                                                                    "#dcfce7",
                                                                padding:
                                                                    "6px 8px",
                                                                borderRadius:
                                                                    "4px",
                                                                lineHeight:
                                                                    "1.4",
                                                            }}
                                                        >
                                                            Pengajuan Atestasi
                                                            atas nama{" "}
                                                            <strong>
                                                                {
                                                                    atestasi.user_name
                                                                }
                                                            </strong>{" "}
                                                            disetujui. Silahkan
                                                            download dokumen
                                                            pada tombol dibawah
                                                            ini.
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Pending Status */}
                                                {atestasi.status ===
                                                    "pending" && (
                                                    <div
                                                        style={{
                                                            paddingTop: "8px",
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "11px",
                                                                color: "#92400e",
                                                                fontWeight:
                                                                    "500",
                                                                marginBottom:
                                                                    "4px",
                                                            }}
                                                        >
                                                            Informasi:
                                                        </div>
                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "11px",
                                                                color: "#92400e",
                                                                backgroundColor:
                                                                    "#fef3c7",
                                                                padding:
                                                                    "6px 8px",
                                                                borderRadius:
                                                                    "4px",
                                                                lineHeight:
                                                                    "1.4",
                                                            }}
                                                        >
                                                            Pengajuan Atestasi
                                                            atas nama{" "}
                                                            <strong>
                                                                {
                                                                    atestasi.user_name
                                                                }
                                                            </strong>{" "}
                                                            sedang di
                                                            verifikasi. Silahkan
                                                            untuk menunggu
                                                            beberapa saat.
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Rejected Status */}
                                                {atestasi.status ===
                                                    "rejected" &&
                                                    atestasi.rejection_reason && (
                                                        <div
                                                            style={{
                                                                paddingTop:
                                                                    "8px",
                                                            }}
                                                        >
                                                            <div
                                                                style={{
                                                                    fontSize:
                                                                        "11px",
                                                                    color: "#dc2626",
                                                                    fontWeight:
                                                                        "500",
                                                                    marginBottom:
                                                                        "4px",
                                                                }}
                                                            >
                                                                Alasan
                                                                Penolakan:
                                                            </div>
                                                            <div
                                                                style={{
                                                                    fontSize:
                                                                        "11px",
                                                                    color: "#991b1b",
                                                                    backgroundColor:
                                                                        "#fee2e2",
                                                                    padding:
                                                                        "6px 8px",
                                                                    borderRadius:
                                                                        "4px",
                                                                    lineHeight:
                                                                        "1.4",
                                                                }}
                                                            >
                                                                {
                                                                    atestasi.rejection_reason
                                                                }
                                                            </div>
                                                        </div>
                                                    )}

                                                {/* Action Buttons */}
                                                <div
                                                    style={{
                                                        paddingTop: "12px",
                                                        borderTop:
                                                            "1px solid #f1f5f9",
                                                    }}
                                                >
                                                    {/* Edit button for pending and rejected */}
                                                    {(atestasi.status ===
                                                        "pending" ||
                                                        atestasi.status ===
                                                            "rejected") && (
                                                        <button
                                                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 border-2 border-blue-600 rounded-full hover:bg-blue-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-sm hover:shadow-md"
                                                            style={{
                                                                textAlign:
                                                                    "center",
                                                            }}
                                                            onClick={(e) =>
                                                                handleEditClick(
                                                                    e,
                                                                    atestasi,
                                                                )
                                                            }
                                                        >
                                                            <i className="ri-edit-line text-base"></i>
                                                            <span>
                                                                Edit Pengajuan
                                                            </span>
                                                        </button>
                                                    )}

                                                    {/* Download PDF button for approved */}
                                                    {atestasi.status ===
                                                        "approved" && (
                                                        <button
                                                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-600 border-2 border-emerald-600 rounded-full hover:bg-emerald-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 shadow-sm hover:shadow-md"
                                                            style={{
                                                                textAlign:
                                                                    "center",
                                                            }}
                                                            onClick={(e) =>
                                                                handleDownloadPDF(
                                                                    e,
                                                                    atestasi.id,
                                                                )
                                                            }
                                                        >
                                                            <i className="ri-download-line text-base"></i>
                                                            <span>
                                                                Download PDF
                                                            </span>
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-white rounded-xl border border-slate-100 p-12 text-center">
                                    <div className="mb-4">
                                        <i className="ri-file-text-line text-6xl text-slate-300"></i>
                                    </div>
                                    <h5 className="text-lg font-bold text-slate-700 mb-2">
                                        Belum Ada Pengajuan
                                    </h5>
                                    <p className="text-sm text-slate-500 mb-4">
                                        Anda belum mengajukan surat atestasi
                                        apapun.
                                    </p>
                                    <Link
                                        href={route(
                                            "member.pengajuan-layanan.atestasi.create",
                                        )}
                                        className="btn btn-primary"
                                    >
                                        <i className="ri-add-line me-2"></i>
                                        Ajukan Surat Atestasi
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Modals */}
                    <PreviewModal
                        isOpen={previewModal.isOpen}
                        onClose={() =>
                            setPreviewModal({ isOpen: false, atestasi: null })
                        }
                        atestasi={previewModal.atestasi}
                    />

                    <EditModal
                        isOpen={editModal.isOpen}
                        onClose={() =>
                            setEditModal({ isOpen: false, atestasi: null })
                        }
                        atestasi={editModal.atestasi}
                        onSave={handleSaveEdit}
                        auth={auth}
                    />
                </>
            )}
        </MemberLayout>
    );
}
