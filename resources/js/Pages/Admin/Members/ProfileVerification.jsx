import { Head, Link, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { useState } from "react";
import { formatDisplayDate } from "@/utils/dateFormatter";
import ConfirmModal from "@/Components/ui/ConfirmModal";

export default function ProfileVerification({ profiles }) {
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [confirmAction, setConfirmAction] = useState(null);

    const handleApprove = (id) => {
        setConfirmAction({
            type: "approve",
            title: "Setujui Biodata",
            message: "Apakah Anda yakin ingin menyetujui biodata ini?",
            confirmText: "Setujui",
            action: () => {
                router.post(
                    route("admin.members.profile-verification.approve", id),
                );
            },
        });
        setShowConfirmModal(true);
    };

    const handleReject = (id) => {
        setConfirmAction({
            type: "reject",
            title: "Tolak Biodata",
            message: "Apakah Anda yakin ingin menolak biodata ini?",
            confirmText: "Tolak",
            action: () => {
                router.post(
                    route("admin.members.profile-verification.reject", id),
                );
            },
        });
        setShowConfirmModal(true);
    };

    return (
        <AdminLayout>
            <Head title="Verifikasi Biodata" />

            <div className="card h-100 p-0 radius-12">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center justify-content-between">
                    <h6 className="text-lg fw-semibold mb-0">
                        Verifikasi Biodata Anggota
                    </h6>
                </div>
                <div className="card-body p-24">
                    {profiles && profiles.length > 0 ? (
                        <div className="table-responsive scroll-sm">
                            <table className="table bordered-table sm-table mb-0">
                                <thead>
                                    <tr>
                                        <th scope="col">No</th>
                                        <th scope="col">Tanggal Submit</th>
                                        <th scope="col">Nama Lengkap</th>
                                        <th scope="col">No. WhatsApp</th>
                                        <th scope="col">NIK</th>
                                        <th scope="col">Status</th>
                                        <th scope="col" className="text-center">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {profiles.map((profile, index) => (
                                        <tr key={profile.id}>
                                            <td>
                                                {String(index + 1).padStart(
                                                    2,
                                                    "0",
                                                )}
                                            </td>
                                            <td>
                                                {formatDisplayDate(
                                                    profile.created_at,
                                                )}
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="flex-grow-1">
                                                        <h6 className="text-md mb-0 fw-medium">
                                                            {
                                                                profile.user
                                                                    .full_name
                                                            }
                                                        </h6>
                                                        {profile.is_pending_revision && (
                                                            <span className="text-xs text-amber-600 fw-semibold">
                                                                <i className="ri-history-line me-1"></i>
                                                                Ada Revisi Data
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                {profile.user.whatsapp_number}
                                            </td>
                                            <td>{profile.nik || "-"}</td>
                                            <td>
                                                {profile.is_pending_revision ? (
                                                    <span className="px-24 py-4 rounded-pill fw-medium text-sm bg-warning-focus text-warning-main">
                                                        <i className="ri-history-line me-1"></i>
                                                        Revisi
                                                    </span>
                                                ) : profile.profile_approved ? (
                                                    <span className="px-24 py-4 rounded-pill fw-medium text-sm bg-success-focus text-success-main">
                                                        <i className="ri-check-line me-1"></i>
                                                        Disetujui
                                                    </span>
                                                ) : profile.rejection_reason ? (
                                                    <span className="px-24 py-4 rounded-pill fw-medium text-sm bg-danger-focus text-danger-main">
                                                        <i className="ri-close-line me-1"></i>
                                                        Perbaikan
                                                    </span>
                                                ) : (
                                                    <span className="px-24 py-4 rounded-pill fw-medium text-sm bg-info-focus text-info-main">
                                                        <i className="ri-time-line me-1"></i>
                                                        Baru/Menunggu
                                                    </span>
                                                )}
                                            </td>
                                            <td className="text-center">
                                                <Link
                                                    href={route(
                                                        "admin.members.profile-verification.show",
                                                        profile.id,
                                                    )}
                                                    className="w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Review Biodata"
                                                >
                                                    <i className="ri-eye-line"></i>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="text-center py-5">
                            <p className="text-secondary-light">
                                Tidak ada biodata yang tersedia
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Confirm Modal */}
            <ConfirmModal
                show={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={confirmAction?.action}
                title={confirmAction?.title}
                message={confirmAction?.message}
                confirmText={confirmAction?.confirmText}
                type={confirmAction?.type === "approve" ? "success" : "danger"}
            />
        </AdminLayout>
    );
}
