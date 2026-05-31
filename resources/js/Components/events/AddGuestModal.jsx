import { ScanLine, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";
import { createGuest } from "../../Pages/Admin/Events/service";

export default function AddGuestModal({ open, onClose }) {
    const [form, setForm] = useState({
        nama_tamu: "",
        asal: "",
        no_kursi: "",
        isinap: false,
        rfid: "",
        warna_kursi: "#5c5c5c",
        is_attended: false,
        attended_at: null,
    });

    if (!open) return null;

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        // Validasi field wajib - hanya nama_tamu yang wajib
        if (!form.nama_tamu.trim()) {
            toast.error("❌ Nama tamu wajib diisi");
            return;
        }

        const toastID = toast.loading("Menyimpan data tamu...");
        try {
            const res = await createGuest(form);
            if (res.success) {
                toast.success("✅ Data tamu berhasil disimpan", {
                    id: toastID,
                });
                onClose();
            } else {
                toast.error(`❌ Gagal menyimpan data tamu: ${res.message}`, {
                    id: toastID,
                });
            }

            setForm({
                nama_tamu: "",
                asal: "",
                no_kursi: "",
                warna_kursi: "#5c5c5c",
                isinap: false,
                rfid: "",
                is_attended: false,
                attended_at: null,
            });
        } catch (error) {
            toast.error(`❌ Terjadi kesalahan: ${error.message}`, {
                id: toastID,
            });
        }
    }

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl relative flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="flex-shrink-0 flex items-center justify-between px-6 py-4 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-900">
                        Tambah Data Tamu
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-900"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
                <div className="overflow-y-auto flex-1 px-6 py-4 space-y-4">
                    <div>
                        <label className="text-sm font-medium text-gray-600">
                            Nama <span className="text-red-500">*</span>
                        </label>
                        <input
                            name="nama_tamu"
                            value={form.nama_tamu}
                            onChange={handleChange}
                            required
                            className="w-full mt-1 rounded-lg border px-3 py-2 text-sm focus:outline-none focus:border-gray-900"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-600">
                            Asal
                        </label>
                        <input
                            name="asal"
                            value={form.asal}
                            onChange={handleChange}
                            className="w-full mt-1 rounded-lg border px-3 py-2 text-sm focus:outline-none focus:border-gray-900"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-600">
                            Tempat Duduk
                        </label>
                        <input
                            name="no_kursi"
                            value={form.no_kursi}
                            onChange={handleChange}
                            className="w-full mt-1 rounded-lg border px-3 py-2 text-sm focus:outline-none focus:border-gray-900"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <label className="text-sm font-medium text-gray-600">
                            Warna Kursi
                        </label>
                        <input
                            type="color"
                            name="warna_kursi"
                            value={form.warna_kursi}
                            onChange={handleChange}
                            className=" "
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-600">
                            RFID
                        </label>

                        <div className="relative mt-1 flex">
                            {/* Input */}
                            <input
                                name="rfid"
                                value={form.rfid}
                                onChange={handleChange}
                                className="w-full rounded-lg border px-3 py-2 pr-24 text-sm
        focus:outline-none focus:border-gray-900"
                                placeholder="Tempelkan kartu"
                            />

                            {/* Scan Button */}
                            <button
                                type="button"
                                onClick={() => console.log("Scan RFID")}
                                className="absolute right-1 top-1/2 -translate-y-1/2
        flex items-center gap-1 px-3 py-1.5
        rounded-md bg-gray-900 text-white text-xs
        hover:bg-gray-800 transition"
                                title="Scan RFID"
                            >
                                {/* contoh icon scan */}
                                Scan
                                <ScanLine size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            name="isinap"
                            checked={form.isinap}
                            onChange={handleChange}
                            className="h-4 w-4"
                        />
                        <span className="text-sm text-gray-700">Menginap</span>
                    </div>

                    {/* Actions */}
                    </div>
                    <div className="flex-shrink-0 flex justify-end gap-3 px-6 py-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg text-sm bg-gray-200 hover:bg-gray-300"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 cursor-pointer rounded-lg text-sm bg-gray-900 text-white hover:bg-gray-800"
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