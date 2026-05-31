import { useEffect, useState } from "react";
import { Head, useForm } from "@inertiajs/react";
import NavbarLanding from "@/Components/LandingPage/NavbarLanding";

export default function Register({ auth }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] =
        useState(false);
    const [darkMode, setDarkMode] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        full_name: "",
        whatsapp_number: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    useEffect(() => {
        return () => {
            reset("password", "password_confirmation");
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route("register"));
    };

    return (
        <>
            <Head title="Registrasi" />

            <style>{`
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
                <div className="relative z-10">
                    <NavbarLanding
                        darkMode={darkMode}
                        setDarkMode={setDarkMode}
                        auth={auth}
                    />
                </div>

                <div className="flex-1 flex">
                    <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-12 overflow-y-auto">
                        <div className="w-full max-w-md py-8">
                            <div className="mb-8">
                                <h2
                                    className={`text-3xl font-bold mb-4 leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}
                                >
                                    Registrasi
                                </h2>
                                <p
                                    className={`mt-2 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                                >
                                    Buat akun baru untuk bergabung dengan kami
                                </p>
                            </div>

                            <form onSubmit={submit} className="space-y-5">
                                <div>
                                    <label
                                        htmlFor="full_name"
                                        className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                    >
                                        Nama Lengkap{" "}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="full_name"
                                        value={data.full_name}
                                        onChange={(e) =>
                                            setData("full_name", e.target.value)
                                        }
                                        placeholder="Masukkan nama lengkap"
                                        autoComplete="name"
                                        autoFocus
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition ${
                                            errors.full_name
                                                ? "border-red-500"
                                                : darkMode
                                                  ? "border-gray-600 bg-gray-800 text-white placeholder-gray-500"
                                                  : "border-gray-300 bg-white text-gray-900"
                                        }`}
                                    />
                                    {errors.full_name && (
                                        <p className="mt-2 text-sm text-red-600">
                                            {errors.full_name}
                                        </p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                        >
                                            Email{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            placeholder="email@example.com"
                                            autoComplete="username"
                                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition ${
                                                errors.email
                                                    ? "border-red-500"
                                                    : darkMode
                                                      ? "border-gray-600 bg-gray-800 text-white placeholder-gray-500"
                                                      : "border-gray-300 bg-white text-gray-900"
                                            }`}
                                        />
                                        {errors.email && (
                                            <p className="mt-2 text-sm text-red-600">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="whatsapp_number"
                                            className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                        >
                                            No. WhatsApp{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            id="whatsapp_number"
                                            value={data.whatsapp_number}
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                // Only allow numbers
                                                if (
                                                    value === "" ||
                                                    /^[0-9]+$/.test(value)
                                                ) {
                                                    setData(
                                                        "whatsapp_number",
                                                        value,
                                                    );
                                                }
                                            }}
                                            placeholder="08123456789"
                                            autoComplete="tel"
                                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition ${
                                                errors.whatsapp_number
                                                    ? "border-red-500"
                                                    : darkMode
                                                      ? "border-gray-600 bg-gray-800 text-white placeholder-gray-500"
                                                      : "border-gray-300 bg-white text-gray-900"
                                            }`}
                                        />
                                        <p
                                            className={`mt-1 text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                                        >
                                            Format Indonesia, diawali 08
                                            (contoh: 081234567890)
                                        </p>
                                        {errors.whatsapp_number && (
                                            <p className="mt-2 text-sm text-red-600">
                                                {errors.whatsapp_number}
                                            </p>
                                        )}
                                    </div>
                                </div>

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
                                            autoComplete="new-password"
                                            placeholder="Minimal 8 karakter"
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

                                <div>
                                    <label
                                        htmlFor="password_confirmation"
                                        className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                    >
                                        Konfirmasi Password{" "}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={
                                                showPasswordConfirmation
                                                    ? "text"
                                                    : "password"
                                            }
                                            id="password_confirmation"
                                            value={data.password_confirmation}
                                            onChange={(e) =>
                                                setData(
                                                    "password_confirmation",
                                                    e.target.value,
                                                )
                                            }
                                            autoComplete="new-password"
                                            placeholder="Ulangi password"
                                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition pr-12 ${
                                                errors.password_confirmation
                                                    ? "border-red-500"
                                                    : darkMode
                                                      ? "border-gray-600 bg-gray-800 text-white placeholder-gray-500"
                                                      : "border-gray-300 bg-white text-gray-900"
                                            }`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPasswordConfirmation(
                                                    !showPasswordConfirmation,
                                                )
                                            }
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

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-center"
                                >
                                    {processing ? "Memproses..." : "Registrasi"}
                                </button>

                                <p
                                    className={`text-center text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                                >
                                    Sudah punya akun?{" "}
                                    <a
                                        href={route("login")}
                                        className="text-amber-600 hover:text-amber-700 font-semibold"
                                    >
                                        Login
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
