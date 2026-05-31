import { Head, Link, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import MemberLayout from "@/Layouts/MemberLayout";
import { buildKatekisasiPdf } from "@/Helper/katekisasiPdf";

// Modal Components
const PreviewModal = ({ isOpen, onClose, katekisasi }) => {
    if (!isOpen || !katekisasi) return null;

    const formData = katekisasi.form_data || {};

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-slate-200 p-6 z-10">
                    <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold text-slate-900">
                            Preview Pengajuan Katekisasi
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
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Nomor Katekisasi:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {katekisasi.katekisasi_number || "-"}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Status:
                                </label>
                                <div>
                                    <span
                                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                                            katekisasi.status === "approved"
                                                ? "bg-green-100 text-green-800"
                                                : katekisasi.status ===
                                                    "rejected"
                                                  ? "bg-red-100 text-red-800"
                                                  : "bg-yellow-100 text-yellow-800"
                                        }`}
                                    >
                                        {katekisasi.statusLabel}
                                    </span>
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Perihal:
                                </label>
                                <p className="text-slate-900 mt-1 font-medium">
                                    Permohonan Katekisasi (Sidi)
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Data Pribadi */}
                    <div className="bg-slate-50 rounded-lg p-5">
                        <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <i className="ri-user-line text-blue-600"></i>
                            Data Pribadi
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Nama Lengkap:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.namaLengkap || "-"}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Tempat Lahir:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.tempatLahir || "-"}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Tanggal Lahir:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.tanggalLahir || "-"}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Nomor Telepon:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.telepon || "-"}
                                </p>
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Alamat:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.alamat || "-"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Data Baptis */}
                    <div className="bg-slate-50 rounded-lg p-5">
                        <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <i className="ri-water-flash-line text-blue-600"></i>
                            Data Baptis
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Tempat Baptis:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.tempatBaptis || "-"}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Tanggal Baptis:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.tanggalBaptis || "-"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Data Orang Tua */}
                    <div className="bg-slate-50 rounded-lg p-5">
                        <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <i className="ri-parent-line text-blue-600"></i>
                            Data Orang Tua
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Nama Ayah:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.ayahNama || "-"}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Ayah Anggota Gereja:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.ayahAnggotaGereja || "-"}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Nama Ibu:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.ibuNama || "-"}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Ibu Anggota Gereja:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.ibuAnggotaGereja || "-"}
                                </p>
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-sm font-medium text-slate-600 mb-2 block">
                                    Alamat Orang Tua:
                                </label>
                                <p className="text-slate-900 mt-1">
                                    {formData.alamatOrangtua || "-"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Data Permohonan */}
                    {(formData.tempatPermohonan ||
                        formData.tanggalPermohonan ||
                        formData.pemohonNama) && (
                        <div className="bg-slate-50 rounded-lg p-5">
                            <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                <i className="ri-file-list-line text-blue-600"></i>
                                Data Permohonan
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Tempat Permohonan:
                                    </label>
                                    <p className="text-slate-900 mt-1">
                                        {formData.tempatPermohonan || "-"}
                                    </p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Tanggal Permohonan:
                                    </label>
                                    <p className="text-slate-900 mt-1">
                                        {formData.tanggalPermohonan || "-"}
                                    </p>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Nama Pemohon:
                                    </label>
                                    <p className="text-slate-900 mt-1">
                                        {formData.pemohonNama || "-"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Rejection Reason */}
                    {katekisasi.status === "rejected" &&
                        katekisasi.rejection_reason && (
                            <div className="bg-red-50 rounded-lg p-5 border border-red-200">
                                <h4 className="text-lg font-semibold text-red-800 mb-3 flex items-center gap-2">
                                    <i className="ri-error-warning-line"></i>
                                    Alasan Penolakan
                                </h4>
                                <p className="text-red-900">
                                    {katekisasi.rejection_reason}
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

const EditModal = ({ isOpen, onClose, katekisasi, onSave }) => {
    const [formData, setFormData] = useState({
        namaLengkap: katekisasi?.form_data?.namaLengkap || "",
        tempatLahir: katekisasi?.form_data?.tempatLahir || "",
        tanggalLahir: katekisasi?.form_data?.tanggalLahir || "",
        tempatBaptis: katekisasi?.form_data?.tempatBaptis || "",
        tanggalBaptis: katekisasi?.form_data?.tanggalBaptis || "",
        alamat: katekisasi?.form_data?.alamat || "",
        telepon: katekisasi?.form_data?.telepon || "",
        ayahNama: katekisasi?.form_data?.ayahNama || "",
        ayahAnggotaGereja: katekisasi?.form_data?.ayahAnggotaGereja || "",
        ibuNama: katekisasi?.form_data?.ibuNama || "",
        ibuAnggotaGereja: katekisasi?.form_data?.ibuAnggotaGereja || "",
        alamatOrangtua: katekisasi?.form_data?.alamatOrangtua || "",
        tempatPermohonan:
            katekisasi?.form_data?.tempatPermohonan || "Purwokerto",
        tanggalPermohonan: katekisasi?.form_data?.tanggalPermohonan || "",
        pemohonNama: katekisasi?.form_data?.pemohonNama || "",
    });
    const [errors, setErrors] = useState({});

    // Update formData when katekisasi changes
    useEffect(() => {
        if (katekisasi) {
            setFormData({
                namaLengkap: katekisasi.form_data?.namaLengkap || "",
                tempatLahir: katekisasi.form_data?.tempatLahir || "",
                tanggalLahir: katekisasi.form_data?.tanggalLahir || "",
                tempatBaptis: katekisasi.form_data?.tempatBaptis || "",
                tanggalBaptis: katekisasi.form_data?.tanggalBaptis || "",
                alamat: katekisasi.form_data?.alamat || "",
                telepon: katekisasi.form_data?.telepon || "",
                ayahNama: katekisasi.form_data?.ayahNama || "",
                ayahAnggotaGereja:
                    katekisasi.form_data?.ayahAnggotaGereja || "",
                ibuNama: katekisasi.form_data?.ibuNama || "",
                ibuAnggotaGereja: katekisasi.form_data?.ibuAnggotaGereja || "",
                alamatOrangtua: katekisasi.form_data?.alamatOrangtua || "",
                tempatPermohonan:
                    katekisasi.form_data?.tempatPermohonan || "Purwokerto",
                tanggalPermohonan:
                    katekisasi.form_data?.tanggalPermohonan || "",
                pemohonNama: katekisasi.form_data?.pemohonNama || "",
            });
        }
    }, [katekisasi]);

    if (!isOpen || !katekisasi) return null;

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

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
            return;
        }

        onSave(katekisasi.id, { form_data: formData });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-slate-200 p-6 z-10">
                    <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold text-slate-900">
                            Edit Pengajuan Katekisasi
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
                                        Nomor Katekisasi:
                                    </label>
                                    <p className="text-slate-900 bg-white px-3 py-2 rounded border border-slate-200">
                                        {katekisasi.katekisasi_number || "-"}
                                    </p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Status:
                                    </label>
                                    <div>
                                        <span
                                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                                                katekisasi.status === "approved"
                                                    ? "bg-green-100 text-green-800"
                                                    : katekisasi.status ===
                                                        "rejected"
                                                      ? "bg-red-100 text-red-800"
                                                      : "bg-yellow-100 text-yellow-800"
                                            }`}
                                        >
                                            {katekisasi.statusLabel}
                                        </span>
                                    </div>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Perihal:
                                    </label>
                                    <p className="text-slate-900 bg-white px-3 py-2 rounded border border-slate-200">
                                        Permohonan Katekisasi (Sidi)
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Data Pribadi */}
                        <div className="bg-slate-50 rounded-lg p-5">
                            <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                <i className="ri-user-line text-blue-600"></i>
                                Data Pribadi
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Nama Lengkap{" "}
                                        <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.namaLengkap}
                                        onChange={(e) =>
                                            handleChange(
                                                "namaLengkap",
                                                e.target.value,
                                            )
                                        }
                                        className={`w-full px-4 py-2.5 border ${errors.namaLengkap ? "border-red-500" : "border-slate-300"} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        placeholder="Nama lengkap sesuai KTP"
                                    />
                                    {errors.namaLengkap && (
                                        <p className="text-red-600 text-xs mt-1">
                                            {errors.namaLengkap}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Tempat Lahir{" "}
                                        <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.tempatLahir}
                                        onChange={(e) =>
                                            handleChange(
                                                "tempatLahir",
                                                e.target.value,
                                            )
                                        }
                                        className={`w-full px-4 py-2.5 border ${errors.tempatLahir ? "border-red-500" : "border-slate-300"} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        placeholder="Kota tempat lahir"
                                    />
                                    {errors.tempatLahir && (
                                        <p className="text-red-600 text-xs mt-1">
                                            {errors.tempatLahir}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Tanggal Lahir{" "}
                                        <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.tanggalLahir}
                                        onChange={(e) =>
                                            handleChange(
                                                "tanggalLahir",
                                                e.target.value,
                                            )
                                        }
                                        className={`w-full px-4 py-2.5 border ${errors.tanggalLahir ? "border-red-500" : "border-slate-300"} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                    {errors.tanggalLahir && (
                                        <p className="text-red-600 text-xs mt-1">
                                            {errors.tanggalLahir}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Nomor Telepon{" "}
                                        <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.telepon}
                                        onChange={(e) =>
                                            handleChange(
                                                "telepon",
                                                e.target.value,
                                            )
                                        }
                                        className={`w-full px-4 py-2.5 border ${errors.telepon ? "border-red-500" : "border-slate-300"} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        placeholder="Nomor WhatsApp aktif"
                                    />
                                    {errors.telepon && (
                                        <p className="text-red-600 text-xs mt-1">
                                            {errors.telepon}
                                        </p>
                                    )}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Alamat{" "}
                                        <span className="text-red-600">*</span>
                                    </label>
                                    <textarea
                                        value={formData.alamat}
                                        onChange={(e) =>
                                            handleChange(
                                                "alamat",
                                                e.target.value,
                                            )
                                        }
                                        className={`w-full px-4 py-2.5 border ${errors.alamat ? "border-red-500" : "border-slate-300"} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        rows="3"
                                        placeholder="Alamat lengkap tempat tinggal"
                                    />
                                    {errors.alamat && (
                                        <p className="text-red-600 text-xs mt-1">
                                            {errors.alamat}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Data Baptis */}
                        <div className="bg-slate-50 rounded-lg p-5">
                            <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                <i className="ri-water-flash-line text-blue-600"></i>
                                Data Baptis
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Tempat Baptis
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.tempatBaptis}
                                        onChange={(e) =>
                                            handleChange(
                                                "tempatBaptis",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Nama gereja tempat baptis"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Tanggal Baptis
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.tanggalBaptis}
                                        onChange={(e) =>
                                            handleChange(
                                                "tanggalBaptis",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Data Orang Tua */}
                        <div className="bg-slate-50 rounded-lg p-5">
                            <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                <i className="ri-parent-line text-blue-600"></i>
                                Data Orang Tua
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Nama Ayah
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.ayahNama}
                                        onChange={(e) =>
                                            handleChange(
                                                "ayahNama",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Nama lengkap ayah"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Ayah Anggota Gereja
                                    </label>
                                    <select
                                        value={formData.ayahAnggotaGereja}
                                        onChange={(e) =>
                                            handleChange(
                                                "ayahAnggotaGereja",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Pilih...</option>
                                        <option value="Ya">Ya</option>
                                        <option value="Tidak">Tidak</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Nama Ibu
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.ibuNama}
                                        onChange={(e) =>
                                            handleChange(
                                                "ibuNama",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Nama lengkap ibu"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Ibu Anggota Gereja
                                    </label>
                                    <select
                                        value={formData.ibuAnggotaGereja}
                                        onChange={(e) =>
                                            handleChange(
                                                "ibuAnggotaGereja",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Pilih...</option>
                                        <option value="Ya">Ya</option>
                                        <option value="Tidak">Tidak</option>
                                    </select>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Alamat Orang Tua
                                    </label>
                                    <textarea
                                        value={formData.alamatOrangtua}
                                        onChange={(e) =>
                                            handleChange(
                                                "alamatOrangtua",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        rows="3"
                                        placeholder="Alamat lengkap orang tua"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Data Permohonan */}
                        <div className="bg-slate-50 rounded-lg p-5">
                            <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                <i className="ri-file-list-line text-blue-600"></i>
                                Data Permohonan
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Tempat Permohonan
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.tempatPermohonan}
                                        onChange={(e) =>
                                            handleChange(
                                                "tempatPermohonan",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Tanggal Permohonan
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.tanggalPermohonan}
                                        onChange={(e) =>
                                            handleChange(
                                                "tanggalPermohonan",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                                        Nama Pemohon
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.pemohonNama}
                                        onChange={(e) =>
                                            handleChange(
                                                "pemohonNama",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Nama yang mengajukan permohonan"
                                    />
                                </div>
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
        </div>
    );
};

export default function KatekisasiIndex({ auth, katekisasiList, statistics }) {
    const [previewModal, setPreviewModal] = useState({
        isOpen: false,
        katekisasi: null,
    });
    const [editModal, setEditModal] = useState({
        isOpen: false,
        katekisasi: null,
    });

    const handleCardClick = (katekisasi) => {
        setPreviewModal({ isOpen: true, katekisasi });
    };

    const handleEditClick = (e, katekisasi) => {
        e.stopPropagation(); // Prevent card click
        setEditModal({ isOpen: true, katekisasi });
    };

    const handleDownloadPDF = async (e, katekisasiId) => {
        e.stopPropagation(); // Prevent card click

        // Find the katekisasi data
        const katekisasi = katekisasiList.find((k) => k.id === katekisasiId);
        if (!katekisasi || !katekisasi.form_data) {
            alert("Data pengajuan tidak lengkap");
            return;
        }

        // Use form_data directly (already in correct format)
        const formData = katekisasi.form_data;

        const churchInfo = {
            name: "Gereja Kristen Indonesia Martadireja",
            address: "Jl. Martadireja No. 784, Purwokerto - 53113",
            phone: "(0281) 123456",
        };

        const logoUrl = null;

        try {
            const doc = await buildKatekisasiPdf({
                formData,
                churchInfo,
                logoUrl,
            });
            doc.save(
                `Katekisasi_${katekisasi.katekisasi_number || katekisasi.id}.pdf`,
            );
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("Gagal membuat PDF. Silakan coba lagi.");
        }
    };

    const handleSaveEdit = (katekisasiId, formData) => {
        router.put(
            route("member.pengajuan-layanan.katekisasi.update", katekisasiId),
            formData,
            {
                onSuccess: () => {
                    setEditModal({ isOpen: false, katekisasi: null });
                },
                onError: (errors) => {
                    console.error("Error updating katekisasi:", errors);
                },
            },
        );
    };

    return (
        <MemberLayout
            auth={auth}
            active="services"
            title="Pengajuan Katekisasi"
        >
            {({ darkMode }) => (
                <>
                    <Head title="Pengajuan Katekisasi" />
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
                                    Katekisasi (Sidi)
                                </li>
                            </ol>
                        </nav>

                        {/* Header */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm mb-6 mx-3 overflow-hidden">
                            <div className="p-6 md:p-8">
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                                    <div className="flex-1">
                                        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                                            Pengajuan Katekisasi (Sidi)
                                        </h1>
                                        <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-2xl">
                                            Daftar pengajuan katekisasi yang
                                            telah Anda ajukan. Katekisasi adalah
                                            proses pembelajaran iman Kristen
                                            untuk persiapan sidi.
                                        </p>
                                    </div>

                                    <div className="flex-shrink-0">
                                        <Link
                                            href={route(
                                                "member.pengajuan-layanan.katekisasi.create",
                                            )}
                                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 w-full sm:w-auto"
                                        >
                                            <i className="ri-add-line text-lg"></i>
                                            <span className="whitespace-nowrap">
                                                Ajukan Katekisasi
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
                                    List Pengajuan Katekisasi
                                </h2>
                                <div className="flex items-center gap-3">
                                    <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors">
                                        <i className="ri-filter-3-line"></i>
                                        <span>Filter</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        {/* Katekisasi List */}
                        <div className="mx-3">
                            {katekisasiList.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {katekisasiList.map((katekisasi) => (
                                        <div
                                            key={katekisasi.id}
                                            className="bg-white rounded-lg border border-slate-200 hover:shadow-md transition-all duration-200 cursor-pointer"
                                            style={{ padding: "16px" }}
                                            onClick={() =>
                                                handleCardClick(katekisasi)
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
                                                        {katekisasi.applicant_name ||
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
                                                                katekisasi.submissionDate
                                                            }
                                                        </div>
                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "11px",
                                                                color: "#94a3b8",
                                                            }}
                                                        >
                                                            Tanggal Permohonan
                                                        </div>
                                                    </div>

                                                    <div>
                                                        {katekisasi.status ===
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
                                                        {katekisasi.status ===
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
                                                                ⏱ Menunggu
                                                            </span>
                                                        )}
                                                        {katekisasi.status ===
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
                                                                ✗ Ditolak
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Status Information Messages */}
                                                {/* Approved Status */}
                                                {katekisasi.status ===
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
                                                            Pengajuan Katekisasi
                                                            atas nama{" "}
                                                            <strong>
                                                                {
                                                                    katekisasi.applicant_name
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
                                                {katekisasi.status ===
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
                                                            Pengajuan Katekisasi
                                                            atas nama{" "}
                                                            <strong>
                                                                {
                                                                    katekisasi.applicant_name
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
                                                {katekisasi.status ===
                                                    "rejected" &&
                                                    katekisasi.rejection_reason && (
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
                                                                    katekisasi.rejection_reason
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
                                                    {(katekisasi.status ===
                                                        "pending" ||
                                                        katekisasi.status ===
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
                                                                    katekisasi,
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
                                                    {katekisasi.status ===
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
                                                                    katekisasi.id,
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
                                        <i className="ri-book-line text-6xl text-slate-300"></i>
                                    </div>
                                    <h5 className="text-lg font-bold text-slate-700 mb-2">
                                        Belum Ada Pengajuan
                                    </h5>
                                    <p className="text-sm text-slate-500 mb-4">
                                        Anda belum mengajukan katekisasi apapun.
                                    </p>
                                    <Link
                                        href={route(
                                            "member.pengajuan-layanan.katekisasi.create",
                                        )}
                                        className="btn btn-warning"
                                    >
                                        <i className="ri-add-line me-2"></i>
                                        Ajukan Katekisasi
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Modals */}
                    <PreviewModal
                        isOpen={previewModal.isOpen}
                        onClose={() =>
                            setPreviewModal({ isOpen: false, katekisasi: null })
                        }
                        katekisasi={previewModal.katekisasi}
                    />

                    <EditModal
                        isOpen={editModal.isOpen}
                        onClose={() =>
                            setEditModal({ isOpen: false, katekisasi: null })
                        }
                        katekisasi={editModal.katekisasi}
                        onSave={handleSaveEdit}
                    />
                </>
            )}
        </MemberLayout>
    );
}

