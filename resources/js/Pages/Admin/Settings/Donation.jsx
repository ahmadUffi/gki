import { Head, Link, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function DonationSettings({ settings, bankAccounts }) {
    const { flash, errors: pageErrors } = usePage().props;

    const { data, setData, post, processing, errors, setError, clearErrors } =
        useForm({
            address: settings?.["donation.address"] || "",
            service_hours: settings?.["donation.service_hours"] || "",
            phone_number: settings?.["donation.phone_number"] || "",
            whatsapp_number: settings?.["donation.whatsapp_number"] || "",
            email: settings?.["donation.email"] || "",
            qr_code: null,
        });

    // QR code preview state
    const [qrPreview, setQrPreview] = useState(
        settings?.["donation.qr_code"]
            ? `/storage/${settings["donation.qr_code"]}`
            : null,
    );

    // Bank account modal states
    const [showBankModal, setShowBankModal] = useState(false);
    const [editingBank, setEditingBank] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deletingBank, setDeletingBank] = useState(null);

    // Bank account form
    const {
        data: bankData,
        setData: setBankData,
        post: postBank,
        put: putBank,
        delete: deleteBank,
        processing: bankProcessing,
        errors: bankErrors,
        reset: resetBankForm,
    } = useForm({
        account_number: "",
        bank_name: "",
        account_holder_name: "",
        category: "Operasional",
    });

    // Handle flash messages
    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData("qr_code", file);

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setQrPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCancelPreview = () => {
        // Reset data
        setData("qr_code", null);
        
        // Reset preview to original or null
        const originalPreview = settings?.["donation.qr_code"]
            ? `/storage/${settings["donation.qr_code"]}`
            : null;
        
        setQrPreview(originalPreview);
        
        // Reset file input
        const fileInput = document.getElementById('qr_code_input');
        if (fileInput) {
            fileInput.value = '';
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Clear any previous errors
        clearErrors();

        // Prevent double submission
        if (processing) {
            return;
        }

        // Client-side validation for required fields
        const requiredFields = [
            { field: "address", label: "Alamat" },
            { field: "service_hours", label: "Jam Pelayanan" },
            { field: "phone_number", label: "Nomor Telepon" },
            { field: "whatsapp_number", label: "Nomor WhatsApp" },
            { field: "email", label: "Email" },
        ];

        let hasError = false;
        requiredFields.forEach(({ field, label }) => {
            if (!data[field] || data[field].trim() === "") {
                setError(field, `${label} wajib diisi`);
                hasError = true;
            }
        });

        // Email format validation
        if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            setError("email", "Format email tidak valid");
            hasError = true;
        }

        if (hasError) {
            toast.error("Silakan lengkapi semua field yang wajib diisi");
            return;
        }

        post(route("admin.settings.donation.update"), {
            forceFormData: true,
            preserveScroll: true,
            preserveState: true, // Preserve form state on error
            onError: (errors) => {
                // Errors are automatically handled by Inertia
                // Form data is preserved via Laravel's withInput()
                const errorCount = Object.keys(errors).length;
                if (errorCount === 1 && errors.qr_code) {
                    toast.error(
                        "Terjadi kesalahan pada QR code. Informasi kontak mungkin sudah tersimpan.",
                    );
                } else {
                    toast.error(
                        `Terjadi ${errorCount} kesalahan. Silakan periksa form Anda.`,
                    );
                }
            },
            onSuccess: () => {
                // Success message is handled via flash
                // Reset QR code file input but keep other data
                setData("qr_code", null);
                // Reset QR preview if needed
                if (!flash?.error) {
                    // Only reset preview if there's no error (complete success)
                    // If there's partial success, keep the preview
                }
            },
        });
    };

    // Bank account handlers
    const openAddBankModal = () => {
        resetBankForm();
        setEditingBank(null);
        setShowBankModal(true);
    };

    const openEditBankModal = (bank) => {
        setEditingBank(bank);
        setBankData({
            account_number: bank.account_number,
            bank_name: bank.bank_name,
            account_holder_name: bank.account_holder_name,
            category: bank.category,
        });
        setShowBankModal(true);
    };

    const closeBankModal = () => {
        setShowBankModal(false);
        setEditingBank(null);
        resetBankForm();
    };

    const handleBankSubmit = (e) => {
        e.preventDefault();
        if (editingBank) {
            putBank(
                route("admin.settings.bank-accounts.update", editingBank.id),
                {
                    onSuccess: () => {
                        closeBankModal();
                    },
                },
            );
        } else {
            postBank(route("admin.settings.bank-accounts.store"), {
                onSuccess: () => {
                    closeBankModal();
                },
            });
        }
    };

    const openDeleteModal = (bank) => {
        setDeletingBank(bank);
        setShowDeleteModal(true);
    };

    const closeDeleteModal = () => {
        setShowDeleteModal(false);
        setDeletingBank(null);
    };

    const handleDelete = () => {
        if (deletingBank) {
            deleteBank(
                route("admin.settings.bank-accounts.destroy", deletingBank.id),
                {
                    onSuccess: () => {
                        closeDeleteModal();
                    },
                },
            );
        }
    };

    // Group bank accounts by category
    const groupedBankAccounts = bankAccounts.reduce((acc, bank) => {
        if (!acc[bank.category]) {
            acc[bank.category] = [];
        }
        acc[bank.category].push(bank);
        return acc;
    }, {});

    const categories = [
        "Operasional",
        "Pembangunan & Pemeliharaan",
        "Bejana Kasih",
    ];

    return (
        <AdminLayout>
            <Head title="Donation Settings - Admin GKI" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Donation Settings</h6>
                <ul className="d-flex align-items-center gap-2">
                    <li className="fw-medium">
                        <Link
                            href={route("admin.dashboard")}
                            className="d-flex align-items-center gap-1 hover-text-primary"
                        >
                            <i className="ri-home-smile-line text-lg"></i>
                            Dashboard
                        </Link>
                    </li>
                    <li>-</li>
                    <li className="fw-medium">Manajemen Konten</li>
                    <li>-</li>
                    <li className="fw-medium">Donation Settings</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">
                        Donation Settings
                    </h5>
                    <p className="text-sm text-secondary-light mb-0 mt-1">
                        Kelola informasi kontak dan rekening bank untuk donasi
                    </p>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        {/* Contact Information Section */}
                        <div className="mb-24 pb-24 border-bottom">
                            <h6 className="fw-semibold mb-2">
                                Informasi Kontak
                            </h6>
                            <div className="row g-3">
                                <div className="col-12">
                                    <label className="form-label">
                                        Alamat{" "}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <textarea
                                        className={`form-control ${errors.address ? "is-invalid" : ""}`}
                                        rows={3}
                                        placeholder="Masukkan alamat lengkap gereja"
                                        value={data.address}
                                        onChange={(e) =>
                                            setData("address", e.target.value)
                                        }
                                        maxLength={300}
                                    />
                                    <small className="text-muted">
                                        {data.address.length}/300 karakter
                                    </small>
                                    {errors.address && (
                                        <div className="invalid-feedback d-block">
                                            {errors.address}
                                        </div>
                                    )}
                                </div>

                                <div className="col-12">
                                    <label className="form-label">
                                        Jam Pelayanan{" "}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.service_hours ? "is-invalid" : ""}`}
                                        placeholder="Contoh: Senin - Jumat, 08:00 - 16:00"
                                        value={data.service_hours}
                                        onChange={(e) =>
                                            setData(
                                                "service_hours",
                                                e.target.value,
                                            )
                                        }
                                        maxLength={200}
                                    />
                                    <small className="text-muted">
                                        {data.service_hours.length}/200 karakter
                                    </small>
                                    {errors.service_hours && (
                                        <div className="invalid-feedback">
                                            {errors.service_hours}
                                        </div>
                                    )}
                                </div>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        Nomor Telepon{" "}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        className={`form-control ${errors.phone_number ? "is-invalid" : ""}`}
                                        placeholder="Contoh: (0281) 1234567"
                                        value={data.phone_number}
                                        onChange={(e) =>
                                            setData(
                                                "phone_number",
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.phone_number && (
                                        <div className="invalid-feedback">
                                            {errors.phone_number}
                                        </div>
                                    )}
                                </div>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        Nomor WhatsApp{" "}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        className={`form-control ${errors.whatsapp_number ? "is-invalid" : ""}`}
                                        placeholder="Contoh: 08123456789"
                                        value={data.whatsapp_number}
                                        onChange={(e) =>
                                            setData(
                                                "whatsapp_number",
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.whatsapp_number && (
                                        <div className="invalid-feedback">
                                            {errors.whatsapp_number}
                                        </div>
                                    )}
                                </div>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        Alamat Email{" "}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        className={`form-control ${errors.email ? "is-invalid" : ""}`}
                                        placeholder="Contoh: info@gkimartadireja.org"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                    />
                                    {errors.email && (
                                        <div className="invalid-feedback">
                                            {errors.email}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* QR Code Section */}
                        <div className="mb-24 pb-24 border-bottom">
                            <h6 className="fw-semibold mb-2">
                                QR Code Transfer Bank
                            </h6>
                            <p className="text-sm text-secondary-light mb-16">
                                Upload QR code untuk memudahkan donatur melakukan transfer
                            </p>
                            <div className="row g-3">
                                <div className="col-lg-7">
                                    <label className="form-label">
                                        QR Code untuk Transfer
                                    </label>
                                    <div className="upload-card-wrapper">
                                        <div
                                            className={`upload-card ${errors.qr_code ? "border-danger" : ""}`}
                                        >
                                            <input
                                                id="qr_code_input"
                                                type="file"
                                                className="upload-card-input"
                                                accept="image/jpeg,image/png,image/webp"
                                                onChange={handleImageChange}
                                            />
                                            <label
                                                htmlFor="qr_code_input"
                                                className="upload-card-label"
                                            >
                                                <i className="ri-upload-cloud-2-line text-primary-600 text-xxl mb-2"></i>
                                                <h6 className="text-md mb-1">
                                                    Klik atau drag file ke sini
                                                </h6>
                                                <p className="text-sm text-secondary-light mb-0">
                                                    Maksimal ukuran 2 MB (PNG, JPEG)
                                                </p>
                                            </label>
                                        </div>
                                    </div>
                                    {errors.qr_code && (
                                        <div
                                            className="text-danger mt-2"
                                            style={{ fontSize: "14px" }}
                                        >
                                            {errors.qr_code}
                                        </div>
                                    )}
                                </div>
                                <div className="col-lg-5">
                                    <label className="form-label">Preview File</label>
                                    {qrPreview ? (
                                        <div className="preview-card">
                                            <div className="preview-image-wrapper mb-3">
                                                <img
                                                    src={qrPreview}
                                                    alt="QR Code Preview"
                                                    className="preview-image"
                                                    style={{ objectFit: "contain" }}
                                                />
                                            </div>
                                            <div className="preview-details">
                                                <p className="text-sm mb-1">
                                                    <strong>Gambar:</strong> {data.qr_code?.name || "qr_code.jpg"}
                                                </p>
                                                <p className="text-sm mb-1">
                                                    <strong>Type:</strong> {data.qr_code?.type || "JPEG File"}
                                                </p>
                                                {data.qr_code && (
                                                    <button
                                                        type="button"
                                                        onClick={handleCancelPreview}
                                                        className="btn btn-sm btn-outline-danger w-100"
                                                    >
                                                        Batalkan
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="preview-card-empty">
                                            <p className="text-secondary-light text-center mb-0">
                                                Belum ada file yang dipilih
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Submit Buttons */}
                        <div className="d-flex align-items-center gap-3">
                            <button
                                type="submit"
                                className="btn btn-primary px-20 py-11"
                                disabled={processing}
                                title={
                                    processing
                                        ? "Sedang menyimpan..."
                                        : "Simpan pengaturan donasi"
                                }
                            >
                                {processing ? (
                                    <>
                                        <span
                                            className="spinner-border spinner-border-sm me-2"
                                            role="status"
                                            aria-hidden="true"
                                        ></span>
                                        Menyimpan...
                                    </>
                                ) : (
                                    "Simpan Pengaturan"
                                )}
                            </button>
                            <Link
                                href={route("admin.dashboard")}
                                className="btn btn-outline-secondary px-20 py-11"
                                disabled={processing}
                            >
                                Batal
                            </Link>
                        </div>
                    </form>
                </div>
            </div>

            {/* Bank Accounts Section */}
            <div className="card mt-24">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex justify-content-between align-items-center">
                    <div>
                        <h5 className="card-title mb-0">Rekening Bank</h5>
                        <p className="text-sm text-secondary-light mb-0 mt-1">
                            Kelola daftar rekening bank untuk donasi
                        </p>
                    </div>
                    <button
                        type="button"
                        className="btn btn-primary px-20 py-11"
                        onClick={openAddBankModal}
                    >
                        Tambah Rekening
                    </button>
                </div>
                <div className="card-body">
                    {bankAccounts.length === 0 ? (
                        <div className="text-center py-5">
                            <p className="text-secondary-light mt-3">
                                Belum ada rekening bank yang terdaftar
                            </p>
                        </div>
                    ) : (
                        categories.map((category) => {
                            const accounts =
                                groupedBankAccounts[category] || [];
                            if (accounts.length === 0) return null;

                            return (
                                <div key={category} className="mb-4">
                                    <h6 className="fw-semibold mb-3 text-primary">
                                        {category}
                                    </h6>
                                    <div className="row g-3">
                                        {accounts.map((bank) => (
                                            <div
                                                key={bank.id}
                                                className="col-md-6 col-lg-4"
                                            >
                                                <div className="card border">
                                                    <div className="card-body">
                                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                                            <div>
                                                                <h6 className="fw-semibold mb-1">
                                                                    {
                                                                        bank.bank_name
                                                                    }
                                                                </h6>
                                                                <p className="text-sm text-secondary-light mb-0">
                                                                    {
                                                                        bank.account_holder_name
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="mb-3">
                                                            <p className="text-xs text-secondary-light mb-1">
                                                                Nomor Rekening
                                                            </p>
                                                            <p className="fw-semibold mb-0">
                                                                {
                                                                    bank.account_number
                                                                }
                                                            </p>
                                                        </div>
                                                        <div className="d-flex gap-2">
                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-outline-primary flex-grow-1"
                                                                onClick={() =>
                                                                    openEditBankModal(
                                                                        bank,
                                                                    )
                                                                }
                                                            >
                                                                Edit
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-outline-danger flex-grow-1"
                                                                onClick={() =>
                                                                    openDeleteModal(
                                                                        bank,
                                                                    )
                                                                }
                                                            >
                                                                Hapus
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Bank Account Modal */}
            {showBankModal && (
                <div
                    className="modal fade show"
                    style={{
                        display: "block",
                        backgroundColor: "rgba(0,0,0,0.5)",
                    }}
                    tabIndex="-1"
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {editingBank
                                        ? "Edit Rekening Bank"
                                        : "Tambah Rekening Bank"}
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={closeBankModal}
                                ></button>
                            </div>
                            <form onSubmit={handleBankSubmit}>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Nama Bank{" "}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            className={`form-control ${bankErrors.bank_name ? "is-invalid" : ""}`}
                                            placeholder="Contoh: Bank BCA"
                                            value={bankData.bank_name}
                                            onChange={(e) =>
                                                setBankData(
                                                    "bank_name",
                                                    e.target.value,
                                                )
                                            }
                                            maxLength={100}
                                        />
                                        {bankErrors.bank_name && (
                                            <div className="invalid-feedback">
                                                {bankErrors.bank_name}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Nomor Rekening{" "}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            className={`form-control ${bankErrors.account_number ? "is-invalid" : ""}`}
                                            placeholder="Contoh: 1234567890"
                                            value={bankData.account_number}
                                            onChange={(e) =>
                                                setBankData(
                                                    "account_number",
                                                    e.target.value,
                                                )
                                            }
                                            maxLength={50}
                                        />
                                        {bankErrors.account_number && (
                                            <div className="invalid-feedback">
                                                {bankErrors.account_number}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Nama Pemilik Rekening{" "}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            className={`form-control ${bankErrors.account_holder_name ? "is-invalid" : ""}`}
                                            placeholder="Contoh: GKI Martadireja"
                                            value={bankData.account_holder_name}
                                            onChange={(e) =>
                                                setBankData(
                                                    "account_holder_name",
                                                    e.target.value,
                                                )
                                            }
                                            maxLength={100}
                                        />
                                        {bankErrors.account_holder_name && (
                                            <div className="invalid-feedback">
                                                {bankErrors.account_holder_name}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Kategori{" "}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <select
                                            className={`form-select ${bankErrors.category ? "is-invalid" : ""}`}
                                            value={bankData.category}
                                            onChange={(e) =>
                                                setBankData(
                                                    "category",
                                                    e.target.value,
                                                )
                                            }
                                        >
                                            <option value="Operasional">
                                                Operasional
                                            </option>
                                            <option value="Pembangunan & Pemeliharaan">
                                                Pembangunan & Pemeliharaan
                                            </option>
                                            <option value="Bejana Kasih">
                                                Bejana Kasih
                                            </option>
                                        </select>
                                        {bankErrors.category && (
                                            <div className="invalid-feedback">
                                                {bankErrors.category}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={closeBankModal}
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={bankProcessing}
                                    >
                                        {bankProcessing ? (
                                            <>
                                                <span
                                                    className="spinner-border spinner-border-sm me-2"
                                                    role="status"
                                                    aria-hidden="true"
                                                ></span>
                                                Menyimpan...
                                            </>
                                        ) : (
                                            <>
                                                <i className="ri-save-line me-2"></i>
                                                Simpan
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteModal && deletingBank && (
                <div
                    className="modal fade show"
                    style={{
                        display: "block",
                        backgroundColor: "rgba(0,0,0,0.5)",
                    }}
                    tabIndex="-1"
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Hapus Rekening Bank
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={closeDeleteModal}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <p>
                                    Apakah Anda yakin ingin menghapus rekening
                                    bank berikut?
                                </p>
                                <div className="card bg-light">
                                    <div className="card-body">
                                        <p className="mb-1">
                                            <strong>Bank:</strong>{" "}
                                            {deletingBank.bank_name}
                                        </p>
                                        <p className="mb-1">
                                            <strong>Nomor Rekening:</strong>{" "}
                                            {deletingBank.account_number}
                                        </p>
                                        <p className="mb-0">
                                            <strong>Pemilik:</strong>{" "}
                                            {deletingBank.account_holder_name}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-danger mt-3 mb-0">
                                    <i className="ri-alert-line me-1"></i>
                                    Tindakan ini tidak dapat dibatalkan.
                                </p>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={closeDeleteModal}
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={handleDelete}
                                    disabled={bankProcessing}
                                >
                                    {bankProcessing ? (
                                        <>
                                            <span
                                                className="spinner-border spinner-border-sm me-2"
                                                role="status"
                                                aria-hidden="true"
                                            ></span>
                                            Menghapus...
                                        </>
                                    ) : (
                                        <>
                                            <i className="ri-delete-bin-line me-2"></i>
                                            Hapus
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                .upload-card-wrapper {
                    position: relative;
                }
                .upload-card {
                    border: 2px dashed #d1d5db;
                    border-radius: 8px;
                    padding: 40px 20px;
                    text-align: center;
                    transition: all 0.3s ease;
                    background-color: #f9fafb;
                }
                .upload-card:hover {
                    border-color: #3b82f6;
                    background-color: #eff6ff;
                }
                .upload-card-input {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    top: 0;
                    left: 0;
                    opacity: 0;
                    cursor: pointer;
                }
                .upload-card-label {
                    cursor: pointer;
                    margin: 0;
                }
                .text-xxl {
                    font-size: 48px;
                }
                .preview-card {
                    border: 1px solid #e5e7eb;
                    border-radius: 8px;
                    padding: 16px;
                    background-color: #ffffff;
                    height: 100%;
                }
                .preview-card-empty {
                    border: 1px dashed #d1d5db;
                    border-radius: 8px;
                    padding: 40px 16px;
                    background-color: #f9fafb;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 200px;
                }
                .preview-image-wrapper {
                    width: 100%;
                    height: 200px;
                    border-radius: 6px;
                    overflow: hidden;
                    background-color: #f3f4f6;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .preview-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .preview-details {
                    font-size: 14px;
                }
                .preview-details p {
                    margin-bottom: 8px;
                    color: #6b7280;
                }
                .preview-details strong {
                    color: #374151;
                    font-weight: 600;
                }
            `}</style>
        </AdminLayout>
    );
}
