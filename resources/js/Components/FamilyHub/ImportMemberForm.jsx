import { useState } from "react";
import MemberSearchCombobox from "@/Components/FamilyHub/MemberSearchCombobox";

export default function ImportMemberForm({
    data,
    setData,
    errors,
    onSubmit,
    onCancel,
    processing,
    selectedMember,
    setSelectedMember,
    handleSelectMember,
}) {
    const [currentStep, setCurrentStep] = useState(1);
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const steps = [
        { title: "Pilih Anggota", icon: "ri-search-line" },
        { title: "Hubungan", icon: "ri-group-line" },
        { title: "Konfirmasi", icon: "ri-checkbox-circle-line" },
    ];

    const renderStepContent = () => {
        switch (currentStep) {
            case 1: // Pilih Anggota
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">
                                Cari Anggota dari Database
                            </h3>
                            <p className="text-sm text-slate-500 mb-4">
                                Pilih anggota yang sudah terdaftar di sistem.
                            </p>
                            <div className="space-y-4">
                                <MemberSearchCombobox
                                    onSelect={handleSelectMember}
                                    errors={errors}
                                />
                                {selectedMember && (
                                    <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                                        <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                                            {selectedMember.full_name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")
                                                .substring(0, 2)
                                                .toUpperCase()}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-emerald-800">
                                                {selectedMember.full_name}
                                            </p>
                                            <p className="text-xs text-emerald-600">
                                                ID: {selectedMember.nomor_id}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedMember(null);
                                                setData("nomor_id", "");
                                            }}
                                            className="w-8 h-8 rounded-full bg-emerald-100 hover:bg-red-100 text-emerald-500 hover:text-red-500 flex items-center justify-center transition-colors flex-shrink-0"
                                            title="Hapus pilihan"
                                        >
                                            <i className="ri-close-line"></i>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );

            case 2: // Hubungan
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">
                                Hubungan Keluarga
                            </h3>
                            <p className="text-sm text-slate-500 mb-4">
                                Tentukan hubungan anggota ini dengan Anda.
                            </p>
                            <div className="space-y-4">
                                {/* Selected Member Info */}
                                {selectedMember && (
                                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                                        <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                                            {selectedMember.full_name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")
                                                .substring(0, 2)
                                                .toUpperCase()}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-slate-800">
                                                {selectedMember.full_name}
                                            </p>
                                            <p className="text-xs text-slate-600">
                                                ID: {selectedMember.nomor_id}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Hubungan Input */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Hubungan Keluarga{" "}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-4 focus:ring-emerald-500/10 outline-none ${
                                            errors.hubungan
                                                ? "border-red-500 bg-red-50"
                                                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 focus:border-emerald-500"
                                        }`}
                                        value={data.hubungan || ""}
                                        onChange={(e) =>
                                            setData("hubungan", e.target.value)
                                        }
                                        placeholder="cth. Anak, Istri, Suami, Orang Tua"
                                    />
                                    {errors.hubungan && (
                                        <p className="text-xs text-red-500 mt-1">
                                            {errors.hubungan}
                                        </p>
                                    )}
                                </div>

                                {/* Quick Select Buttons */}
                                <div>
                                    <p className="text-xs text-slate-500 mb-2">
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
                                                    setData("hubungan", rel)
                                                }
                                                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                                                    data.hubungan === rel
                                                        ? "bg-emerald-600 text-white"
                                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                                }`}
                                            >
                                                {rel}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 3: // Konfirmasi
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">
                                Konfirmasi Data
                            </h3>
                            <p className="text-sm text-slate-500 mb-4">
                                Periksa kembali data sebelum menyimpan.
                            </p>
                            <div className="space-y-4">
                                {/* Summary Card */}
                                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-6 border border-emerald-100">
                                    <div className="flex items-start gap-4">
                                        <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                                            {selectedMember?.full_name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")
                                                .substring(0, 2)
                                                .toUpperCase()}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-lg font-bold text-slate-800 mb-1">
                                                {selectedMember?.full_name}
                                            </h4>
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                                    <i className="ri-id-card-line"></i>
                                                    <span>
                                                        ID: {selectedMember?.nomor_id}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                                    <i className="ri-group-line"></i>
                                                    <span>
                                                        Hubungan:{" "}
                                                        <strong className="text-emerald-700">
                                                            {data.hubungan}
                                                        </strong>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Info Alert */}
                                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-100">
                                    <i className="ri-information-line text-blue-600 text-lg flex-shrink-0 mt-0.5"></i>
                                    <div className="text-sm text-blue-800">
                                        <p className="font-semibold mb-1">
                                            Informasi
                                        </p>
                                        <p className="text-blue-700">
                                            Data anggota akan ditambahkan ke
                                            dalam daftar keluarga Anda. Pastikan
                                            informasi sudah benar sebelum
                                            menyimpan.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    const canProceedToNextStep = () => {
        if (currentStep === 1) {
            return selectedMember !== null;
        }
        if (currentStep === 2) {
            return data.hubungan && data.hubungan.trim() !== "";
        }
        return true;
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
                            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-4 border border-emerald-100">
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                                        {selectedMember?.full_name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .substring(0, 2)
                                            .toUpperCase()}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-slate-800 mb-2">
                                            {selectedMember?.full_name}
                                        </p>
                                        <div className="space-y-1.5">
                                            <div className="flex items-center gap-2 text-xs text-slate-600">
                                                <i className="ri-id-card-line"></i>
                                                <span>ID: {selectedMember?.nomor_id}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-slate-600">
                                                <i className="ri-group-line"></i>
                                                <span>
                                                    Hubungan:{" "}
                                                    <strong className="text-emerald-700">
                                                        {data.hubungan}
                                                    </strong>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Warning Message */}
                            <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-100">
                                <i className="ri-information-line text-amber-600 text-lg flex-shrink-0 mt-0.5"></i>
                                <div className="text-sm text-amber-800">
                                    <p className="font-semibold mb-1">Perhatian</p>
                                    <p className="text-amber-700">
                                        Anggota ini akan ditambahkan ke dalam daftar keluarga Anda. 
                                        Pastikan informasi sudah benar sebelum melanjutkan.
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
                        <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <i className="ri-database-2-line text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">
                                Import dari Database
                            </h3>
                            <p className="text-sm text-slate-500">
                                Tambahkan anggota yang sudah terdaftar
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

                {/* Step Navigation */}
                <div className="flex items-center gap-0 overflow-x-auto pb-2 scrollbar-hide">
                    {steps.map((step, index) => {
                        const stepNumber = index + 1;
                        const isActive = currentStep === stepNumber;
                        const isCompleted = currentStep > stepNumber;

                        return (
                            <div
                                key={stepNumber}
                                className="flex items-center flex-shrink-0"
                            >
                                {/* Tab Button */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        // Allow going back to previous steps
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
                                            ${isActive ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200" : ""}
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
                                            ${isActive ? "text-emerald-600" : ""}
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
                        onClick={() =>
                            setCurrentStep(Math.max(1, currentStep - 1))
                        }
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
                                onClick={() =>
                                    setCurrentStep(
                                        Math.min(steps.length, currentStep + 1),
                                    )
                                }
                                disabled={!canProceedToNextStep()}
                                className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Selanjutnya
                                <i className="ri-arrow-right-line"></i>
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={handleSaveClick}
                                disabled={processing || !canProceedToNextStep()}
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
