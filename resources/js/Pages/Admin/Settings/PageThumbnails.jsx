import { Head, Link, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function PageThumbnailsSettings({ settings, pages }) {
    const { flash } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        visi_misi: null,
        sejarah: null,
        struktur_organisasi: null,
        warta: null,
        agenda: null,
        donasi: null,
        katekisasi: null,
        atestasi: null,
    });

    // Image preview states for each page
    const [previews, setPreviews] = useState({
        visi_misi: settings?.["thumbnail.visi_misi"]
            ? `/storage/${settings["thumbnail.visi_misi"]}`
            : null,
        sejarah: settings?.["thumbnail.sejarah"]
            ? `/storage/${settings["thumbnail.sejarah"]}`
            : null,
        struktur_organisasi: settings?.["thumbnail.struktur_organisasi"]
            ? `/storage/${settings["thumbnail.struktur_organisasi"]}`
            : null,
        warta: settings?.["thumbnail.warta"]
            ? `/storage/${settings["thumbnail.warta"]}`
            : null,
        agenda: settings?.["thumbnail.agenda"]
            ? `/storage/${settings["thumbnail.agenda"]}`
            : null,
        donasi: settings?.["thumbnail.donasi"]
            ? `/storage/${settings["thumbnail.donasi"]}`
            : null,
        katekisasi: settings?.["thumbnail.katekisasi"]
            ? `/storage/${settings["thumbnail.katekisasi"]}`
            : null,
        atestasi: settings?.["thumbnail.atestasi"]
            ? `/storage/${settings["thumbnail.atestasi"]}`
            : null,
    });

    // Handle flash messages
    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    const handleImageChange = (e, field) => {
        const file = e.target.files[0];
        if (file) {
            setData(field, file);

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviews((prev) => ({
                    ...prev,
                    [field]: reader.result,
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCancelPreview = (field) => {
        // Reset data
        setData(field, null);

        // Reset preview to original or null
        const originalPreview = settings?.[`thumbnail.${field}`]
            ? `/storage/${settings[`thumbnail.${field}`]}`
            : null;

        setPreviews((prev) => ({
            ...prev,
            [field]: originalPreview,
        }));

        // Reset file input
        const fileInput = document.getElementById(`${field}_input`);
        if (fileInput) {
            fileInput.value = "";
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.settings.page-thumbnails.update"), {
            forceFormData: true,
        });
    };

    // Page configuration with labels and descriptions
    const pageConfigs = [
        {
            key: "visi_misi",
            label: "Visi & Misi",
            description: "Thumbnail untuk halaman Visi & Misi gereja",
            icon: "ri-eye-line",
        },
        {
            key: "sejarah",
            label: "Sejarah",
            description: "Thumbnail untuk halaman Sejarah gereja",
            icon: "ri-book-line",
        },
        {
            key: "struktur_organisasi",
            label: "Struktur Organisasi",
            description: "Thumbnail untuk halaman Struktur Organisasi gereja",
            icon: "ri-organization-chart",
        },
        {
            key: "warta",
            label: "Warta",
            description: "Thumbnail untuk halaman Warta gereja",
            icon: "ri-newspaper-line",
        },
        {
            key: "agenda",
            label: "Agenda",
            description: "Thumbnail untuk halaman Agenda kegiatan gereja",
            icon: "ri-calendar-event-line",
        },
        {
            key: "donasi",
            label: "Donasi",
            description: "Thumbnail untuk halaman Persembahan dan Bejana Kasih",
            icon: "ri-hand-heart-line",
        },
        {
            key: "katekisasi",
            label: "Katekisasi",
            description: "Thumbnail untuk halaman Katekisasi",
            icon: "ri-book-open-line",
        },
        {
            key: "atestasi",
            label: "Atestasi",
            description: "Thumbnail untuk halaman Atestasi",
            icon: "ri-file-text-line",
        },
    ];

    return (
        <AdminLayout>
            <Head title="Page Thumbnails - Admin GKI" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Page Thumbnails</h6>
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
                    <li className="fw-medium">Manajemen Konten</li>
                    <li>-</li>
                    <li className="fw-medium">Page Thumbnails</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">
                        Page Thumbnails Settings
                    </h5>
                    <p className="text-sm text-secondary-light mb-0 mt-1">
                        Kelola gambar thumbnail yang ditampilkan di berbagai
                        halaman landing website
                    </p>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        {pageConfigs.map((page, index) => (
                            <div
                                key={page.key}
                                className={`mb-24 ${index < pageConfigs.length - 1 ? "pb-24 border-bottom" : ""}`}
                            >
                                <h6 className="fw-semibold mb-2">
                                    {page.label}
                                </h6>
                                <p className="text-sm text-secondary-light mb-16">
                                    {page.description}
                                </p>
                                <div className="row g-3">
                                    <div className="col-lg-7">
                                        <label className="form-label">
                                            Gambar Thumbnail {page.label}
                                        </label>
                                        <div className="upload-card-wrapper">
                                            <div
                                                className={`upload-card ${errors[page.key] ? "border-danger" : ""}`}
                                            >
                                                <input
                                                    id={`${page.key}_input`}
                                                    type="file"
                                                    className="upload-card-input"
                                                    accept="image/jpeg,image/png,image/webp"
                                                    onChange={(e) =>
                                                        handleImageChange(
                                                            e,
                                                            page.key,
                                                        )
                                                    }
                                                    // id={page.key}
                                                />
                                                <label
                                                    htmlFor={page.key}
                                                    className="upload-card-label"
                                                >
                                                    <i className="ri-upload-cloud-2-line text-primary-600 text-xxl mb-2"></i>
                                                    <h6 className="text-md mb-1">
                                                        Klik atau drag file ke
                                                        sini
                                                    </h6>
                                                    <p className="text-sm text-secondary-light mb-0">
                                                        Maksimal ukuran 5 MB
                                                        (PNG, JPEG)
                                                    </p>
                                                </label>
                                            </div>
                                        </div>
                                        {errors[page.key] && (
                                            <div
                                                className="text-danger mt-2"
                                                style={{ fontSize: "14px" }}
                                            >
                                                {errors[page.key]}
                                            </div>
                                        )}
                                    </div>
                                    <div className="col-lg-5">
                                        <label className="form-label">
                                            Preview File
                                        </label>
                                        {previews[page.key] ? (
                                            <div className="preview-card">
                                                <div className="preview-image-wrapper mb-3">
                                                    <img
                                                        src={previews[page.key]}
                                                        alt={`${page.label} Thumbnail Preview`}
                                                        className="preview-image"
                                                    />
                                                </div>
                                                <div className="preview-details">
                                                    <p className="text-sm mb-1">
                                                        <strong>Gambar:</strong>{" "}
                                                        {data[page.key]?.name ||
                                                            `${page.key}.jpg`}
                                                    </p>
                                                    <p className="text-sm mb-1">
                                                        <strong>Type:</strong>{" "}
                                                        {data[page.key]?.type ||
                                                            "JPEG File"}
                                                    </p>
                                                    {data[page.key] && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleCancelPreview(
                                                                    page.key,
                                                                )
                                                            }
                                                            className="btn btn-sm btn-outline-danger w-100"
                                                        >
                                                            Batalkan
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="preview-card-empty">
                                                <p className="text-secondary-light text-center mb-0">
                                                    Belum ada file yang dipilih
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Submit Buttons */}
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
                                    "Simpan Pengaturan"
                                )}
                            </button>
                            <Link
                                href={route("admin.dashboard")}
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
                .preview-card {
                    border: 1px solid #e5e7eb;
                    border-radius: 8px;
                    padding: 16px;
                    background-color: #ffffff;
                    height: 100%;
                }
                .preview-card-empty {
                    border: 1px dashed #d1d5db;
                    border-radius: 8px;
                    padding: 40px 16px;
                    background-color: #f9fafb;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 200px;
                }
                .preview-image-wrapper {
                    width: 100%;
                    height: 200px;
                    border-radius: 6px;
                    overflow: hidden;
                    background-color: #f3f4f6;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .preview-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .preview-details {
                    font-size: 14px;
                }
                .preview-details p {
                    margin-bottom: 8px;
                    color: #6b7280;
                }
                .preview-details strong {
                    color: #374151;
                    font-weight: 600;
                }
            `}</style>
        </AdminLayout>
    );
}
