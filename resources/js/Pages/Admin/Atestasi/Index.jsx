import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import ConfirmModal from "@/Components/ui/ConfirmModal";
import { formatDateForInput } from "@/utils/dateFormatter";
import { buildAtestasiPdf } from "@/Helper/atestasiPdf";

export default function AtestasiIndex({ atestasiList: initialData, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || "");
    const [statusFilter, setStatusFilter] = useState(filters?.status || "All");
    const [itemsPerPage, setItemsPerPage] = useState(filters?.per_page || 10);

    // Modal states
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [showApproveModal, setShowApproveModal] = useState(false);
    const [selectedAtestasi, setSelectedAtestasi] = useState(null);
    const [rejectReason, setRejectReason] = useState("");
    const [editForm, setEditForm] = useState({
        destination_church: "",
        destination_city: "",
        reason: "",
        members_data: [],
        form_data: null,
    });

    const atestasiList = initialData?.data || [];
    const pagination = {
        current_page: initialData?.current_page || 1,
        last_page: initialData?.last_page || 1,
        from: initialData?.from || 0,
        to: initialData?.to || 0,
        total: initialData?.total || 0,
    };

    const handleSearch = () => {
        router.get(
            route("admin.atestasi.index"),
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
            route("admin.atestasi.index"),
            {
                page,
                search: searchTerm,
                status: statusFilter,
                per_page: itemsPerPage,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleEdit = (e) => {
        e.preventDefault();
        if (selectedAtestasi) {
            router.put(
                route("admin.atestasi.update", selectedAtestasi.atestasi_id),
                {
                    destination_church: editForm.destination_church,
                    destination_city: editForm.destination_city,
                    reason: editForm.reason,
                    members_data: editForm.members_data,
                    form_data: editForm.form_data,
                },
                {
                    onSuccess: () => {
                        setShowEditModal(false);
                        setSelectedAtestasi(null);
                    },
                },
            );
        }
    };

    const handleApprove = (id) => {
        setSelectedAtestasi({ atestasi_id: id });
        setShowApproveModal(true);
    };

    const confirmApprove = () => {
        if (selectedAtestasi) {
            router.post(
                route("admin.atestasi.approve", selectedAtestasi.atestasi_id),
                {},
                {
                    onSuccess: () => {
                        setShowApproveModal(false);
                        setSelectedAtestasi(null);
                    },
                },
            );
        }
    };

    const handleReject = (id) => {
        setSelectedAtestasi({ atestasi_id: id });
        setRejectReason("");
        setShowRejectModal(true);
    };

    const confirmReject = () => {
        if (selectedAtestasi && rejectReason.trim() !== "") {
            router.post(
                route("admin.atestasi.reject", selectedAtestasi.atestasi_id),
                {
                    rejection_reason: rejectReason,
                },
                {
                    onSuccess: () => {
                        setShowRejectModal(false);
                        setSelectedAtestasi(null);
                        setRejectReason("");
                    },
                },
            );
        }
    };

    const handleEditMemberChange = (index, field, value) => {
        setEditForm((prev) => {
            const updatedMembers = prev.members_data.map((member, idx) => {
                if (idx !== index) return member;
                return {
                    ...member,
                    [field]: value,
                };
            });

            // Also update form_data.anggota
            const updatedFormData = {
                ...prev.form_data,
                anggota: updatedMembers,
            };

            return {
                ...prev,
                members_data: updatedMembers,
                form_data: updatedFormData,
            };
        });
    };

    const removeEditMember = (index) => {
        setEditForm((prev) => {
            const updatedMembers = prev.members_data.filter(
                (_, idx) => idx !== index,
            );

            // Also update form_data.anggota
            const updatedFormData = {
                ...prev.form_data,
                anggota: updatedMembers,
            };

            return {
                ...prev,
                members_data: updatedMembers,
                form_data: updatedFormData,
            };
        });
    };

    const handleEditFormDataChange = (field, value) => {
        setEditForm((prev) => ({
            ...prev,
            form_data: {
                ...prev.form_data,
                [field]: value,
            },
            // Update main fields if they match
            ...(field === "tujuanGereja" && { destination_church: value }),
            ...(field === "tujuanKota" && { destination_city: value }),
            ...(field === "keteranganTambahan" && { reason: value }),
        }));
    };

    const openDetailModal = (atestasi) => {
        setSelectedAtestasi(atestasi);
        setShowDetailModal(true);
    };

    const openEditModal = (atestasi) => {
        setSelectedAtestasi(atestasi);

        // Use form_data if available, otherwise construct from available data
        const formData = atestasi.form_data || {
            nomorSurat: "",
            lampiran: "-",
            perihal: "Surat Attestasi (Pindah Keanggotaan Gereja)",
            kepada: "Ketua MPH Jemaat",
            tujuanGereja: atestasi.destination_church,
            tujuanAlamat: "",
            tujuanKota: atestasi.destination_city,
            tempatTerbit: "Purwokerto",
            tanggalTerbit: "",
            tanggalPermohonan: "",
            anggota: atestasi.members_data || [],
            keteranganTambahan: atestasi.reason || "",
            ketuaNama: "",
            pendetaNama: "",
        };

        setEditForm({
            destination_church: atestasi.destination_church,
            destination_city: atestasi.destination_city,
            reason: atestasi.reason || "",
            members_data: atestasi.members_data || [],
            form_data: formData,
        });
        setShowEditModal(true);
    };

    const churchInfo = {
        name: "Gereja Kristen Indonesia (GKI) Martadireja",
        address:
            "Jl. Martadireja 1 No.784, Kejawar, Arcawinangun, Kec. Purwokerto Tim., Kabupaten Banyumas, Jawa Tengah 53312",
        phone: "(0281) 637980",
    };

    const logoUrl = null;

    const handlePreviewPdf = async () => {
        if (!selectedAtestasi?.members_data) return;

        // Use form_data if available, otherwise construct from available data
        const formData = selectedAtestasi.form_data || {
            tujuanGereja: selectedAtestasi.destination_church,
            tujuanKota: selectedAtestasi.destination_city,
            keteranganTambahan: selectedAtestasi.reason || "",
            anggota: selectedAtestasi.members_data || [],
        };

        const doc = await buildAtestasiPdf({ formData, churchInfo, logoUrl });
        const pdfBlob = doc.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(pdfUrl, "_blank", "noopener,noreferrer");
    };

    const handleDownloadPdf = async () => {
        if (!selectedAtestasi?.members_data) return;

        // Use form_data if available, otherwise construct from available data
        const formData = selectedAtestasi.form_data || {
            tujuanGereja: selectedAtestasi.destination_church,
            tujuanKota: selectedAtestasi.destination_city,
            keteranganTambahan: selectedAtestasi.reason || "",
            anggota: selectedAtestasi.members_data || [],
        };

        const doc = await buildAtestasiPdf({ formData, churchInfo, logoUrl });
        doc.save(`${selectedAtestasi.id || "atestasi"}.pdf`);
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

    return (
        <AdminLayout>
            <Head title="Daftar Atestasi - Admin GKI" />

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">
                        Daftar Pengajuan Atestasi
                    </h5>
                    <Link
                        href={route("admin.atestasi.create")}
                        className="btn btn-primary text-sm btn-sm px-12 py-12 radius-8 d-flex align-items-center gap-2"
                    >
                        <i className="ri-add-line text-xl"></i>
                        Tambah Atestasi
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
                                        setItemsPerPage(Number(e.target.value));
                                        router.get(
                                            route("admin.atestasi.index"),
                                            {
                                                search: searchTerm,
                                                status: statusFilter,
                                                per_page: Number(
                                                    e.target.value,
                                                ),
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
                                        route("admin.atestasi.index"),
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
                                    <th scope="col">Gereja Tujuan</th>
                                    <th scope="col">Tanggal Pengajuan</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {atestasiList.length > 0 ? (
                                    atestasiList.map((item, index) => (
                                        <tr key={item.atestasi_id}>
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
                                            <td>{item.destination_church}</td>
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
                                                                    item.atestasi_id,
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
                                                                    item.atestasi_id,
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
                                            colSpan="8"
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

            {/* Approve Modal */}
            <ConfirmModal
                show={showApproveModal}
                onClose={() => setShowApproveModal(false)}
                onConfirm={confirmApprove}
                title="Setujui Pengajuan Atestasi"
                message="Apakah Anda yakin ingin menyetujui pengajuan ini?"
                confirmText="Setujui"
                confirmButtonClass="btn-success"
            />

            {/* Approve Modal */}
            <ConfirmModal
                show={showApproveModal}
                onClose={() => setShowApproveModal(false)}
                onConfirm={confirmApprove}
                title="Setujui Pengajuan Atestasi"
                message="Apakah Anda yakin ingin menyetujui pengajuan ini?"
                confirmText="Setujui"
                confirmButtonClass="btn-success"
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
                                    Tolak Pengajuan Atestasi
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

            {/* Detail Modal */}
            {showDetailModal && selectedAtestasi && (
                <div
                    className="modal fade show d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Detail Pengajuan Atestasi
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
                                                {selectedAtestasi.name}
                                            </h6>
                                            <p className="text-muted mb-0">
                                                {selectedAtestasi.email}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            ID Pengajuan
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.id}
                                        </p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            Tanggal Pengajuan
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.submissionDate}
                                        </p>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            Nomor Surat
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.form_data
                                                ?.nomorSurat || "-"}
                                        </p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            Lampiran
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.form_data
                                                ?.lampiran || "-"}
                                        </p>
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label fw-semibold">
                                            Perihal
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.form_data
                                                ?.perihal || "-"}
                                        </p>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            Kepada (Yth.)
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.form_data
                                                ?.kepada || "-"}
                                        </p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            Gereja Tujuan
                                        </label>
                                        <p className="text-secondary-light">
                                            {
                                                selectedAtestasi.destination_church
                                            }
                                        </p>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            Alamat Gereja Tujuan
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.form_data
                                                ?.tujuanAlamat || "-"}
                                        </p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            Kota Tujuan
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.destination_city}
                                        </p>
                                    </div>

                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold">
                                            Tempat Terbit
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.form_data
                                                ?.tempatTerbit || "-"}
                                        </p>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold">
                                            Tanggal Terbit
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.form_data
                                                ?.tanggalTerbit || "-"}
                                        </p>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold">
                                            Tanggal Permohonan
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.form_data
                                                ?.tanggalPermohonan || "-"}
                                        </p>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            Nama Ketua Majelis
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.form_data
                                                ?.ketuaNama || "-"}
                                        </p>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">
                                            Nama Pendeta
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.form_data
                                                ?.pendetaNama || "-"}
                                        </p>
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label fw-semibold">
                                            Alasan Atestasi
                                        </label>
                                        <p className="text-secondary-light">
                                            {selectedAtestasi.reason || "-"}
                                        </p>
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label fw-semibold">
                                            Status
                                        </label>
                                        <div>
                                            <span
                                                className={`px-24 py-4 rounded-pill fw-medium text-sm ${getStatusBadge(selectedAtestasi.status)}`}
                                            >
                                                {selectedAtestasi.status}
                                            </span>
                                        </div>
                                    </div>

                                    {selectedAtestasi.members_data &&
                                        selectedAtestasi.members_data.length >
                                            0 && (
                                            <div className="col-12">
                                                <hr className="my-3" />
                                                <label className="form-label fw-semibold">
                                                    Data Jemaat Pindah
                                                </label>
                                                <div className="table-responsive">
                                                    <table className="table table-bordered table-sm">
                                                        <thead>
                                                            <tr>
                                                                <th>No</th>
                                                                <th>Nama</th>
                                                                <th>
                                                                    Tempat/Tanggal
                                                                    Lahir
                                                                </th>
                                                                <th>L/P</th>
                                                                <th>
                                                                    Keterangan
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {selectedAtestasi.members_data.map(
                                                                (
                                                                    member,
                                                                    index,
                                                                ) => (
                                                                    <tr
                                                                        key={
                                                                            index
                                                                        }
                                                                    >
                                                                        <td>
                                                                            {index +
                                                                                1}
                                                                        </td>
                                                                        <td>
                                                                            {
                                                                                member.name
                                                                            }
                                                                        </td>
                                                                        <td>
                                                                            {member.birthPlace ||
                                                                                "-"}
                                                                            {member.birthDate &&
                                                                                `, ${member.birthDate}`}
                                                                        </td>
                                                                        <td>
                                                                            {
                                                                                member.gender
                                                                            }
                                                                        </td>
                                                                        <td>
                                                                            {member.relation ||
                                                                                "-"}
                                                                        </td>
                                                                    </tr>
                                                                ),
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        )}
                                </div>
                            </div>
                            <div className="modal-footer">
                                {selectedAtestasi.status === "Menunggu" ? (
                                    <>
                                        <button
                                            type="button"
                                            className="btn btn-success"
                                            onClick={() => {
                                                setShowDetailModal(false);
                                                handleApprove(
                                                    selectedAtestasi.atestasi_id,
                                                );
                                            }}
                                        >
                                            <i className="ri-check-line me-2"></i>
                                            Setuju
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-danger"
                                            onClick={() => {
                                                handleReject(
                                                    selectedAtestasi.atestasi_id,
                                                );
                                                setShowDetailModal(false);
                                            }}
                                        >
                                            <i className="ri-close-line me-2"></i>
                                            Tolak
                                        </button>
                                    </>
                                ) : selectedAtestasi.status === "Disetujui" ? (
                                    <>
                                        <button
                                            type="button"
                                            className="btn btn-outline-primary"
                                            onClick={handlePreviewPdf}
                                            disabled={
                                                !selectedAtestasi.members_data ||
                                                selectedAtestasi.members_data
                                                    .length === 0
                                            }
                                        >
                                            <i className="ri-eye-line me-2"></i>
                                            Preview PDF
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={handleDownloadPdf}
                                            disabled={
                                                !selectedAtestasi.members_data ||
                                                selectedAtestasi.members_data
                                                    .length === 0
                                            }
                                        >
                                            <i className="ri-download-line me-2"></i>
                                            Download PDF
                                        </button>
                                    </>
                                ) : null}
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

            {/* Edit Modal */}
            {showEditModal && selectedAtestasi && (
                <div
                    className="modal fade show d-block"
                    style={{
                        backgroundColor: "rgba(0,0,0,0.5)",
                        overflowY: "auto",
                    }}
                >
                    <div className="modal-dialog modal-xl modal-dialog-centered">
                        <div className="modal-content">
                            <form onSubmit={handleEdit}>
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Edit Pengajuan Atestasi
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowEditModal(false)}
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <div className="row g-3 mb-4">
                                        <div className="col-12">
                                            <div className="alert alert-info">
                                                <i className="ri-information-line me-2"></i>
                                                Mengedit pengajuan:{" "}
                                                <strong>
                                                    {selectedAtestasi.id}
                                                </strong>{" "}
                                                - {selectedAtestasi.name}
                                            </div>
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Nomor Surat
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editForm.form_data
                                                        ?.nomorSurat || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "nomorSurat",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Lampiran
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editForm.form_data
                                                        ?.lampiran || "-"
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "lampiran",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Perihal
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editForm.form_data
                                                        ?.perihal || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "perihal",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Kepada (Yth.)
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editForm.form_data
                                                        ?.kepada || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "kepada",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Ketua MPH Jemaat"
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Gereja Tujuan{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editForm.form_data
                                                        ?.tujuanGereja || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "tujuanGereja",
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Alamat Gereja Tujuan
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editForm.form_data
                                                        ?.tujuanAlamat || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "tujuanAlamat",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Alamat lengkap gereja tujuan"
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Kota Tujuan{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editForm.form_data
                                                        ?.tujuanKota || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "tujuanKota",
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Tempat Terbit
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editForm.form_data
                                                        ?.tempatTerbit || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "tempatTerbit",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Tanggal Terbit
                                            </label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={formatDateForInput(
                                                    editForm.form_data
                                                        ?.tanggalTerbit,
                                                )}
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "tanggalTerbit",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">
                                                Tanggal Permohonan
                                            </label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={formatDateForInput(
                                                    editForm.form_data
                                                        ?.tanggalPermohonan,
                                                )}
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "tanggalPermohonan",
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Nama Ketua Majelis
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editForm.form_data
                                                        ?.ketuaNama || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "ketuaNama",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama lengkap Ketua Majelis"
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Nama Pendeta
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editForm.form_data
                                                        ?.pendetaNama || ""
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "pendetaNama",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama lengkap Pendeta"
                                            />
                                        </div>

                                        <div className="col-12">
                                            <label className="form-label">
                                                Alasan Atestasi
                                            </label>
                                            <textarea
                                                className="form-control"
                                                rows="3"
                                                value={
                                                    editForm.form_data
                                                        ?.keteranganTambahan ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleEditFormDataChange(
                                                        "keteranganTambahan",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Masukkan alasan atestasi..."
                                            ></textarea>
                                        </div>
                                    </div>

                                    <div className="border-top pt-3">
                                        <h6 className="mb-3">
                                            Data Jemaat Pindah
                                        </h6>
                                        <div className="table-responsive">
                                            <table className="table bordered-table mb-0">
                                                <thead>
                                                    <tr>
                                                        <th
                                                            style={{
                                                                width: "50px",
                                                            }}
                                                        >
                                                            No
                                                        </th>
                                                        <th>Nama</th>
                                                        <th>Tempat Lahir</th>
                                                        <th>Tanggal Lahir</th>
                                                        <th
                                                            style={{
                                                                width: "100px",
                                                                minWidth:
                                                                    "100px",
                                                            }}
                                                        >
                                                            L/P
                                                        </th>
                                                        <th>Keterangan</th>
                                                        <th
                                                            style={{
                                                                width: "70px",
                                                            }}
                                                        ></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {editForm.members_data &&
                                                    editForm.members_data
                                                        .length > 0 ? (
                                                        editForm.members_data.map(
                                                            (member, index) => (
                                                                <tr
                                                                    key={`edit-member-${index}`}
                                                                >
                                                                    <td className="align-middle">
                                                                        {index +
                                                                            1}
                                                                    </td>
                                                                    <td>
                                                                        <input
                                                                            type="text"
                                                                            className="form-control form-control-sm"
                                                                            value={
                                                                                member.name ||
                                                                                ""
                                                                            }
                                                                            onChange={(
                                                                                e,
                                                                            ) =>
                                                                                handleEditMemberChange(
                                                                                    index,
                                                                                    "name",
                                                                                    e
                                                                                        .target
                                                                                        .value,
                                                                                )
                                                                            }
                                                                        />
                                                                    </td>
                                                                    <td>
                                                                        <input
                                                                            type="text"
                                                                            className="form-control form-control-sm"
                                                                            value={
                                                                                member.birthPlace ||
                                                                                ""
                                                                            }
                                                                            onChange={(
                                                                                e,
                                                                            ) =>
                                                                                handleEditMemberChange(
                                                                                    index,
                                                                                    "birthPlace",
                                                                                    e
                                                                                        .target
                                                                                        .value,
                                                                                )
                                                                            }
                                                                        />
                                                                    </td>
                                                                    <td>
                                                                        <input
                                                                            type="date"
                                                                            className="form-control form-control-sm"
                                                                            value={formatDateForInput(
                                                                                member.birthDate,
                                                                            )}
                                                                            onChange={(
                                                                                e,
                                                                            ) =>
                                                                                handleEditMemberChange(
                                                                                    index,
                                                                                    "birthDate",
                                                                                    e
                                                                                        .target
                                                                                        .value,
                                                                                )
                                                                            }
                                                                        />
                                                                    </td>
                                                                    <td>
                                                                        <select
                                                                            className="form-select form-select-sm"
                                                                            value={
                                                                                member.gender ||
                                                                                "L"
                                                                            }
                                                                            onChange={(
                                                                                e,
                                                                            ) =>
                                                                                handleEditMemberChange(
                                                                                    index,
                                                                                    "gender",
                                                                                    e
                                                                                        .target
                                                                                        .value,
                                                                                )
                                                                            }
                                                                        >
                                                                            <option value="L">
                                                                                L
                                                                            </option>
                                                                            <option value="P">
                                                                                P
                                                                            </option>
                                                                        </select>
                                                                    </td>
                                                                    <td>
                                                                        <input
                                                                            type="text"
                                                                            className="form-control form-control-sm"
                                                                            value={
                                                                                member.relation ||
                                                                                ""
                                                                            }
                                                                            onChange={(
                                                                                e,
                                                                            ) =>
                                                                                handleEditMemberChange(
                                                                                    index,
                                                                                    "relation",
                                                                                    e
                                                                                        .target
                                                                                        .value,
                                                                                )
                                                                            }
                                                                        />
                                                                    </td>
                                                                    <td className="text-center">
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-sm btn-outline-danger"
                                                                            onClick={() =>
                                                                                removeEditMember(
                                                                                    index,
                                                                                )
                                                                            }
                                                                        >
                                                                            <i className="ri-delete-bin-line"></i>
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            ),
                                                        )
                                                    ) : (
                                                        <tr>
                                                            <td
                                                                colSpan="7"
                                                                className="text-center text-muted py-3"
                                                            >
                                                                Tidak ada data
                                                                anggota
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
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
