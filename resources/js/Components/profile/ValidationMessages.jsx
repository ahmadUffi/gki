export default function ValidationMessages({ user }) {
    return (
        <div className="max-w-4xl mx-auto">
            {user.status === "rejected" && (
                <div className="space-y-4">
                    {/* Rejection Reason (Internal - for user to understand) */}
                    {user.rejection_reason && (
                        <div className="p-4 rounded-lg bg-red-50 border border-red-200">
                            <div className="flex items-start gap-3">
                                <svg
                                    className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <div className="flex-1">
                                    <p className="text-red-800 font-semibold mb-2">
                                        Akun Ditolak - Alasan Penolakan
                                    </p>
                                    <p className="text-red-700 text-sm whitespace-pre-wrap">
                                        {user.rejection_reason}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Message Validation (User-facing message) */}
                    {user.msg_validation && (
                        <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
                            <div className="flex items-start gap-3">
                                <svg
                                    className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <div className="flex-1">
                                    <p className="text-amber-800 font-semibold mb-2">
                                        Pesan untuk Anda
                                    </p>
                                    <p className="text-amber-700 text-sm whitespace-pre-wrap">
                                        {user.msg_validation}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Info: Account is disabled */}
                    <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                        <div className="flex items-start gap-3">
                            <svg
                                className="w-6 h-6 text-gray-600 flex-shrink-0 mt-0.5"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <div className="flex-1">
                                <p className="text-gray-800 font-semibold mb-1">
                                    Akun Tidak Aktif
                                </p>
                                <p className="text-gray-600 text-sm">
                                    Akun Anda saat ini tidak dapat digunakan.
                                    Semua data profil ditampilkan dalam mode
                                    baca saja (read-only). Silakan hubungi admin
                                    untuk informasi lebih lanjut.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Notification for Pending Account Verification */}
            {user.status === "pending" && (
                <div className="mt-6 p-4 rounded-lg bg-blue-50 border border-blue-200 animate-fadeIn">
                    <div className="flex items-start gap-3">
                        <svg
                            className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5 animate-spin"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                        </svg>
                        <div className="flex-1">
                            <p className="text-blue-800 font-semibold mb-1">
                                Menunggu Verifikasi Admin
                            </p>
                            <p className="text-blue-700 text-sm">
                                Data Anda sedang dalam proses verifikasi oleh
                                admin. Anda akan dapat mengakses sistem setelah
                                akun Anda disetujui.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Old validation message - keep for backward compatibility with approved accounts */}
            {user.msg_validation && user.status !== "rejected" && (
                <div className="mt-6 p-4 rounded-lg bg-red-50 border border-red-200">
                    <div className="flex items-start gap-3">
                        <svg
                            className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                            />
                        </svg>
                        <div className="flex-1">
                            <p className="text-red-800 font-semibold mb-2">
                                Akun Ditolak - Perlu Perbaikan
                            </p>
                            <p className="text-red-700 text-sm whitespace-pre-wrap">
                                {user.msg_validation}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
