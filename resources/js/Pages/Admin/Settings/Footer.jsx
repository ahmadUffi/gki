import { Head, Link, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { useEffect } from "react";
import toast from "react-hot-toast";

export default function FooterSettings({ settings }) {
    const { flash } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        youtube_url: settings?.["footer.youtube_url"] || "",
        instagram_url: settings?.["footer.instagram_url"] || "",
        facebook_url: settings?.["footer.facebook_url"] || "",
        phone_number: settings?.["footer.phone_number"] || "",
        email: settings?.["footer.email"] || "",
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

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.settings.footer.update"));
    };

    return (
        <AdminLayout>
            <Head title="Footer Settings - Admin GKI" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Footer Settings</h6>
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
                    <li className="fw-medium">Footer Settings</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">
                        Footer Settings
                    </h5>
                    <p className="text-sm text-secondary-light mb-0 mt-1">
                        Kelola informasi footer yang ditampilkan di semua
                        halaman website
                    </p>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        {/* Social Media Section */}
                        <div className="mb-24 pb-24 border-bottom">
                            <h6 className="fw-semibold mb-2">
                                Media Sosial
                            </h6>
                            <p className="text-sm text-secondary-light mb-16">
                                Tautan media sosial yang akan ditampilkan di footer semua halaman
                            </p>
                            <div className="row g-3">
                                <div className="col-md-4">
                                    <label className="form-label">
                                        URL YouTube
                                    </label>
                                    <input
                                        type="url"
                                        className={`form-control ${errors.youtube_url ? "is-invalid" : ""}`}
                                        placeholder="https://youtube.com/@channel"
                                        value={data.youtube_url}
                                        onChange={(e) =>
                                            setData(
                                                "youtube_url",
                                                e.target.value,
                                            )
                                        }
                                        maxLength={255}
                                    />
                                    {errors.youtube_url && (
                                        <div className="invalid-feedback">
                                            {errors.youtube_url}
                                        </div>
                                    )}
                                    <small className="text-muted">
                                        Contoh:
                                        https://www.youtube.com/@gkimartadireja
                                    </small>
                                </div>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        URL Instagram
                                    </label>
                                    <input
                                        type="url"
                                        className={`form-control ${errors.instagram_url ? "is-invalid" : ""}`}
                                        placeholder="https://instagram.com/username"
                                        value={data.instagram_url}
                                        onChange={(e) =>
                                            setData(
                                                "instagram_url",
                                                e.target.value,
                                            )
                                        }
                                        maxLength={255}
                                    />
                                    {errors.instagram_url && (
                                        <div className="invalid-feedback">
                                            {errors.instagram_url}
                                        </div>
                                    )}
                                    <small className="text-muted">
                                        Contoh:
                                        https://instagram.com/gkimartadireja
                                    </small>
                                </div>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        URL Facebook
                                    </label>
                                    <input
                                        type="url"
                                        className={`form-control ${errors.facebook_url ? "is-invalid" : ""}`}
                                        placeholder="https://facebook.com/page"
                                        value={data.facebook_url}
                                        onChange={(e) =>
                                            setData(
                                                "facebook_url",
                                                e.target.value,
                                            )
                                        }
                                        maxLength={255}
                                    />
                                    {errors.facebook_url && (
                                        <div className="invalid-feedback">
                                            {errors.facebook_url}
                                        </div>
                                    )}
                                    <small className="text-muted">
                                        Contoh:
                                        https://facebook.com/gkimartadireja
                                    </small>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information Section */}
                        <div className="mb-24">
                            <h6 className="fw-semibold mb-2">
                                Informasi Kontak
                            </h6>
                            <p className="text-sm text-secondary-light mb-16">
                                Informasi kontak yang akan ditampilkan di footer semua halaman
                            </p>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">
                                        Nomor Telepon
                                    </label>
                                    <input
                                        type="tel"
                                        className={`form-control ${errors.phone_number ? "is-invalid" : ""}`}
                                        placeholder="Contoh: (0281) 1234567"
                                        value={data.phone_number}
                                        onChange={(e) =>
                                            setData(
                                                "phone_number",
                                                e.target.value,
                                            )
                                        }
                                        maxLength={20}
                                    />
                                    {errors.phone_number && (
                                        <div className="invalid-feedback">
                                            {errors.phone_number}
                                        </div>
                                    )}
                                    <small className="text-muted">
                                        Nomor telepon gereja yang dapat
                                        dihubungi
                                    </small>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">
                                        Alamat Email
                                    </label>
                                    <input
                                        type="email"
                                        className={`form-control ${errors.email ? "is-invalid" : ""}`}
                                        placeholder="Contoh: info@gkimartadireja.org"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                        maxLength={255}
                                    />
                                    {errors.email && (
                                        <div className="invalid-feedback">
                                            {errors.email}
                                        </div>
                                    )}
                                    <small className="text-muted">
                                        Email resmi gereja untuk komunikasi
                                    </small>
                                </div>
                            </div>
                        </div>

                        {/* Info Box */}
                        <div className="alert alert-info d-flex align-items-start gap-2 mb-24">
                            <div>
                                <strong>Catatan Penting:</strong>
                                <p className="mb-0 mt-1">
                                    Pengaturan footer ini akan diterapkan ke
                                    semua halaman website termasuk Beranda, Visi
                                    & Misi, Sejarah, Warta, Agenda, Katekisasi,
                                    Atestasi, dan halaman lainnya. Pastikan
                                    informasi yang Anda masukkan sudah benar dan
                                    up-to-date.
                                </p>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="d-flex justify-content-end gap-3">
                            <Link
                                href={route("admin.dashboard")}
                                className="btn btn-outline-secondary"
                            >
                                Kembali
                            </Link>
                            <button
                                type="submit"
                                className="btn btn-primary"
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
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
