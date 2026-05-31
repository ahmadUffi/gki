import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function EventsEdit({ event }) {
    // Format tanggal dari database ke format YYYY-MM-DD untuk input date
    const formatDateForInput = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    const { data, setData, post, processing, errors } = useForm({
        nama_event: event.nama_event || "",
        deskripsi: event.deskripsi || "",
        tanggal: formatDateForInput(event.tanggal) || "",
        waktu: event.waktu || "",
        lokasi: event.lokasi || "",
        status: event.status || "Dijadwalkan",
        thumbnail: null,
        _method: "PUT",
    });

    const [thumbnailFileName, setThumbnailFileName] = useState("");
    const [thumbnailPreview, setThumbnailPreview] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.events.update", event.id), {
            forceFormData: true,
        });
    };

    const handleThumbnailChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData("thumbnail", file);
            setThumbnailFileName(file.name);

            const reader = new FileReader();
            reader.onloadend = () => {
                setThumbnailPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <AdminLayout>
            <Head title="Edit Event - Admin GKI" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Edit Event</h6>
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
                            href={route("admin.events.index")}
                            className="d-flex align-items-center gap-1 hover-text-primary"
                        >
                            Events
                        </Link>
                    </li>
                    <li>-</li>
                    <li className="fw-medium">Edit Event</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">Form Edit Event</h5>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            <div className="col-12">
                                <label className="form-label">
                                    Nama Event
                                    <span className="text-danger"> *</span>
                                </label>
                                <input
                                    type="text"
                                    className={`form-control ${
                                        errors.nama_event ? "is-invalid" : ""
                                    }`}
                                    placeholder="Contoh: Ibadah Minggu Paskah"
                                    value={data.nama_event}
                                    onChange={(e) =>
                                        setData("nama_event", e.target.value)
                                    }
                                />
                                {errors.nama_event && (
                                    <div className="invalid-feedback">
                                        {errors.nama_event}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">Deskripsi</label>
                                <textarea
                                    className={`form-control ${
                                        errors.deskripsi ? "is-invalid" : ""
                                    }`}
                                    rows={4}
                                    placeholder="Deskripsi lengkap tentang event ini"
                                    value={data.deskripsi}
                                    onChange={(e) =>
                                        setData("deskripsi", e.target.value)
                                    }
                                />
                                {errors.deskripsi && (
                                    <div className="invalid-feedback">
                                        {errors.deskripsi}
                                    </div>
                                )}
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">
                                    Tanggal
                                    <span className="text-danger"> *</span>
                                </label>
                                <input
                                    type="date"
                                    className={`form-control ${
                                        errors.tanggal ? "is-invalid" : ""
                                    }`}
                                    value={data.tanggal}
                                    onChange={(e) =>
                                        setData("tanggal", e.target.value)
                                    }
                                />
                                {errors.tanggal && (
                                    <div className="invalid-feedback">
                                        {errors.tanggal}
                                    </div>
                                )}
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">
                                    Waktu
                                    <span className="text-danger"> *</span>
                                </label>
                                <input
                                    type="time"
                                    className={`form-control ${
                                        errors.waktu ? "is-invalid" : ""
                                    }`}
                                    value={data.waktu}
                                    onChange={(e) =>
                                        setData("waktu", e.target.value)
                                    }
                                    min="00:00"
                                    max="23:59"
                                />
                                {errors.waktu && (
                                    <div className="invalid-feedback">
                                        {errors.waktu}
                                    </div>
                                )}
                                <small className="text-muted">
                                    Pilih waktu mulai event
                                </small>
                            </div>

                            <div className="col-12">
                                <label className="form-label">
                                    Lokasi
                                    <span className="text-danger"> *</span>
                                </label>
                                <input
                                    type="text"
                                    className={`form-control ${
                                        errors.lokasi ? "is-invalid" : ""
                                    }`}
                                    placeholder="Contoh: Gereja Utama"
                                    value={data.lokasi}
                                    onChange={(e) =>
                                        setData("lokasi", e.target.value)
                                    }
                                />
                                {errors.lokasi && (
                                    <div className="invalid-feedback">
                                        {errors.lokasi}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">
                                    Status
                                    <span className="text-danger"> *</span>
                                </label>
                                <select
                                    className={`form-select ${
                                        errors.status ? "is-invalid" : ""
                                    }`}
                                    value={data.status}
                                    onChange={(e) =>
                                        setData("status", e.target.value)
                                    }
                                >
                                    <option value="Aktif">Aktif</option>
                                    <option value="Dijadwalkan">
                                        Dijadwalkan
                                    </option>
                                    <option value="Selesai">Selesai</option>
                                    <option value="Dibatalkan">
                                        Dibatalkan
                                    </option>
                                </select>
                                {errors.status && (
                                    <div className="invalid-feedback">
                                        {errors.status}
                                    </div>
                                )}
                            </div>

                            {event.thumbnail && (
                                <div className="col-12">
                                    <label className="form-label">
                                        Thumbnail Saat Ini
                                    </label>
                                    <div className="mb-3">
                                        <img
                                            src={`/storage/${event.thumbnail}`}
                                            alt={event.nama_event}
                                            style={{
                                                maxWidth: "200px",
                                                maxHeight: "200px",
                                                objectFit: "contain",
                                                border: "1px solid #ddd",
                                                borderRadius: "8px",
                                                padding: "8px",
                                            }}
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="col-12">
                                <label className="form-label">
                                    {event.thumbnail
                                        ? "Ganti Thumbnail (Opsional)"
                                        : "Upload Thumbnail"}
                                </label>
                                <div className="upload-card-wrapper">
                                    <div
                                        className={`upload-card ${
                                            errors.thumbnail
                                                ? "border-danger"
                                                : ""
                                        }`}
                                    >
                                        <input
                                            type="file"
                                            className="upload-card-input"
                                            accept="image/jpeg,image/png,image/jpg,image/gif"
                                            onChange={handleThumbnailChange}
                                            id="thumbnail"
                                        />
                                        <label
                                            htmlFor="thumbnail"
                                            className="upload-card-label"
                                        >
                                            {thumbnailPreview ? (
                                                <div>
                                                    <img
                                                        src={thumbnailPreview}
                                                        alt="Preview"
                                                        style={{
                                                            maxWidth: "200px",
                                                            maxHeight: "200px",
                                                            objectFit:
                                                                "contain",
                                                            marginBottom:
                                                                "10px",
                                                        }}
                                                    />
                                                    <p className="text-sm text-secondary-light mb-0">
                                                        {thumbnailFileName}
                                                    </p>
                                                    <p className="text-xs text-secondary-light mt-1">
                                                        Klik untuk mengganti
                                                    </p>
                                                </div>
                                            ) : (
                                                <>
                                                    <i className="ri-image-add-line text-success-600 text-xxl mb-2"></i>
                                                    <h6 className="text-md mb-1">
                                                        {event.thumbnail
                                                            ? "Pilih gambar baru"
                                                            : "Pilih gambar thumbnail"}
                                                    </h6>
                                                    <p className="text-sm text-secondary-light mb-0">
                                                        Klik untuk upload atau
                                                        drag & drop
                                                    </p>
                                                    <p className="text-xs text-secondary-light mt-1">
                                                        Format: JPG, PNG, JPEG,
                                                        GIF - Maksimal 2MB
                                                    </p>
                                                </>
                                            )}
                                        </label>
                                    </div>
                                </div>
                                {errors.thumbnail && (
                                    <div
                                        className="text-danger mt-2"
                                        style={{ fontSize: "14px" }}
                                    >
                                        {errors.thumbnail}
                                    </div>
                                )}
                                {event.thumbnail && (
                                    <small className="text-muted">
                                        Kosongkan jika tidak ingin mengganti
                                        thumbnail
                                    </small>
                                )}
                            </div>
                        </div>

                        <div className="d-flex align-items-center gap-3 mt-24">
                            <button
                                type="submit"
                                className="btn btn-primary px-20 py-11"
                                disabled={processing}
                            >
                                {processing ? (
                                    <>
                                        <span
                                            className="spinner-border spinner-border-sm me-2"
                                            role="status"
                                            aria-hidden="true"
                                        ></span>
                                        Menyimpan...
                                    </>
                                ) : (
                                    <>
                                        <i className="ri-save-line me-2"></i>
                                        Update Event
                                    </>
                                )}
                            </button>
                            <Link
                                href={route("admin.events.index")}
                                className="btn btn-outline-secondary px-20 py-11"
                            >
                                Batal
                            </Link>
                        </div>
                    </form>
                </div>
            </div>

            <style jsx>{`
                .upload-card-wrapper {
                    position: relative;
                }
                .upload-card {
                    border: 2px dashed #d1d5db;
                    border-radius: 8px;
                    padding: 40px 20px;
                    text-align: center;
                    transition: all 0.3s ease;
                    background-color: #f9fafb;
                }
                .upload-card:hover {
                    border-color: #3b82f6;
                    background-color: #eff6ff;
                }
                .upload-card-input {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    top: 0;
                    left: 0;
                    opacity: 0;
                    cursor: pointer;
                }
                .upload-card-label {
                    cursor: pointer;
                    margin: 0;
                }
                .text-xxl {
                    font-size: 48px;
                }
            `}</style>
        </AdminLayout>
    );
}
