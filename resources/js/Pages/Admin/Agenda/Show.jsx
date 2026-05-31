import { Head, Link } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function ShowAgenda({ agenda }) {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <AdminLayout>
            <Head title={`${agenda.judul} - Admin GKI`} />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Detail Agenda</h6>
                <ul className="d-flex align-items-center gap-2">
                    <li className="fw-medium">
                        <Link
                            href={route("admin.dashboard")}
                            className="d-flex align-items-center gap-1 hover-text-primary"
                        >
                            <i className="ri-home-smile-line text-lg"></i>
                            Dashboard
                        </Link>
                    </li>
                    <li>-</li>
                    <li className="fw-medium">
                        <Link
                            href={route("admin.agenda.index")}
                            className="d-flex align-items-center gap-1 hover-text-primary"
                        >
                            Agenda
                        </Link>
                    </li>
                    <li>-</li>
                    <li className="fw-medium">Detail</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center justify-content-between">
                    <h5 className="card-title mb-0">Informasi Agenda</h5>
                </div>
                <div className="card-body">
                    <div className="mb-4">
                        {agenda.thumbnail ? (
                            <img
                                src={`/storage/${agenda.thumbnail}`}
                                alt={agenda.judul}
                                className="img-fluid rounded"
                                style={{
                                    maxHeight: "400px",
                                    objectFit: "cover",
                                    width: "100%",
                                }}
                            />
                        ) : (
                            <div
                                className="position-relative rounded"
                                style={{
                                    height: "400px",
                                    backgroundImage:
                                        "url('/assets/images/bg-gki.jpeg')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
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
                                        className="bg-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 shadow"
                                        style={{
                                            width: "80px",
                                            height: "80px",
                                        }}
                                    >
                                        <img
                                            src="/assets/images/logo-icon.png"
                                            alt="Logo GKI"
                                            style={{
                                                width: "60px",
                                                height: "60px",
                                                objectFit: "contain",
                                            }}
                                        />
                                    </div>
                                    <h6
                                        className="text-white fw-semibold mb-2"
                                        style={{
                                            fontSize: "14px",
                                            textShadow:
                                                "0 2px 4px rgba(0,0,0,0.5)",
                                        }}
                                    >
                                        Gereja Kristen Indonesia
                                    </h6>
                                    <h5
                                        className="text-white fw-bold"
                                        style={{
                                            fontSize: "18px",
                                            textShadow:
                                                "0 2px 4px rgba(0,0,0,0.5)",
                                        }}
                                    >
                                        Agenda GKI Martadireja
                                    </h5>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Tanggal
                            </label>
                            <p className="text-secondary-light">
                                {formatDate(agenda.tanggal)}
                            </p>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Waktu
                            </label>
                            <p className="text-secondary-light">
                                {agenda.start_time || agenda.end_time ? (
                                    <>
                                        <i className="ri-time-line me-1"></i>
                                        {agenda.start_time &&
                                            `${agenda.start_time} WIB`}
                                        {agenda.start_time &&
                                            agenda.end_time &&
                                            " - "}
                                        {agenda.end_time &&
                                            `${agenda.end_time} WIB`}
                                    </>
                                ) : (
                                    <span className="text-muted">-</span>
                                )}
                            </p>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Kategori
                            </label>
                            <p>
                                <span
                                    className={`badge ${
                                        agenda.kategori === "online"
                                            ? "bg-primary"
                                            : "bg-success"
                                    }`}
                                >
                                    {agenda.kategori === "online" ? (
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
                            </p>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Judul
                            </label>
                            <p className="text-secondary-light">
                                {agenda.judul}
                            </p>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                {agenda.kategori === "online"
                                    ? "URL"
                                    : "Lokasi"}
                            </label>
                            <p className="text-secondary-light">
                                <i
                                    className={`ri-${agenda.kategori === "online" ? "link" : "map-pin-2"}-line me-1`}
                                ></i>
                                {agenda.location_url}
                            </p>
                        </div>

                        {agenda.keterangan_singkat && (
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Keterangan Singkat
                                </label>
                                <p className="text-secondary-light">
                                    {agenda.keterangan_singkat}
                                </p>
                            </div>
                        )}

                        {agenda.deskripsi && (
                            <div className="col-12">
                                <label className="form-label fw-semibold">
                                    Deskripsi
                                </label>
                                <p
                                    className="text-secondary-light"
                                    style={{ whiteSpace: "pre-wrap" }}
                                >
                                    {agenda.deskripsi}
                                </p>
                            </div>
                        )}

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Dibuat Pada
                            </label>
                            <p className="text-secondary-light">
                                {formatDate(agenda.created_at)}
                            </p>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Terakhir Diupdate
                            </label>
                            <p className="text-secondary-light">
                                {formatDate(agenda.updated_at)}
                            </p>
                        </div>
                    </div>

                    <div className="d-flex gap-2 mt-4">
                        <Link
                            href={route("admin.agenda.index")}
                            className="btn btn-outline-secondary"
                        >
                            <i className="ri-arrow-left-line me-1"></i>
                            Kembali
                        </Link>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
