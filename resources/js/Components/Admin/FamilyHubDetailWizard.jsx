import { useState } from "react";
import { formatDateForInput } from "@/utils/dateFormatter";

export default function FamilyHubDetailWizard({ item, onClose }) {
    const [currentStep, setCurrentStep] = useState(1);

    // Extract data from item
    const data = {
        nomor_id: item.nomor_id || '',
        nik: item.nik || '',
        nama: item.nama_anggota || '',
        nama_panggilan: item.nama_panggilan || '',
        jenis_kelamin: item.jenis_kelamin || '',
        no_hp: item.no_hp || '',
        email: item.email || '',
        alamat: item.alamat || '',
        hubungan: item.hubungan || '',
        tempat_lahir: item.tempat_lahir || '',
        tanggal_lahir: item.tanggal_lahir || '',
        status_nikah: item.status_nikah || '',
        golongan_darah: item.golongan_darah || '',
        gereja_asal: item.gereja_asal || '',
        pendidikan: item.pendidikan || '',
        profesi: item.profesi || '',
        status_baptis: item.status_baptis || '',
        tanggal_baptis: item.tanggal_baptis || '',
        tempat_baptis: item.tempat_baptis || '',
        tanggal_sidi: item.tanggal_sidi || '',
        catatan: item.catatan || '',
    };

    const renderInput = (
        id,
        label,
        type = "text",
        placeholder = "",
        options = null,
        required = false,
        colSpan = "col-md-6",
    ) => {
        const value = data[id] || '';
        const displayValue = type === "date" && value ? formatDateForInput(value) : value;

        return (
            <div className={`${colSpan} mb-20`}>
                <label className="form-label fw-semibold text-secondary-light text-sm mb-8">
                    {label}
                    {required && <span className="text-danger-600 ms-4">*</span>}
                </label>
                {type === "select" ? (
                    <select
                        className="form-control radius-8 bg-neutral-50 border-neutral-200"
                        value={displayValue}
                        disabled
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
                        className="form-control radius-8 bg-neutral-50 border-neutral-200"
                        rows="3"
                        placeholder={placeholder}
                        value={displayValue}
                        disabled
                    />
                ) : (
                    <input
                        type={type}
                        className="form-control radius-8 bg-neutral-50 border-neutral-200"
                        placeholder={placeholder}
                        value={displayValue}
                        disabled
                    />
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
                    <div>
                        <div className="mb-20">
                            <h6 className="text-md mb-8 fw-semibold">Data Personal</h6>
                            <p className="text-secondary-light text-sm mb-0">
                                Informasi identitas dasar anggota.
                            </p>
                        </div>
                        <div className="row">
                            {renderInput("nomor_id", "Nomor ID", "text", "Otomatis dari data jemaat", null, false, "col-md-6")}
                            {renderInput("nik", "Nomor NIK", "text", "320xxxxxxxxxxxxx", null, false, "col-md-6")}
                            {renderInput("nama", "Nama Lengkap Sesuai KTP", "text", "Nama lengkap anggota", null, true, "col-md-12")}
                            {renderInput("nama_panggilan", "Nama Panggilan", "text", "Biasa dipanggil", null, false, "col-md-6")}
                            {renderInput("jenis_kelamin", "Jenis Kelamin", "select", "", [
                                { value: "L", label: "Laki-laki" },
                                { value: "P", label: "Perempuan" },
                            ], false, "col-md-6")}
                        </div>
                    </div>
                );

            case 2: // Kontak
                return (
                    <div>
                        <div className="mb-20">
                            <h6 className="text-md mb-8 fw-semibold">Informasi Kontak</h6>
                            <p className="text-secondary-light text-sm mb-0">
                                Data kontak dan alamat anggota.
                            </p>
                        </div>
                        <div className="row">
                            {renderInput("no_hp", "Nomor HP/WhatsApp", "text", "08xxxxxxxxxx", null, false, "col-md-6")}
                            {renderInput("email", "Email", "email", "email@example.com", null, false, "col-md-6")}
                            {renderInput("alamat", "Alamat Lengkap", "textarea", "Alamat lengkap tempat tinggal", null, false, "col-md-12")}
                        </div>
                    </div>
                );

            case 3: // Keluarga
                return (
                    <div>
                        <div className="mb-20">
                            <h6 className="text-md mb-8 fw-semibold">Data Keluarga</h6>
                            <p className="text-secondary-light text-sm mb-0">
                                Informasi hubungan keluarga.
                            </p>
                        </div>
                        <div className="row">
                            {renderInput("hubungan", "Hubungan Keluarga", "text", "cth. Anak, Istri, Suami, Orang Tua", null, true, "col-md-12")}
                            {renderInput("tempat_lahir", "Tempat Lahir", "text", "Kota tempat lahir", null, false, "col-md-6")}
                            {renderInput("tanggal_lahir", "Tanggal Lahir", "date", "", null, false, "col-md-6")}
                            {renderInput("status_nikah", "Status Pernikahan", "select", "", [
                                { value: "B", label: "Belum Menikah" },
                                { value: "M", label: "Menikah" },
                                { value: "C", label: "Duda" },
                                { value: "T", label: "Janda" },
                            ], false, "col-md-6")}
                            {renderInput("golongan_darah", "Golongan Darah", "select", "", [
                                { value: "A", label: "A" },
                                { value: "B", label: "B" },
                                { value: "AB", label: "AB" },
                                { value: "O", label: "O" },
                            ], false, "col-md-6")}
                        </div>
                    </div>
                );

            case 4: // Gereja
                return (
                    <div>
                        <div className="mb-20">
                            <h6 className="text-md mb-8 fw-semibold">Informasi Gereja</h6>
                            <p className="text-secondary-light text-sm mb-0">
                                Data keanggotaan gereja.
                            </p>
                        </div>
                        <div className="row">
                            {renderInput("gereja_asal", "Gereja Asal", "text", "Nama gereja sebelumnya (jika ada)", null, false, "col-md-12")}
                            {renderInput("pendidikan", "Pendidikan Terakhir", "select", "", [
                                { value: "SD", label: "SD" },
                                { value: "SMP", label: "SMP" },
                                { value: "SMA", label: "SMA" },
                                { value: "D3", label: "D3" },
                                { value: "S1", label: "S1" },
                                { value: "S2", label: "S2" },
                                { value: "S3", label: "S3" },
                            ], false, "col-md-6")}
                            {renderInput("profesi", "Profesi/Pekerjaan", "text", "Pekerjaan saat ini", null, false, "col-md-6")}
                        </div>
                    </div>
                );

            case 5: // Sakramen
                return (
                    <div>
                        <div className="mb-20">
                            <h6 className="text-md mb-8 fw-semibold">Data Sakramen</h6>
                            <p className="text-secondary-light text-sm mb-0">
                                Informasi baptis dan sidi.
                            </p>
                        </div>
                        <div className="row">
                            {renderInput("status_baptis", "Status Baptis", "select", "", [
                                { value: "Sudah", label: "Sudah Baptis" },
                                { value: "Belum", label: "Belum Baptis" },
                            ], false, "col-md-6")}
                            {renderInput("tanggal_baptis", "Tanggal Baptis", "date", "", null, false, "col-md-6")}
                            {renderInput("tempat_baptis", "Tempat Baptis", "text", "Gereja tempat baptis", null, false, "col-md-6")}
                            {renderInput("tanggal_sidi", "Tanggal Sidi", "date", "", null, false, "col-md-6")}
                            {renderInput("catatan", "Catatan Tambahan", "textarea", "Catatan atau informasi tambahan", null, false, "col-md-12")}
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="card border-0 shadow-sm">
            {/* Header with Step Indicators */}
            <div className="card-header bg-base border-bottom py-16 px-24">
                <div className="d-flex align-items-center justify-content-between mb-20">
                    <div className="d-flex align-items-center gap-3">
                        <div className="w-40-px h-40-px rounded-circle bg-primary-50 text-primary-600 d-flex align-items-center justify-content-center">
                            <i className="ri-profile-line text-xl"></i>
                        </div>
                        <div>
                            <h5 className="card-title mb-0 fw-bold">Biodata Lengkap (Terverifikasi)</h5>
                            <p className="text-secondary-light text-sm mb-0">Lengkapi data anggota keluarga</p>
                        </div>
                    </div>
                </div>

                {/* Step Navigation */}
                <div className="d-flex align-items-center justify-content-center gap-2 overflow-auto">
                    {steps.map((step, index) => {
                        const stepNumber = index + 1;
                        const isActive = currentStep === stepNumber;
                        const isCompleted = currentStep > stepNumber;

                        return (
                            <div key={stepNumber} className="d-flex align-items-center flex-shrink-0">
                                {/* Step Button */}
                                <button
                                    type="button"
                                    onClick={() => setCurrentStep(stepNumber)}
                                    className="btn d-flex flex-column align-items-center gap-2 px-12 py-8 border-0 bg-transparent"
                                    style={{ minWidth: '90px' }}
                                >
                                    {/* Circle Icon */}
                                    <div
                                        className={`w-56-px h-56-px rounded-circle d-flex align-items-center justify-content-center fw-bold transition-all ${
                                            isActive 
                                                ? 'text-white shadow-lg' 
                                                : isCompleted 
                                                    ? 'bg-success-main text-white' 
                                                    : 'bg-neutral-200 text-secondary-light'
                                        }`}
                                        style={isActive ? { backgroundColor: '#4f46e5' } : {}}
                                    >
                                        {isCompleted ? (
                                            <i className="ri-check-line text-xxl"></i>
                                        ) : (
                                            <i className={`${step.icon} text-xxl`}></i>
                                        )}
                                    </div>
                                    {/* Label */}
                                    <span 
                                        className={`text-xs fw-semibold text-uppercase ${
                                            isCompleted 
                                                ? 'text-success-main' 
                                                : !isActive ? 'text-secondary-light' : ''
                                        }`}
                                        style={isActive ? { color: '#4f46e5' } : {}}
                                    >
                                        {step.title}
                                    </span>
                                </button>

                                {/* Connecting Line */}
                                {index < steps.length - 1 && (
                                    <div
                                        className={`flex-shrink-0 ${
                                            isCompleted ? 'bg-success-main' : 'bg-neutral-200'
                                        }`}
                                        style={{ width: '50px', height: '2px', marginBottom: '30px' }}
                                    ></div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Form Content */}
            <div className="card-body p-24">
                {renderStepContent()}
            </div>

            {/* Footer Navigation */}
            <div className="card-footer bg-base border-top py-16 px-24">
                <div className="d-flex align-items-center justify-content-between">
                    <button
                        type="button"
                        onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                        disabled={currentStep === 1}
                        className="btn btn-outline-secondary px-20 py-11"
                    >
                        <i className="ri-arrow-left-line me-8"></i>
                        Sebelumnya
                    </button>

                    <div className="d-flex gap-2">
                        {currentStep < steps.length ? (
                            <button
                                type="button"
                                onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
                                className="btn text-white px-20 py-11"
                                style={{ backgroundColor: '#4f46e5' }}
                            >
                                Selanjutnya
                                <i className="ri-arrow-right-line ms-8"></i>
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={onClose}
                                className="btn btn-secondary px-20 py-11"
                            >
                                <i className="ri-close-line me-8"></i>
                                Tutup
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
