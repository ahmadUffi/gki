import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import ConfirmModal from "@/Components/ui/ConfirmModal";
import { buildKatekisasiPdf } from "@/Helper/katekisasiPdf";
import { formatDateForInput } from "@/utils/dateFormatter";

export default function KatekisasiIndex({
    katekisasiList: initialData,
    filters,
}) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || "");
    const [statusFilter, setStatusFilter] = useState(filters?.status || "All");
    const [itemsPerPage, setItemsPerPage] = useState(filters?.per_page || 10);

    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [showApproveModal, setShowApproveModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [editFormData, setEditFormData] = useState(null);
    const [rejectReason, setRejectReason] = useState("");

    const list = initialData?.data || [];
    const pagination = {
        current_page: initialData?.current_page || 1,
        last_page: initialData?.last_page || 1,
        from: initialData?.from || 0,
        to: initialData?.to || 0,
        total: initialData?.total || 0,
    };

    const handleSearch = () => {
        router.get(
            route("admin.katekisasi.index"),
            {
                search: searchTerm,
                status: statusFilter,
                per_page: itemsPerPage,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handlePageChange = (page) => {
        router.get(
            route("admin.katekisasi.index"),
            {
                page,
                search: searchTerm,
                status: statusFilter,
                per_page: itemsPerPage,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const openDetailModal = (item) => {
        setSelectedItem(item);
        setShowDetailModal(true);
    };

    const openEditModal = (item) => {
        setSelectedItem(item);
        setEditFormData(item.formData || {});
        setShowEditModal(true);
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        if (!selectedItem) return;

        router.put(
            route("admin.katekisasi.update", selectedItem.katekisasi_id),
            { form_data: editFormData },
            {
                onSuccess: () => {
                    setShowEditModal(false);
                    setSelectedItem(null);
                    setEditFormData(null);
                },
            },
        );
    };

    const handleApprove = (id) => {
        setSelectedItem({ katekisasi_id: id });
        setShowApproveModal(true);
    };

    const confirmApprove = () => {
        if (selectedItem) {
            router.post(
                route("admin.katekisasi.approve", selectedItem.katekisasi_id),
                {},
                {
                    onSuccess: () => {
                        setShowApproveModal(false);
                        setSelectedItem(null);
                    },
                },
            );
        }
    };

    const handleReject = (id) => {
        setSelectedItem({ katekisasi_id: id });
        setRejectReason("");
        setShowRejectModal(true);
    };

    const confirmReject = () => {
        if (selectedItem && rejectReason.trim() !== "") {
            router.post(
                route("admin.katekisasi.reject", selectedItem.katekisasi_id),
                {
                    rejection_reason: rejectReason,
                },
                {
                    onSuccess: () => {
                        setShowRejectModal(false);
                        setSelectedItem(null);
                        setRejectReason("");
                    },
                },
            );
        }
    };

    const handleEditChange = (field, value) => {
        setEditFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "Disetujui":
                return "bg-success-focus text-success-main";
            case "Menunggu":
                return "bg-warning-focus text-warning-main";
            case "Ditolak":
                return "bg-danger-focus text-danger-main";
            default:
                return "bg-neutral-200 text-neutral-600";
        }
    };

    const churchInfo = {
        name: "Gereja Kristen Indonesia (GKI) Martadireja",
        address:
            "Jl. Martadireja 1 No.784, Kejawar, Arcawinangun, Kec. Purwokerto Tim., Kabupaten Banyumas, Jawa Tengah 53312",
        phone: "(0281) 637980",
    };

    const logoUrl = null; // Logo will be handled by PDF generator

    const handlePreviewPdf = async () => {
        if (!selectedItem?.formData) return;
        const doc = await buildKatekisasiPdf({
            formData: selectedItem.formData,
            churchInfo,
            logoUrl,
        });
        const pdfBlob = doc.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(pdfUrl, "_blank", "noopener,noreferrer");
    };

    const handleDownloadPdf = async () => {
        if (!selectedItem?.formData) return;
        const doc = await buildKatekisasiPdf({
            formData: selectedItem.formData,
            churchInfo,
            logoUrl,
        });
        doc.save(`${selectedItem.id || "form-katekisasi"}.pdf`);
    };

    return (
        <AdminLayout>
            <Head title="Daftar Katekisasi - Admin GKI" />

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">
                        Daftar Pengajuan Katekisasi
                    </h5>
                    <Link
                        href={route("admin.katekisasi.create")}
                        className="btn btn-primary text-sm btn-sm px-12 py-12 radius-8 d-flex align-items-center gap-2"
                    >
                        <i className="ri-add-line text-xl"></i>
                        Tambah Katekisasi
                    </Link>
                </div>

                <div className="card-body">
                    <div className="row mb-3">
                        <div className="col-md-4 mb-3 mb-md-0">
                            <label className="form-label">
                                Tampilkan{" "}
                                <select
                                    className="form-select d-inline-block w-auto"
                                    value={itemsPerPage}
                                    onChange={(e) => {
                                        const value = Number(e.target.value);
                                        setItemsPerPage(value);
                                        router.get(
                                            route("admin.katekisasi.index"),
                                            {
                                                search: searchTerm,
                                                status: statusFilter,
                                                per_page: value,
                                            },
                                            {
                                                preserveState: true,
                                                preserveScroll: true,
                                            },
                                        );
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
                        <div className="col-md-4 mb-3 mb-md-0">
                            <label className="form-label d-block">
                                Filter Status
                            </label>
                            <select
                                className="form-select"
                                value={statusFilter}
                                onChange={(e) => {
                                    setStatusFilter(e.target.value);
                                    router.get(
                                        route("admin.katekisasi.index"),
                                        {
                                            search: searchTerm,
                                            status: e.target.value,
                                            per_page: itemsPerPage,
                                        },
                                        {
                                            preserveState: true,
                                            preserveScroll: true,
                                        },
                                    );
                                }}
                            >
                                <option value="All">Semua Status</option>
                                <option value="approved">Disetujui</option>
                                <option value="pending">Menunggu</option>
                                <option value="rejected">Ditolak</option>
                            </select>
                        </div>
                        <div className="col-md-4">
                            <label className="form-label d-block">Cari</label>
                            <div className="position-relative">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Cari pengajuan..."
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    onKeyPress={(e) =>
                                        e.key === "Enter" && handleSearch()
                                    }
                                    style={{ paddingRight: "40px" }}
                                />
                                <i
                                    className="ri-search-line position-absolute"
                                    style={{
                                        right: "12px",
                                        top: "50%",
                                        transform: "translateY(-50%)",
                                        color: "#6c757d",
                                        cursor: "pointer",
                                    }}
                                    onClick={handleSearch}
                                ></i>
                            </div>
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table bordered-table mb-0">
                            <thead>
                                <tr>
                                    <th scope="col">No</th>
                                    <th scope="col">ID Pengajuan</th>
                                    <th scope="col">Nama</th>
                                    <th scope="col">No. Whatsapp</th>
                                    <th scope="col">Tanggal Pengajuan</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {list.length > 0 ? (
                                    list.map((item, index) => (
                                        <tr key={item.katekisasi_id}>
                                            <td>
                                                {String(
                                                    (pagination.from || 0) +
                                                        index,
                                                ).padStart(2, "0")}
                                            </td>
                                            <td>
                                                <button
                                                    onClick={() =>
                                                        openDetailModal(item)
                                                    }
                                                    className="text-primary-600 border-0 bg-transparent p-0"
                                                    style={{
                                                        cursor: "pointer",
                                                    }}
                                                >
                                                    {item.id}
                                                </button>
                                            </td>
                                            <td>
                                                <h6 className="text-md mb-0 fw-medium">
                                                    {item.name}
                                                </h6>
                                            </td>
                                            <td>{item.whatsapp}</td>
                                            <td>{item.submissionDate}</td>
                                            <td>
                                                <span
                                                    className={`px-24 py-4 rounded-pill fw-medium text-sm ${getStatusBadge(item.status)}`}
                                                >
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td>
                                                <button
                                                    onClick={() =>
                                                        openDetailModal(item)
                                                    }
                                                    className="w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Detail View"
                                                >
                                                    <i className="ri-eye-line"></i>
                                                </button>

                                                {item.status === "Menunggu" && (
                                                    <>
                                                        <button
                                                            onClick={() =>
                                                                handleApprove(
                                                                    item.katekisasi_id,
                                                                )
                                                            }
                                                            className="w-32-px h-32-px me-8 bg-success-focus text-success-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                            title="Approve"
                                                        >
                                                            <i className="ri-check-line"></i>
                                                        </button>
                                                        <button
                                                            onClick={() =>
                                                                handleReject(
                                                                    item.katekisasi_id,
                                                                )
                                                            }
                                                            className="w-32-px h-32-px me-8 bg-danger-focus text-danger-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                            title="Reject"
                                                        >
                                                            <i className="ri-close-line"></i>
                                                        </button>
                                                    </>
                                                )}

                                                {item.status ===
                                                    "Disetujui" && (
                                                    <button
                                                        onClick={() =>
                                                            openEditModal(item)
                                                        }
                                                        className="w-32-px h-32-px me-8 bg-success-focus text-success-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                        title="Edit"
                                                    >
                                                        <i className="ri-edit-line"></i>
                                                    </button>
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

                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mt-3">
                        <span className="text-neutral-600">
                            Menampilkan {pagination.from || 0} sampai{" "}
                            {pagination.to || 0} dari {pagination.total || 0}{" "}
                            pengajuan
                        </span>
                        <ul className="pagination d-flex flex-wrap align-items-center gap-2 justify-content-center mb-0">
                            <li className="page-item">
                                <button
                                    className="page-link bg-neutral-200 text-secondary-light fw-semibold radius-8 border-0 d-flex align-items-center justify-content-center h-32-px w-32-px"
                                    onClick={() =>
                                        handlePageChange(
                                            pagination.current_page - 1,
                                        )
                                    }
                                    disabled={pagination.current_page === 1}
                                    style={{
                                        opacity:
                                            pagination.current_page === 1
                                                ? 0.5
                                                : 1,
                                        cursor:
                                            pagination.current_page === 1
                                                ? "not-allowed"
                                                : "pointer",
                                    }}
                                >
                                    <i className="ri-arrow-left-s-line"></i>
                                </button>
                            </li>
                            {[...Array(pagination.last_page)].map(
                                (_, index) => (
                                    <li key={index + 1} className="page-item">
                                        <button
                                            className={`page-link fw-semibold radius-8 border-0 d-flex align-items-center justify-content-center h-32-px w-32-px ${
                                                pagination.current_page ===
                                                index + 1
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
                                ),
                            )}
                            <li className="page-item">
                                <button
                                    className="page-link bg-neutral-200 text-secondary-light fw-semibold radius-8 border-0 d-flex align-items-center justify-content-center h-32-px w-32-px"
                                    onClick={() =>
                                        handlePageChange(
                                            pagination.current_page + 1,
                                        )
                                    }
                                    disabled={
                                        pagination.current_page ===
                                        pagination.last_page
                                    }
                                    style={{
                                        opacity:
                                            pagination.current_page ===
                                            pagination.last_page
                                                ? 0.5
                                                : 1,
                                        cursor:
                                            pagination.current_page ===
                                            pagination.last_page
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

            {/* Approve Confirm Modal */}
            <ConfirmModal
                show={showApproveModal}
                onClose={() => setShowApproveModal(false)}
                onConfirm={confirmApprove}
                title="Setujui Pengajuan Katekisasi"
                message={`Apakah Anda yakin ingin menyetujui pengajuan katekisasi ini?`}
                confirmText="Setujui"
                confirmButtonClass="btn-success"
                type="success"
            />

            {/* Reject Modal */}
            {showRejectModal && (
                <div
                    className="modal fade show d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Tolak Pengajuan Katekisasi
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowRejectModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">
                                        Alasan Penolakan{" "}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <textarea
                                        className={`form-control ${rejectReason.trim().length > 0 && rejectReason.trim().length < 10 ? "is-invalid" : ""}`}
                                        rows="4"
                                        value={rejectReason}
                                        onChange={(e) =>
                                            setRejectReason(e.target.value)
                                        }
                                        placeholder="Masukkan alasan penolakan pengajuan ini (minimal 10 karakter)..."
                                        maxLength={500}
                                    />
                                    <div className="d-flex justify-content-between mt-1">
                                        <small
                                            className={
                                                rejectReason.trim().length >
                                                    0 &&
                                                rejectReason.trim().length < 10
                                                    ? "text-danger"
                                                    : "text-muted"
                                            }
                                        >
                                            {rejectReason.trim().length > 0 &&
                                            rejectReason.trim().length < 10
                                                ? "Minimal 10 karakter"
                                                : ""}
                                        </small>
                                        <small className="text-muted">
                                            {rejectReason.length}/500 karakter
                                        </small>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowRejectModal(false)}
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={confirmReject}
                                    disabled={
                                        !rejectReason.trim() ||
                                        rejectReason.trim().length < 10
                                    }
                                >
                                    Tolak Pengajuan
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showDetailModal && selectedItem && (
                <div
                    className="modal fade show d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Detail Pengajuan Katekisasi
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowDetailModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="row g-3">
                                    <div className="col-12">
                                        <div className="mb-3">
                                            <h6 className="mb-1">
                                                {selectedItem.name}
                                            </h6>
                                            <p className="text-muted mb-0">
                                                {selectedItem.email}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            ID Pengajuan
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedItem.id}
                                        </p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            Tanggal Pengajuan
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedItem.submissionDate}
                                        </p>
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label fw-semibold">
                                            Status
                                        </label>
                                        <div>
                                            <span
                                                className={`px-24 py-4 rounded-pill fw-medium text-sm ${getStatusBadge(selectedItem.status)}`}
                                            >
                                                {selectedItem.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="col-12">
                                        <hr />
                                        <div className="d-flex flex-wrap gap-2">
                                            {selectedItem.status ===
                                            "Menunggu" ? (
                                                <>
                                                    <button
                                                        type="button"
                                                        className="btn btn-success"
                                                        onClick={() => {
                                                            router.post(
                                                                route(
                                                                    "admin.katekisasi.approve",
                                                                    selectedItem.katekisasi_id,
                                                                ),
                                                                {},
                                                                {
                                                                    onSuccess:
                                                                        () => {
                                                                            setShowDetailModal(
                                                                                false,
                                                                            );
                                                                            setSelectedItem(
                                                                                null,
                                                                            );
                                                                        },
                                                                },
                                                            );
                                                        }}
                                                    >
                                                        Disetujui
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-danger"
                                                        onClick={() => {
                                                            const reason =
                                                                prompt(
                                                                    "Alasan penolakan:",
                                                                );
                                                            if (reason) {
                                                                router.post(
                                                                    route(
                                                                        "admin.katekisasi.reject",
                                                                        selectedItem.katekisasi_id,
                                                                    ),
                                                                    {
                                                                        rejection_reason:
                                                                            reason,
                                                                    },
                                                                    {
                                                                        onSuccess:
                                                                            () => {
                                                                                setShowDetailModal(
                                                                                    false,
                                                                                );
                                                                                setSelectedItem(
                                                                                    null,
                                                                                );
                                                                            },
                                                                    },
                                                                );
                                                            }
                                                        }}
                                                    >
                                                        Ditolak
                                                    </button>
                                                </>
                                            ) : selectedItem.status ===
                                              "Disetujui" ? (
                                                <>
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-primary"
                                                        onClick={
                                                            handlePreviewPdf
                                                        }
                                                    >
                                                        Preview PDF
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary"
                                                        onClick={
                                                            handleDownloadPdf
                                                        }
                                                    >
                                                        Download PDF
                                                    </button>
                                                </>
                                            ) : null}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowDetailModal(false)}
                                >
                                    Tutup
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showEditModal && selectedItem && editFormData && (
                <div
                    className="modal fade show d-block"
                    style={{
                        backgroundColor: "rgba(0,0,0,0.5)",
                        overflowY: "auto",
                    }}
                >
                    <div
                        className="modal-dialog modal-xl"
                        style={{ marginTop: "20px", marginBottom: "20px" }}
                    >
                        <div className="modal-content">
                            <form onSubmit={handleEditSubmit}>
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Edit Pengajuan Katekisasi
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowEditModal(false)}
                                    ></button>
                                </div>
                                <div
                                    className="modal-body"
                                    style={{
                                        maxHeight: "calc(100vh - 200px)",
                                        overflowY: "auto",
                                    }}
                                >
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Nama lengkap
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.namaLengkap ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "namaLengkap",
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label">
                                                No. Telp / HP
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.telepon || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "telepon",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Tempat lahir
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.tempatLahir ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "tempatLahir",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Tanggal lahir
                                            </label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={formatDateForInput(
                                                    editFormData.tanggalLahir,
                                                )}
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "tanggalLahir",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Alamat jelas
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.alamat || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "alamat",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Tempat baptis
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.tempatBaptis ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "tempatBaptis",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Tanggal baptis
                                            </label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={formatDateForInput(
                                                    editFormData.tanggalBaptis,
                                                )}
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "tanggalBaptis",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Nama orang tua (Ayah)
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.ayahNama || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "ayahNama",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Anggota gereja (Ayah)
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.ayahAnggotaGereja ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "ayahAnggotaGereja",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Alamat orangtua
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.alamatOrangtua ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "alamatOrangtua",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Nama orang tua (Ibu)
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.ibuNama || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "ibuNama",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Anggota gereja (Ibu)
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.ibuAnggotaGereja ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "ibuAnggotaGereja",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Tanggal permohonan
                                            </label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={formatDateForInput(
                                                    editFormData.tanggalPermohonan,
                                                )}
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "tanggalPermohonan",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Tempat permohonan
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.tempatPermohonan ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "tempatPermohonan",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Nama pemohon (ttd)
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFormData.pemohonNama ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleEditChange(
                                                        "pemohonNama",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setShowEditModal(false)}
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Simpan Perubahan
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
