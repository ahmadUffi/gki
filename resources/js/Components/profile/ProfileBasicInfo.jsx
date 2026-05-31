export default function ProfileBasicInfo({
    user,
    profile,
    darkMode,
    isEditingBasicInfo,
    setIsEditingBasicInfo,
    basicInfoData,
    basicInfoErrors,
    isSubmittingBasicInfo,
    handleBasicInfoChange,
    handleBasicInfoSubmit,
    setBasicInfoData,
    setBasicInfoErrors,
    setIsEditing,
    isEditMode,
    setIsEditMode,
}) {
    return (
        <div className="pt-2 p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-50">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <i className="ri-user-line text-lg"></i>
                    </div>
                    <h3
                        className={`text-base font-bold ${darkMode ? "text-gray-100" : "text-slate-800"}`}
                    >
                        Informasi Pribadi
                    </h3>
                </div>

                <div className="flex items-center gap-2">
                    {/* Compact Account Status Badge */}
                    <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            user.status === "approved"
                                ? "bg-emerald-50 text-emerald-600"
                                : user.status === "rejected"
                                  ? "bg-rose-50 text-rose-600"
                                  : "bg-amber-50 text-amber-600"
                        }`}
                    >
                        {user.status === "approved"
                            ? "Aktif"
                            : user.status === "rejected"
                              ? "Ditolak"
                              : "Pending"}
                    </span>

                    {/* Enhanced Edit Toggle - Debug: Always show for approved users */}
                    {user.status === "approved" && (
                        <div
                            className={`flex items-center gap-3 px-3 py-1.5 rounded-sm transition-all duration-300 border ${isEditMode ? "bg-blue-50 border-blue-100 shadow-sm shadow-blue-100" : "bg-slate-50 border-slate-100 opacity-80 hover:opacity-100"}`}
                        >
                            <div className="flex flex-col leading-none">
                                <span
                                    className={`text-[9px] uppercase font-bold tracking-wider ${isEditMode ? "text-blue-600" : "text-slate-400"}`}
                                >
                                    {" "}
                                    Edit
                                </span>
                                <span
                                    className={`text-[11px] font-black ${isEditMode ? "text-blue-700" : "text-slate-600"}`}
                                >
                                    {isEditMode ? "AKTIF" : "NON-AKTIF"}
                                </span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={isEditMode}
                                    onChange={(e) =>
                                        setIsEditMode(e.target.checked)
                                    }
                                    className="sr-only peer"
                                />
                                <div className="w-10 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-[20px] rtl:peer-checked:after:-translate-x-[20px] after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600 shadow-inner border border-slate-300 peer-checked:border-blue-700"></div>
                            </label>
                        </div>
                    )}

                    {/* Edit Data for Rejected */}
                    {user.status === "rejected" && !isEditingBasicInfo && (
                        <button
                            onClick={() => setIsEditingBasicInfo(true)}
                            className="px-3 py-1.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 text-xs font-bold transition-all shadow-sm"
                        >
                            Perbaiki Data
                        </button>
                    )}
                </div>
            </div>

            {isEditingBasicInfo ? (
                <form onSubmit={handleBasicInfoSubmit} className="space-y-4">
                    <div>
                        <label
                            className={`text-sm font-medium block mb-2 ${
                                darkMode ? "text-gray-300" : "text-gray-700"
                            }`}
                        >
                            Nama Lengkap <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="full_name"
                            value={basicInfoData.full_name}
                            onChange={handleBasicInfoChange}
                            className={`w-full px-4 py-3.5 border-transparent bg-slate-50 rounded-lg focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-100/50 transition-all font-medium text-slate-800 ${
                                darkMode ? "bg-gray-700 text-gray-100" : ""
                            } ${basicInfoErrors.full_name ? "border-red-500 bg-red-50" : ""}`}
                            required
                        />
                        {basicInfoErrors.full_name && (
                            <p className="text-red-500 text-sm mt-1">
                                {Array.isArray(basicInfoErrors.full_name)
                                    ? basicInfoErrors.full_name[0]
                                    : basicInfoErrors.full_name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            className={`text-sm font-medium block mb-2 ${
                                darkMode ? "text-gray-300" : "text-gray-700"
                            }`}
                        >
                            Email <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={basicInfoData.email}
                            onChange={handleBasicInfoChange}
                            className={`w-full px-4 py-3.5 border-transparent bg-slate-50 rounded-lg focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-100/50 transition-all font-medium text-slate-800 ${
                                darkMode ? "bg-gray-700 text-gray-100" : ""
                            } ${basicInfoErrors.email ? "border-red-500 bg-red-50" : ""}`}
                            required
                        />
                        {basicInfoErrors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {Array.isArray(basicInfoErrors.email)
                                    ? basicInfoErrors.email[0]
                                    : basicInfoErrors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            className={`text-sm font-medium block mb-2 ${
                                darkMode ? "text-gray-300" : "text-gray-700"
                            }`}
                        >
                            Nomor WhatsApp{" "}
                            <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="whatsapp_number"
                            value={basicInfoData.whatsapp_number}
                            onChange={handleBasicInfoChange}
                            placeholder="08xxxxxxxxxx"
                            className={`w-full px-4 py-3.5 border-transparent bg-slate-50 rounded-lg focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-100/50 transition-all font-medium text-slate-800 ${
                                darkMode ? "bg-gray-700 text-gray-100" : ""
                            } ${basicInfoErrors.whatsapp_number ? "border-red-500 bg-red-50" : ""}`}
                            required
                        />
                        {basicInfoErrors.whatsapp_number && (
                            <p className="text-red-500 text-sm mt-1">
                                {Array.isArray(basicInfoErrors.whatsapp_number)
                                    ? basicInfoErrors.whatsapp_number[0]
                                    : basicInfoErrors.whatsapp_number}
                            </p>
                        )}
                        <p
                            className={`text-xs mt-1 ${
                                darkMode ? "text-gray-400" : "text-gray-500"
                            }`}
                        >
                            Format: 08xxxxxxxxxx (10-15 digit)
                        </p>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            disabled={isSubmittingBasicInfo}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-bold shadow-lg shadow-blue-200 transition-colors"
                        >
                            {isSubmittingBasicInfo
                                ? "Menyimpan..."
                                : "Simpan & Kirim Ulang"}
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setIsEditingBasicInfo(false);
                                setBasicInfoData({
                                    full_name: user.full_name || "",
                                    email: user.email || "",
                                    whatsapp_number: user.whatsapp_number || "",
                                });
                                setBasicInfoErrors({});
                            }}
                            className={`px-6 py-3 rounded-lg font-bold transition-colors ${
                                darkMode
                                    ? "bg-gray-700 text-gray-200 hover:bg-gray-600"
                                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                            }`}
                        >
                            Batal
                        </button>
                    </div>
                </form>
            ) : (
                <>
                    <div className="space-y-4">
                        <div>
                            <label
                                className={`text-xs font-medium ${
                                    darkMode ? "text-gray-400" : "text-gray-500"
                                }`}
                            >
                                Nama Lengkap
                            </label>
                            <p
                                className={`text-sm mt-1 ${
                                    darkMode ? "text-gray-200" : "text-gray-900"
                                }`}
                            >
                                {user.full_name}
                            </p>
                        </div>
                        <div>
                            <label
                                className={`text-xs font-bold uppercase tracking-wider mb-1 block mt-2 ${
                                    darkMode
                                        ? "text-gray-400"
                                        : "text-slate-400"
                                }`}
                            >
                                Email
                            </label>
                            <p
                                className={`text-sm mt-1 ${
                                    darkMode ? "text-gray-200" : "text-gray-900"
                                }`}
                            >
                                {user.email}
                            </p>
                        </div>
                        <div>
                            <label
                                className={`text-xs font-bold uppercase tracking-wider mb-1 block mt-2 ${
                                    darkMode
                                        ? "text-gray-400"
                                        : "text-slate-400"
                                }`}
                            >
                                WhatsApp
                            </label>
                            <p
                                className={`text-sm mt-1 ${
                                    darkMode ? "text-gray-200" : "text-gray-900"
                                }`}
                            >
                                {user.whatsapp_number}
                            </p>
                        </div>
                    </div>

                    {/* Simple Account Status Messages */}
                    {user.status === "rejected" && (
                        <div className="space-y-3 mt-4">
                            {user.rejection_reason && (
                                <div className="p-4 rounded-lg bg-rose-50 border border-rose-100/50">
                                    <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0">
                                            <i className="ri-error-warning-line text-lg"></i>
                                        </div>
                                        <div>
                                            <p className="text-rose-900 font-bold text-xs uppercase tracking-wider mb-1">
                                                Alasan Penolakan Akun
                                            </p>
                                            <p className="text-rose-700 text-[13px] leading-relaxed">
                                                {user.rejection_reason}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {user.msg_validation && (
                                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100/50">
                                    <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                                            <i className="ri-message-2-line text-lg"></i>
                                        </div>
                                        <div>
                                            <p className="text-amber-900 font-bold text-xs uppercase tracking-wider mb-1">
                                                Saran Admin
                                            </p>
                                            <p className="text-amber-700 text-[13px] leading-relaxed">
                                                {user.msg_validation}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
