import { Head, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import ConfirmModal from "@/Components/ui/ConfirmModal";
import { useState } from "react";

export default function AccountVerificationDetail({ user }) {
    const [showApproveModal, setShowApproveModal] = useState(false);
    const [showRejectModal, setShowRejectModal] = useState(false);

    const handleApprove = () => {
        router.post(
            route("admin.members.account-verification.approve", user.id),
            {},
            {
                onSuccess: () => {
                    setShowApproveModal(false);
                },
            },
        );
    };

    const handleReject = () => {
        router.post(
            route("admin.members.account-verification.reject", user.id),
            {},
            {
                onSuccess: () => {
                    setShowRejectModal(false);
                },
            },
        );
    };

    return (
        <AdminLayout>
            <Head title="Detail Akun" />

            <div className="card h-100 p-0 radius-12">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h6 className="text-lg fw-semibold mb-0">
                        Detail Akun Pendaftar
                    </h6>
                </div>
                <div className="card-body p-24">
                    <div className="row gy-4">
                        <div className="col-md-6">
                            <label className="form-label fw-semibold text-primary-light text-sm mb-8">
                                Nama Lengkap
                            </label>
                            <p className="text-secondary-light mb-0">
                                {user.full_name}
                            </p>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-semibold text-primary-light text-sm mb-8">
                                Email
                            </label>
                            <p className="text-secondary-light mb-0">
                                {user.email}
                            </p>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-semibold text-primary-light text-sm mb-8">
                                Nomor WhatsApp
                            </label>
                            <p className="text-secondary-light mb-0">
                                {user.whatsapp_number}
                            </p>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-semibold text-primary-light text-sm mb-8">
                                Tanggal Pendaftaran
                            </label>
                            <p className="text-secondary-light mb-0">
                                {new Date(user.created_at).toLocaleString(
                                    "id-ID",
                                )}
                            </p>
                        </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-end gap-3 mt-24">
                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="btn btn-outline-danger border-danger-600 text-md px-56 py-12 radius-8"
                        >
                            Kembali
                        </button>
                        {!user.account_approved && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setShowRejectModal(true)}
                                    className="btn btn-danger text-md px-56 py-12 radius-8"
                                >
                                    Tolak
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowApproveModal(true)}
                                    className="btn btn-success text-md px-56 py-12 radius-8"
                                >
                                    Terima
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Approve Confirmation Modal */}
            <ConfirmModal
                show={showApproveModal}
                onClose={() => setShowApproveModal(false)}
                onConfirm={handleApprove}
                title="Terima Akun"
                message="Apakah Anda yakin ingin menyetujui akun ini? Pengguna akan dapat login dan mengakses sistem."
                confirmText="Ya, Terima"
                confirmButtonClass="btn-success"
            />

            {/* Reject Confirmation Modal */}
            <ConfirmModal
                show={showRejectModal}
                onClose={() => setShowRejectModal(false)}
                onConfirm={handleReject}
                title="Tolak Akun"
                message="Apakah Anda yakin ingin menolak dan menghapus akun ini? Tindakan ini tidak dapat dibatalkan."
                confirmText="Ya, Tolak"
                confirmButtonClass="btn-danger"
            />
        </AdminLayout>
    );
}
