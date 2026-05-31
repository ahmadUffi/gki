import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import ConfirmModal from "@/Components/ui/ConfirmModal";

export default function WartaIndex({ wartas: initialData, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || "");
    const [itemsPerPage, setItemsPerPage] = useState(filters?.per_page || 12);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedWarta, setSelectedWarta] = useState(null);

    const wartas = initialData?.data || [];
    const pagination = {
        current_page: initialData?.current_page || 1,
        last_page: initialData?.last_page || 1,
        from: initialData?.from || 0,
        to: initialData?.to || 0,
        total: initialData?.total || 0,
    };

    const handleSearch = () => {
        router.get(
            route("admin.warta.index"),
            {
                search: searchTerm,
                per_page: itemsPerPage,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handlePageChange = (page) => {
        router.get(
            route("admin.warta.index"),
            {
                page,
                search: searchTerm,
                per_page: itemsPerPage,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleDelete = () => {
        if (selectedWarta) {
            router.delete(route("admin.warta.destroy", selectedWarta.id), {
                onSuccess: () => {
                    setShowDeleteModal(false);
                    setSelectedWarta(null);
                },
            });
        }
    };

    const openDeleteModal = (warta) => {
        setSelectedWarta(warta);
        setShowDeleteModal(true);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <AdminLayout>
            <Head title="Daftar Warta - Admin GKI" />

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">Daftar Warta</h5>
                    <Link
                        href={route("admin.warta.create")}
                        className="btn btn-primary text-sm btn-sm px-12 py-12 radius-8 d-flex align-items-center gap-2"
                    >
                        <i className="ri-add-line text-xl"></i>
                        Tambah Warta
                    </Link>
                </div>

                <div className="card-body">
                    <div className="row mb-3">
                        <div className="col-md-6 mb-3 mb-md-0">
                            <label className="form-label">
                                Tampilkan{" "}
                                <select
                                    className="form-select d-inline-block w-auto"
                                    value={itemsPerPage}
                                    onChange={(e) => {
                                        setItemsPerPage(Number(e.target.value));
                                        router.get(
                                            route("admin.warta.index"),
                                            {
                                                search: searchTerm,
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
                                    <option value={6}>6</option>
                                    <option value={12}>12</option>
                                    <option value={24}>24</option>
                                    <option value={48}>48</option>
                                </select>{" "}
                                data per halaman
                            </label>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label d-block">Cari</label>
                            <div className="position-relative">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Cari warta..."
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

                    {wartas.length > 0 ? (
                        <>
                            <div className="row g-3">
                                {wartas.map((warta) => (
                                    <div
                                        key={warta.id}
                                        className="col-md-4 col-sm-6"
                                    >
                                        <div className="card border h-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-start mb-3">
                                                    <div className="flex-shrink-0 me-3">
                                                        <i
                                                            className="ri-file-pdf-line text-danger"
                                                            style={{
                                                                fontSize:
                                                                    "48px",
                                                            }}
                                                        ></i>
                                                    </div>
                                                    <div className="flex-grow-1">
                                                        <h6 className="mb-1 fw-semibold">
                                                            {warta.judul_warta}
                                                        </h6>
                                                        <div className="d-flex align-items-center gap-2">
                                                            <span className={`badge text-xs ${warta.tipe === 'Khusus' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                                                                {warta.tipe}
                                                            </span>
                                                            <small className="text-muted">
                                                                {formatDate(
                                                                    warta.created_at,
                                                                )}
                                                            </small>
                                                        </div>
                                                    </div>
                                                </div>

                                                {warta.deskripsi_warta && (
                                                    <p
                                                        className="text-secondary-light mb-3 flex-grow-1"
                                                        style={{
                                                            fontSize: "14px",
                                                        }}
                                                    >
                                                        {warta.deskripsi_warta
                                                            .length > 100
                                                            ? warta.deskripsi_warta.substring(
                                                                  0,
                                                                  100,
                                                              ) + "..."
                                                            : warta.deskripsi_warta}
                                                    </p>
                                                )}

                                                <div className="d-flex gap-2 mt-auto">
                                                    <a
                                                        href={`/storage/${warta.pdf_warta}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn btn-sm btn-outline-primary flex-grow-1"
                                                    >
                                                        <i className="ri-eye-line me-1"></i>
                                                        Lihat
                                                    </a>
                                                    <Link
                                                        href={route(
                                                            "admin.warta.edit",
                                                            warta.id,
                                                        )}
                                                        className="btn btn-sm btn-outline-success"
                                                    >
                                                        <i className="ri-edit-line"></i>
                                                    </Link>
                                                    <button
                                                        onClick={() =>
                                                            openDeleteModal(
                                                                warta,
                                                            )
                                                        }
                                                        className="btn btn-sm btn-outline-danger"
                                                    >
                                                        <i className="ri-delete-bin-line"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mt-4">
                                <span className="text-neutral-600">
                                    Menampilkan {pagination.from || 0} sampai{" "}
                                    {pagination.to || 0} dari{" "}
                                    {pagination.total || 0} warta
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
                                            disabled={
                                                pagination.current_page === 1
                                            }
                                            style={{
                                                opacity:
                                                    pagination.current_page ===
                                                    1
                                                        ? 0.5
                                                        : 1,
                                                cursor:
                                                    pagination.current_page ===
                                                    1
                                                        ? "not-allowed"
                                                        : "pointer",
                                            }}
                                        >
                                            <i className="ri-arrow-left-s-line"></i>
                                        </button>
                                    </li>
                                    {[...Array(pagination.last_page)].map(
                                        (_, index) => (
                                            <li
                                                key={index + 1}
                                                className="page-item"
                                            >
                                                <button
                                                    className={`page-link fw-semibold radius-8 border-0 d-flex align-items-center justify-content-center h-32-px w-32-px ${
                                                        pagination.current_page ===
                                                        index + 1
                                                            ? "bg-primary-600 text-white"
                                                            : "bg-neutral-200 text-secondary-light"
                                                    }`}
                                                    onClick={() =>
                                                        handlePageChange(
                                                            index + 1,
                                                        )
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
                        </>
                    ) : (
                        <div className="text-center py-5">
                            <i
                                className="ri-file-list-line text-secondary-light"
                                style={{ fontSize: "64px" }}
                            ></i>
                            <p className="text-secondary-light mt-3">
                                Tidak ada warta yang tersedia
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Delete Modal */}
            <ConfirmModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
                title="Hapus Warta"
                message={`Apakah Anda yakin ingin menghapus warta "${selectedWarta?.judul_warta}"? File PDF juga akan dihapus. Tindakan ini tidak dapat dibatalkan.`}
                confirmText="Hapus"
                type="danger"
            />
        </AdminLayout>
    );
}
