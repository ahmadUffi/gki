import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import ConfirmModal from "@/Components/ui/ConfirmModal";

export default function AgendaIndex({ agendas: initialData, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || "");
    const [itemsPerPage, setItemsPerPage] = useState(filters?.per_page || 12);
    const [kategoriFilter, setKategoriFilter] = useState(
        filters?.kategori || "",
    );
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedAgenda, setSelectedAgenda] = useState(null);

    const agendas = initialData?.data || [];
    const pagination = {
        current_page: initialData?.current_page || 1,
        last_page: initialData?.last_page || 1,
        from: initialData?.from || 0,
        to: initialData?.to || 0,
        total: initialData?.total || 0,
    };

    const handleSearch = () => {
        router.get(
            route("admin.agenda.index"),
            {
                search: searchTerm,
                per_page: itemsPerPage,
                kategori: kategoriFilter,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handlePageChange = (page) => {
        router.get(
            route("admin.agenda.index"),
            {
                page,
                search: searchTerm,
                per_page: itemsPerPage,
                kategori: kategoriFilter,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleDelete = () => {
        if (selectedAgenda) {
            router.delete(route("admin.agenda.destroy", selectedAgenda.id), {
                onSuccess: () => {
                    setShowDeleteModal(false);
                    setSelectedAgenda(null);
                },
            });
        }
    };

    const openDeleteModal = (agenda) => {
        setSelectedAgenda(agenda);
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
            <Head title="Daftar Agenda - Admin GKI" />

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">Daftar Agenda</h5>
                    <Link
                        href={route("admin.agenda.create")}
                        className="btn btn-primary text-sm btn-sm px-12 py-12 radius-8 d-flex align-items-center gap-2"
                    >
                        <i className="ri-add-line text-xl"></i>
                        Tambah Agenda
                    </Link>
                </div>

                <div className="card-body">
                    <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                        <div className="d-flex align-items-center gap-2">
                            <label className="form-label mb-0 text-nowrap">
                                Tampilkan
                            </label>
                            <select
                                className="form-select form-select-sm"
                                style={{ width: "70px" }}
                                value={itemsPerPage}
                                onChange={(e) => {
                                    setItemsPerPage(Number(e.target.value));
                                    router.get(
                                        route("admin.agenda.index"),
                                        {
                                            search: searchTerm,
                                            per_page: Number(e.target.value),
                                            kategori: kategoriFilter,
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
                            </select>
                            <span className="text-nowrap">data</span>
                        </div>

                        <div className="d-flex align-items-center gap-2">
                            <label className="form-label mb-0 text-nowrap">
                                Kategori
                            </label>
                            <select
                                className="form-select form-select-sm"
                                style={{ width: "180px" }}
                                value={kategoriFilter}
                                onChange={(e) => {
                                    setKategoriFilter(e.target.value);
                                    router.get(
                                        route("admin.agenda.index"),
                                        {
                                            search: searchTerm,
                                            per_page: itemsPerPage,
                                            kategori: e.target.value,
                                        },
                                        {
                                            preserveState: true,
                                            preserveScroll: true,
                                        },
                                    );
                                }}
                            >
                                <option value="">Semua</option>
                                <option value="offline">Offline</option>
                                <option value="online">Online</option>
                            </select>
                        </div>

                        <div className="d-flex align-items-center gap-2 flex-grow-1">
                            <label className="form-label mb-0 text-nowrap">
                                Cari
                            </label>
                            <div className="position-relative flex-grow-1">
                                <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Cari agenda..."
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    onKeyDown={(e) =>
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

                    {agendas.length > 0 ? (
                        <>
                            <div className="row g-3">
                                {agendas.map((agenda) => (
                                    <div
                                        key={agenda.id}
                                        className="col-md-4 col-sm-6"
                                    >
                                        <div className="card border h-100">
                                            {agenda.thumbnail ? (
                                                <img
                                                    src={`/storage/${agenda.thumbnail}`}
                                                    alt={agenda.judul}
                                                    className="card-img-top"
                                                    style={{
                                                        height: "200px",
                                                        objectFit: "cover",
                                                    }}
                                                />
                                            ) : (
                                                <div
                                                    className="card-img-top position-relative"
                                                    style={{
                                                        height: "200px",
                                                        backgroundImage:
                                                            "url('/assets/images/bg-gki.jpeg')",
                                                        backgroundSize: "cover",
                                                        backgroundPosition:
                                                            "center",
                                                    }}
                                                >
                                                    <div
                                                        className="position-absolute w-100 h-100"
                                                        style={{
                                                            background:
                                                                "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.5), rgba(0,0,0,0.6))",
                                                        }}
                                                    ></div>
                                                    <div className="position-absolute top-50 start-50 translate-middle text-center w-100 px-3">
                                                        <div
                                                            className="bg-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 shadow"
                                                            style={{
                                                                width: "64px",
                                                                height: "64px",
                                                            }}
                                                        >
                                                            <img
                                                                src="/assets/images/logo-icon.png"
                                                                alt="Logo GKI"
                                                                style={{
                                                                    width: "32px",
                                                                    height: "32px",
                                                                    objectFit:
                                                                        "contain",
                                                                }}
                                                            />
                                                        </div>
                                                        <h6 className="text-white fw-semibold mb-1 text-xs">
                                                            Gereja Kristen
                                                            Indonesia
                                                        </h6>
                                                        <h5 className="text-white fw-bold text-sm">
                                                            Agenda GKI
                                                            Martadireja
                                                        </h5>
                                                    </div>
                                                </div>
                                            )}
                                            <div className="card-body d-flex flex-column p-3">
                                                <div className="d-flex align-items-start mb-3">
                                                    <span
                                                        className={`badge ${
                                                            agenda.kategori ===
                                                            "online"
                                                                ? "bg-primary"
                                                                : "bg-success"
                                                        } me-2`}
                                                    >
                                                        {agenda.kategori ===
                                                        "online" ? (
                                                            <>
                                                                <i className="ri-global-line me-1"></i>
                                                                Online
                                                            </>
                                                        ) : (
                                                            <>
                                                                <i className="ri-map-pin-line me-1"></i>
                                                                Offline
                                                            </>
                                                        )}
                                                    </span>
                                                    <small className="text-muted">
                                                        {formatDate(
                                                            agenda.tanggal,
                                                        )}
                                                        {(agenda.start_time ||
                                                            agenda.end_time) && (
                                                            <>
                                                                {" | "}
                                                                <i className="ri-time-line"></i>{" "}
                                                                {agenda.start_time &&
                                                                    agenda.start_time}
                                                                {agenda.start_time &&
                                                                    agenda.end_time &&
                                                                    " - "}
                                                                {agenda.end_time &&
                                                                    agenda.end_time}
                                                            </>
                                                        )}
                                                    </small>
                                                </div>

                                                <h6
                                                    className="mb-3 fw-semibold"
                                                    style={{
                                                        fontSize: "15px",
                                                        lineHeight: "1.4",
                                                    }}
                                                >
                                                    {agenda.judul}
                                                </h6>

                                                <p
                                                    className="text-secondary-light mb-3"
                                                    style={{
                                                        fontSize: "13px",
                                                        lineHeight: "1.5",
                                                    }}
                                                >
                                                    <i
                                                        className={`ri-${agenda.kategori === "online" ? "link" : "map-pin-2"}-line me-1`}
                                                    ></i>
                                                    {agenda.location_url}
                                                </p>

                                                {agenda.keterangan_singkat && (
                                                    <p
                                                        className="text-secondary-light mb-3 flex-grow-1"
                                                        style={{
                                                            fontSize: "13px",
                                                            lineHeight: "1.6",
                                                        }}
                                                    >
                                                        {agenda
                                                            .keterangan_singkat
                                                            .length > 80
                                                            ? agenda.keterangan_singkat.substring(
                                                                  0,
                                                                  80,
                                                              ) + "..."
                                                            : agenda.keterangan_singkat}
                                                    </p>
                                                )}

                                                <div className="d-flex gap-2 mt-auto pt-2">
                                                    <Link
                                                        href={route(
                                                            "admin.agenda.show",
                                                            agenda.id,
                                                        )}
                                                        className="btn btn-sm btn-outline-primary flex-grow-1"
                                                    >
                                                        <i className="ri-eye-line me-1"></i>
                                                        Lihat
                                                    </Link>
                                                    <Link
                                                        href={route(
                                                            "admin.agenda.edit",
                                                            agenda.id,
                                                        )}
                                                        className="btn btn-sm btn-outline-success"
                                                    >
                                                        <i className="ri-edit-line"></i>
                                                    </Link>
                                                    <button
                                                        onClick={() =>
                                                            openDeleteModal(
                                                                agenda,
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
                                    {pagination.total || 0} agenda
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
                                className="ri-calendar-line text-secondary-light"
                                style={{ fontSize: "64px" }}
                            ></i>
                            <p className="text-secondary-light mt-3">
                                Tidak ada agenda yang tersedia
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
                title="Hapus Agenda"
                message={`Apakah Anda yakin ingin menghapus agenda "${selectedAgenda?.judul}"? Tindakan ini tidak dapat dibatalkan.`}
                confirmText="Hapus"
                type="danger"
            />
        </AdminLayout>
    );
}
