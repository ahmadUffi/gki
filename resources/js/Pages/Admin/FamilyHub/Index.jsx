import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import FamilyHubDetailWizard from "@/Components/Admin/FamilyHubDetailWizard";
import ConfirmModal from "@/Components/ui/ConfirmModal";

export default function FamilyHubIndex({ pengajuan, filterStatus }) {
    const [approvingItem, setApprovingItem] = useState(null);
    const [rejectingItem, setRejectingItem] = useState(null);
    const [catatanAdmin, setCatatanAdmin] = useState("");
    const [detailItem, setDetailItem] = useState(null);

    const confirmApprove = () => {
        if (!approvingItem) return;
        router.post(
            route("admin.family-hub.approve", {
                userId: approvingItem.user_id,
                idx: approvingItem.idx,
            }),
            {},
            { preserveScroll: true },
        );
    };

    const handleRejectSubmit = (e) => {
        e.preventDefault();
        if (!rejectingItem) return;
        router.post(
            route("admin.family-hub.reject", {
                userId: rejectingItem.user_id,
                idx: rejectingItem.idx,
            }),
            { catatan_admin: catatanAdmin },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setRejectingItem(null);
                    setCatatanAdmin("");
                },
            },
        );
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "disetujui":
                return "bg-success-focus text-success-main";
            case "ditolak":
                return "bg-danger-focus text-danger-main";
            default:
                return "bg-warning-focus text-warning-main";
        }
    };

    const getStatusLabel = (status) => {
        switch (status) {
            case "disetujui":
                return "Disetujui";
            case "ditolak":
                return "Ditolak";
            default:
                return "Menunggu";
        }
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return "-";
        return new Date(dateStr).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <AdminLayout>
            <Head title="Verifikasi Hub - Admin GKI" />

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">Verifikasi Hub Keluarga</h5>
                </div>

                <div className="card-body">
                    {/* Filter tabs */}
                    <div className="d-flex gap-2 mb-4">
                        {["all", "menunggu", "disetujui", "ditolak"].map(
                            (s) => (
                                <button
                                    key={s}
                                    onClick={() =>
                                        router.get(
                                            route("admin.family-hub.index"),
                                            { status: s },
                                            { preserveState: true },
                                        )
                                    }
                                    className={`btn btn-sm px-16 py-8 radius-8 ${filterStatus === s ? "btn-primary" : "btn-outline-secondary"}`}
                                >
                                    {s === "all"
                                        ? "Semua"
                                        : s === "menunggu"
                                          ? "Menunggu"
                                          : s === "disetujui"
                                            ? "Disetujui"
                                            : "Ditolak"}
                                </button>
                            ),
                        )}
                    </div>

                    <div className="table-responsive">
                        <table className="table bordered-table mb-0">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Nama Member</th>
                                    <th>Anggota Keluarga</th>
                                    <th>Hubungan</th>
                                    <th>Tanggal Pengajuan</th>
                                    <th>Status</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pengajuan.length > 0 ? (
                                    pengajuan.map((item, index) => (
                                        <tr key={`${item.user_id}-${item.idx}`}>
                                            <td>
                                                {String(index + 1).padStart(
                                                    2,
                                                    "0",
                                                )}
                                            </td>
                                            <td>
                                                <h6 className="text-md mb-0 fw-medium">
                                                    {item.nama_member}
                                                </h6>
                                            </td>
                                            <td>
                                                <div>
                                                    <span className="fw-medium">
                                                        {item.nama_anggota ??
                                                            "-"}
                                                    </span>
                                                    {item.nomor_id && (
                                                        <div>
                                                            <small className="text-muted">
                                                                {item.nomor_id}
                                                            </small>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td>{item.hubungan}</td>
                                            <td>
                                                {formatDate(
                                                    item.ditambahkan_pada,
                                                )}
                                            </td>
                                            <td>
                                                <span
                                                    className={`px-24 py-4 rounded-pill fw-medium text-sm ${getStatusBadge(item.status)}`}
                                                >
                                                    {getStatusLabel(
                                                        item.status,
                                                    )}
                                                </span>
                                            </td>
                                            <td>
                                                {/* Detail view button — selalu tampil */}
                                                <button
                                                    onClick={() =>
                                                        setDetailItem(item)
                                                    }
                                                    className="w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Lihat Detail"
                                                >
                                                    <i className="ri-eye-line"></i>
                                                </button>

                                                {item.status === "menunggu" && (
                                                    <>
                                                        <button
                                                            onClick={() =>
                                                                setApprovingItem(
                                                                    item,
                                                                )
                                                            }
                                                            className="w-32-px h-32-px me-8 bg-success-focus text-success-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                            title="Setujui"
                                                        >
                                                            <i className="ri-check-line"></i>
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                setRejectingItem(
                                                                    item,
                                                                );
                                                                setCatatanAdmin(
                                                                    "",
                                                                );
                                                            }}
                                                            className="w-32-px h-32-px me-8 bg-danger-focus text-danger-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                            title="Tolak"
                                                        >
                                                            <i className="ri-close-line"></i>
                                                        </button>
                                                    </>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="text-center py-4 text-muted"
                                        >
                                            Tidak ada pengajuan
                                            {filterStatus !== "all"
                                                ? ` dengan status ${filterStatus}`
                                                : ""}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Confirm Approve Modal */}
            <ConfirmModal
                show={!!approvingItem}
                onClose={() => setApprovingItem(null)}
                onConfirm={confirmApprove}
                title="Setujui Pengajuan"
                message={`Apakah Anda yakin ingin menyetujui pengajuan anggota keluarga "${approvingItem?.nama_anggota ?? approvingItem?.nomor_id}"?`}
                confirmText="Setujui"
                confirmButtonClass="btn-success"
                type="success"
            />

            {/* Reject Modal */}
            {rejectingItem && (
                <div
                    className="modal fade show d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1060 }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header bg-danger-focus border-0">
                                <h6 className="modal-title fw-semibold">
                                    Tolak Pengajuan
                                </h6>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => {
                                        setRejectingItem(null);
                                        setCatatanAdmin("");
                                    }}
                                />
                            </div>
                            <form onSubmit={handleRejectSubmit}>
                                <div className="modal-body">
                                    <p className="text-secondary-light mb-3">
                                        Tolak pengajuan anggota keluarga{" "}
                                        <strong>
                                            {rejectingItem.nama_anggota ??
                                                rejectingItem.nomor_id}
                                        </strong>
                                    </p>
                                    <div className="mb-1">
                                        <label className="form-label fw-semibold">
                                            Alasan Penolakan{" "}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <textarea
                                            className={`form-control ${catatanAdmin.trim().length > 0 && catatanAdmin.trim().length < 5 ? "is-invalid" : ""}`}
                                            rows="4"
                                            placeholder="Masukkan alasan penolakan (minimal 5 karakter)..."
                                            value={catatanAdmin}
                                            onChange={(e) =>
                                                setCatatanAdmin(e.target.value)
                                            }
                                            maxLength={500}
                                        />
                                        <div className="d-flex justify-content-between mt-1">
                                            <small
                                                className={
                                                    catatanAdmin.trim().length >
                                                        0 &&
                                                    catatanAdmin.trim().length <
                                                        5
                                                        ? "text-danger"
                                                        : "text-muted"
                                                }
                                            >
                                                {catatanAdmin.trim().length >
                                                    0 &&
                                                catatanAdmin.trim().length < 5
                                                    ? "Minimal 5 karakter"
                                                    : ""}
                                            </small>
                                            <small className="text-muted">
                                                {catatanAdmin.length}/500
                                            </small>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer border-0">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => {
                                            setRejectingItem(null);
                                            setCatatanAdmin("");
                                        }}
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-danger"
                                        disabled={
                                            !catatanAdmin.trim() ||
                                            catatanAdmin.trim().length < 5
                                        }
                                    >
                                        Tolak Pengajuan
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Detail Modal */}
            {detailItem && (
                <div
                    className="modal fade show d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
                >
                    <div className="modal-dialog modal-xl modal-dialog-scrollable modal-dialog-centered">
                        <div className="modal-content border-0 shadow-lg">
                            <div className="modal-header bg-primary-50 border-bottom-0 py-20 px-24">
                                <div>
                                    <h5 className="modal-title mb-4 fw-bold text-primary-600 d-flex align-items-center gap-2">
                                        <i className="ri-profile-line text-xl"></i>
                                        Biodata Lengkap (Terverifikasi)
                                    </h5>
                                    <div className="d-flex align-items-center gap-3 text-sm">
                                        <span className="text-secondary-light">
                                            Diajukan oleh:{" "}
                                            <strong className="text-neutral-900">
                                                {detailItem.nama_member}
                                            </strong>
                                        </span>
                                        <span className="text-secondary-light">•</span>
                                        <span className="text-secondary-light">
                                            Hubungan:{" "}
                                            <strong className="text-neutral-900">{detailItem.hubungan}</strong>
                                        </span>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setDetailItem(null)}
                                />
                            </div>
                            <div className="modal-body p-0">
                                {detailItem.status === "ditolak" &&
                                    detailItem.catatan_admin && (
                                        <div className="mx-24 mt-24 px-20 py-16 bg-danger-focus border border-danger-main rounded-8 d-flex gap-3 align-items-start">
                                            <i className="ri-close-circle-line text-danger-main text-xxl flex-shrink-0"></i>
                                            <div className="flex-grow-1">
                                                <p className="fw-semibold text-danger-main mb-8 text-sm">
                                                    Alasan Penolakan:
                                                </p>
                                                <p className="text-danger-main mb-0 text-sm">
                                                    {detailItem.catatan_admin}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                
                                {/* Use FamilyHubDetailWizard */}
                                <div className="p-24">
                                    <FamilyHubDetailWizard 
                                        item={detailItem}
                                        onClose={() => setDetailItem(null)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
