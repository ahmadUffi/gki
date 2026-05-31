import { Head, Link, useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { useState } from "react";

export default function EditAgenda({ agenda }) {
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
        tanggal: formatDateForInput(agenda.tanggal) || "",
        start_time: agenda.start_time || "",
        end_time: agenda.end_time || "",
        judul: agenda.judul || "",
        kategori: agenda.kategori || "offline",
        thumbnail: null,
        location_url: agenda.location_url || "",
        keterangan_singkat: agenda.keterangan_singkat || "",
        deskripsi: agenda.deskripsi || "",
        _method: "PUT",
    });

    const [thumbnailFileName, setThumbnailFileName] = useState("");
    const [thumbnailPreview, setThumbnailPreview] = useState(null);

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

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.agenda.update", agenda.id));
    };

    return (
        <AdminLayout>
            <Head title="Edit Agenda - Admin GKI" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Edit Agenda</h6>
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
                    <li className="fw-medium">Edit Agenda</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">Form Edit Agenda</h5>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label">
                                    Tanggal{" "}
                                    <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="date"
                                    className={`form-control ${errors.tanggal ? "is-invalid" : ""}`}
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
                                <label className="form-label">Jam Mulai</label>
                                <input
                                    type="time"
                                    className={`form-control ${errors.start_time ? "is-invalid" : ""}`}
                                    value={data.start_time}
                                    onChange={(e) =>
                                        setData("start_time", e.target.value)
                                    }
                                    min="00:00"
                                    max="23:59"
                                />
                                {errors.start_time && (
                                    <div className="invalid-feedback">
                                        {errors.start_time}
                                    </div>
                                )}
                                <small className="text-muted">
                                    Pilih waktu mulai agenda
                                </small>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">
                                    Jam Selesai
                                </label>
                                <input
                                    type="time"
                                    className={`form-control ${errors.end_time ? "is-invalid" : ""}`}
                                    value={data.end_time}
                                    onChange={(e) =>
                                        setData("end_time", e.target.value)
                                    }
                                    min="00:00"
                                    max="23:59"
                                />
                                {errors.end_time && (
                                    <div className="invalid-feedback">
                                        {errors.end_time}
                                    </div>
                                )}
                                <small className="text-muted">
                                    Pilih waktu selesai agenda
                                </small>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">
                                    Kategori{" "}
                                    <span className="text-danger">*</span>
                                </label>
                                <select
                                    className={`form-select ${errors.kategori ? "is-invalid" : ""}`}
                                    value={data.kategori}
                                    onChange={(e) =>
                                        setData("kategori", e.target.value)
                                    }
                                >
                                    <option value="offline">Offline</option>
                                    <option value="online">Online</option>
                                </select>
                                {errors.kategori && (
                                    <div className="invalid-feedback">
                                        {errors.kategori}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">
                                    Judul <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`form-control ${errors.judul ? "is-invalid" : ""}`}
                                    placeholder="Contoh: Temu Raya Pelayan Anak"
                                    value={data.judul}
                                    onChange={(e) =>
                                        setData("judul", e.target.value)
                                    }
                                />
                                {errors.judul && (
                                    <div className="invalid-feedback">
                                        {errors.judul}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">
                                    {data.kategori === "online"
                                        ? "URL"
                                        : "Lokasi"}{" "}
                                    <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`form-control ${errors.location_url ? "is-invalid" : ""}`}
                                    placeholder={
                                        data.kategori === "online"
                                            ? "Contoh: https://zoom.us/j/123456789"
                                            : "Contoh: Bornesia Hotel, Yogyakarta"
                                    }
                                    value={data.location_url}
                                    onChange={(e) =>
                                        setData("location_url", e.target.value)
                                    }
                                />
                                {errors.location_url && (
                                    <div className="invalid-feedback">
                                        {errors.location_url}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">
                                    Keterangan Singkat
                                </label>
                                <textarea
                                    className={`form-control ${errors.keterangan_singkat ? "is-invalid" : ""}`}
                                    rows={2}
                                    placeholder="Keterangan singkat tentang agenda ini"
                                    value={data.keterangan_singkat}
                                    onChange={(e) =>
                                        setData(
                                            "keterangan_singkat",
                                            e.target.value,
                                        )
                                    }
                                />
                                {errors.keterangan_singkat && (
                                    <div className="invalid-feedback">
                                        {errors.keterangan_singkat}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">Deskripsi</label>
                                <textarea
                                    className={`form-control ${errors.deskripsi ? "is-invalid" : ""}`}
                                    rows={4}
                                    placeholder="Deskripsi lengkap tentang agenda ini"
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

                            {agenda.thumbnail && (
                                <div className="col-12">
                                    <label className="form-label">
                                        Thumbnail Saat Ini
                                    </label>
                                    <div className="mb-3">
                                        <img
                                            src={`/storage/${agenda.thumbnail}`}
                                            alt={agenda.judul}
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
                                    {agenda.thumbnail
                                        ? "Ganti Thumbnail (Opsional)"
                                        : "Upload Thumbnail"}
                                </label>
                                <div className="upload-card-wrapper">
                                    <div
                                        className={`upload-card ${errors.thumbnail ? "border-danger" : ""}`}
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
                                                        {agenda.thumbnail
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
                                {agenda.thumbnail && (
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
                                        Update Agenda
                                    </>
                                )}
                            </button>
                            <Link
                                href={route("admin.agenda.index")}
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
