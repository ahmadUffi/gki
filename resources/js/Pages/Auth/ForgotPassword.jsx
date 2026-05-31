import { Head, useForm, Link } from "@inertiajs/react";
import { useState } from "react";
import NavbarLanding from "@/Components/LandingPage/NavbarLanding";

export default function ForgotPassword({ status, auth }) {
    const [darkMode, setDarkMode] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("password.email"));
    };

    return (
        <>
            <Head title="Lupa Password" />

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
                                    Lupa Password
                                </h2>
                                <p
                                    className={`mt-2 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                                >
                                    Masukkan Nomor WhatsApp Anda untuk mengatur ulang kata sandi
                                </p>
                            </div>

                            {/* Success Message */}
                            {status && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm">
                                    {status}
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-6">
                                {/* Email Input */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                                    >
                                        Email{" "}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                        placeholder="Contoh: nama@email.com"
                                        autoComplete="email"
                                        autoFocus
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

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-center"
                                >
                                    {processing ? "Mengirim..." : "Kirim Kode Verifikasi"}
                                </button>

                                {/* Back to Login Link */}
                                <div className="text-center">
                                    <Link
                                        href={route("login")}
                                        className="inline-flex items-center gap-2 text-sm text-amber-600 hover:text-amber-700 font-medium"
                                    >
                                        <i className="ri-arrow-left-line"></i>
                                        Kembali ke Login
                                    </Link>
                                </div>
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
