import { Head, router } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";

export default function WaitingApproval() {
    const isProcessing = useRef(false);
    const [showSuccessNotification, setShowSuccessNotification] =
        useState(false);

    useEffect(() => {
        // Check if coming from resubmission
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get("resubmitted") === "1") {
            setShowSuccessNotification(true);
            // Remove query param from URL
            window.history.replaceState({}, "", "/member/waiting");
        }
    }, []);

    useEffect(() => {
        // Check approval status every 5 seconds
        const interval = setInterval(() => {
            // Prevent multiple simultaneous checks
            if (isProcessing.current) return;

            isProcessing.current = true;

            // Fetch approval status via API endpoint
            fetch(route("member.check-approval"), {
                headers: {
                    "X-Requested-With": "XMLHttpRequest",
                    "X-CSRF-TOKEN":
                        document.querySelector('meta[name="csrf-token"]')
                            ?.content || "",
                    Accept: "application/json",
                },
            })
                .then((response) => response.json())
                .then((data) => {
                    const user = data.user;

                    if (user) {
                        // Check if REJECTED - redirect to profile instead of logout
                        if (user.status === "rejected") {
                            clearInterval(interval);
                            // Redirect to profile page to edit data
                            window.location.href = "/member/profile";
                        }
                        // Check if APPROVED
                        else if (user.status === "approved") {
                            clearInterval(interval);

                            // Directly logout and redirect to login
                            router.post(
                                route("logout"),
                                {},
                                {
                                    onSuccess: () => {
                                        window.location.href =
                                            route("login") +
                                            "?approved=1&name=" +
                                            encodeURIComponent(user.full_name);
                                    },
                                },
                            );
                        } else {
                            isProcessing.current = false;
                        }
                    } else {
                        isProcessing.current = false;
                    }
                })
                .catch((error) => {
                    console.error("Error checking approval status:", error);
                    isProcessing.current = false;
                });
        }, 5000); // Check every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <Head title="Menunggu Verifikasi" />

            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="max-w-md w-full space-y-4">
                    {/* Success Notification */}
                    {showSuccessNotification && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 shadow-lg animate-fadeIn">
                            <div className="flex items-start gap-3">
                                <svg
                                    className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <div className="flex-1">
                                    <p className="text-green-800 font-semibold mb-1">
                                        Data Berhasil Diperbarui!
                                    </p>
                                    <p className="text-green-700 text-sm">
                                        Akun Anda akan diverifikasi kembali oleh
                                        admin. Silakan tunggu proses verifikasi.
                                    </p>
                                </div>
                                <button
                                    onClick={() =>
                                        setShowSuccessNotification(false)
                                    }
                                    className="text-green-600 hover:text-green-800"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Main Waiting Card */}
                    <div className="bg-white shadow-lg rounded-lg p-8 text-center">
                        <div className="mb-6">
                            <div className="mx-auto w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                                <svg
                                    className="w-12 h-12 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                    />
                                </svg>
                            </div>
                        </div>

                        <h1 className="text-2xl font-bold text-gray-800 mb-4">
                            Menunggu Verifikasi
                        </h1>

                        <p className="text-gray-600 mb-6">
                            Akun Anda sedang dalam proses verifikasi oleh admin.
                            Silakan tunggu hingga akun Anda disetujui untuk
                            dapat mengakses sistem.
                        </p>

                        <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                            <svg
                                className="animate-spin h-5 w-5 text-blue-500"
                                xmlns="http://www.w3.org/2000/svg"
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
                            <span>Proses verifikasi sedang berlangsung...</span>
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <p className="text-sm text-gray-500 mb-3">
                                Anda bisa logout dan login kembali nanti setelah
                                akun disetujui.
                            </p>
                            <button
                                onClick={() => router.post(route("logout"))}
                                className="w-full py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
