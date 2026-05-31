import { Head, Link, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function HomepageSettings({ settings, footerSettings }) {
    const { flash } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        hero_background: null,
        church_interior_photo: null,
        pastor_photo: null,
        pastor_name: settings?.["homepage.pastor_name"] || "",
        pastor_quote: settings?.["homepage.pastor_quote"] || "",
        pastor_bible_verse: settings?.["homepage.pastor_bible_verse"] || "",
        youtube_url: footerSettings?.["footer.youtube_url"] || "",
        instagram_url: footerSettings?.["footer.instagram_url"] || "",
        facebook_url: footerSettings?.["footer.facebook_url"] || "",
        phone_number: footerSettings?.["footer.phone_number"] || "",
        email: footerSettings?.["footer.email"] || "",
    });

    // Image preview states
    const [heroPreview, setHeroPreview] = useState(
        settings?.["homepage.hero_background"]
            ? `/storage/${settings["homepage.hero_background"]}`
            : null,
    );
    const [churchPreview, setChurchPreview] = useState(
        settings?.["homepage.church_interior_photo"]
            ? `/storage/${settings["homepage.church_interior_photo"]}`
            : null,
    );
    const [pastorPreview, setPastorPreview] = useState(
        settings?.["homepage.pastor_photo"]
            ? `/storage/${settings["homepage.pastor_photo"]}`
            : null,
    );

    // Handle flash messages
    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    const handleImageChange = (e, field, setPreview) => {
        const file = e.target.files[0];
        if (file) {
            setData(field, file);

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCancelPreview = (field, setPreview, settingKey) => {
        // Reset data
        setData(field, null);
        
        // Reset preview to original or null
        const originalPreview = settings?.[settingKey]
            ? `/storage/${settings[settingKey]}`
            : null;
        
        setPreview(originalPreview);
        
        // Reset file input
        const fileInput = document.getElementById(`${field}_input`);
        if (fileInput) {
            fileInput.value = '';
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.settings.homepage.update"), {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout>
            <Head title="Homepage Settings - Admin GKI" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Homepage Settings</h6>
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
                    <li className="fw-medium">Homepage Settings</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">
                        Homepage Settings
                    </h5>
                    <p className="text-sm text-secondary-light mb-0 mt-1">
                        Kelola konten yang ditampilkan di halaman beranda
                        website
                    </p>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        {/* Hero Background Section */}
                        <div className="mb-24 pb-24 border-bottom">
                            <h6 className="fw-semibold mb-2">
                                Hero Background
                            </h6>
                            <p className="text-sm text-secondary-light mb-16">
                                Gambar utama yang ditampilkan di bagian atas halaman beranda
                            </p>
                            <div className="row g-3">
                                <div className="col-lg-7">
                                    <label className="form-label">
                                        Gambar Latar Belakang Hero
                                    </label>
                                    <div className="upload-card-wrapper">
                                        <div
                                            className={`upload-card ${errors.hero_background ? "border-danger" : ""}`}
                                        >
                                            <input
                                                id="hero_background_input"
                                                type="file"
                                                className="upload-card-input"
                                                accept="image/jpeg,image/png,image/webp"
                                                onChange={(e) =>
                                                    handleImageChange(
                                                        e,
                                                        "hero_background",
                                                        setHeroPreview,
                                                    )
                                                }
                                            />
                                            <label
                                                htmlFor="hero_background_input"
                                                className="upload-card-label"
                                            >
                                                <i className="ri-upload-cloud-2-line text-primary-600 text-xxl mb-2"></i>
                                                <h6 className="text-md mb-1">
                                                    Klik atau drag file ke sini
                                                </h6>
                                                <p className="text-sm text-secondary-light mb-0">
                                                    Rekomendasi ukuran 1920x1080px (PNG, JPEG)
                                                </p>
                                            </label>
                                        </div>
                                    </div>
                                    {errors.hero_background && (
                                        <div
                                            className="text-danger mt-2"
                                            style={{ fontSize: "14px" }}
                                        >
                                            {errors.hero_background}
                                        </div>
                                    )}
                                </div>
                                <div className="col-lg-5">
                                    <label className="form-label">Preview File</label>
                                    {heroPreview ? (
                                        <div className="preview-card">
                                            <div className="preview-image-wrapper mb-3">
                                                <img
                                                    src={heroPreview}
                                                    alt="Hero Background Preview"
                                                    className="preview-image"
                                                />
                                            </div>
                                            <div className="preview-details">
                                                <p className="text-sm mb-1">
                                                    <strong>Gambar:</strong> {data.hero_background?.name || "hero_background.jpg"}
                                                </p>
                                                <p className="text-sm mb-1">
                                                    <strong>Type:</strong> {data.hero_background?.type || "JPEG File"}
                                                </p>
                                                {data.hero_background && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleCancelPreview('hero_background', setHeroPreview, 'homepage.hero_background')}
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

                        {/* Church Interior Photo Section */}
                        <div className="mb-24 pb-24 border-bottom">
                            <h6 className="fw-semibold mb-2">
                                Foto Interior Gereja
                            </h6>
                            <p className="text-sm text-secondary-light mb-16">
                                Foto interior gereja yang ditampilkan di halaman beranda
                            </p>
                            <div className="row g-3">
                                <div className="col-lg-7">
                                    <label className="form-label">
                                        Gambar Interior Gereja
                                    </label>
                                    <div className="upload-card-wrapper">
                                        <div
                                            className={`upload-card ${errors.church_interior_photo ? "border-danger" : ""}`}
                                        >
                                            <input
                                                id="church_interior_photo_input"
                                                type="file"
                                                className="upload-card-input"
                                                accept="image/jpeg,image/png,image/webp"
                                                onChange={(e) =>
                                                    handleImageChange(
                                                        e,
                                                        "church_interior_photo",
                                                        setChurchPreview,
                                                    )
                                                }
                                            />
                                            <label
                                                htmlFor="church_interior_photo_input"
                                                className="upload-card-label"
                                            >
                                                <i className="ri-upload-cloud-2-line text-primary-600 text-xxl mb-2"></i>
                                                <h6 className="text-md mb-1">
                                                    Klik atau drag file ke sini
                                                </h6>
                                                <p className="text-sm text-secondary-light mb-0">
                                                    Maksimal ukuran 5 MB (PNG, JPEG)
                                                </p>
                                            </label>
                                        </div>
                                    </div>
                                    {errors.church_interior_photo && (
                                        <div
                                            className="text-danger mt-2"
                                            style={{ fontSize: "14px" }}
                                        >
                                            {errors.church_interior_photo}
                                        </div>
                                    )}
                                </div>
                                <div className="col-lg-5">
                                    <label className="form-label">Preview File</label>
                                    {churchPreview ? (
                                        <div className="preview-card">
                                            <div className="preview-image-wrapper mb-3">
                                                <img
                                                    src={churchPreview}
                                                    alt="Church Interior Preview"
                                                    className="preview-image"
                                                />
                                            </div>
                                            <div className="preview-details">
                                                <p className="text-sm mb-1">
                                                    <strong>Gambar:</strong> {data.church_interior_photo?.name || "church_interior.jpg"}
                                                </p>
                                                <p className="text-sm mb-1">
                                                    <strong>Type:</strong> {data.church_interior_photo?.type || "JPEG File"}
                                                </p>
                                                {data.church_interior_photo && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleCancelPreview('church_interior_photo', setChurchPreview, 'homepage.church_interior_photo')}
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

                        {/* Pastor Information Section */}
                        <div className="mb-24 pb-24 border-bottom">
                            <h6 className="fw-semibold mb-2">
                                Informasi Pendeta
                            </h6>
                            <p className="text-sm text-secondary-light mb-16">
                                Foto dan informasi pendeta yang ditampilkan di halaman beranda
                            </p>
                            <div className="row g-3 mb-16">
                                <div className="col-lg-7">
                                    <label className="form-label">
                                        Foto Pendeta
                                    </label>
                                    <div className="upload-card-wrapper">
                                        <div
                                            className={`upload-card ${errors.pastor_photo ? "border-danger" : ""}`}
                                        >
                                            <input
                                                id="pastor_photo_input"
                                                type="file"
                                                className="upload-card-input"
                                                accept="image/jpeg,image/png,image/webp"
                                                onChange={(e) =>
                                                    handleImageChange(
                                                        e,
                                                        "pastor_photo",
                                                        setPastorPreview,
                                                    )
                                                }
                                            />
                                            <label
                                                htmlFor="pastor_photo_input"
                                                className="upload-card-label"
                                            >
                                                <i className="ri-upload-cloud-2-line text-primary-600 text-xxl mb-2"></i>
                                                <h6 className="text-md mb-1">
                                                    Klik atau drag file ke sini
                                                </h6>
                                                <p className="text-sm text-secondary-light mb-0">
                                                    Maksimal ukuran 2 MB (PNG, JPEG)
                                                </p>
                                            </label>
                                        </div>
                                    </div>
                                    {errors.pastor_photo && (
                                        <div
                                            className="text-danger mt-2"
                                            style={{ fontSize: "14px" }}
                                        >
                                            {errors.pastor_photo}
                                        </div>
                                    )}
                                </div>
                                <div className="col-lg-5">
                                    <label className="form-label">Preview File</label>
                                    {pastorPreview ? (
                                        <div className="preview-card">
                                            <div className="preview-image-wrapper mb-3">
                                                <img
                                                    src={pastorPreview}
                                                    alt="Pastor Photo Preview"
                                                    className="preview-image"
                                                />
                                            </div>
                                            <div className="preview-details">
                                                <p className="text-sm mb-1">
                                                    <strong>Gambar:</strong> {data.pastor_photo?.name || "pastor_photo.jpg"}
                                                </p>
                                                <p className="text-sm mb-1">
                                                    <strong>Type:</strong> {data.pastor_photo?.type || "JPEG File"}
                                                </p>
                                                {data.pastor_photo && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleCancelPreview('pastor_photo', setPastorPreview, 'homepage.pastor_photo')}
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
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">
                                        Nama Pendeta{" "}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.pastor_name ? "is-invalid" : ""}`}
                                        placeholder="Contoh: Pdt. John Doe, M.Th"
                                        value={data.pastor_name}
                                        onChange={(e) =>
                                            setData(
                                                "pastor_name",
                                                e.target.value,
                                            )
                                        }
                                        maxLength={100}
                                    />
                                    {errors.pastor_name && (
                                        <div className="invalid-feedback">
                                            {errors.pastor_name}
                                        </div>
                                    )}
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">
                                        Referensi Ayat Alkitab{" "}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.pastor_bible_verse ? "is-invalid" : ""}`}
                                        placeholder="Contoh: Yohanes 3:16"
                                        value={data.pastor_bible_verse}
                                        onChange={(e) =>
                                            setData(
                                                "pastor_bible_verse",
                                                e.target.value,
                                            )
                                        }
                                        maxLength={100}
                                    />
                                    {errors.pastor_bible_verse && (
                                        <div className="invalid-feedback">
                                            {errors.pastor_bible_verse}
                                        </div>
                                    )}
                                </div>

                                <div className="col-12">
                                    <label className="form-label">
                                        Kutipan Pendeta{" "}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <textarea
                                        className={`form-control ${errors.pastor_quote ? "is-invalid" : ""}`}
                                        rows={4}
                                        placeholder="Masukkan kutipan atau pesan dari pendeta"
                                        value={data.pastor_quote}
                                        onChange={(e) =>
                                            setData(
                                                "pastor_quote",
                                                e.target.value,
                                            )
                                        }
                                        maxLength={500}
                                    />
                                    <small className="text-muted">
                                        {data.pastor_quote.length}/500 karakter
                                    </small>
                                    {errors.pastor_quote && (
                                        <div className="invalid-feedback d-block">
                                            {errors.pastor_quote}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        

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

            <style>{`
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
