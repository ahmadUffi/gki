import { Head, useForm, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import NavbarLanding from "@/Components/LandingPage/NavbarLanding";

export default function Login({ status, auth }) {
    const { flash } = usePage().props;
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [toastType, setToastType] = useState("success");
    const [showPassword, setShowPassword] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        whatsapp_number: "",
        password: "",
        remember: false,
    });

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const approved = urlParams.get("approved");
        const rejected = urlParams.get("rejected");
        const name = urlParams.get("name");
        const reason = urlParams.get("reason");

        if (approved === "1" && name) {
            const message = `Akun telah terverifikasi atas nama ${decodeURIComponent(name)}, silakan login.`;
            setToastMessage(message);
            setShowToast(true);
            setToastType("success");
            window.history.replaceState({}, document.title, route("login"));
            setTimeout(() => setShowToast(false), 6000);
        } else if (rejected === "1") {
            const message = `Verifikasi akun gagal. ${reason ? `Alasan: ${decodeURIComponent(reason)}. ` : ""}Silakan Registrasi Ulang.`;
            setToastMessage(message);
            setShowToast(true);
            setToastType("error");
            window.history.replaceState({}, document.title, route("login"));
            setTimeout(() => setShowToast(false), 8000);
        } else if (flash?.success) {
            setToastMessage(flash.success);
            setShowToast(true);
            setToastType("success");
            setTimeout(() => setShowToast(false), 5000);
        }
    }, [flash]);

    const submit = (e) => {
        e.preventDefault();
        post(route("login"));
    };

    return (
        <>
            <Head title="Login" />

            {/* Toast Notification */}
            {showToast && (
                <div
                    className={`fixed top-20 right-5 shadow-lg rounded-lg p-4 z-[9999] max-w-md animate-slideIn ${darkMode ? "bg-gray-800" : "bg-white"}`}
                >
                    <div className="flex items-start gap-3">
                        <div
                            className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${toastType === "success" ? "bg-green-100" : "bg-red-100"}`}
                        >
                            {toastType === "success" ? (
                                <i className="ri-check-line text-green-600"></i>
                            ) : (
                                <i className="ri-close-line text-red-600"></i>
                            )}
                        </div>
                        <div className="flex-1">
                            <p
                                className={`text-sm font-medium ${toastType === "success" ? "text-green-800" : "text-red-800"}`}
                            >
                                {toastMessage}
                            </p>
                        </div>
                        <button
                            onClick={() => setShowToast(false)}
                            className={
                                darkMode
                                    ? "text-gray-400 hover:text-gray-300"
                                    : "text-gray-400 hover:text-gray-600"
                            }
                        >
                            <i className="ri-close-line text-lg"></i>
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                .animate-slideIn {
                    animation: slideIn 0.3s ease-out;
                }
                /* Override navbar fixed positioning for auth pages */
                nav {
                    position: relative !important;
                    background: white !important;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1) !important;
                }
                /* Override navbar text colors to amber theme */
                nav a, nav button {
                    color: #92400e !important; /* amber-800 */
                }
                nav a:hover, nav button:hover {
                    color: #b45309 !important; /* amber-700 */
                }
                /* Logo text colors */
                nav .font-bold {
                    color: #b45309 !important; /* amber-700 */
                }
                nav .text-xs {
                    color: #78350f !important; /* amber-900 */
                }
                /* Active/hover states */
                nav a:hover, nav button:hover {
                    background-color: #fef3c7 !important; /* amber-100 */
                }
                /* Dropdown menu items */
                nav div[class*="bg-white"] a {
                    color: #92400e !important;
                }
                nav div[class*="bg-white"] a:hover {
                    color: #b45309 !important;
                    background-color: #fef3c7 !important;
                }
                /* Fix heading line height */
                h2 {
                    line-height: 1.2 !important;
                }
            `}</style>

            <div
                className={`min-h-screen flex flex-col ${darkMode ? "bg-gray-900" : "bg-white"}`}
            >
                {/* Navbar - Not Fixed */}
                <div className="relative z-10">
                    <NavbarLanding
                        darkMode={darkMode}
                        setDarkMode={setDarkMode}
                        auth={auth}
                    />
                </div>

                {/* Main Content - Full Height */}
                <div className="flex-1 flex">
                    {/* Left Side - Form */}
                    <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-12">
                        <div className="w-full max-w-md">
                            <div className="mb-8">
                                <h2
                                    className={`text-3xl font-bold mb-4 leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}
                                >
                                    Login
                                </h2>
                                <p
                                    className={`mt-2 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                                >
                                    Masuk ke akun Anda untuk melanjutkan
                                </p>
                            </div>

                            {status && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm">
                                    {status}
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-6">
                                {/* WhatsApp Number */}
                                <div>
                                    <label
                                        htmlFor="whatsapp_number"
                                        className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                    >
                                        Nomor WhatsApp{" "}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="whatsapp_number"
                                        value={data.whatsapp_number}
                                        onChange={(e) =>
                                            setData(
                                                "whatsapp_number",
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Contoh: 08123456789"
                                        autoComplete="tel"
                                        autoFocus
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition ${
                                            errors.whatsapp_number
                                                ? "border-red-500"
                                                : darkMode
                                                  ? "border-gray-600 bg-gray-800 text-white placeholder-gray-500"
                                                  : "border-gray-300 bg-white text-gray-900"
                                        }`}
                                    />
                                    {errors.whatsapp_number && (
                                        <p className="mt-2 text-sm text-red-600">
                                            {errors.whatsapp_number}
                                        </p>
                                    )}
                                </div>

                                {/* Password */}
                                <div>
                                    <label
                                        htmlFor="password"
                                        className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                    >
                                        Password{" "}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            id="password"
                                            value={data.password}
                                            onChange={(e) =>
                                                setData(
                                                    "password",
                                                    e.target.value,
                                                )
                                            }
                                            autoComplete="current-password"
                                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition pr-12 ${
                                                errors.password
                                                    ? "border-red-500"
                                                    : darkMode
                                                      ? "border-gray-600 bg-gray-800 text-white placeholder-gray-500"
                                                      : "border-gray-300 bg-white text-gray-900"
                                            }`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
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

                                {/* Remember Me */}
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={data.remember}
                                            onChange={(e) =>
                                                setData(
                                                    "remember",
                                                    e.target.checked,
                                                )
                                            }
                                            className="w-4 h-4 text-amber-600 border-gray-300 rounded focus:ring-amber-500"
                                        />
                                        <span
                                            className={`ml-2 text-sm ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                        >
                                            Ingat saya
                                        </span>
                                    </label>
                                    <a
                                        href={route('password.request')}
                                        className="text-sm text-amber-600 hover:text-amber-700"
                                    >
                                        Lupa password?
                                    </a>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-center"
                                >
                                    {processing ? "Memproses..." : "Login"}
                                </button>

                                {/* Register Link */}
                                <p
                                    className={`text-center text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                                >
                                    Belum punya akun?{" "}
                                    <a
                                        href={route("register")}
                                        className="text-amber-600 hover:text-amber-700 font-semibold"
                                    >
                                        Registrasi
                                    </a>
                                </p>
                            </form>
                        </div>
                    </div>

                    {/* Right Side - Background Image */}
                    <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage:
                                    "url('/assets/images/bg-gki.jpeg')",
                            }}
                        ></div>
                        {/* Dark Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/70"></div>

                        {/* Content */}
                        <div className="relative w-full flex flex-col items-center justify-center text-white p-12 z-10">
                            <div className="mb-4">
                                <img
                                    src="/assets/images/logo-white.png"
                                    alt="GKI Logo"
                                    className="w-64 h-64 object-contain drop-shadow-2xl"
                                />
                            </div>
                            <p className="text-xl text-center max-w-md opacity-95 drop-shadow-md">
                                Many people, many souls, one church, one Lord.
                                Enjoy every single moment. The good, the bad,
                                the beautiful, the ugly, the inspiring, the
                                not-so-glamorous moments. and Thank God through
                                it all.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
