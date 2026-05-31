import { Head, Link, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { useState, useMemo } from "react";
import ConfirmModal from "@/Components/ui/ConfirmModal";

export default function AccountVerification({ members }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [showModal, setShowModal] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);
    const [modalType, setModalType] = useState(""); // "approved" or "pending"
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [confirmAction, setConfirmAction] = useState(null);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [rejectionReason, setRejectionReason] = useState("");
    const [rejectionValidation, setRejectionValidation] = useState("");
    const [rejectMemberId, setRejectMemberId] = useState(null);
    const [rejectModalError, setRejectModalError] = useState("");

    const handleApprove = (id) => {
        setConfirmAction({
            type: "approve",
            id: id,
            title: "Setujui Akun",
            message: "Apakah Anda yakin ingin menyetujui akun ini?",
            confirmText: "Setujui",
            action: () => {
                router.post(
                    route("admin.members.account-verification.approve", id),
                );
            },
        });
        setShowConfirmModal(true);
    };

    const handleReject = (id) => {
        setRejectMemberId(id);
        setRejectionReason("");
        setRejectionValidation("");
        setRejectModalError(""); // Clear error
        setShowRejectModal(true);
    };

    const handleConfirmReject = () => {
        if (!rejectionReason.trim() || !rejectionValidation.trim()) {
            setRejectModalError(
                "Alasan penolakan atau Pesan untuk user belum diisi!",
            );
            return;
        }

        setRejectModalError(""); // Clear error

        setConfirmAction({
            type: "reject",
            id: rejectMemberId,
            title: "Tolak Akun",
            message: `Anda akan menolak akun ini dengan alasan: "${rejectionReason.trim()}"`,
            confirmText: "Tolak",
            action: () => {
                router.post(
                    route(
                        "admin.members.account-verification.reject",
                        rejectMemberId,
                    ),
                    {
                        rejection_reason: rejectionReason.trim(),
                        msg_validation: rejectionValidation.trim(),
                    },
                    {
                        onSuccess: () => {
                            setShowRejectModal(false);
                            setRejectionReason("");
                            setRejectionValidation("");
                            setRejectMemberId(null);
                            setShowModal(false); // Close detail modal
                            setSelectedMember(null); // Clear selected member
                        },
                    },
                );
            },
        });
        setShowConfirmModal(true);
        setShowRejectModal(false);
    };

    const handleViewDetail = (member) => {
        setSelectedMember(member);
        setModalType(member.status === "approved" ? "approved" : "pending");
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedMember(null);
        setModalType("");
    };

    const handleModalApprove = (id) => {
        setConfirmAction({
            type: "approve",
            id: id,
            title: "Setujui Akun",
            message: "Apakah Anda yakin ingin menyetujui akun ini?",
            confirmText: "Setujui",
            action: () => {
                router.post(
                    route("admin.members.account-verification.approve", id),
                    {},
                    {
                        onSuccess: () => {
                            closeModal();
                        },
                    },
                );
            },
        });
        setShowConfirmModal(true);
    };

    const handleModalReject = (id) => {
        setRejectMemberId(id);
        setRejectionReason("");
        setRejectionValidation("");
        setShowRejectModal(true);
    };

    // Filter members based on search
    const filteredMembers = useMemo(() => {
        if (!members) return [];
        return members.filter(
            (member) =>
                member.full_name
                    ?.toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                member.email
                    ?.toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                member.whatsapp_number?.includes(searchTerm),
        );
    }, [members, searchTerm]);

    // Pagination logic
    const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentMembers = filteredMembers.slice(startIndex, endIndex);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <AdminLayout>
            <Head title="Verifikasi Akun" />

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">Verifikasi Akun Anggota</h5>
                </div>

                <div className="card-body">
                    {/* Search and Items Per Page */}
                    <div className="row mb-3">
                        <div className="col-md-6 mb-3 mb-md-0">
                            <label className="form-label">
                                Tampilkan{" "}
                                <select
                                    className="form-select d-inline-block w-auto"
                                    value={itemsPerPage}
                                    onChange={(e) => {
                                        setItemsPerPage(Number(e.target.value));
                                        setCurrentPage(1);
                                    }}
                                >
                                    <option value={5}>5</option>
                                    <option value={10}>10</option>
                                    <option value={25}>25</option>
                                    <option value={50}>50</option>
                                </select>{" "}
                                data per halaman
                            </label>
                        </div>
                        <div className="col-md-6">
                            <div className="d-flex justify-content-md-end">
                                <div className="position-relative">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Cari anggota..."
                                        value={searchTerm}
                                        onChange={(e) => {
                                            setSearchTerm(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                        style={{ paddingRight: "40px" }}
                                    />
                                    <i
                                        className="ri-search-line position-absolute"
                                        style={{
                                            right: "12px",
                                            top: "50%",
                                            transform: "translateY(-50%)",
                                            color: "#6c757d",
                                        }}
                                    ></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="table-responsive">
                        <table className="table bordered-table mb-0">
                            <thead>
                                <tr>
                                    <th scope="col">No</th>
                                    <th scope="col">Tanggal Daftar</th>
                                    <th scope="col">Nama Lengkap</th>
                                    <th scope="col">No. WhatsApp</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Status</th>
                                    <th scope="col" className="text-center">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentMembers.length > 0 ? (
                                    currentMembers.map((member, index) => (
                                        <tr key={member.id}>
                                            <td>
                                                {String(
                                                    startIndex + index + 1,
                                                ).padStart(2, "0")}
                                            </td>
                                            <td>
                                                {new Date(
                                                    member.created_at,
                                                ).toLocaleDateString("id-ID")}
                                            </td>
                                            <td>
                                                <h6 className="text-md mb-0 fw-medium">
                                                    {member.full_name}
                                                </h6>
                                            </td>
                                            <td>{member.whatsapp_number}</td>
                                            <td>{member.email}</td>
                                            <td>
                                                {member.status ===
                                                "approved" ? (
                                                    <span className="px-24 py-4 rounded-pill fw-medium text-sm bg-success-focus text-success-main">
                                                        <i className="ri-check-line me-1"></i>
                                                        Disetujui
                                                    </span>
                                                ) : member.status ===
                                                  "rejected" ? (
                                                    <span className="px-24 py-4 rounded-pill fw-medium text-sm bg-danger-focus text-danger-main">
                                                        <i className="ri-close-line me-1"></i>
                                                        Ditolak
                                                    </span>
                                                ) : (
                                                    <span className="px-24 py-4 rounded-pill fw-medium text-sm bg-warning-focus text-warning-main">
                                                        <i className="ri-time-line me-1"></i>
                                                        Menunggu
                                                    </span>
                                                )}
                                            </td>
                                            <td className="text-center">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleViewDetail(member)
                                                    }
                                                    className="w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title={
                                                        member.status !==
                                                        "pending"
                                                            ? "Lihat Detail"
                                                            : "Review & Approve"
                                                    }
                                                >
                                                    <i className="ri-eye-line"></i>
                                                </button>
                                                {member.status ===
                                                    "pending" && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleApprove(
                                                                    member.id,
                                                                )
                                                            }
                                                            className="w-32-px h-32-px me-8 bg-success-focus text-success-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                        >
                                                            <i className="ri-check-line"></i>
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleReject(
                                                                    member.id,
                                                                )
                                                            }
                                                            className="w-32-px h-32-px me-8 bg-danger-focus text-danger-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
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
                                            className="text-center py-4"
                                        >
                                            Tidak ada data yang ditemukan
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mt-3">
                        <span className="text-neutral-600">
                            Menampilkan {startIndex + 1} sampai{" "}
                            {Math.min(endIndex, filteredMembers.length)} dari{" "}
                            {filteredMembers.length} anggota
                        </span>
                        <ul className="pagination d-flex flex-wrap align-items-center gap-2 justify-content-center mb-0">
                            <li className="page-item">
                                <button
                                    className="page-link bg-neutral-200 text-secondary-light fw-semibold radius-8 border-0 d-flex align-items-center justify-content-center h-32-px w-32-px"
                                    onClick={() =>
                                        handlePageChange(currentPage - 1)
                                    }
                                    disabled={currentPage === 1}
                                    style={{
                                        opacity: currentPage === 1 ? 0.5 : 1,
                                        cursor:
                                            currentPage === 1
                                                ? "not-allowed"
                                                : "pointer",
                                    }}
                                >
                                    <i className="ri-arrow-left-s-line"></i>
                                </button>
                            </li>
                            {[...Array(totalPages)].map((_, index) => (
                                <li key={index + 1} className="page-item">
                                    <button
                                        className={`page-link fw-semibold radius-8 border-0 d-flex align-items-center justify-content-center h-32-px w-32-px ${
                                            currentPage === index + 1
                                                ? "bg-primary-600 text-white"
                                                : "bg-neutral-200 text-secondary-light"
                                        }`}
                                        onClick={() =>
                                            handlePageChange(index + 1)
                                        }
                                    >
                                        {index + 1}
                                    </button>
                                </li>
                            ))}
                            <li className="page-item">
                                <button
                                    className="page-link bg-neutral-200 text-secondary-light fw-semibold radius-8 border-0 d-flex align-items-center justify-content-center h-32-px w-32-px"
                                    onClick={() =>
                                        handlePageChange(currentPage + 1)
                                    }
                                    disabled={currentPage === totalPages}
                                    style={{
                                        opacity:
                                            currentPage === totalPages
                                                ? 0.5
                                                : 1,
                                        cursor:
                                            currentPage === totalPages
                                                ? "not-allowed"
                                                : "pointer",
                                    }}
                                >
                                    <i className="ri-arrow-right-s-line"></i>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Modal Detail Member */}
            {showModal && selectedMember && (
                <div
                    className="modal fade show"
                    style={{ display: "block" }}
                    tabIndex="-1"
                >
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {modalType === "approved"
                                        ? "Detail Anggota"
                                        : "Review Pendaftaran"}
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={closeModal}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            Nama Lengkap
                                        </label>
                                        <p className="mb-0">
                                            {selectedMember.full_name}
                                        </p>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            Email
                                        </label>
                                        <p className="mb-0">
                                            {selectedMember.email}
                                        </p>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            No. WhatsApp
                                        </label>
                                        <p className="mb-0">
                                            {selectedMember.whatsapp_number}
                                        </p>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            Tanggal Daftar
                                        </label>
                                        <p className="mb-0">
                                            {new Date(
                                                selectedMember.created_at,
                                            ).toLocaleDateString("id-ID", {
                                                weekday: "long",
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })}
                                        </p>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            Status Akun
                                        </label>
                                        <p className="mb-0">
                                            {selectedMember.status ===
                                            "approved" ? (
                                                <span className="px-24 py-4 rounded-pill fw-medium text-sm bg-success-focus text-success-main">
                                                    <i className="ri-check-line me-1"></i>
                                                    Disetujui
                                                </span>
                                            ) : selectedMember.status ===
                                              "rejected" ? (
                                                <span className="px-24 py-4 rounded-pill fw-medium text-sm bg-danger-focus text-danger-main">
                                                    <i className="ri-close-line me-1"></i>
                                                    Ditolak
                                                </span>
                                            ) : (
                                                <span className="px-24 py-4 rounded-pill fw-medium text-sm bg-warning-focus text-warning-main">
                                                    <i className="ri-time-line me-1"></i>
                                                    Menunggu Verifikasi
                                                </span>
                                            )}
                                        </p>
                                    </div>
                                    {selectedMember.status !== "pending" && (
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label fw-semibold">
                                                Tanggal{" "}
                                                {selectedMember.status ===
                                                "approved"
                                                    ? "Disetujui"
                                                    : "Ditolak"}
                                            </label>
                                            <p className="mb-0">
                                                {selectedMember.account_approved_at
                                                    ? new Date(
                                                          selectedMember.account_approved_at,
                                                      ).toLocaleDateString(
                                                          "id-ID",
                                                          {
                                                              weekday: "long",
                                                              year: "numeric",
                                                              month: "long",
                                                              day: "numeric",
                                                          },
                                                      )
                                                    : "-"}
                                            </p>
                                        </div>
                                    )}
                                    {selectedMember.status === "rejected" &&
                                        selectedMember.rejection_reason && (
                                            <div className="col-12 mb-3">
                                                <label className="form-label fw-semibold">
                                                    Alasan Penolakan
                                                </label>
                                                <p className="mb-0 text-danger">
                                                    {
                                                        selectedMember.rejection_reason
                                                    }
                                                </p>
                                            </div>
                                        )}
                                </div>

                                {selectedMember.status === "pending" && (
                                    <div className="mt-4 p-3 bg-light rounded">
                                        <h6 className="mb-2">
                                            <i className="ri-information-line me-2"></i>
                                            Informasi Pendaftaran
                                        </h6>
                                        <p className="mb-0 text-muted">
                                            Anggota ini mendaftar pada{" "}
                                            {new Date(
                                                selectedMember.created_at,
                                            ).toLocaleDateString("id-ID")}{" "}
                                            dan menunggu persetujuan admin.
                                            Silakan review informasi di atas dan
                                            putuskan untuk menyetujui atau
                                            menolak pendaftaran ini.
                                        </p>
                                    </div>
                                )}
                            </div>
                            <div className="modal-footer">
                                {selectedMember.status === "pending" ? (
                                    <>
                                        <button
                                            type="button"
                                            className="btn btn-danger"
                                            onClick={() =>
                                                handleModalReject(
                                                    selectedMember.id,
                                                )
                                            }
                                        >
                                            <i className="ri-close-line me-1"></i>
                                            Tolak
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-success"
                                            onClick={() =>
                                                handleModalApprove(
                                                    selectedMember.id,
                                                )
                                            }
                                        >
                                            <i className="ri-check-line me-1"></i>
                                            Setujui
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={closeModal}
                                    >
                                        Tutup
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Backdrop */}
            {showModal && (
                <div
                    className="modal-backdrop fade show"
                    onClick={closeModal}
                ></div>
            )}

            {/* Rejection Modal */}
            {showRejectModal && (
                <>
                    <div
                        className="modal fade show"
                        style={{ display: "block" }}
                        tabIndex="-1"
                    >
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Tolak Akun</h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() =>
                                            setShowRejectModal(false)
                                        }
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    {/* Error Notification */}
                                    {rejectModalError && (
                                        <div
                                            className="alert alert-danger d-flex align-items-center mb-3"
                                            role="alert"
                                        >
                                            <i className="ri-error-warning-line me-2 fs-5"></i>
                                            <div>{rejectModalError}</div>
                                        </div>
                                    )}

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Alasan Penolakan{" "}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <textarea
                                            className="form-control"
                                            rows="3"
                                            placeholder="Masukkan alasan penolakan akun (untuk admin)"
                                            value={rejectionReason}
                                            onChange={(e) => {
                                                setRejectionReason(
                                                    e.target.value,
                                                );
                                                if (rejectModalError)
                                                    setRejectModalError("");
                                            }}
                                        ></textarea>
                                        <small className="text-muted">
                                            Alasan ini untuk catatan internal
                                            admin
                                        </small>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Pesan untuk User{" "}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <textarea
                                            className="form-control"
                                            rows="4"
                                            placeholder="Masukkan pesan yang akan ditampilkan ke user"
                                            value={rejectionValidation}
                                            onChange={(e) => {
                                                setRejectionValidation(
                                                    e.target.value,
                                                );
                                                if (rejectModalError)
                                                    setRejectModalError("");
                                            }}
                                        ></textarea>
                                        <small className="text-muted">
                                            Pesan ini akan ditampilkan di
                                            halaman profil user
                                        </small>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            setShowRejectModal(false)
                                        }
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={handleConfirmReject}
                                    >
                                        <i className="ri-close-line me-1"></i>
                                        Tolak Akun
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        className="modal-backdrop fade show"
                        onClick={() => setShowRejectModal(false)}
                    ></div>
                </>
            )}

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
