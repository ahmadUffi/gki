export default function ProfileHeader({
    user,
    profile,
    darkMode,
    showBiodata,
    setShowBiodata,
}) {
    return (
        <div className="flex flex-col items-center mt-24">
            {/* Avatar */}
            <div
                className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold mb-4 shadow-md ${
                    darkMode
                        ? "bg-gray-700 text-amber-400"
                        : "bg-gradient-to-br from-blue-100 to-indigo-100 text-indigo-700 ring-4 ring-white"
                }`}
            >
                {user.full_name.substring(0, 2).toUpperCase()}
            </div>

            {/* User Info */}
            <h2
                className={`text-xl font-bold mb-1 ${
                    darkMode ? "text-gray-100" : "text-slate-800"
                }`}
            >
                {user.full_name}
            </h2>
            <p
                className={`text-sm mb-6 ${darkMode ? "text-gray-400" : "text-slate-500"}`}
            >
                {user.email}
            </p>

            {/* Stats - 3 columns for better distribution */}
            <div className="flex flex-wrap gap-4 md:gap-10 mb-8 items-center justify-center w-full px-4">
                {/* Stat 1: Kehadiran */}
                <div className="text-center px-4 py-3 bg-white/50 rounded-lg border border-slate-100 min-w-[100px]">
                    <div
                        className={`text-xl font-bold ${darkMode ? "text-gray-100" : "text-slate-800"}`}
                    >
                        0
                    </div>
                    <div
                        className={`text-[10px] uppercase tracking-wider font-bold opacity-60 ${darkMode ? "text-gray-400" : "text-slate-500"}`}
                    >
                        Kehadiran
                    </div>
                </div>

                {/* Stat 2: Status Akun */}
                <div className="text-center px-4 py-3 bg-white/50 rounded-lg border border-slate-100 min-w-[120px]">
                    <div
                        className={`text-xs font-bold px-3 py-1 rounded-full mb-1 inline-block ${
                            user.status === "approved"
                                ? "bg-emerald-100 text-emerald-700"
                                : user.status === "rejected"
                                  ? "bg-rose-100 text-rose-700"
                                  : "bg-amber-100 text-amber-700"
                        }`}
                    >
                        {user.status === "approved"
                            ? "Aktif"
                            : user.status === "rejected"
                              ? "Ditolak"
                              : "Pending"}
                    </div>
                    <div
                        className={`text-[10px] uppercase tracking-wider font-bold opacity-60 ${darkMode ? "text-gray-400" : "text-slate-500"}`}
                    >
                        Status Akun
                    </div>
                </div>

                {/* Stat 3: Status Biodata */}
                <div className="text-center px-4 py-3 bg-white/50 rounded-lg border border-slate-100 min-w-[140px]">
                    <div
                        className={`text-xs font-bold px-3 py-1 rounded-full mb-1 inline-block ${
                            profile && profile.profile_approved
                                ? "bg-emerald-100 text-emerald-700"
                                : profile && profile.is_pending_revision
                                  ? "bg-amber-100 text-amber-700"
                                  : profile && profile.rejection_reason
                                    ? "bg-rose-100 text-rose-700"
                                    : profile
                                      ? "bg-blue-100 text-blue-700"
                                      : "bg-slate-100 text-slate-600"
                        }`}
                    >
                        {profile && profile.profile_approved
                            ? "Terverifikasi"
                            : profile && profile.is_pending_revision
                              ? "Revisi/Ditinjau"
                              : profile && profile.rejection_reason
                                ? "Perbaikan"
                                : profile
                                  ? "Menunggu Verifikasi"
                                  : "Belum Isi"}
                    </div>
                    <div
                        className={`text-[10px] uppercase tracking-wider font-bold opacity-60 ${darkMode ? "text-gray-400" : "text-slate-500"}`}
                    >
                        Biodata{" "}
                        {profile &&
                            profile.profile_approved &&
                            profile.profile_approved_at && (
                                <span className="normal-case font-medium block text-[9px]">
                                    {new Date(
                                        profile.profile_approved_at,
                                    ).toLocaleDateString("id-ID")}
                                </span>
                            )}
                    </div>
                </div>
            </div>

            <button
                className={`mb-24 mt-24 px-8 py-2.5 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 ${
                    darkMode
                        ? "bg-amber-500 hover:bg-amber-600 text-gray-900"
                        : "bg-slate-800 hover:bg-slate-900 text-white"
                } shadow-lg hover:shadow-xl`}
                type="button"
                onClick={() => setShowBiodata(!showBiodata)}
            >
                {showBiodata ? "Sembunyikan Biodata" : "Lihat Biodata Lengkap"}
            </button>

            {/* Divider */}
            <hr
                className={`w-full my-6 opacity-50 ${darkMode ? "border-gray-600" : "border-slate-200"}`}
            />
        </div>
    );
}
