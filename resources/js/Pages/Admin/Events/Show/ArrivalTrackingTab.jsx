import { useState, useEffect, useRef } from "react";
import { router } from "@inertiajs/react";
import axios from "axios";
import { Search } from "lucide-react";
import toast from "react-hot-toast";

export default function ArrivalTrackingTab({ event }) {
    const [rfid, setRfid] = useState("");
    const [loading, setLoading] = useState(false);
    const [autoFocus, setAutoFocus] = useState(true);
    const inputRef = useRef(null);
    const [date, setDate] = useState({
        tanggal: "",
        jam: "",
    });
    const [person, setPerson] = useState({
        id: "",
        nama: "",
        nfc_id: "",
        asal: "",
        tempat_duduk: "",
        warna_kursi: "",
        isInap: false,
    });

    // Update date and time
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setDate({
                tanggal: now.toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                }),
                jam: now.toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                }),
            });
        };

        updateTime();
        const interval = setInterval(updateTime, 60000);
        return () => clearInterval(interval);
    }, []);

    // Auto focus input
    useEffect(() => {
        if (autoFocus && inputRef.current) {
            inputRef.current.focus();
        }
    }, [autoFocus, rfid]);

    const handleBlur = () => {
        if (autoFocus) {
            setTimeout(() => {
                if (inputRef.current) {
                    inputRef.current.focus();
                }
            }, 100);
        }
    };

    async function handleInputChange(e) {
        e.preventDefault();

        if (!rfid) {
            toast.error("RFID tidak boleh kosong");
            return;
        }

        setLoading(true);
        const toastId = toast.loading("Mencari data tamu...");

        try {
            const rfidClear = rfid.trim();
            const response = await axios.post(
                route("admin.events.rfid-checkin", event.id),
                { rfid: rfidClear },
            );

            if (response.status === 200) {
                const guestData = response.data.guest;
                setPerson({
                    id: guestData.id,
                    nama: guestData.nama_tamu,
                    nfc_id: guestData.rfid,
                    asal: guestData.asal || "-",
                    tempat_duduk: guestData.no_kursi,
                    isInap: guestData.isinap,
                    warna_kursi: guestData.warna_kursi,
                });

                toast.success("Selamat datang!", { id: toastId });

                // Refresh event data and vipGuests
                router.reload({
                    only: ["event", "vipGuests"],
                    preserveScroll: true,
                });
            }
        } catch (error) {
            if (error.response?.status === 404) {
                toast.error("Kartu tidak terdaftar", { id: toastId });
                setPerson({
                    id: "",
                    nama: "Tidak ditemukan",
                    nfc_id: "",
                    asal: "",
                    tempat_duduk: "",
                    warna_kursi: "",
                    isInap: false,
                });
            } else if (error.response?.status === 409) {
                // Duplicate check-in attempt
                const guestData = error.response.data.guest;
                toast.error("Tamu sudah melakukan check-in sebelumnya!", {
                    id: toastId,
                    duration: 4000,
                });

                // Still show guest info for verification
                setPerson({
                    id: guestData.id,
                    nama: guestData.nama_tamu,
                    nfc_id: guestData.rfid || "",
                    asal: guestData.asal || "-",
                    tempat_duduk: guestData.no_kursi,
                    isInap: guestData.isinap,
                    warna_kursi: guestData.warna_kursi,
                });
            } else {
                toast.error("Terjadi kesalahan sistem", { id: toastId });
                setPerson({
                    id: "",
                    nama: "Tidak ditemukan",
                    nfc_id: "",
                    asal: "",
                    tempat_duduk: "",
                    warna_kursi: "",
                    isInap: false,
                });
            }
        } finally {
            setLoading(false);
            setRfid("");
        }
    }

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            {/* Header with Date/Time and Auto Focus Toggle */}
            <div className="flex justify-between items-start gap-3 text-xs sm:text-base text-gray-500">
                <div>
                    <p className="font-semibold text-sm sm:text-lg">
                        Tanggal / Jam
                    </p>
                    <p className="text-sm sm:text-lg font-medium">
                        {date.tanggal} · {date.jam}
                    </p>
                </div>
                <div className="text-right">
                    <span className="inline-block px-3 sm:px-4 py-1 rounded-full bg-gray-900 text-white text-xs font-semibold">
                        {event.nama_event}
                    </span>
                    <p className="font-semibold mt-1 text-xs sm:text-sm">
                        {event.lokasi}
                    </p>

                    {/* Toggle Auto Focus */}
                    <div className="flex items-center justify-end gap-2 mt-3">
                        <span className="text-xs sm:text-sm text-gray-600">
                            Auto Focus
                        </span>
                        <button
                            type="button"
                            onClick={() => setAutoFocus(!autoFocus)}
                            className={`relative inline-flex h-5 w-10 sm:h-6 sm:w-11 items-center rounded-full transition-colors ${
                                autoFocus ? "bg-gray-900" : "bg-gray-300"
                            }`}
                        >
                            <span
                                className={`inline-block h-3 w-3 sm:h-4 sm:w-4 transform rounded-full bg-white transition-transform ${
                                    autoFocus
                                        ? "translate-x-6 sm:translate-x-6"
                                        : "translate-x-1"
                                }`}
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* RFID Scan Section */}
            <div className="space-y-6">
                <label className="block text-lg sm:text-xl font-bold text-gray-900">
                    Scan NFC
                </label>

                <div className="relative flex items-center mt-4">
                    <form
                        onSubmit={handleInputChange}
                        className="relative w-full flex items-center"
                    >
                        <input
                            ref={inputRef}
                            onChange={(e) => setRfid(e.target.value)}
                            onBlur={handleBlur}
                            value={rfid}
                            type="text"
                            style={{
                                paddingLeft: "20px",
                                paddingRight: "60px",
                            }}
                            className="w-full h-10 sm:h-12 rounded-lg sm:rounded-xl
                                border-2 border-dashed border-gray-400
                                text-black font-semibold text-sm sm:text-base
                                focus:outline-none focus:ring-0 focus:border-gray-900
                                placeholder:text-xs sm:placeholder:text-sm"
                            placeholder="Tempelkan kartu atau cari manual"
                        />

                        <button
                            type="submit"
                            className="absolute right-3 top-1/2 -translate-y-1/2 
                                h-7 w-7 sm:h-9 sm:w-9 rounded-lg bg-gray-200 
                                flex items-center justify-center
                                text-gray-500 hover:bg-gray-900 hover:text-white
                                transition cursor-pointer active:scale-95"
                            title="Cari data tamu"
                        >
                            <Search size={16} className="sm:w-4.5 sm:h-4.5" />
                        </button>
                    </form>
                </div>
            </div>

            {/* Welcome Section */}
            <div className="text-center py-4 sm:py-6 md:py-3 mt-16 sm:mt-20 md:mt-24 min-h-50 flex flex-col justify-center">
                <h1 className="text-2xl lg:text-4xl font-semibold tracking-wide">
                    SELAMAT DATANG Di GKI Martadireja
                </h1>
                <h3 className="text-md mt-1 lg:text-lg font-semibold text-gray-900 mb-2">
                    {event.nama_event}
                </h3>
                {!loading && person.nama && (
                    <div className="mt-3 sm:mt-4 space-y-1 sm:space-y-2 px-2">
                        <p className="text-3xl lg:text-6xl font-bold wrap-break-word">
                            {person.nama}
                        </p>
                        <p className="text-gray-600 text-base sm:text-lg lg:text-xl">
                            Dari {person.asal}
                        </p>
                        <p className="text-gray-600 text-base sm:text-xl lg:text-2xl leading-relaxed -mt-2.5">
                            Tempat Duduk Anda
                        </p>
                        <p className="font-bold text-9xl lg:text-7xl mt-10 lg:mt-5">
                            <span
                                className="w-max text-center p-1 rounded lg:mt-4 shadow-lg"
                                style={{
                                    backgroundColor: person.warna_kursi
                                        ? person.warna_kursi
                                        : "#6b7280",
                                    color:
                                        person.warna_kursi === "#FFFFFF"
                                            ? "#000000"
                                            : "#ffffff",
                                }}
                            >
                                {person.tempat_duduk}
                            </span>
                        </p>
                    </div>
                )}
                {loading && (
                    <div className="mt-4">
                        <div className="animate-pulse flex flex-col items-center gap-2">
                            <div className="h-6 bg-gray-200 rounded w-48"></div>
                            <div className="h-4 bg-gray-200 rounded w-32"></div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
