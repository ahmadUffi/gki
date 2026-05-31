import { useState } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import toast from "react-hot-toast";

export default function DeleteAllModal({ show, onClose, event, onSuccess }) {
    const [isDeleting, setIsDeleting] = useState(false);

    if (!show) return null;

    const guestCount = event.vip_guests?.length || 0;

    const handleDeleteAll = async () => {
        setIsDeleting(true);

        try {
            const url = route("admin.events.vip-guests.delete-all", event.id);
            console.log("Delete all URL:", url);

            const response = await axios.delete(url);

            if (response.data.success) {
                toast.success(response.data.message);
                onSuccess();
                onClose();
            }
        } catch (error) {
            console.error("Delete all error:", error);
            console.error("Error response:", error.response);
            toast.error(
                error.response?.data?.message || "Gagal menghapus data tamu",
            );
        } finally {
            setIsDeleting(false);
        }
    };

    return createPortal(
        <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-2xl max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="border-b border-gray-200 px-8 py-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900 py-10">
                            Konfirmasi Hapus Semua
                        </h3>
                        <button
                            type="button"
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                            disabled={isDeleting}
                        >
                            <i className="ri-close-line text-2xl"></i>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="px-8 py-6 space-y-5">
                    {/* Warning Icon */}
                    <div className="flex justify-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                            <i className="ri-alert-line text-red-600 text-3xl"></i>
                        </div>
                    </div>

                    {/* Warning Message */}
                    <div className="text-center space-y-2">
                        <p className="text-gray-900 font-semibold text-lg">
                            Anda akan menghapus SEMUA tamu VIP
                        </p>
                        <p className="text-gray-600 text-sm">
                            Total{" "}
                            <strong className="text-red-600">
                                {guestCount} tamu
                            </strong>{" "}
                            akan dihapus dari event ini.
                        </p>
                    </div>

                    {/* Export Backup Button */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-start gap-3 flex-1">
                                <i className="ri-information-line text-blue-600 text-xl flex-shrink-0"></i>
                                <div className="text-sm text-blue-800">
                                    <p className="font-semibold mb-1">
                                        Backup Data Terlebih Dahulu
                                    </p>
                                    <p className="text-xs">
                                        Disarankan untuk export data sebelum
                                        menghapus
                                    </p>
                                </div>
                            </div>
                            <a
                                href={route(
                                    "admin.events.vip-guests.export",
                                    event.id,
                                )}
                                className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-8 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                onClick={(e) => {
                                    e.stopPropagation();
                                }}
                            >
                                <i className="ri-file-excel-line"></i>
                                Export Excel
                            </a>
                        </div>
                    </div>

                    {/* Danger Alert */}
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex gap-3">
                            <i className="ri-error-warning-line text-red-600 text-xl flex-shrink-0"></i>
                            <div className="text-sm text-red-800">
                                <p className="font-semibold mb-1">
                                    Tindakan ini tidak dapat dibatalkan!
                                </p>
                                <p className="text-xs">
                                    Semua data tamu VIP termasuk yang sudah
                                    check-in akan dihapus permanen.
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
                        className="px-6 py-8 border-[20] border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
                        disabled={isDeleting}
                    >
                        Batal
                    </button>
                    <button
                        type="button"
                        onClick={handleDeleteAll}
                        disabled={isDeleting}
                        className="px-6 py-8 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {isDeleting ? (
                            <>
                                <i className="ri-loader-4-line animate-spin"></i>
                                Menghapus...
                            </>
                        ) : (
                            <>
                                <i className="ri-delete-bin-line"></i>
                                Hapus Semua
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>,
        document.body,
    );
}
