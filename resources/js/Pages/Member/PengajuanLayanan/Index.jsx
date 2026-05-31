import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import MemberLayout from "@/Layouts/MemberLayout";

export default function PengajuanLayananIndex({ auth, statistics }) {
    const [showDropdown, setShowDropdown] = useState(false);

    return (
        <MemberLayout auth={auth} active="services" title="Pengajuan Layanan">
            {({ darkMode }) => (
                <>
                    <Head title="Pengajuan Layanan" />

                    <div className="max-full mx-auto space-y-6">
                        {/* Status Header - SAMA PERSIS seperti asli */}
                        <div className="bg-white rounded-lg p-6 md:p-8 border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] flex flex-row justify-between items-center relative overflow-hidden">
                            <div className="text-center w-full">
                                <div className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">
                                    Total Aktif
                                </div>
                                <div className="text-4xl font-extrabold text-blue-600">
                                    {statistics.totalActive}
                                </div>
                            </div>
                            <div className="w-px h-16 bg-slate-100"></div>
                            <div className="text-center w-full">
                                <div className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">
                                    Menunggu
                                </div>
                                <div className="text-4xl font-extrabold text-amber-500 flex items-center justify-center gap-1">
                                    {statistics.pending}
                                </div>
                            </div>
                            <div className="w-px h-16 bg-slate-100"></div>
                            <div className="text-center w-full">
                                <div className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">
                                    Selesai
                                </div>
                                <div className="text-4xl font-extrabold text-emerald-500 flex items-center justify-center gap-1">
                                    {statistics.approved}
                                </div>
                            </div>
                        </div>

                        {/* Header dengan Button Buat Permohonan - TAMBAHAN BARU */}
                        <div className="pt-2 pb-1 px-2 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-800 tracking-tight">
                                Katalog Layanan
                            </h3>
                            <div className="flex items-center gap-4">
                                {/* Button Buat Permohonan dengan Dropdown */}
                                <div className="position-relative">
                                    <button
                                        className="btn btn-primary btn-sm d-flex align-items-center gap-2"
                                        onClick={() =>
                                            setShowDropdown(!showDropdown)
                                        }
                                        style={{
                                            fontSize: "12px",
                                            padding: "6px 12px",
                                        }}
                                    >
                                        Buat Permohonan
                                        <i
                                            className={`ri-arrow-${showDropdown ? "up" : "down"}-s-line`}
                                        ></i>
                                    </button>

                                    {showDropdown && (
                                        <div
                                            className="dropdown-menu show position-absolute end-0 mt-2"
                                            style={{
                                                minWidth: "200px",
                                                zIndex: 1000,
                                            }}
                                        >
                                            <Link
                                                href={route(
                                                    "member.pengajuan-layanan.atestasi.create",
                                                )}
                                                className="dropdown-item d-flex align-items-center gap-2"
                                                onClick={() =>
                                                    setShowDropdown(false)
                                                }
                                            >
                                                <i className="ri-file-text-line text-primary"></i>
                                                Ajukan Surat Atestasi
                                            </Link>
                                            <Link
                                                href={route(
                                                    "member.pengajuan-layanan.katekisasi.create",
                                                )}
                                                className="dropdown-item d-flex align-items-center gap-2"
                                                onClick={() =>
                                                    setShowDropdown(false)
                                                }
                                            >
                                                <i className="ri-book-line text-warning"></i>
                                                Ajukan Surat Katekisasi
                                            </Link>
                                        </div>
                                    )}
                                </div>

                                {/* Filter - SAMA seperti asli */}
                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800 cursor-pointer transition-colors">
                                    <i className="ri-filter-3-line"></i> Filter
                                </div>
                            </div>
                        </div>

                        {/* Service Cards - SAMA PERSIS seperti asli, hanya tambah Link */}
                        <div className="grid grid-cols-1 gap-x-2 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
                            {/* Service Item - Atestasi - TAMBAH LINK */}
                            <Link
                                href={route(
                                    "member.pengajuan-layanan.atestasi.index",
                                )}
                            >
                                <div className="bg-white p-8 rounded-xl border border-slate-100 overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-all duration-300">
                                    <div className="p-6 md:p-8 flex items-center gap-1 cursor-pointer group select-none">
                                        <div className="w-14 h-14 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                                            <i className="ri-file-transfer-line text-2xl"></i>
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="text-lg font-bold text-slate-800 mb-1">
                                                Surat Atestasi
                                            </h4>
                                            <p className="text-sm font-medium text-slate-500">
                                                Pindah keanggotaan gereja
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Link>

                            {/* Service Item - Katekisasi - TAMBAH LINK */}
                            <Link
                                href={route(
                                    "member.pengajuan-layanan.katekisasi.index",
                                )}
                            >
                                <div className="bg-white p-8 rounded-xl border border-slate-100 overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-all duration-300">
                                    <div className="p-6 md:p-8 flex items-center gap-1 cursor-pointer group select-none">
                                        <div className="w-14 h-14 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                                            <i className="ri-book-open-line text-2xl"></i>
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="text-lg font-bold text-slate-800 mb-1">
                                                Katekisasi (Sidi)
                                            </h4>
                                            <p className="text-sm font-medium text-slate-500">
                                                Pendaftaran kelas bina iman
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Link>

                            {/* Service Item - Nikah - TETAP SAMA (tidak dikerjakan) */}
                            <div className="bg-white rounded-xl p-8 border border-slate-100 overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] opacity-50">
                                <div className="p-6 md:p-8 flex items-center gap-1 cursor-not-allowed group select-none">
                                    <div className="w-14 h-14 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center flex-shrink-0 shadow-inner">
                                        <i className="ri-heart-3-line text-2xl"></i>
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className="text-lg font-bold text-slate-800 mb-1">
                                            Pemberkatan Nikah
                                        </h4>
                                        <p className="text-sm font-medium text-slate-500">
                                            Permohonan pelayanan pernikahan
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Dropdown Backdrop */}
                    {showDropdown && (
                        <div
                            className="position-fixed w-100 h-100"
                            style={{ top: 0, left: 0, zIndex: 999 }}
                            onClick={() => setShowDropdown(false)}
                        ></div>
                    )}
                </>
            )}
        </MemberLayout>
    );
}
