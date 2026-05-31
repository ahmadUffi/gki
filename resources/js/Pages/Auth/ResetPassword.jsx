import { Head, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function ResetPassword({ token, email }) {
    const [darkMode, setDarkMode] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        token: token,
        email: email,
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("password.update"));
    };

    return (
        <>
            <Head title="Reset Password" />

            <style>{`
                /* Override navbar fixed positioning for auth pages */
                nav {
                    position: relative !important;
                    background: white !important;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1) !important;
                }
                /* Fix heading line height */
                h2 {
                    line-height: 1.2 !important;
                }
            `}</style>

            <div
                className={`min-h-screen flex items-center justify-center p-8 ${darkMode ? "bg-gray-900" : "bg-gradient-to-br from-gray-50 to-gray-100"}`}
            >
                <div className="w-full max-w-md">
                    <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-2xl shadow-xl p-8`}>
                        {/* Header */}
                        <div className="mb-8 text-center">
                            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="ri-lock-password-line text-3xl text-amber-600"></i>
                            </div>
                            <h2
                                className={`text-3xl font-bold mb-3 leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                Reset Password
                            </h2>
                            <p
                                className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                            >
                                Masukkan password baru Anda
                            </p>
                        </div>

                        <form onSubmit={submit} className="space-y-6">
                            {/* Email (Read-only) */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                >
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={data.email}
                                    readOnly
                                    className={`w-full px-4 py-3 border rounded-lg outline-none ${
                                        darkMode
                                            ? "border-gray-600 bg-gray-700 text-gray-400"
                                            : "border-gray-300 bg-gray-50 text-gray-600"
                                    }`}
                                />
                            </div>

                            {/* New Password */}
                            <div>
                                <label
                                    htmlFor="password"
                                    className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                >
                                    Password Baru <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                        placeholder="Minimal 8 karakter"
                                        autoComplete="new-password"
                                        autoFocus
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition pr-12 ${
                                            errors.password
                                                ? "border-red-500"
                                                : darkMode
                                                  ? "border-gray-600 bg-gray-700 text-white placeholder-gray-500"
                                                  : "border-gray-300 bg-white text-gray-900"
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className={`absolute right-3 top-1/2 -translate-y-1/2 ${darkMode ? "text-gray-400 hover:text-gray-300" : "text-gray-500 hover:text-gray-700"}`}
                                    >
                                        <i
                                            className={`ri-eye-${showPassword ? "off" : ""}-line text-xl`}
                                        ></i>
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label
                                    htmlFor="password_confirmation"
                                    className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                >
                                    Konfirmasi Password <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPasswordConfirmation ? "text" : "password"}
                                        id="password_confirmation"
                                        value={data.password_confirmation}
                                        onChange={(e) =>
                                            setData("password_confirmation", e.target.value)
                                        }
                                        placeholder="Ulangi password baru"
                                        autoComplete="new-password"
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition pr-12 ${
                                            errors.password_confirmation
                                                ? "border-red-500"
                                                : darkMode
                                                  ? "border-gray-600 bg-gray-700 text-white placeholder-gray-500"
                                                  : "border-gray-300 bg-white text-gray-900"
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                                        className={`absolute right-3 top-1/2 -translate-y-1/2 ${darkMode ? "text-gray-400 hover:text-gray-300" : "text-gray-500 hover:text-gray-700"}`}
                                    >
                                        <i
                                            className={`ri-eye-${showPasswordConfirmation ? "off" : ""}-line text-xl`}
                                        ></i>
                                    </button>
                                </div>
                                {errors.password_confirmation && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.password_confirmation}
                                    </p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-center flex items-center justify-center gap-2"
                            >
                                {processing ? (
                                    <>
                                        <i className="ri-loader-4-line animate-spin"></i>
                                        Memproses...
                                    </>
                                ) : (
                                    <>
                                        <i className="ri-check-line"></i>
                                        Reset Password
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
