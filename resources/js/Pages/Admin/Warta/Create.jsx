import { Head, Link, useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { useState } from "react";

export default function CreateWarta() {
    const { data, setData, post, processing, errors } = useForm({
        judul_warta: "",
        deskripsi_warta: "",
        pdf_warta: null,
        thumbnail: null,
        tipe: "Lengkap",
    });

    const [pdfFileName, setPdfFileName] = useState("");
    const [thumbnailFileName, setThumbnailFileName] = useState("");
    const [thumbnailPreview, setThumbnailPreview] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData("pdf_warta", file);
            setPdfFileName(file.name);
        }
    };

    const handleThumbnailChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData("thumbnail", file);
            setThumbnailFileName(file.name);
            
            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setThumbnailPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.warta.store"));
    };

    return (
        <AdminLayout>
            <Head title="Tambah Warta - Admin GKI" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Tambah Warta</h6>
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
                            href={route("admin.warta.index")}
                            className="d-flex align-items-center gap-1 hover-text-primary"
                        >
                            Warta
                        </Link>
                    </li>
                    <li>-</li>
                    <li className="fw-medium">Tambah Warta</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">Form Tambah Warta</h5>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            <div className="col-12">
                                <label className="form-label">
                                    Judul Warta{" "}
                                    <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`form-control ${errors.judul_warta ? "is-invalid" : ""}`}
                                    placeholder="Contoh: Warta Jemaat Minggu, 15 Desember 2024"
                                    value={data.judul_warta}
                                    onChange={(e) =>
                                        setData("judul_warta", e.target.value)
                                    }
                                />
                                {errors.judul_warta && (
                                    <div className="invalid-feedback">
                                        {errors.judul_warta}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">
                                    Tipe Warta{" "}
                                    <span className="text-danger">*</span>
                                </label>
                                <select
                                    className={`form-select ${errors.tipe ? "is-invalid" : ""}`}
                                    value={data.tipe}
                                    onChange={(e) =>
                                        setData("tipe", e.target.value)
                                    }
                                >
                                    <option value="Lengkap">Warta Lengkap</option>
                                    <option value="Khusus">Warta Khusus</option>
                                </select>
                                <p className="text-xs text-secondary-light mt-1">
                                    Pilih "Lengkap" untuk warta rutin mingguan, atau "Khusus" untuk warta dengan informasi tertentu.
                                </p>
                                {errors.tipe && (
                                    <div className="invalid-feedback">
                                        {errors.tipe}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">Deskripsi</label>
                                <textarea
                                    className={`form-control ${errors.deskripsi_warta ? "is-invalid" : ""}`}
                                    rows={4}
                                    placeholder="Deskripsi singkat tentang warta ini (opsional)"
                                    value={data.deskripsi_warta}
                                    onChange={(e) =>
                                        setData(
                                            "deskripsi_warta",
                                            e.target.value,
                                        )
                                    }
                                />
                                {errors.deskripsi_warta && (
                                    <div className="invalid-feedback">
                                        {errors.deskripsi_warta}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">
                                    File PDF{" "}
                                    <span className="text-danger">*</span>
                                </label>
                                <div className="upload-card-wrapper">
                                    <div
                                        className={`upload-card ${errors.pdf_warta ? "border-danger" : ""}`}
                                    >
                                        <input
                                            type="file"
                                            className="upload-card-input"
                                            accept=".pdf"
                                            onChange={handleFileChange}
                                            id="pdf_warta"
                                        />
                                        <label
                                            htmlFor="pdf_warta"
                                            className="upload-card-label"
                                        >
                                            <i className="ri-upload-cloud-2-line text-primary-600 text-xxl mb-2"></i>
                                            <h6 className="text-md mb-1">
                                                {pdfFileName ||
                                                    "Pilih file PDF"}
                                            </h6>
                                            <p className="text-sm text-secondary-light mb-0">
                                                Klik untuk upload atau drag &
                                                drop
                                            </p>
                                            <p className="text-xs text-secondary-light mt-1">
                                                Format: PDF, Maksimal 10MB
                                            </p>
                                        </label>
                                    </div>
                                </div>
                                {errors.pdf_warta && (
                                    <div
                                        className="text-danger mt-2"
                                        style={{ fontSize: "14px" }}
                                    >
                                        {errors.pdf_warta}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">
                                    Thumbnail / Sampul Depan
                                    <span className="text-muted ms-2">(Opsional)</span>
                                </label>
                                <p className="text-sm text-secondary-light mb-2">
                                    Upload gambar sampul depan warta (screenshot halaman pertama PDF). Jika tidak diupload, akan menggunakan gambar default.
                                </p>
                                <div className="upload-card-wrapper">
                                    <div
                                        className={`upload-card ${errors.thumbnail ? "border-danger" : ""}`}
                                    >
                                        <input
                                            type="file"
                                            className="upload-card-input"
                                            accept="image/jpeg,image/png,image/jpg"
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
                                                            maxWidth: '200px',
                                                            maxHeight: '300px',
                                                            objectFit: 'contain',
                                                            marginBottom: '10px'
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
                                                        Pilih gambar thumbnail
                                                    </h6>
                                                    <p className="text-sm text-secondary-light mb-0">
                                                        Klik untuk upload atau drag & drop
                                                    </p>
                                                    <p className="text-xs text-secondary-light mt-1">
                                                        Format: JPG, PNG, JPEG - Maksimal 2MB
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
                                        Simpan Warta
                                    </>
                                )}
                            </button>
                            <Link
                                href={route("admin.warta.index")}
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
