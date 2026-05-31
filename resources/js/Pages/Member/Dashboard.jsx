import { Link } from "@inertiajs/react";
import MemberLayout from "@/Layouts/MemberLayout";

const StatCard = ({ icon, label, value, trend, colorClass, delayClass = "" }) => (
    <div className={`bg-white rounded-lg p-5 border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 ${delayClass}`}>
        <div className="flex items-start justify-between">
            <div>
                <p className="text-slate-500 font-medium text-sm mb-1">{label}</p>
                <h3 className="text-2xl font-bold tracking-tight text-slate-800">{value}</h3>
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl ${colorClass}`}>
                <i className={icon}></i>
            </div>
        </div>
        {trend && (
            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 w-fit px-2 py-1 rounded-lg">
                <i className="ri-arrow-up-line"></i>
                <span>{trend}</span>
            </div>
        )}
    </div>
);

export default function Dashboard({ auth, stats }) {
    const user = auth.user;

    const statCards = [
        {
            icon: "ri-group-line",
            label: "Anggota Keluarga",
            value: stats?.familyMembers || 0,
            colorClass: "bg-blue-50 text-blue-600",
            delayClass: "animate-slideDown delay-100",
        },
        {
            icon: "ri-file-list-3-line",
            label: "Pengajuan",
            value: stats?.pendingSubmissions || 0,
            trend: stats?.pendingSubmissions > 0 ? "Sedang diproses" : null,
            colorClass: "bg-amber-50 text-amber-600",
            delayClass: "animate-slideDown delay-200",
        },
        {
            icon: "ri-calendar-event-line",
            label: "Kehadiran Ibadah",
            value: stats?.attendanceThisMonth || 0,
            trend: "Bulan ini",
            colorClass: "bg-indigo-50 text-indigo-600",
            delayClass: "animate-slideDown delay-300",
        },
    ];

    return (
        <MemberLayout auth={auth} active="dashboard" title="Dashboard">
            {({ darkMode }) => (
                <div className="space-y-6">
                    {/* Welcome Hero Card */}
                    <div className="relative overflow-hidden rounded-lg font-black  px-8 py-10 lg:p-12 z-0 mt-[24px] ">
                        {/* Abstract Background Shapes */}
                        {/* <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-3xl saturate-150 animate-pulse"></div> */}
                        {/* <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-blue-400/20 blur-2xl saturate-150"></div> */}

                        <div className="relative z-10 bg-white p-24 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-12">
                            <div>
                                <span className="inline-block py-1 pr-3  text-sm font-semibold tracking-wider font-mono mb-2">
                                    {new Date().toLocaleDateString("id-ID", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                </span>
                                <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight mb-2 ">
                                    Halo, {user?.full_name?.split(" ")[0]}!
                                </h1>
                                <p className=" text-lg max-w-xl leading-relaxed">
                                    Selamat datang di portal pelayanan GKI Martadireja. Semoga hari Anda diberkati.
                                </p>


                            </div>

                            <div className="hidden md:block">
                                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-lg border border-white/30 flex items-center justify-center text-3xl font-bold shadow-xl">
                                    {(user?.full_name || "M").substring(0, 1).toUpperCase()}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-2">
                        {statCards.map((stat, index) => (
                            <StatCard key={index} {...stat} />
                        ))}
                    </div>

                    {/* Upcoming Ministries & Actions */}
                    <div className="grid pt-2">

                        {/* Quick Menu */}
                        <div className="bg-white rounded-lg p-6 lg:p-8 border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
                            <h3 className="text-lg font-bold text-slate-800 tracking-tight mb-6 flex items-center justify-between">
                                <span>Aksi Cepat</span>
                            </h3>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <Link href={route("member.profile")} className="group flex flex-col gap-3 p-5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-100 transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-white text-blue-600 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                        <i className="ri-user-settings-line text-lg"></i>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">Update Profil</h4>
                                        <p className="text-xs text-slate-500 mt-0.5">Lengkapi biodata jemaat</p>
                                    </div>
                                </Link>

                                <Link href={route("member.family")} className="group flex flex-col gap-3 p-5 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-100 transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-white text-emerald-600 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                        <i className="ri-team-line text-lg"></i>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">Data Keluarga</h4>
                                        <p className="text-xs text-slate-500 mt-0.5">Kelola anggota KK</p>
                                    </div>
                                </Link>

                                <Link href={route("member.services")} className="group flex flex-col gap-3 p-5 rounded-lg bg-slate-50 hover:bg-purple-50 border border-slate-100 transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-white text-purple-600 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                        <i className="ri-file-add-line text-lg"></i>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">Atestasi</h4>
                                        <p className="text-xs text-slate-500 mt-0.5">Pengajuan pindah gereja</p>
                                    </div>
                                </Link>

                                <Link href={route("member.services")} className="group flex flex-col gap-3 p-5 rounded-lg bg-slate-50 hover:bg-amber-50 border border-slate-100 transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-white text-amber-600 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                        <i className="ri-book-open-line text-lg"></i>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">Katekisasi</h4>
                                        <p className="text-xs text-slate-500 mt-0.5">Daftar kelas bina</p>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        {/* Recent Activity Mini */}
                        {/* <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
                            <h3 className="text-lg font-bold text-slate-800 tracking-tight mb-6">Aktivitas Terakhir</h3>

                            <div className="space-y-6">
                                <div className="flex gap-4 relative">
                                    <div className="absolute left-[15px] top-[30px] w-px h-10 bg-slate-100"></div>
                                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex flex-shrink-0 items-center justify-center z-10 border-4 border-white">
                                        <i className="ri-check-line text-sm"></i>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Akun terverifikasi</p>
                                        <p className="text-xs text-slate-500 mt-1">Admin telah menyetujui akun Anda untuk menggunakan layanan.</p>
                                        <p className="text-[10px] text-slate-400 font-medium mt-1 uppercase tracking-wider">Senin, 12 Feb</p>
                                    </div>
                                </div>

                                <div className="flex gap-4 relative">
                                    <div className="absolute left-[15px] top-[30px] w-px h-10 bg-slate-100"></div>
                                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex flex-shrink-0 items-center justify-center z-10 border-4 border-white">
                                        <i className="ri-user-add-line text-sm"></i>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Registrasi Akun</p>
                                        <p className="text-xs text-slate-500 mt-1">Akun berhasil dibuat dengan rincian email Anda.</p>
                                        <p className="text-[10px] text-slate-400 font-medium mt-1 uppercase tracking-wider">Sabtu, 10 Feb</p>
                                    </div>
                                </div>
                            </div>
                        </div> */}

                    </div>
                </div>
            )}
        </MemberLayout>
    );
}
