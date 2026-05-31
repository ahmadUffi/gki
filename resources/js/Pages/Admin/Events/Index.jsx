import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { useState, useRef, useEffect } from "react";
import ConfirmModal from "@/Components/ui/ConfirmModal";

export default function EventsIndex({ events: initialData, filters }) {
    const [openDropdown, setOpenDropdown] = useState(null);
    const dropdownRefs = useRef({});
    const [searchQuery, setSearchQuery] = useState(filters?.search || "");
    const [statusFilter, setStatusFilter] = useState(filters?.status || "");
    const [itemsPerPage, setItemsPerPage] = useState(filters?.per_page || 12);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);

    const events = initialData?.data || [];
    const pagination = {
        current_page: initialData?.current_page || 1,
        last_page: initialData?.last_page || 1,
        from: initialData?.from || 0,
        to: initialData?.to || 0,
        total: initialData?.total || 0,
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (openDropdown !== null) {
                const dropdownElement = dropdownRefs.current[openDropdown];
                if (
                    dropdownElement &&
                    !dropdownElement.contains(event.target)
                ) {
                    setOpenDropdown(null);
                }
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [openDropdown]);

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            router.get(
                route("admin.events.index"),
                {
                    search: searchQuery,
                    status: statusFilter,
                    per_page: itemsPerPage,
                },
                { preserveState: true, replace: true },
            );
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery, statusFilter, itemsPerPage]);

    const handlePageChange = (page) => {
        router.get(
            route("admin.events.index"),
            {
                page,
                search: searchQuery,
                per_page: itemsPerPage,
                status: statusFilter,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleDelete = () => {
        if (selectedEvent) {
            router.delete(route("admin.events.destroy", selectedEvent.id), {
                onSuccess: () => {
                    setShowDeleteModal(false);
                    setSelectedEvent(null);
                    setOpenDropdown(null);
                },
            });
        }
    };

    const openDeleteModal = (event) => {
        setSelectedEvent(event);
        setShowDeleteModal(true);
        setOpenDropdown(null);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatTime = (timeString) => {
        if (!timeString) return "";
        // Handle both full datetime and time-only strings
        const time = timeString.includes("T")
            ? new Date(timeString).toLocaleTimeString("id-ID", {
                  hour: "2-digit",
                  minute: "2-digit",
              })
            : timeString.substring(0, 5); // Extract HH:mm from HH:mm:ss
        return `${time} WIB`;
    };

    const getStatusColor = (status) => {
        const colors = {
            Aktif: "bg-success-focus text-success-main",
            Dijadwalkan: "bg-warning-focus text-warning-main",
            Selesai: "bg-neutral-focus text-neutral-main",
            Dibatalkan: "bg-danger-focus text-danger-main",
        };
        return colors[status] || "bg-neutral-focus text-neutral-main";
    };

    return (
        <AdminLayout>
            <Head title="Event - Admin GKI" />

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">Daftar Event</h5>
                    <Link
                        href={route("admin.events.create")}
                        className="btn btn-primary text-sm btn-sm px-12 py-12 radius-8 d-flex align-items-center gap-2"
                    >
                        <i className="ri-add-line text-xl"></i>
                        Buat Event Baru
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
                                onChange={(e) =>
                                    setItemsPerPage(Number(e.target.value))
                                }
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
                                Status
                            </label>
                            <select
                                className="form-select form-select-sm"
                                style={{ width: "180px" }}
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(e.target.value)
                                }
                            >
                                <option value="">Semua</option>
                                <option value="Aktif">Aktif</option>
                                <option value="Dijadwalkan">Dijadwalkan</option>
                                <option value="Selesai">Selesai</option>
                                <option value="Dibatalkan">Dibatalkan</option>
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
                                    placeholder="Cari event (nama, deskripsi, lokasi)..."
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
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
                                    }}
                                ></i>
                            </div>
                        </div>
                    </div>

                    {events.length > 0 ? (
                        <>
                            <div className="row g-3">
                                {events.map((event) => (
                                    <div
                                        key={event.id}
                                        className="col-md-4 col-sm-6"
                                    >
                                        <div className="card border h-100">
                                            {event.thumbnail ? (
                                                <img
                                                    src={`/storage/${event.thumbnail}`}
                                                    alt={event.nama_event}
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
                                                            Event GKI
                                                            Martadireja
                                                        </h5>
                                                    </div>
                                                </div>
                                            )}
                                            <div className="card-body d-flex flex-column p-3">
                                                <div className="d-flex align-items-start justify-content-between mb-3">
                                                    <span
                                                        className={`badge ${getStatusColor(
                                                            event.status,
                                                        )}`}
                                                    >
                                                        {event.status}
                                                    </span>
                                                    <div
                                                        className="position-relative"
                                                        ref={(el) =>
                                                            (dropdownRefs.current[
                                                                event.id
                                                            ] = el)
                                                        }
                                                    >
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-light text-secondary-light p-1"
                                                            onClick={() =>
                                                                setOpenDropdown(
                                                                    openDropdown ===
                                                                        event.id
                                                                        ? null
                                                                        : event.id,
                                                                )
                                                            }
                                                        >
                                                            <i className="ri-more-2-fill"></i>
                                                        </button>
                                                        {openDropdown ===
                                                            event.id && (
                                                            <div
                                                                className="dropdown-menu show position-absolute end-0"
                                                                style={{
                                                                    minWidth:
                                                                        "150px",
                                                                    zIndex: 1000,
                                                                }}
                                                            >
                                                                <Link
                                                                    href={route(
                                                                        "admin.events.show",
                                                                        event.id,
                                                                    )}
                                                                    className="dropdown-item d-flex align-items-center gap-2"
                                                                >
                                                                    <i className="ri-eye-line text-primary-main"></i>
                                                                    Lihat Detail
                                                                </Link>
                                                                <Link
                                                                    href={route(
                                                                        "admin.events.edit",
                                                                        event.id,
                                                                    )}
                                                                    className="dropdown-item d-flex align-items-center gap-2"
                                                                >
                                                                    <i className="ri-edit-line text-success-main"></i>
                                                                    Edit
                                                                </Link>
                                                                <button
                                                                    type="button"
                                                                    className="dropdown-item d-flex align-items-center gap-2 text-danger-main"
                                                                    onClick={() =>
                                                                        openDeleteModal(
                                                                            event,
                                                                        )
                                                                    }
                                                                >
                                                                    <i className="ri-delete-bin-line"></i>
                                                                    Hapus
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                <h6
                                                    className="mb-2 fw-semibold"
                                                    style={{
                                                        fontSize: "15px",
                                                        lineHeight: "1.4",
                                                    }}
                                                >
                                                    {event.nama_event}
                                                </h6>

                                                <p
                                                    className="text-secondary-light mb-3"
                                                    style={{
                                                        fontSize: "13px",
                                                        lineHeight: "1.5",
                                                    }}
                                                >
                                                    {event.deskripsi &&
                                                    event.deskripsi.length > 80
                                                        ? event.deskripsi.substring(
                                                              0,
                                                              80,
                                                          ) + "..."
                                                        : event.deskripsi ||
                                                          "Tidak ada deskripsi"}
                                                </p>

                                                <div className="mb-3">
                                                    <small className="text-muted d-block mb-1">
                                                        <i className="ri-calendar-line me-1"></i>
                                                        {formatDate(
                                                            event.tanggal,
                                                        )}
                                                    </small>
                                                    <small className="text-muted d-block mb-1">
                                                        <i className="ri-time-line me-1"></i>
                                                        {formatTime(
                                                            event.waktu,
                                                        )}
                                                    </small>
                                                    <small className="text-muted d-block">
                                                        <i className="ri-map-pin-line me-1"></i>
                                                        {event.lokasi}
                                                    </small>
                                                </div>

                                                {/* Guest Statistics */}
                                                <div className="border-top pt-3 mt-auto">
                                                    <div className="row g-2 text-center">
                                                        <div className="col-4">
                                                            <div className="d-flex flex-column">
                                                                <span
                                                                    className="fw-bold text-primary"
                                                                    style={{
                                                                        fontSize:
                                                                            "16px",
                                                                    }}
                                                                >
                                                                    {event.total_vip ||
                                                                        0}
                                                                </span>
                                                                <small
                                                                    className="text-muted"
                                                                    style={{
                                                                        fontSize:
                                                                            "11px",
                                                                    }}
                                                                >
                                                                    VIP
                                                                </small>
                                                            </div>
                                                        </div>
                                                        <div className="col-4">
                                                            <div className="d-flex flex-column">
                                                                <span
                                                                    className="fw-bold text-success"
                                                                    style={{
                                                                        fontSize:
                                                                            "16px",
                                                                    }}
                                                                >
                                                                    {event.total_regular ||
                                                                        0}
                                                                </span>
                                                                <small
                                                                    className="text-muted"
                                                                    style={{
                                                                        fontSize:
                                                                            "11px",
                                                                    }}
                                                                >
                                                                    Reguler
                                                                </small>
                                                            </div>
                                                        </div>
                                                        <div className="col-4">
                                                            <div className="d-flex flex-column">
                                                                <span
                                                                    className="fw-bold text-info"
                                                                    style={{
                                                                        fontSize:
                                                                            "16px",
                                                                    }}
                                                                >
                                                                    {(event.vip_attended ||
                                                                        0) +
                                                                        (event.total_regular ||
                                                                            0)}
                                                                </span>
                                                                <small
                                                                    className="text-muted"
                                                                    style={{
                                                                        fontSize:
                                                                            "11px",
                                                                    }}
                                                                >
                                                                    Total Hadir
                                                                </small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="d-flex gap-2 mt-3">
                                                    <Link
                                                        href={route(
                                                            "admin.events.show",
                                                            event.id,
                                                        )}
                                                        className="btn btn-sm btn-outline-primary flex-grow-1"
                                                    >
                                                        <i className="ri-eye-line me-1"></i>
                                                        Lihat Detail
                                                    </Link>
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
                                    {pagination.total || 0} event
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
                                {searchQuery || statusFilter
                                    ? "Tidak ada event yang sesuai dengan pencarian"
                                    : "Tidak ada event yang tersedia"}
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
                title="Hapus Event"
                message={`Apakah Anda yakin ingin menghapus event "${selectedEvent?.nama_event}"? Tindakan ini tidak dapat dibatalkan dan akan menghapus semua data tamu terkait.`}
                confirmText="Hapus"
                type="danger"
            />
        </AdminLayout>
    );
}
