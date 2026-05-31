import { createPortal } from "react-dom";

export default function AddRegularGuestModal({
    show,
    onClose,
    formData,
    setFormData,
    errors,
    onSubmit,
}) {
    if (!show) return null;

    return createPortal(
        <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-2xl max-w-md w-full flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex-shrink-0 border-b border-gray-200 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900">
                            Tambah Tamu Reguler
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

                {/* Form */}
                <form onSubmit={onSubmit}>
                    <div className="p-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                Gender <span className="text-red-500">*</span>
                            </label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="Laki-laki"
                                        checked={formData.gender === "Laki-laki"}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                gender: e.target.value,
                                            })
                                        }
                                        className="w-4 h-4 text-gray-900 focus:ring-gray-900"
                                    />
                                    <span className="text-sm font-medium text-gray-700">
                                        Laki-laki
                                    </span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="Perempuan"
                                        checked={formData.gender === "Perempuan"}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                gender: e.target.value,
                                            })
                                        }
                                        className="w-4 h-4 text-pink-600 focus:ring-pink-600"
                                    />
                                    <span className="text-sm font-medium text-gray-700">
                                        Perempuan
                                    </span>
                                </label>
                            </div>
                            {errors.gender && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.gender}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex-shrink-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end gap-3 rounded-b-2xl">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors shadow-sm"
                        >
                            Simpan
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
}