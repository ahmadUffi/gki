import { useState, useEffect } from "react";
import { router } from "@inertiajs/react";
import { Venus, Mars } from "lucide-react";
import toast from "react-hot-toast";
import AddRegularGuestModal from "@/Components/events/AddRegularGuestModal";
import DeleteRegularGuestModal from "@/Components/events/DeleteRegularGuestModal";

export default function RegularGuestsTab({ event, mode = "list" }) {
    const [showModal, setShowModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedGuest, setSelectedGuest] = useState(null);
    const [formData, setFormData] = useState({ gender: "Laki-laki" });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [stats, setStats] = useState({ total: 0, male: 0, female: 0 });

    useEffect(() => {
        if (event.regular_guests) {
            const male = event.regular_guests.filter((g) => g.gender === "Laki-laki").length;
            const female = event.regular_guests.filter((g) => g.gender === "Perempuan").length;
            setStats({ total: event.regular_guests.length, male, female });
        }
    }, [event.regular_guests]);

    const handleRegister = async (gender) => {
        setLoading(true);
        const toastId = toast.loading(`Mendaftarkan tamu ${gender}...`);
        router.post(
            route("admin.events.regular-guests.store", event.id),
            { gender },
            {
                onSuccess: () => {
                    toast.success(`Selamat Datang!\nTamu ${gender} berhasil terdaftar`, {
                        id: toastId,
                        duration: 3000,
                    });
                    router.reload({ only: ["event"] });
                    setLoading(false);
                },
                onError: (errors) => {
                    const message = Object.values(errors)[0] || "Gagal mendaftar";
                    toast.error(`❌ ${message}`, { id: toastId });
                    setLoading(false);
                },
                preserveScroll: true,
            },
        );
    };

    const handleAdd = () => {
        setFormData({ gender: "Laki-laki" });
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
        router.post(
            route("admin.events.regular-guests.store", event.id),
            { gender: formData.gender },
            {
                onSuccess: () => {
                    setShowModal(false);
                    router.reload({ only: ["event"] });
                },
                onError: (errors) => {
                    setErrors(errors);
                    const message = Object.values(errors)[0] || "Gagal menyimpan data";
                    toast.error(`❌ ${message}`);
                },
                preserveScroll: true,
            },
        );
    };

    const confirmDelete = () => {
        if (selectedGuest) {
            router.delete(
                route("admin.events.regular-guests.destroy", {
                    event: event.id,
                    id: selectedGuest.id,
                }),
                {
                    onSuccess: () => {
                        setShowDeleteModal(false);
                        setSelectedGuest(null);
                        router.reload({ only: ["event"] });
                    },
                    onError: (errors) => {
                        console.error("Error deleting regular guest:", errors);
                        alert("Gagal menghapus tamu reguler");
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

    // Mode Scan
    if (mode === "scan") {
        return (
            <div className="max-w-6xl mx-auto space-y-6">
                {/* Header */}
                <div className="mb-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full">
                        <img
                            src="/assets/images/logo.png"
                            alt="GKI Logo"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                        Selamat Datang Di GKI Martadireja
                    </h1>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900 mb-2">
                        {event.nama_event}
                    </h3>
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-8">
                    <button
                        onClick={() => handleRegister("Laki-laki")}
                        disabled={loading}
                        className="group relative overflow-hidden bg-blue-600 hover:bg-blue-700
                            disabled:bg-gray-400 disabled:cursor-not-allowed
                            text-white rounded-2xl p-8 sm:p-10
                            transition-all duration-300 transform hover:scale-105 hover:shadow-2xl active:scale-95"
                    >
                        <div className="relative z-10 flex flex-col items-center gap-4">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-all">
                                <Mars className="w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold mb-1 text-white">Laki-laki</h2>
                                <p className="text-sm sm:text-base text-blue-100">Tekan Disini Untuk Masuk</p>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                    </button>

                    <button
                        onClick={() => handleRegister("Perempuan")}
                        disabled={loading}
                        className="group relative overflow-hidden bg-pink-600 hover:bg-pink-700
                            disabled:bg-gray-400 disabled:cursor-not-allowed
                            text-white rounded-2xl p-8 sm:p-10
                            transition-all duration-300 transform hover:scale-105 hover:shadow-2xl active:scale-95"
                    >
                        <div className="relative z-10 flex flex-col items-center gap-4">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-all">
                                <Venus className="w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold mb-1 text-white">Perempuan</h2>
                                <p className="text-sm sm:text-base text-pink-100">Tekan Disini Untuk Masuk</p>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                    </button>
                </div>

                {/* Statistics */}
                <div className="p-6 sm:p-8">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-6 text-center">
                        Statistik Kedatangan Hari Ini
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-gradient-to-br shadow from-blue-50 to-blue-100 rounded-xl">
                            <div className="text-3xl sm:text-4xl font-bold text-blue-700 mb-2">{stats.male}</div>
                            <div className="text-xs sm:text-sm text-blue-600 font-medium">Tamu Laki-laki</div>
                        </div>
                        <div className="text-center p-4 bg-gradient-to-br shadow-md from-gray-50 to-gray-100 rounded-xl">
                            <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{stats.total}</div>
                            <div className="text-xl sm:text-2xl text-gray-600 font-medium">Total Tamu</div>
                        </div>
                        <div className="text-center p-4 bg-gradient-to-br shadow-md from-pink-50 to-pink-100 rounded-xl">
                            <div className="text-3xl sm:text-4xl font-bold text-pink-700 mb-2">{stats.female}</div>
                            <div className="text-xs sm:text-sm text-pink-600 font-medium">Tamu Perempuan</div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Mode List
    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">
                        Daftar Kedatangan Tamu Reguler
                    </h2>
                    <button
                        onClick={handleAdd}
                        className="bg-gray-900 text-white px-4 py-4 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
                    >
                        <i className="ri-add-line mr-2"></i>
                        Tambah Tamu
                    </button>
                </div>
                <div className="p-6">
                    {event.regular_guests && event.regular_guests.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Gender</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Waktu Kedatangan</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {event.regular_guests.map((guest) => (
                                        <tr key={guest.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                            <td className="py-3 px-4">
                                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                                                    guest.gender === "Laki-laki"
                                                        ? "bg-blue-100 text-blue-800"
                                                        : "bg-pink-100 text-pink-800"
                                                }`}>
                                                    {guest.gender}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-sm text-gray-600">
                                                {formatDateTime(guest.arrived_at)}
                                            </td>
                                            <td className="py-3 px-4 text-right">
                                                <button
                                                    onClick={() => handleDelete(guest)}
                                                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                                                >
                                                    <i className="ri-delete-bin-line mr-1"></i>
                                                    Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <i className="ri-user-line text-gray-300 text-5xl"></i>
                            <h3 className="mt-4 text-lg font-semibold text-gray-900">Belum Ada Tamu Reguler</h3>
                            <p className="text-gray-600 mt-2">Klik tombol "Tambah Tamu" untuk menambahkan tamu reguler</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Modals */}
            <AddRegularGuestModal
                show={showModal}
                onClose={() => setShowModal(false)}
                formData={formData}
                setFormData={setFormData}
                errors={errors}
                onSubmit={handleSubmit}
            />

            <DeleteRegularGuestModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                guest={selectedGuest}
                onConfirm={confirmDelete}
            />
        </div>
    );
}