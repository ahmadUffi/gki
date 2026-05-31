import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function BulkOperationsBar({
    event,
    vipGuests,
    onUploadSuccess,
    onDeleteAllSuccess,
    onShowUploadModal,
    onShowDeleteAllModal,
}) {
    const [isExporting, setIsExporting] = useState(false);

    // Get total count from pagination data or event.vip_guests
    const totalGuests = vipGuests?.total || event.vip_guests?.length || 0;
    const hasGuests = totalGuests > 0;

    const handleExportExcel = async () => {
        setIsExporting(true);

        try {
            const response = await axios.get(
                route("admin.events.vip-guests.export", event.id),
                { responseType: "blob" },
            );

            // Create download link
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute(
                "download",
                `Tamu_VIP_${event.nama_event}_${new Date().toISOString().split("T")[0]}.xlsx`,
            );
            document.body.appendChild(link);
            link.click();
            link.remove();

            toast.success(`Berhasil export ${totalGuests} data tamu VIP`);
        } catch (error) {
            toast.error("Gagal export Excel");
            console.error("Export error:", error);
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="flex flex-wrap items-center gap-2">
            {/* Upload Excel Button */}
            <button
                onClick={onShowUploadModal}
                className="bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-1.5"
            >
                <i className="ri-upload-line text-base"></i>
                Upload Excel
            </button>

            {/* Delete All Button */}
            <button
                onClick={onShowDeleteAllModal}
                className="bg-red-600 text-white px-3 py-1.5 rounded-md hover:bg-red-700 transition-colors text-sm font-medium flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!hasGuests}
            >
                <i className="ri-delete-bin-line text-base"></i>
                Hapus Semua
            </button>

            {/* Export Excel Button */}
            <button
                onClick={handleExportExcel}
                disabled={isExporting || !hasGuests}
                className="bg-green-600 text-white px-3 py-1.5 rounded-md hover:bg-green-700 transition-colors text-sm font-medium flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <i
                    className={`ri-download-line text-base ${isExporting ? "animate-pulse" : ""}`}
                ></i>
                {isExporting ? "Exporting..." : "Export Excel"}
            </button>
        </div>
    );
}
