import { useState } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import toast from "react-hot-toast";

export default function UploadExcelModal({ show, onClose, event, onSuccess }) {
    const [uploadFile, setUploadFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    if (!show) return null;

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            const validTypes = [
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                "application/vnd.ms-excel",
            ];
            if (!validTypes.includes(file.type)) {
                toast.error("File harus berformat Excel (.xlsx atau .xls)");
                return;
            }

            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                toast.error("Ukuran file maksimal 5MB");
                return;
            }

            setUploadFile(file);
        }
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            handleFileChange({ target: { files: [file] } });
        }
    };

    const handleUpload = async () => {
        if (!uploadFile) {
            toast.error("Pilih file Excel terlebih dahulu");
            return;
        }

        setIsUploading(true);
        const formData = new FormData();
        formData.append("file", uploadFile);

        try {
            const response = await axios.post(
                route("admin.events.vip-guests.import", event.id),
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" },
                },
            );

            if (response.data.success) {
                const { success_count, skipped_count, errors, total_errors } =
                    response.data.data;

                // Show success message
                if (skipped_count > 0) {
                    const errorMsg =
                        total_errors > 20
                            ? `${total_errors} baris memiliki error (menampilkan 20 pertama)`
                            : `${total_errors} baris memiliki error`;

                    toast.success(
                        `Import selesai: ${success_count} berhasil, ${skipped_count} di-skip`,
                        { duration: 6000 },
                    );

                    // Show errors if any
                    if (errors.length > 0) {
                        console.group("📋 Import Errors");
                        errors.forEach((err) => {
                            console.warn(`Row ${err.row}: ${err.error}`);
                        });
                        console.groupEnd();

                        toast.error(
                            errorMsg + ". Cek console (F12) untuk detail.",
                            { duration: 8000 },
                        );
                    }
                } else {
                    toast.success(
                        `Berhasil import ${success_count} data tamu VIP`,
                        { duration: 4000 },
                    );
                }

                // Reset and close
                setUploadFile(null);
                onSuccess();
                onClose();
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Gagal upload Excel");
            console.error("Upload error:", error);
        } finally {
            setIsUploading(false);
        }
    };

    return createPortal(
        <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-2xl max-w-lg w-full"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="border-b border-gray-200 px-8 py-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900 py-10">
                            Upload Excel Tamu VIP
                        </h3>
                        <button
                            type="button"
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                            disabled={isUploading}
                        >
                            <i className="ri-close-line text-2xl"></i>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="px-8 py-6 space-y-5">
                    {/* Info */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex gap-3">
                            <i className="ri-information-line text-blue-600 text-xl flex-shrink-0"></i>
                            <div className="text-sm text-blue-800 flex-1">
                                <p className="font-semibold mb-1">
                                    Format Excel yang dibutuhkan:
                                </p>
                                <ul className="list-disc list-inside space-y-1 text-xs mb-2">
                                    <li>
                                        <strong>nama_tamu</strong> (wajib diisi,
                                        tidak boleh duplikat)
                                    </li>
                                    <li>
                                        no_kursi, asal (opsional, boleh
                                        duplikat)
                                    </li>
                                    <li>
                                        rfid (opsional, tidak boleh duplikat)
                                    </li>
                                    <li>isinap (Ya/Tidak)</li>
                                    <li>warna_kursi</li>
                                </ul>
                                <a
                                    href={route(
                                        "admin.events.vip-guests.template",
                                        event.id,
                                    )}
                                    className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-900 font-semibold text-xs underline"
                                >
                                    <i className="ri-download-line"></i>
                                    Download Template Excel
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* File Upload Area */}
                    <div
                        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                            dragActive
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-300 hover:border-gray-400"
                        }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        {uploadFile ? (
                            <div className="space-y-3">
                                <i className="ri-file-excel-2-line text-green-600 text-5xl"></i>
                                <div>
                                    <p className="font-semibold text-gray-900">
                                        {uploadFile.name}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        {(uploadFile.size / 1024).toFixed(2)} KB
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setUploadFile(null)}
                                    className="text-sm text-red-600 hover:text-red-700 font-medium"
                                    disabled={isUploading}
                                >
                                    Hapus file
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <i className="ri-upload-cloud-2-line text-gray-400 text-5xl"></i>
                                <div>
                                    <p className="text-gray-700 font-medium">
                                        Drag & drop file Excel di sini
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        atau klik untuk memilih file
                                    </p>
                                </div>
                                <label className="inline-block">
                                    <input
                                        type="file"
                                        accept=".xlsx,.xls"
                                        onChange={handleFileChange}
                                        className="hidden"
                                        disabled={isUploading}
                                    />
                                    <span className="cursor-pointer inline-block px-20 py-6 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors">
                                        Pilih File
                                    </span>
                                </label>
                                <p className="text-xs text-gray-500">
                                    Format: .xlsx, .xls (Max 5MB)
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Warning */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex gap-3">
                            <i className="ri-alert-line text-yellow-600 text-xl flex-shrink-0"></i>
                            <div className="text-sm text-yellow-800">
                                <p className="font-semibold mb-1">Perhatian:</p>
                                <p className="text-xs">
                                    Data dengan nama yang sama akan di-update.
                                    Data baru akan ditambahkan. RFID tidak boleh
                                    duplikat. No kursi boleh duplikat.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 px-8 py-4 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-6 py-8 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
                        disabled={isUploading}
                    >
                        Batal
                    </button>
                    <button
                        type="button"
                        onClick={handleUpload}
                        disabled={!uploadFile || isUploading}
                        className="px-6 py-8 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {isUploading ? (
                            <>
                                <i className="ri-loader-4-line animate-spin"></i>
                                Uploading...
                            </>
                        ) : (
                            <>
                                <i className="ri-upload-line"></i>
                                Upload
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
}