import { useState } from "react";
import { formatDateForInput } from "@/utils/dateFormatter";

export default function ManualInputForm({ auth, data, setData, errors, onSubmit, onCancel, processing }) {
    const [currentStep, setCurrentStep] = useState(1);
    const [validationErrors, setValidationErrors] = useState({});
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const updateData = (field, value) => {
        setData(field, value);
        // Clear validation error when user types
        if (validationErrors[field]) {
            setValidationErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    // Define required fields for each step
    const requiredFieldsByStep = {
        1: ['nama'], // Personal: Nama Lengkap
        2: [], // Kontak: Semua optional
        3: ['hubungan'], // Keluarga: Hubungan Keluarga
        4: [], // Gereja: Semua optional
        5: [], // Sakramen: Semua optional
    };

    // Validate current step
    const validateCurrentStep = () => {
        const requiredFields = requiredFieldsByStep[currentStep] || [];
        const newErrors = {};

        requiredFields.forEach(field => {
            if (!data[field] || data[field].trim() === '') {
                newErrors[field] = `Field ini wajib diisi`;
            }
        });

        setValidationErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Check if can proceed to next step
    const canProceedToNextStep = () => {
        const requiredFields = requiredFieldsByStep[currentStep] || [];
        return requiredFields.every(field => data[field] && data[field].trim() !== '');
    };

    // Handle next step with validation
    const handleNextStep = () => {
        if (validateCurrentStep()) {
            setCurrentStep(Math.min(steps.length, currentStep + 1));
        }
    };

    // Handle save button click - show confirmation modal
    const handleSaveClick = () => {
        setShowConfirmModal(true);
    };

    // Handle confirmed submit
    const handleConfirmedSubmit = (e) => {
        e.preventDefault();
        setShowConfirmModal(false);
        onSubmit(e);
    };

    const renderInput = (
        id,
        label,
        type = "text",
        placeholder = "",
        options = null,
        required = false,
        colSpan = "col-span-12 md:col-span-6",
        disabled = false,
    ) => {
        const isError = errors[id] || validationErrors[id] ? true : false;
        const errorMessage = errors[id] || validationErrors[id];

        return (
            <div className={`flex flex-col gap-1.5 ${colSpan}`}>
                <label
                    htmlFor={id}
                    className="text-sm font-medium text-slate-700/80 pl-1"
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
                {type === "select" ? (
                    <select
                        id={id}
                        value={data[id] || ""}
                        onChange={(e) => updateData(id, e.target.value)}
                        disabled={disabled}
                        className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-4 focus:ring-emerald-500/10 outline-none
                        ${disabled ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed" : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 focus:border-emerald-500"}
                        ${isError ? "border-red-500 bg-red-50" : ""}`}
                    >
                        <option value="">Pilih {label}</option>
                        {options?.map((opt, i) => (
                            <option key={i} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                ) : type === "textarea" ? (
                    <textarea
                        id={id}
                        rows="3"
                        placeholder={placeholder}
                        value={data[id] || ""}
                        onChange={(e) => updateData(id, e.target.value)}
                        disabled={disabled}
                        className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-4 focus:ring-emerald-500/10 outline-none resize-none
                        ${disabled ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed" : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 focus:border-emerald-500"}
                        ${isError ? "border-red-500 bg-red-50" : ""}`}
                    />
                ) : (
                    <input
                        id={id}
                        type={type}
                        placeholder={placeholder}
                        value={
                            type === "date"
                                ? formatDateForInput(data[id])
                                : data[id] || ""
                        }
                        onChange={(e) => updateData(id, e.target.value)}
                        disabled={disabled}
                        className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-4 focus:ring-emerald-500/10 outline-none
                        ${disabled ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed" : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 focus:border-emerald-500"}
                        ${isError ? "border-red-500 bg-red-50" : ""}`}
                    />
                )}
                {isError && (
                    <span className="text-xs text-red-500 pl-1">
                        {errorMessage}
                    </span>
                )}
            </div>
        );
    };

    const steps = [
        { title: "Personal", icon: "ri-user-smile-line" },
        { title: "Kontak", icon: "ri-contacts-book-2-line" },
        { title: "Keluarga", icon: "ri-group-line" },
        { title: "Gereja", icon: "ri-home-heart-line" },
        { title: "Sakramen", icon: "ri-water-flash-line" },
    ];

    const renderStepContent = () => {
        switch (currentStep) {
            case 1: // Personal
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">
                                Data Personal
                            </h3>
                            <p className="text-sm text-slate-500 mb-4">
                                Informasi identitas dasar anggota.
                            </p>
                            <div className="grid grid-cols-12 gap-4">
                                {renderInput(
                                    "nomor_id",
                                    "Nomor ID",
                                    "text",
                                    "Otomatis dari data jemaat",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6",
                                    true // disabled
                                )}
                                {renderInput(
                                    "nik",
                                    "Nomor NIK",
                                    "text",
                                    "320xxxxxxxxxxxxx",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "nama",
                                    "Nama Lengkap Sesuai KTP",
                                    "text",
                                    "Nama lengkap anggota",
                                    null,
                                    true,
                                    "col-span-12"
                                )}
                                {renderInput(
                                    "nama_panggilan",
                                    "Nama Panggilan",
                                    "text",
                                    "Biasa dipanggil",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "jenis_kelamin",
                                    "Jenis Kelamin",
                                    "select",
                                    "",
                                    [
                                        { value: "L", label: "Laki-laki" },
                                        { value: "P", label: "Perempuan" },
                                    ],
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                            </div>
                        </div>
                    </div>
                );

            case 2: // Kontak
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">
                                Informasi Kontak
                            </h3>
                            <p className="text-sm text-slate-500 mb-4">
                                Data kontak dan alamat anggota.
                            </p>
                            <div className="grid grid-cols-12 gap-4">
                                {renderInput(
                                    "no_hp",
                                    "Nomor HP/WhatsApp",
                                    "text",
                                    "08xxxxxxxxxx",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "email",
                                    "Email",
                                    "email",
                                    "email@example.com",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "alamat",
                                    "Alamat Lengkap",
                                    "textarea",
                                    "Alamat lengkap tempat tinggal",
                                    null,
                                    false,
                                    "col-span-12"
                                )}
                            </div>
                        </div>
                    </div>
                );

            case 3: // Keluarga
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">
                                Data Keluarga
                            </h3>
                            <p className="text-sm text-slate-500 mb-4">
                                Informasi hubungan keluarga.
                            </p>
                            <div className="grid grid-cols-12 gap-4">
                                {renderInput(
                                    "hubungan",
                                    "Hubungan Keluarga",
                                    "text",
                                    "cth. Anak, Istri, Suami, Orang Tua",
                                    null,
                                    true,
                                    "col-span-12"
                                )}
                                
                                {/* Quick Select Buttons */}
                                <div className="col-span-12">
                                    <p className="text-xs text-slate-500 mb-2 pl-1">
                                        Pilih cepat:
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            "Suami",
                                            "Istri",
                                            "Anak",
                                            "Ayah",
                                            "Ibu",
                                            "Kakak",
                                            "Adik",
                                        ].map((rel) => (
                                            <button
                                                key={rel}
                                                type="button"
                                                onClick={() =>
                                                    updateData("hubungan", rel)
                                                }
                                                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                                                    data.hubungan === rel
                                                        ? "bg-indigo-600 text-white"
                                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                                }`}
                                            >
                                                {rel}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {renderInput(
                                    "tempat_lahir",
                                    "Tempat Lahir",
                                    "text",
                                    "Kota tempat lahir",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "tanggal_lahir",
                                    "Tanggal Lahir",
                                    "date",
                                    "",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "status_nikah",
                                    "Status Pernikahan",
                                    "select",
                                    "",
                                    [
                                        { value: "B", label: "Belum Menikah" },
                                        { value: "M", label: "Menikah" },
                                        { value: "C", label: "Duda" },
                                        { value: "T", label: "Janda" },
                                    ],
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "golongan_darah",
                                    "Golongan Darah",
                                    "select",
                                    "",
                                    [
                                        { value: "A", label: "A" },
                                        { value: "B", label: "B" },
                                        { value: "AB", label: "AB" },
                                        { value: "O", label: "O" },
                                    ],
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                            </div>
                        </div>
                    </div>
                );

            case 4: // Gereja
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">
                                Informasi Gereja
                            </h3>
                            <p className="text-sm text-slate-500 mb-4">
                                Data keanggotaan gereja.
                            </p>
                            <div className="grid grid-cols-12 gap-4">
                                {renderInput(
                                    "gereja_asal",
                                    "Gereja Asal",
                                    "text",
                                    "Nama gereja sebelumnya (jika ada)",
                                    null,
                                    false,
                                    "col-span-12"
                                )}
                                {renderInput(
                                    "pendidikan",
                                    "Pendidikan Terakhir",
                                    "select",
                                    "",
                                    [
                                        { value: "SD", label: "SD" },
                                        { value: "SMP", label: "SMP" },
                                        { value: "SMA", label: "SMA" },
                                        { value: "D3", label: "D3" },
                                        { value: "S1", label: "S1" },
                                        { value: "S2", label: "S2" },
                                        { value: "S3", label: "S3" },
                                    ],
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "profesi",
                                    "Profesi/Pekerjaan",
                                    "text",
                                    "Pekerjaan saat ini",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                            </div>
                        </div>
                    </div>
                );

            case 5: // Sakramen
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">
                                Data Sakramen
                            </h3>
                            <p className="text-sm text-slate-500 mb-4">
                                Informasi baptis dan sidi.
                            </p>
                            <div className="grid grid-cols-12 gap-4">
                                {renderInput(
                                    "status_baptis",
                                    "Status Baptis",
                                    "select",
                                    "",
                                    [
                                        { value: "Sudah", label: "Sudah Baptis" },
                                        { value: "Belum", label: "Belum Baptis" },
                                    ],
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "tanggal_baptis",
                                    "Tanggal Baptis",
                                    "date",
                                    "",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "tempat_baptis",
                                    "Tempat Baptis",
                                    "text",
                                    "Gereja tempat baptis",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "tanggal_sidi",
                                    "Tanggal Sidi",
                                    "date",
                                    "",
                                    null,
                                    false,
                                    "col-span-12 md:col-span-6"
                                )}
                                {renderInput(
                                    "catatan",
                                    "Catatan Tambahan",
                                    "textarea",
                                    "Catatan atau informasi tambahan",
                                    null,
                                    false,
                                    "col-span-12"
                                )}
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <>
            {/* Confirmation Modal */}
            {showConfirmModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fadeIn">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full animate-slideUp">
                        {/* Modal Header */}
                        <div className="p-6 border-b border-slate-100">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                                    <i className="ri-alert-line text-2xl"></i>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-800">
                                        Konfirmasi Penyimpanan Data
                                    </h3>
                                    <p className="text-sm text-slate-500">
                                        Pastikan data sudah benar
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 space-y-4">
                            {/* Data Summary */}
                            <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                                <div className="flex items-start gap-3">
                                    <i className="ri-user-line text-slate-600 mt-0.5"></i>
                                    <div className="flex-1">
                                        <p className="text-xs text-slate-500 mb-0.5">Nama Lengkap</p>
                                        <p className="text-sm font-semibold text-slate-800">
                                            {data.nama || '-'}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <i className="ri-group-line text-slate-600 mt-0.5"></i>
                                    <div className="flex-1">
                                        <p className="text-xs text-slate-500 mb-0.5">Hubungan Keluarga</p>
                                        <p className="text-sm font-semibold text-slate-800">
                                            {data.hubungan || '-'}
                                        </p>
                                    </div>
                                </div>
                                {data.no_hp && (
                                    <div className="flex items-start gap-3">
                                        <i className="ri-phone-line text-slate-600 mt-0.5"></i>
                                        <div className="flex-1">
                                            <p className="text-xs text-slate-500 mb-0.5">No. HP</p>
                                            <p className="text-sm font-semibold text-slate-800">
                                                {data.no_hp}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Warning Message */}
                            <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-100">
                                <i className="ri-information-line text-amber-600 text-lg flex-shrink-0 mt-0.5"></i>
                                <div className="text-sm text-amber-800">
                                    <p className="font-semibold mb-1">Perhatian</p>
                                    <p className="text-amber-700">
                                        Data yang sudah disimpan akan ditambahkan ke dalam daftar keluarga Anda. 
                                        Pastikan semua informasi sudah benar sebelum melanjutkan.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-6 border-t border-slate-100 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setShowConfirmModal(false)}
                                disabled={processing}
                                className="flex-1 px-4 py-2.5 rounded-lg font-medium text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50 transition-colors"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                onClick={handleConfirmedSubmit}
                                disabled={processing}
                                className="flex-1 px-4 py-2.5 rounded-lg font-medium text-sm bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                            >
                                {processing ? (
                                    <>
                                        <i className="ri-loader-4-line animate-spin"></i>
                                        Menyimpan...
                                    </>
                                ) : (
                                    <>
                                        <i className="ri-check-line"></i>
                                        Ya, Simpan Data
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Form */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm animate-slideDown">
            {/* Header */}
            <div className="p-6 border-b border-slate-100">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                            <i className="ri-profile-line text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">
                                Biodata Lengkap (Terverifikasi)
                            </h3>
                            <p className="text-sm text-slate-500">
                                Lengkapi data anggota keluarga
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onCancel}
                        className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 hover:bg-slate-100 flex items-center justify-center"
                    >
                        <i className="ri-close-line"></i>
                    </button>
                </div>

                {/* Tab Navigation */}
                <div className="flex items-center gap-0 overflow-x-auto pb-2 scrollbar-hide">
                    {steps.map((step, index) => {
                        const stepNumber = index + 1;
                        const isActive = currentStep === stepNumber;
                        const isCompleted = currentStep > stepNumber;

                        return (
                            <div key={stepNumber} className="flex items-center flex-shrink-0">
                                {/* Tab Button */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        // Only allow going back to previous steps
                                        if (stepNumber < currentStep) {
                                            setCurrentStep(stepNumber);
                                        }
                                    }}
                                    disabled={stepNumber > currentStep}
                                    className="flex flex-col items-center gap-2 px-3 py-2 transition-all disabled:cursor-not-allowed"
                                >
                                    {/* Circle Icon */}
                                    <div
                                        className={`w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold transition-all
                                            ${isActive ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : ""}
                                            ${isCompleted ? "bg-emerald-600 text-white" : ""}
                                            ${!isActive && !isCompleted ? "bg-slate-200 text-slate-400" : ""}
                                        `}
                                    >
                                        {isCompleted ? (
                                            <i className="ri-check-line"></i>
                                        ) : (
                                            <i className={step.icon}></i>
                                        )}
                                    </div>
                                    {/* Label */}
                                    <span
                                        className={`text-xs font-semibold uppercase tracking-wider transition-all
                                            ${isActive ? "text-indigo-600" : ""}
                                            ${isCompleted ? "text-emerald-600" : ""}
                                            ${!isActive && !isCompleted ? "text-slate-400" : ""}
                                        `}
                                    >
                                        {step.title}
                                    </span>
                                </button>

                                {/* Connecting Line */}
                                {index < steps.length - 1 && (
                                    <div
                                        className={`h-0.5 w-12 md:w-16 transition-all
                                            ${isCompleted ? "bg-emerald-600" : "bg-slate-200"}
                                        `}
                                    ></div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Form Content */}
            <form onSubmit={(e) => e.preventDefault()} className="p-6">
                <div className="mb-6">{renderStepContent()}</div>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                    <button
                        type="button"
                        onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                        disabled={currentStep === 1}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <i className="ri-arrow-left-line"></i>
                        Sebelumnya
                    </button>

                    <div className="flex gap-3">
                        {currentStep < steps.length ? (
                            <button
                                type="button"
                                onClick={handleNextStep}
                                disabled={!canProceedToNextStep()}
                                className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Selanjutnya
                                <i className="ri-arrow-right-line"></i>
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={handleSaveClick}
                                disabled={processing}
                                className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors"
                            >
                                <i className="ri-save-line"></i>
                                Simpan Data
                            </button>
                        )}
                    </div>
                </div>
            </form>
        </div>
        </>
    );
}
