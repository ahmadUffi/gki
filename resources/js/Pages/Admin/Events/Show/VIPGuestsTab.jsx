import { useState, useEffect } from "react";
import { router } from "@inertiajs/react";
import BulkOperationsBar from "@/Components/events/vip-guests/BulkOperationsBar";
import UploadExcelModal from "@/Components/events/vip-guests/UploadExcelModal";
import DeleteAllModal from "@/Components/events/vip-guests/DeleteAllModal";
import AddEditGuestModal from "@/Components/events/vip-guests/AddEditGuestModal";
import DeleteGuestModal from "@/Components/events/vip-guests/DeleteGuestModal";

export default function VIPGuestsTab({ event, vipGuests, mode = "list" }) {
    const [showModal, setShowModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedGuest, setSelectedGuest] = useState(null);
    const [isEdit, setIsEdit] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);

    // Bulk operations states
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [showDeleteAllModal, setShowDeleteAllModal] = useState(false);

    const [formData, setFormData] = useState({
        nama_tamu: "",
        no_kursi: "",
        warna_kursi: "",
        asal: "",
        isinap: false,
        rfid: "",
    });
    const [errors, setErrors] = useState({});
    const [searchQuery, setSearchQuery] = useState("");
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    const handleAdd = () => {
        setIsEdit(false);
        setSelectedGuest(null);
        setFormData({
            nama_tamu: "",
            no_kursi: "",
            warna_kursi: "#5c5c5c",
            asal: "",
            isinap: false,
            rfid: "",
        });
        setErrors({});
        setShowModal(true);
    };

    const handleRefresh = () => {
        setIsRefreshing(true);
        router.reload({
            only: ["event", "vipGuests"],
            preserveScroll: true,
            onFinish: () => {
                setTimeout(() => {
                    setIsRefreshing(false);
                }, 500);
            },
        });
    };

    // Bulk operations handlers
    const handleBulkOperationSuccess = () => {
        router.reload({ only: ["event", "vipGuests"], preserveScroll: true });
    };

    const handleEdit = (guest) => {
        setIsEdit(true);
        setSelectedGuest(guest);
        setFormData({
            nama_tamu: guest.nama_tamu || "",
            no_kursi: guest.no_kursi || "",
            warna_kursi: guest.warna_kursi || "#5c5c5c",
            asal: guest.asal || "",
            isinap: guest.isinap || false,
            rfid: guest.rfid || "",
        });
        setErrors({});
        setShowModal(true);
    };

    const handleDelete = (guest) => {
        setSelectedGuest(guest);
        setShowDeleteModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrors({});

        const data = {
            nama_tamu: formData.nama_tamu,
            no_kursi: formData.no_kursi || null,
            warna_kursi: formData.warna_kursi || "#5c5c5c",
            asal: formData.asal || null,
            isinap: formData.isinap,
            rfid: formData.rfid || null,
        };

        if (isEdit && selectedGuest) {
            router.put(
                route("admin.events.vip-guests.update", {
                    eventId: event.id,
                    id: selectedGuest.id,
                }),
                data,
                {
                    onSuccess: () => {
                        setShowModal(false);
                        router.reload({ only: ["event"] });
                    },
                    onError: (errors) => {
                        setErrors(errors);
                    },
                    preserveScroll: true,
                },
            );
        } else {
            router.post(
                route("admin.events.vip-guests.store", event.id),
                data,
                {
                    onSuccess: () => {
                        setShowModal(false);
                        router.reload({ only: ["event"] });
                    },
                    onError: (errors) => {
                        setErrors(errors);
                    },
                    preserveScroll: true,
                },
            );
        }
    };

    const confirmDelete = () => {
        if (selectedGuest) {
            router.delete(
                route("admin.events.vip-guests.destroy", {
                    eventId: event.id,
                    id: selectedGuest.id,
                }),
                {
                    onSuccess: () => {
                        setShowDeleteModal(false);
                        setSelectedGuest(null);
                        router.reload({ only: ["event"] });
                    },
                    onError: (errors) => {
                        console.error("Error deleting VIP guest:", errors);
                        alert("Gagal menghapus tamu VIP");
                    },
                    preserveScroll: true,
                },
            );
        }
    };

    const formatDateTime = (dateTime) => {
        if (!dateTime) return "-";
        return new Date(dateTime).toLocaleString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    // Filter guests based on mode
    const getFilteredGuests = () => {
        // vipGuests is now a plain array (not paginated object)
        const guests = vipGuests || event.vip_guests || [];

        if (mode === "arrivals") {
            // Only show guests who have checked in
            return guests.filter((guest) => guest.is_attended);
        }

        // Show all guests for "list" mode
        return guests;
    };

    const filteredGuests = getFilteredGuests();

    // Filter guests by search query - searches ALL data
    const searchedGuests = filteredGuests.filter((guest) => {
        if (!searchQuery) return true;

        const query = searchQuery.toLowerCase();
        return (
            guest.nama_tamu?.toLowerCase().includes(query) ||
            guest.asal?.toLowerCase().includes(query) ||
            guest.rfid?.toLowerCase().includes(query) ||
            guest.no_kursi?.toLowerCase().includes(query)
        );
    });

    // Client-side pagination
    const totalSearched = searchedGuests.length;
    const totalPages = Math.ceil(totalSearched / entriesPerPage);

    // Reset to page 1 when search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery]);

    const startIndex = (currentPage - 1) * entriesPerPage;
    const endIndex = startIndex + entriesPerPage;
    const paginatedGuests = searchedGuests.slice(startIndex, endIndex);

    // Pagination metadata
    const paginationMeta = {
        total: totalSearched,
        from: totalSearched > 0 ? startIndex + 1 : 0,
        to: Math.min(endIndex, totalSearched),
        current_page: currentPage,
        last_page: totalPages,
    };

    // Generate page numbers for pagination
    const getPageNumbers = () => {
        const pages = [];
        const maxVisible = 7; // Show max 7 page numbers

        if (totalPages <= maxVisible) {
            // Show all pages if total is less than max
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);

            if (currentPage > 3) {
                pages.push("...");
            }

            // Show pages around current page
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (currentPage < totalPages - 2) {
                pages.push("...");
            }

            // Always show last page
            if (totalPages > 1) {
                pages.push(totalPages);
            }
        }

        return pages;
    };

    // Mode Arrivals: Show only checked-in guests
    if (mode === "arrivals") {
        // Calculate statistics from event.vip_guests (all VIP guests)
        const allVipGuests = event.vip_guests || [];
        const totalGuests = allVipGuests.length;
        const attendedGuests = allVipGuests.filter(
            (guest) => guest.is_attended,
        ).length;
        const notAttendedGuests = totalGuests - attendedGuests;

        const formatTime = (dateTime) => {
            if (!dateTime) return "-";
            return new Date(dateTime).toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
            });
        };

        return (
            <div className="space-y-6 max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            Daftar Tamu sudah Hadir
                        </h2>
                        <p className="text-sm text-gray-600 mt-1">
                            List seluruh tamu yang sudah Hadir
                        </p>
                    </div>
                    <button
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                        className="bg-gray-900 text-white px-8 py-8 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <i
                            className={`ri-refresh-line ${isRefreshing ? "animate-spin" : ""}`}
                        ></i>
                        {isRefreshing ? "Memuat..." : "Refresh"}
                    </button>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Total Tamu VIP */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">
                                Total Tamu VIP
                            </p>
                            <p className="text-3xl font-bold text-gray-900">
                                {totalGuests}
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                            <i className="ri-user-star-line text-white text-2xl"></i>
                        </div>
                    </div>

                    {/* Sudah Datang */}
                    <div className="bg-green-50 rounded-lg shadow-sm border border-green-200 p-5 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-green-700 mb-1">
                                Sudah Datang
                            </p>
                            <p className="text-3xl font-bold text-green-900">
                                {attendedGuests}
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                            <i className="ri-checkbox-circle-line text-white text-2xl"></i>
                        </div>
                    </div>

                    {/* Belum Datang */}
                    <div className="bg-red-50 rounded-lg shadow-sm border border-red-200 p-5 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-red-700 mb-1">
                                Belum Datang
                            </p>
                            <p className="text-3xl font-bold text-red-900">
                                {notAttendedGuests}
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                            <i className="ri-close-circle-line text-white text-2xl"></i>
                        </div>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    {/* Controls */}
                    <div className="px-6 py-4 flex items-center justify-between border-b border-gray-200">
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600 font-medium">Show</span>
                            <select
                                value={entriesPerPage}
                                onChange={(e) =>
                                    setEntriesPerPage(Number(e.target.value))
                                }
                                className="border border-gray-300 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 bg-white appearance-none pr-6 w-[70px] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%236B7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_0.2rem_center] bg-no-repeat"
                            >
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                            </select>
                            <span className="text-sm text-gray-600 font-medium">
                                entries
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                placeholder="Cari nama / asal / kursi..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-gray-900 w-64"
                            />
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        {searchedGuests.length > 0 ? (
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-900 text-white">
                                        <th className="text-left py-3 px-4 text-sm font-semibold">
                                            No
                                        </th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold">
                                            Nama
                                        </th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold">
                                            Jam Datang
                                        </th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold">
                                            Asal
                                        </th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold">
                                            No Kursi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {searchedGuests
                                        .slice(startIndex, endIndex)
                                        .map((guest, index) => (
                                            <tr
                                                key={guest.id}
                                                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                                            >
                                                <td className="py-3 px-4 text-sm text-gray-900">
                                                    {startIndex + index + 1}
                                                </td>
                                                <td className="py-3 px-4">
                                                    <div className="font-medium text-gray-900">
                                                        {guest.nama_tamu}
                                                    </div>
                                                    {guest.isinap && (
                                                        <span className="inline-block mt-1 px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-800 rounded">
                                                            Menginap
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="py-3 px-4 text-sm text-gray-600">
                                                    {formatTime(
                                                        guest.attended_at,
                                                    )}
                                                </td>
                                                <td className="py-3 px-4 text-sm text-gray-600">
                                                    {guest.asal || "-"}
                                                </td>
                                                <td className="py-3 px-4">
                                                    {guest.no_kursi ? (
                                                        <span
                                                            className="inline-block px-3 py-1 rounded font-bold text-white text-sm"
                                                            style={{
                                                                backgroundColor:
                                                                    guest.warna_kursi ||
                                                                    "#5c5c5c",
                                                            }}
                                                        >
                                                            {guest.no_kursi}
                                                        </span>
                                                    ) : (
                                                        <span
                                                            className="inline-block w-8 h-8 rounded"
                                                            style={{
                                                                backgroundColor:
                                                                    guest.warna_kursi ||
                                                                    "#5c5c5c",
                                                            }}
                                                            title={`Warna: ${guest.warna_kursi || "#5c5c5c"}`}
                                                        ></span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="text-center py-12">
                                <i className="ri-user-star-line text-gray-300 text-5xl"></i>
                                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                                    {searchQuery
                                        ? "Tidak ada hasil pencarian"
                                        : "Belum Ada Tamu VIP yang Check-in"}
                                </h3>
                                <p className="text-gray-600 mt-2">
                                    {searchQuery
                                        ? `Tidak ditemukan tamu dengan kata kunci "${searchQuery}"`
                                        : "Tamu VIP yang sudah check-in akan muncul di sini"}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Footer info */}
                    {searchedGuests.length > 0 && (
                        <div className="px-6 py-4 border-t border-gray-200">
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                                {/* Info */}
                                <div className="text-sm text-gray-600">
                                    Menampilkan {paginationMeta.from} sampai{" "}
                                    {paginationMeta.to} dari{" "}
                                    {paginationMeta.total} data
                                    {searchQuery &&
                                        totalSearched !==
                                            filteredGuests.length &&
                                        ` (difilter dari ${filteredGuests.length} total data)`}
                                </div>

                                {/* Pagination Controls */}
                                {totalPages > 1 && (
                                    <div className="flex items-center gap-1">
                                        {/* Previous Button */}
                                        <button
                                            onClick={() =>
                                                setCurrentPage((p) =>
                                                    Math.max(1, p - 1),
                                                )
                                            }
                                            disabled={currentPage === 1}
                                            className="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <svg
                                                className="w-4 h-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15 19l-7-7 7-7"
                                                />
                                            </svg>
                                        </button>

                                        {/* Page Numbers */}
                                        {getPageNumbers().map(
                                            (pageNum, idx) => {
                                                if (pageNum === "...") {
                                                    return (
                                                        <span
                                                            key={`ellipsis-${idx}`}
                                                            className="w-9 h-9 flex items-center justify-center text-gray-400"
                                                        >
                                                            ...
                                                        </span>
                                                    );
                                                }

                                                return (
                                                    <button
                                                        key={pageNum}
                                                        onClick={() =>
                                                            setCurrentPage(
                                                                pageNum,
                                                            )
                                                        }
                                                        className={`w-9 h-9 flex items-center justify-center text-sm font-medium rounded transition-colors ${
                                                            currentPage ===
                                                            pageNum
                                                                ? "bg-gray-900 text-white"
                                                                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                                                        }`}
                                                    >
                                                        {pageNum}
                                                    </button>
                                                );
                                            },
                                        )}

                                        {/* Next Button */}
                                        <button
                                            onClick={() =>
                                                setCurrentPage((p) =>
                                                    Math.min(totalPages, p + 1),
                                                )
                                            }
                                            disabled={
                                                currentPage === totalPages
                                            }
                                            className="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <svg
                                                className="w-4 h-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 5l7 7-7 7"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Mode List: Show all guests with CRUD functionality
    return (
        <div className="space-y-4 max-w-6xl mx-auto">
            {/* Header Section - Outside card */}
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                        Daftar Tamu
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                        List seluruh tamu yang terdaftar
                    </p>
                </div>
                <button
                    onClick={handleAdd}
                    className="bg-gray-900 text-white px-8 py-8 rounded-md hover:bg-gray-800 transition-colors text-sm font-medium flex items-center gap-2"
                >
                    <i className="ri-add-line"></i>
                    Tambah Tamu
                </button>
            </div>

            {/* Bulk Operations Bar - Outside card */}
            <BulkOperationsBar
                event={event}
                vipGuests={vipGuests}
                onUploadSuccess={handleBulkOperationSuccess}
                onDeleteAllSuccess={handleBulkOperationSuccess}
                onShowUploadModal={() => setShowUploadModal(true)}
                onShowDeleteAllModal={() => setShowDeleteAllModal(true)}
            />

            {/* Table Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {/* Controls: Show entries & Search */}
                <div className="px-4 py-3 flex items-center justify-between border-b border-gray-200">
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600 font-medium">Show</span>
                        <select
                            value={entriesPerPage}
                            onChange={(e) =>
                                setEntriesPerPage(Number(e.target.value))
                            }
                            className="border border-gray-300 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 bg-white appearance-none pr-6 w-[70px] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%236B7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_0.2rem_center] bg-no-repeat"
                        >
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                            <option value={100}>100</option>
                        </select>
                        <span className="text-sm text-gray-600 font-medium">entries</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            placeholder="Cari nama / asal / kursi..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-gray-900 w-64"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-hidden">
                    {searchedGuests.length > 0 ? (
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-900 text-white">
                                    <th className="text-left py-3 px-6 text-sm font-semibold first:rounded-tl-lg">
                                        No
                                    </th>
                                    <th className="text-left py-3 px-6 text-sm font-semibold">
                                        Nama
                                    </th>
                                    <th className="text-left py-3 px-6 text-sm font-semibold">
                                        RFID
                                    </th>
                                    <th className="text-left py-3 px-6 text-sm font-semibold">
                                        Asal
                                    </th>
                                    <th className="text-left py-3 px-6 text-sm font-semibold">
                                        No Kursi
                                    </th>
                                    <th className="text-center py-3 px-6 text-sm font-semibold first:rounded-tr-lg last:rounded-tr-lg">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {searchedGuests
                                    .slice(startIndex, endIndex)
                                    .map((guest, index) => (
                                        <tr
                                            key={guest.id}
                                            className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                                        >
                                            <td className="py-3 px-6 text-sm text-gray-900">
                                                {startIndex + index + 1}
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="font-medium text-gray-900">
                                                    {guest.nama_tamu}
                                                </div>
                                                {guest.isinap && (
                                                    <span className="inline-block mt-1 px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-800 rounded">
                                                        Menginap
                                                    </span>
                                                )}
                                            </td>
                                            <td className="py-3 px-6 text-sm text-gray-600">
                                                {guest.rfid || "-"}
                                            </td>
                                            <td className="py-3 px-6 text-sm text-gray-600">
                                                {guest.asal || "-"}
                                            </td>
                                            <td className="py-3 px-6">
                                                {guest.no_kursi ? (
                                                    <span
                                                        className="inline-block px-3 py-1 rounded font-bold text-white text-sm"
                                                        style={{
                                                            backgroundColor:
                                                                guest.warna_kursi ||
                                                                "#5c5c5c",
                                                        }}
                                                    >
                                                        {guest.no_kursi}
                                                    </span>
                                                ) : (
                                                    <span
                                                        className="inline-block w-8 h-8 rounded"
                                                        style={{
                                                            backgroundColor:
                                                                guest.warna_kursi ||
                                                                "#5c5c5c",
                                                        }}
                                                        title={`Warna: ${guest.warna_kursi || "#5c5c5c"}`}
                                                    ></span>
                                                )}
                                            </td>
                                            <td className="py-3 px-6 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        onClick={() =>
                                                            handleEdit(guest)
                                                        }
                                                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 transition-colors"
                                                        title="Edit tamu"
                                                    >
                                                        <i className="ri-edit-line text-lg"></i>
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(guest)
                                                        }
                                                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 transition-colors"
                                                        title="Hapus tamu"
                                                    >
                                                        <i className="ri-delete-bin-line text-lg"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="text-center py-12">
                            <i className="ri-user-star-line text-gray-300 text-5xl"></i>
                            <h3 className="mt-4 text-lg font-semibold text-gray-900">
                                {searchQuery
                                    ? "Tidak ada hasil pencarian"
                                    : "Belum Ada Tamu VIP"}
                            </h3>
                            <p className="text-gray-600 mt-2">
                                {searchQuery
                                    ? `Tidak ditemukan tamu dengan kata kunci "${searchQuery}"`
                                    : 'Klik tombol "Tambah Tamu" untuk menambahkan tamu VIP'}
                            </p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {mode === "list" && searchedGuests.length > 0 && (
                    <div className="px-6 py-4 border-t border-gray-200">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                            {/* Info */}
                            <div className="text-sm text-gray-600">
                                Menampilkan {paginationMeta.from} sampai{" "}
                                {paginationMeta.to} dari {paginationMeta.total}{" "}
                                data
                                {searchQuery &&
                                    totalSearched !== filteredGuests.length &&
                                    ` (difilter dari ${filteredGuests.length} total data)`}
                            </div>

                            {/* Pagination Controls */}
                            {totalPages > 1 && (
                                <div className="flex items-center gap-1">
                                    {/* Previous Button */}
                                    <button
                                        onClick={() =>
                                            setCurrentPage((p) =>
                                                Math.max(1, p - 1),
                                            )
                                        }
                                        disabled={currentPage === 1}
                                        className="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                            />
                                        </svg>
                                    </button>

                                    {/* Page Numbers */}
                                    {getPageNumbers().map((pageNum, idx) => {
                                        if (pageNum === "...") {
                                            return (
                                                <span
                                                    key={`ellipsis-${idx}`}
                                                    className="w-9 h-9 flex items-center justify-center text-gray-400"
                                                >
                                                    ...
                                                </span>
                                            );
                                        }

                                        return (
                                            <button
                                                key={pageNum}
                                                onClick={() =>
                                                    setCurrentPage(pageNum)
                                                }
                                                className={`w-9 h-9 flex items-center justify-center text-sm font-medium rounded transition-colors ${
                                                    currentPage === pageNum
                                                        ? "bg-gray-900 text-white"
                                                        : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                                                }`}
                                            >
                                                {pageNum}
                                            </button>
                                        );
                                    })}

                                    {/* Next Button */}
                                    <button
                                        onClick={() =>
                                            setCurrentPage((p) =>
                                                Math.min(totalPages, p + 1),
                                            )
                                        }
                                        disabled={currentPage === totalPages}
                                        className="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 5l7 7-7 7"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Footer info - only show if not using pagination */}
                {searchedGuests.length > 0 && !vipGuests && (
                    <div className="px-4 py-3 border-t border-gray-200 text-sm text-gray-600">
                        Menampilkan{" "}
                        {Math.min(entriesPerPage, searchedGuests.length)} dari{" "}
                        {searchedGuests.length} data
                        {searchQuery &&
                            ` (difilter dari ${filteredGuests.length} total data)`}
                    </div>
                )}
            </div>


            {/* Add/Edit Guest Modal */}
            <AddEditGuestModal
                show={showModal}
                onClose={() => setShowModal(false)}
                isEdit={isEdit}
                formData={formData}
                setFormData={setFormData}
                errors={errors}
                onSubmit={handleSubmit}
            />

            {/* Delete Guest Modal */}
            <DeleteGuestModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                guest={selectedGuest}
                onConfirm={confirmDelete}
            />

            {/* Upload Excel Modal */}
            <UploadExcelModal
                show={showUploadModal}
                onClose={() => setShowUploadModal(false)}
                event={event}
                onSuccess={handleBulkOperationSuccess}
            />

            {/* Delete All Modal */}
            <DeleteAllModal
                show={showDeleteAllModal}
                onClose={() => setShowDeleteAllModal(false)}
                event={event}
                onSuccess={handleBulkOperationSuccess}
            />
        </div>
    );
}