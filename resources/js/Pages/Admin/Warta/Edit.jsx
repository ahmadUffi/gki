import { Head, Link, useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { useState } from "react";

export default function EditWarta({ warta }) {
    const { data, setData, post, processing, errors } = useForm({
        judul_warta: warta.judul_warta || "",
        deskripsi_warta: warta.deskripsi_warta || "",
        pdf_warta: null,
        tipe: warta.tipe || "Lengkap",
        _method: "PUT",
    });

    const [pdfFileName, setPdfFileName] = useState("");

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData("pdf_warta", file);
            setPdfFileName(file.name);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.warta.update", warta.id));
    };

    return (
        <AdminLayout>
            <Head title="Edit Warta - Admin GKI" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Edit Warta</h6>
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
                    <li className="fw-medium">Edit Warta</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">Form Edit Warta</h5>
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

                            {warta.pdf_warta && (
                                <div className="col-12">
                                    <label className="form-label">
                                        File PDF Saat Ini
                                    </label>
                                    <div className="d-flex align-items-center gap-3 mb-3 p-3 bg-light rounded">
                                        <i
                                            className="ri-file-pdf-line text-danger"
                                            style={{ fontSize: "32px" }}
                                        ></i>
                                        <div className="flex-grow-1">
                                            <p className="mb-1 fw-medium">
                                                {warta.pdf_warta
                                                    .split("/")
                                                    .pop()}
                                            </p>
                                            <a
                                                href={`/storage/${warta.pdf_warta}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-primary text-sm"
                                            >
                                                <i className="ri-external-link-line me-1"></i>
                                                Lihat PDF
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="col-12">
                                <label className="form-label">
                                    {warta.pdf_warta
                                        ? "Ganti File PDF (Opsional)"
                                        : "Upload File PDF"}
                                    {!warta.pdf_warta && (
                                        <span className="text-danger">*</span>
                                    )}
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
                                                    (warta.pdf_warta
                                                        ? "Pilih file PDF baru"
                                                        : "Pilih file PDF")}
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
                                {warta.pdf_warta && (
                                    <small className="text-muted">
                                        Kosongkan jika tidak ingin mengganti
                                        file PDF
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
                                        Update Warta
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
