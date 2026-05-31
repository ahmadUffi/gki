import { createPortal } from "react-dom";

export default function DeleteRegularGuestModal({ show, onClose, guest, onConfirm }) {
    if (!show || !guest) return null;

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
                <div className="border-b border-gray-200 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900">
                            Konfirmasi Hapus
                        </h3>
                        <button
                            type="button"
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <i className="ri-close-line text-2xl"></i>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="text-center mb-4">
                        <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                            <i className="ri-error-warning-line text-red-600 text-2xl"></i>
                        </div>
                    </div>
                    <p className="text-center text-gray-700 mb-2">
                        Apakah Anda yakin ingin menghapus tamu reguler dengan
                        gender{" "}
                        <strong className="text-gray-900">
                            {guest.gender}
                        </strong>
                        ?
                    </p>
                    <p className="text-center text-red-600 text-sm">
                        Tindakan ini tidak dapat dibatalkan.
                    </p>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end gap-3 rounded-b-2xl">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
                    >
                        Batal
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors shadow-sm"
                    >
                        Hapus
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
}