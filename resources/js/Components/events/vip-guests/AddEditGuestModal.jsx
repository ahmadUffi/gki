import { createPortal } from "react-dom";

export default function AddEditGuestModal({
    show,
    onClose,
    isEdit,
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
                className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex-shrink-0 border-b border-gray-200 px-6 py-4 rounded-t-2xl">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900">
                            {isEdit ? "Edit Data Tamu" : "Tambah Data Tamu"}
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
                <form
                    onSubmit={onSubmit}
                    className="flex flex-col flex-1 overflow-hidden"
                >
                    <div className="overflow-y-auto flex-1 p-6 space-y-5">
                        {/* Nama Tamu */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nama Tamu{" "}
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                                value={formData.nama_tamu}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        nama_tamu: e.target.value,
                                    })
                                }
                                placeholder="Masukkan nama tamu"
                                required
                            />
                            {errors.nama_tamu && (
                                <p className="text-red-500 text-xs mt-1.5">
                                    {errors.nama_tamu}
                                </p>
                            )}
                        </div>

                        {/* Asal */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Asal
                            </label>
                            <input
                                type="text"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                                value={formData.asal}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        asal: e.target.value,
                                    })
                                }
                                placeholder="Masukkan asal tamu"
                            />
                            {errors.asal && (
                                <p className="text-red-500 text-xs mt-1.5">
                                    {errors.asal}
                                </p>
                            )}
                        </div>

                        {/* Tempat Duduk */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Tempat Duduk
                            </label>
                            <input
                                type="text"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                                value={formData.no_kursi}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        no_kursi: e.target.value,
                                    })
                                }
                                placeholder="Contoh: A1, B2"
                            />
                            {errors.no_kursi && (
                                <p className="text-red-500 text-xs mt-1.5">
                                    {errors.no_kursi}
                                </p>
                            )}
                        </div>

                        {/* Warna Kursi */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Warna Kursi
                            </label>
                            <div className="flex items-center gap-3">
                                <input
                                    type="color"
                                    name="warna_kursi"
                                    value={formData.warna_kursi || "#5c5c5c"}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            warna_kursi: e.target.value,
                                        })
                                    }
                                    className="h-11 w-16 rounded-lg border-2 border-gray-300 cursor-pointer hover:border-gray-400 transition-colors"
                                />
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={formData.warna_kursi || "#5c5c5c"}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                warna_kursi: e.target.value,
                                            })
                                        }
                                        placeholder="#5c5c5c"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* RFID */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                RFID
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 pr-24 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                                    value={formData.rfid}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            rfid: e.target.value,
                                        })
                                    }
                                    placeholder="Tempelkan kartu"
                                />
                                <button
                                    type="button"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-medium hover:bg-gray-800 transition-colors"
                                    title="Scan RFID"
                                >
                                    <span>Scan</span>
                                    <i className="ri-qr-scan-line text-sm"></i>
                                </button>
                            </div>
                            {errors.rfid && (
                                <p className="text-red-500 text-xs mt-1.5">
                                    {errors.rfid}
                                </p>
                            )}
                        </div>

                        {/* Isinap */}
                        <div className="flex items-center gap-3 pt-2">
                            <input
                                type="checkbox"
                                id="isinap"
                                name="isinap"
                                checked={formData.isinap}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        isinap: e.target.checked,
                                    })
                                }
                                className="h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-2 focus:ring-gray-900 cursor-pointer"
                            />
                            <label
                                htmlFor="isinap"
                                className="text-sm font-medium text-gray-700 cursor-pointer"
                            >
                                Menginap
                            </label>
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