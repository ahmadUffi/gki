import { Head, Link, useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import toast from "react-hot-toast";

const DEFAULT_KATEKISASI_STEPS = [
    { number: "01", icon: "ri-user-add-line", title: "Daftar", description: "Klik tombol 'Ajukan Sekarang' di halaman ini, lalu isi formulir pendaftaran katekisasi." },
    { number: "02", icon: "ri-shield-check-line", title: "Verifikasi Admin", description: "Pengajuan Anda ditinjau oleh admin gereja. Anda akan dihubungi via WhatsApp untuk konfirmasi jadwal." },
    { number: "03", icon: "ri-book-open-line", title: "Ikuti Kelas", description: "Hadiri kelas katekisasi sesuai jadwal yang telah ditentukan bersama pembimbing rohani." },
    { number: "04", icon: "ri-award-line", title: "Pengakuan Sidi", description: "Setelah menyelesaikan seluruh kelas, Anda mengikuti ibadah pengakuan sidi secara resmi." }
];

const DEFAULT_ATESTASI_STEPS = [
    { number: "01", icon: "ri-file-add-line", title: "Ajukan", description: "Klik tombol 'Ajukan Sekarang' di halaman ini, lalu isi formulir pengajuan surat atestasi." },
    { number: "02", icon: "ri-shield-check-line", title: "Verifikasi", description: "Admin gereja memverifikasi data dan kelengkapan dokumen Anda." },
    { number: "03", icon: "ri-quill-pen-line", title: "Proses Surat", description: "Surat atestasi diproses dan ditandatangani oleh Pendeta dan Ketua Majelis." },
    { number: "04", icon: "ri-download-2-line", title: "Terima Surat", description: "Surat siap diunduh atau diambil langsung di sekretariat gereja." }
];

export default function AppearanceSettings({ settings }) {
    const { data, setData, post, processing, errors } = useForm({
        font_family: settings?.["appearance.font_family"] || "Inter",
        site_name: settings?.["appearance.site_name"] || "GKI Martadireja",
        home_title: settings?.["appearance.home_title"] || "Selamat Datang di GKI Martadireja",
        home_subtitle: settings?.["appearance.home_subtitle"] || "Gereja yang inklusif dan menjadi berkat bagi sesama",
        persembahan_title: settings?.["appearance.persembahan_title"] || "Persembahan dan Bejana Kasih",
        persembahan_hero_subtitle: settings?.["appearance.persembahan_hero_subtitle"] || "Berbagi berkat untuk melanjutkan pelayanan dan misi gereja dalam memberkati sesama",
        persembahan_content_title: settings?.["appearance.persembahan_content_title"] || "Berbagi Berkat untuk Pelayanan",
        persembahan_content_subtitle: settings?.["appearance.persembahan_content_subtitle"] || "Setiap persembahan Anda adalah bagian dari pelayanan gereja untuk memuliakan Tuhan dan memberkati sesama. Terima kasih atas dukungan dan kepercayaan Anda.",
        katekisasi_steps: settings?.["appearance.katekisasi_steps"] || JSON.stringify(DEFAULT_KATEKISASI_STEPS),
        atestasi_steps: settings?.["appearance.atestasi_steps"] || JSON.stringify(DEFAULT_ATESTASI_STEPS),
        katekisasi_title: settings?.["appearance.katekisasi_title"] || "Katekisasi (Sidi)",
        katekisasi_subtitle: settings?.["appearance.katekisasi_subtitle"] || "Pendaftaran kelas bina iman menuju pengakuan sidi",
        atestasi_title: settings?.["appearance.atestasi_title"] || "Surat Atestasi",
        atestasi_subtitle: settings?.["appearance.atestasi_subtitle"] || "Pengajuan surat pindah/masuk keanggotaan jemaat",
        
        // Halaman Profil & Publik Lainnya
        visi_misi_badge: settings?.["appearance.visi_misi_badge"] || "Profil Gereja",
        visi_misi_title: settings?.["appearance.visi_misi_title"] || "Visi & Misi",
        visi_misi_subtitle: settings?.["appearance.visi_misi_subtitle"] || "GKI Martadireja",
        visi_misi_description: settings?.["appearance.visi_misi_description"] || "Arah dan tujuan pelayanan kami untuk memuliakan Tuhan...",
        visi_misi_section_badge: settings?.["appearance.visi_misi_section_badge"] || "Tujuan Kami",
        visi_misi_section_title: settings?.["appearance.visi_misi_section_title"] || "Visi & Misi",
        
        sejarah_badge: settings?.["appearance.sejarah_badge"] || "Profil Gereja",
        sejarah_title: settings?.["appearance.sejarah_title"] || "Sejarah Gereja",
        sejarah_subtitle: settings?.["appearance.sejarah_subtitle"] || "GKI Martadireja",
        sejarah_description: settings?.["appearance.sejarah_description"] || "Menelusuri kembali jejak langkah penyertaan Tuhan...",
        
        struktur_badge: settings?.["appearance.struktur_badge"] || "Organisasi Gereja",
        struktur_title: settings?.["appearance.struktur_title"] || "Struktur Organisasi",
        struktur_subtitle: settings?.["appearance.struktur_subtitle"] || "GKI Martadireja",
        struktur_description: settings?.["appearance.struktur_description"] || "Mengenal lebih dekat para gembala dan pemimpin jemaat...",
        struktur_section_badge: settings?.["appearance.struktur_section_badge"] || "Tim Pelayan Kami",
        struktur_section_title: settings?.["appearance.struktur_section_title"] || "Para Gembala & Pemimpin",
        struktur_section_description: settings?.["appearance.struktur_section_description"] || "Berkenalan dengan para pendeta dan penatua yang melayani dengan dedikasi penuh di GKI Martadireja",
        
        warta_badge: settings?.["appearance.warta_badge"] || "Warta Gereja",
        warta_title: settings?.["appearance.warta_title"] || "Warta Jemaat",
        warta_subtitle: settings?.["appearance.warta_subtitle"] || "GKI Martadireja",
        warta_description: settings?.["appearance.warta_description"] || "Informasi seputar kegiatan dan pelayanan jemaat seminggu ke depan.",
        
        agenda_badge: settings?.["appearance.agenda_badge"] || "Agenda Gereja",
        agenda_title: settings?.["appearance.agenda_title"] || "Agenda Kegiatan",
        agenda_subtitle: settings?.["appearance.agenda_subtitle"] || "GKI Martadireja",
        agenda_description: settings?.["appearance.agenda_description"] || "Daftar rencana kegiatan dan acara gereja yang akan datang.",
    });

    // Parse steps for UI
    const parseSteps = (jsonString, defaultSteps) => {
        try {
            const parsed = jsonString ? JSON.parse(jsonString) : defaultSteps;
            return Array.isArray(parsed) ? parsed : defaultSteps;
        } catch (e) {
            return defaultSteps;
        }
    };

    const showAppearanceToast = (type, title, details) => {
        const content = (
            <div>
                <div className="fw-semibold mb-1">{title}</div>
                {details && (
                    <div className="text-sm opacity-75 whitespace-pre-line">
                        {details}
                    </div>
                )}
            </div>
        );

        const options = {
            duration: type === "success" ? 4500 : 7000,
        };

        if (type === "success") {
            toast.success(content, options);
            return;
        }

        toast.error(content, options);
    };

    const formatErrors = (validationErrors) => {
        return Object.entries(validationErrors)
            .map(([field, message]) => {
                const detail = Array.isArray(message)
                    ? message.join(", ")
                    : message;
                return `${field}: ${detail}`;
            })
            .join("\n");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.settings.appearance.update"), {
            preserveScroll: true,
            onSuccess: (page) => {
                const pageFlash = page.props.flash || {};

                if (pageFlash.error) {
                    showAppearanceToast(
                        "error",
                        pageFlash.error,
                        pageFlash.error_detail || "Perubahan belum tersimpan.",
                    );
                    return;
                }

                showAppearanceToast(
                    "success",
                    pageFlash.success || "Pengaturan tampilan berhasil diperbarui",
                    `Font aktif: ${data.font_family}\nTotal pengaturan dikirim: ${Object.keys(data).length}`,
                );
            },
            onError: (validationErrors) => {
                showAppearanceToast(
                    "error",
                    "Gagal menyimpan pengaturan tampilan",
                    formatErrors(validationErrors),
                );
            },
        });
    };

    const fonts = [
        "Inter",
        "Roboto",
        "Outfit",
        "Playfair Display",
        "Merriweather",
    ];

    return (
        <AdminLayout>
            <Head title="Appearance Settings - Admin GKI" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Appearance Settings</h6>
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
                    <li className="fw-medium">Appearance Settings</li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">Pengaturan Tampilan & Konten Dinamis</h5>
                    <p className="text-sm text-secondary-light mb-0 mt-1">
                        Kelola font dan judul halaman secara dinamis
                    </p>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        {/* Font Settings */}
                        <div className="mb-24 pb-24 border-bottom">
                            <h6 className="fw-semibold mb-16 text-primary-600">Font & Branding</h6>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">Font Family Utama</label>
                                    <select
                                        className={`form-select ${errors.font_family ? "is-invalid" : ""}`}
                                        value={data.font_family}
                                        onChange={(e) => setData("font_family", e.target.value)}
                                    >
                                        {fonts.map((font) => (
                                            <option key={font} value={font}>
                                                {font}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.font_family && <div className="invalid-feedback">{errors.font_family}</div>}
                                    <small className="text-muted">Pilih font yang akan digunakan di seluruh website</small>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Nama Gereja / Website</label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.site_name ? "is-invalid" : ""}`}
                                        value={data.site_name}
                                        onChange={(e) => setData("site_name", e.target.value)}
                                    />
                                    {errors.site_name && <div className="invalid-feedback">{errors.site_name}</div>}
                                </div>
                            </div>
                        </div>

                        {/* Page Headers Section */}
                        <div className="mb-24">
                            <h6 className="fw-semibold mb-16 text-primary-600">Judul & Deskripsi Halaman</h6>
                            
                            {/* Home Header */}
                            <div className="p-24 rounded-3 bg-light border mb-24">
                                <h6 className="text-md fw-bold mb-16 border-bottom pb-12">Halaman Beranda (Hero)</h6>
                                <div className="row g-3">
                                    <div className="col-12">
                                        <label className="form-label fw-bold text-xs uppercase text-secondary">Judul Beranda</label>
                                        <input
                                            type="text"
                                            className={`form-control ${errors.home_title ? "is-invalid" : ""}`}
                                            value={data.home_title}
                                            onChange={(e) => setData("home_title", e.target.value)}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-bold text-xs uppercase text-secondary">Sub-judul Beranda</label>
                                        <textarea
                                            className={`form-control ${errors.home_subtitle ? "is-invalid" : ""}`}
                                            rows="4"
                                            value={data.home_subtitle}
                                            onChange={(e) => setData("home_subtitle", e.target.value)}
                                        ></textarea>
                                    </div>
                                </div>
                            </div>

                            {/* Persembahan & Informasi Header */}
                            <div className="row g-4 mb-24">
                                {/* Halaman Persembahan */}
                                <div className="col-12">
                                    <div className="p-24 rounded-3 bg-light border">
                                        <div className="d-flex align-items-center gap-2 mb-16 pb-12 border-bottom">
                                            <i className="ri-heart-line text-primary-600 text-xl"></i>
                                            <h6 className="text-md fw-bold mb-0">Pengaturan Halaman Persembahan</h6>
                                        </div>

                                        <div className="row g-3 mb-20">
                                            <div className="col-md-6">
                                                <label className="form-label fw-bold text-xs uppercase text-secondary">1. Judul Utama (Hero)</label>
                                                <input
                                                    type="text"
                                                    className={`form-control ${errors.persembahan_title ? "is-invalid" : ""}`}
                                                    value={data.persembahan_title}
                                                    onChange={(e) => setData("persembahan_title", e.target.value)}
                                                    placeholder="Persembahan dan Bejana Kasih"
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-bold text-xs uppercase text-secondary">2. Subjudul Hero</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={data.persembahan_hero_subtitle}
                                                    onChange={(e) => setData("persembahan_hero_subtitle", e.target.value)}
                                                    placeholder="Berbagi berkat untuk melanjutkan pelayanan..."
                                                />
                                            </div>
                                        </div>

                                        <div className="bg-white p-16 rounded border">
                                            <div className="row g-3 mb-16">
                                                <div className="col-12">
                                                    <label className="form-label fw-bold text-xs uppercase text-secondary">3. Judul Konten (Bawah)</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={data.persembahan_content_title}
                                                        onChange={(e) => setData("persembahan_content_title", e.target.value)}
                                                        placeholder="Berbagi Berkat untuk Pelayanan"
                                                    />
                                                </div>
                                                <div className="col-12">
                                                    <label className="form-label fw-bold text-xs uppercase text-secondary">4. Deskripsi Konten</label>
                                                    <textarea
                                                        className="form-control"
                                                        rows="5"
                                                        value={data.persembahan_content_subtitle}
                                                        onChange={(e) => setData("persembahan_content_subtitle", e.target.value)}
                                                        placeholder="Setiap persembahan Anda adalah bagian dari pelayanan..."
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Halaman Informasi */}
                                <div className="col-12">
                                    <div className="p-24 rounded-3 bg-light border">
                                        <div className="d-flex align-items-center gap-2 mb-16 pb-12 border-bottom">
                                            <i className="ri-information-line text-primary-600 text-xl"></i>
                                            <h6 className="text-md fw-bold mb-0">Pengaturan Halaman Informasi</h6>
                                        </div>

                                        <div className="row g-4">
                                            <div className="col-md-6">
                                                <div className="bg-white p-16 rounded border h-100">
                                                    <p className="text-xs fw-bold text-primary mb-12 uppercase">KATEKISASI</p>
                                                    <div className="mb-12">
                                                        <label className="form-label fw-bold text-xs uppercase text-secondary">Judul</label>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            value={data.katekisasi_title}
                                                            onChange={(e) => setData("katekisasi_title", e.target.value)}
                                                        />
                                                    </div>
                                                    <div className="mb-0">
                                                        <label className="form-label fw-bold text-xs uppercase text-secondary">Sub-judul</label>
                                                        <textarea
                                                            className="form-control"
                                                            rows="4"
                                                            value={data.katekisasi_subtitle}
                                                            onChange={(e) => setData("katekisasi_subtitle", e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="bg-white p-16 rounded border h-100">
                                                    <p className="text-xs fw-bold text-success mb-12 uppercase">ATESTASI</p>
                                                    <div className="mb-12">
                                                        <label className="form-label fw-bold text-xs uppercase text-secondary">Judul</label>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            value={data.atestasi_title}
                                                            onChange={(e) => setData("atestasi_title", e.target.value)}
                                                        />
                                                    </div>
                                                    <div className="mb-0">
                                                        <label className="form-label fw-bold text-xs uppercase text-secondary">Sub-judul</label>
                                                        <textarea
                                                            className="form-control"
                                                            rows="4"
                                                            value={data.atestasi_subtitle}
                                                            onChange={(e) => setData("atestasi_subtitle", e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Halaman Publik Lainnya */}
                            <div className="row g-4 mb-24">
                                {/* Visi & Misi */}
                                <div className="col-12">
                                    <div className="p-24 rounded-3 bg-light border">
                                        <h6 className="text-md fw-bold mb-16 border-bottom pb-12">Halaman Visi & Misi</h6>
                                        <div className="row g-3 mb-16">
                                            <div className="col-md-4">
                                                <label className="form-label text-xs fw-bold uppercase">Badge (Atas)</label>
                                                <input type="text" className="form-control" value={data.visi_misi_badge} onChange={(e) => setData("visi_misi_badge", e.target.value)} placeholder="Profil Gereja" />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label text-xs fw-bold uppercase">Judul Utama</label>
                                                <input type="text" className="form-control" value={data.visi_misi_title} onChange={(e) => setData("visi_misi_title", e.target.value)} placeholder="Visi & Misi" />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label text-xs fw-bold uppercase">Subjudul</label>
                                                <input type="text" className="form-control" value={data.visi_misi_subtitle} onChange={(e) => setData("visi_misi_subtitle", e.target.value)} placeholder="GKI Martadireja" />
                                            </div>
                                        </div>
                                        <div className="mb-20">
                                            <label className="form-label text-xs fw-bold uppercase">Deskripsi Hero (Teks Panjang)</label>
                                            <textarea className="form-control" rows="4" value={data.visi_misi_description} onChange={(e) => setData("visi_misi_description", e.target.value)} placeholder="Arah dan tujuan pelayanan kami..." />
                                        </div>
                                        
                                        <div className="bg-white p-16 rounded border">
                                            <p className="text-xs fw-bold text-muted mb-12 uppercase">Bagian Konten (Body)</p>
                                            <div className="row g-3">
                                                <div className="col-md-6">
                                                    <label className="form-label text-xs fw-bold">Badge Konten</label>
                                                    <input type="text" className="form-control" value={data.visi_misi_section_badge} onChange={(e) => setData("visi_misi_section_badge", e.target.value)} placeholder="Tujuan Kami" />
                                                </div>
                                                <div className="col-md-6">
                                                    <label className="form-label text-xs fw-bold">Judul Konten</label>
                                                    <input type="text" className="form-control" value={data.visi_misi_section_title} onChange={(e) => setData("visi_misi_section_title", e.target.value)} placeholder="Visi & Misi" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Sejarah */}
                                <div className="col-12">
                                    <div className="p-24 rounded-3 bg-light border">
                                        <h6 className="text-md fw-bold mb-16 border-bottom pb-12">Halaman Sejarah</h6>
                                        <div className="row g-3 mb-16">
                                            <div className="col-md-4">
                                                <label className="form-label text-xs fw-bold uppercase">Badge</label>
                                                <input type="text" className="form-control" value={data.sejarah_badge} onChange={(e) => setData("sejarah_badge", e.target.value)} placeholder="Profil Gereja" />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label text-xs fw-bold uppercase">Judul Utama</label>
                                                <input type="text" className="form-control" value={data.sejarah_title} onChange={(e) => setData("sejarah_title", e.target.value)} placeholder="Sejarah Gereja" />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label text-xs fw-bold uppercase">Subjudul</label>
                                                <input type="text" className="form-control" value={data.sejarah_subtitle} onChange={(e) => setData("sejarah_subtitle", e.target.value)} placeholder="GKI Martadireja" />
                                            </div>
                                        </div>
                                        <div className="mb-0">
                                            <label className="form-label text-xs fw-bold uppercase">Deskripsi Hero</label>
                                            <textarea className="form-control" rows="4" value={data.sejarah_description} onChange={(e) => setData("sejarah_description", e.target.value)} placeholder="Menelusuri kembali jejak langkah..." />
                                        </div>
                                    </div>
                                </div>

                                {/* Struktur Organisasi */}
                                <div className="col-12">
                                    <div className="p-24 rounded-3 bg-light border">
                                        <h6 className="text-md fw-bold mb-16 border-bottom pb-12">Halaman Struktur Organisasi</h6>
                                        <div className="row g-3 mb-16">
                                            <div className="col-md-4">
                                                <label className="form-label text-xs fw-bold uppercase">Badge</label>
                                                <input type="text" className="form-control" value={data.struktur_badge} onChange={(e) => setData("struktur_badge", e.target.value)} placeholder="Organisasi Gereja" />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label text-xs fw-bold uppercase">Judul Utama</label>
                                                <input type="text" className="form-control" value={data.struktur_title} onChange={(e) => setData("struktur_title", e.target.value)} placeholder="Struktur Organisasi" />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label text-xs fw-bold uppercase">Subjudul</label>
                                                <input type="text" className="form-control" value={data.struktur_subtitle} onChange={(e) => setData("struktur_subtitle", e.target.value)} placeholder="GKI Martadireja" />
                                            </div>
                                        </div>
                                        <div className="mb-20">
                                            <label className="form-label text-xs fw-bold uppercase">Deskripsi Hero</label>
                                            <textarea className="form-control" rows="4" value={data.struktur_description} onChange={(e) => setData("struktur_description", e.target.value)} placeholder="Mengenal lebih dekat para gembala..." />
                                        </div>
                                        
                                        <div className="bg-white p-16 rounded border">
                                            <p className="text-xs fw-bold text-muted mb-12 uppercase">Bagian Konten (Body)</p>
                                            <div className="row g-3 mb-16">
                                                <div className="col-md-6">
                                                    <label className="form-label text-xs fw-bold">Badge Konten</label>
                                                    <input type="text" className="form-control" value={data.struktur_section_badge} onChange={(e) => setData("struktur_section_badge", e.target.value)} placeholder="Tim Pelayan Kami" />
                                                </div>
                                                <div className="col-md-6">
                                                    <label className="form-label text-xs fw-bold">Judul Konten</label>
                                                    <input type="text" className="form-control" value={data.struktur_section_title} onChange={(e) => setData("struktur_section_title", e.target.value)} placeholder="Para Gembala & Pemimpin" />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="form-label text-xs fw-bold">Deskripsi Konten</label>
                                                <textarea className="form-control" rows="5" value={data.struktur_section_description} onChange={(e) => setData("struktur_section_description", e.target.value)} placeholder="Berkenalan dengan para pendeta..." />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Warta & Agenda */}
                                <div className="col-12">
                                    <div className="p-24 rounded-3 bg-light border">
                                        <h6 className="text-md fw-bold mb-16 border-bottom pb-12">Halaman Warta & Agenda</h6>
                                        <div className="row g-4">
                                            {/* Warta Section */}
                                            <div className="col-12 bg-white p-20 rounded border">
                                                <div className="d-flex align-items-center gap-2 mb-16">
                                                    <div className="bg-primary-100 p-8 rounded">
                                                        <i className="ri-newspaper-line text-primary-600"></i>
                                                    </div>
                                                    <p className="text-md fw-bold text-primary-600 mb-0 uppercase">Pengaturan Warta</p>
                                                </div>
                                                <div className="row g-3 mb-16">
                                                    <div className="col-md-4">
                                                        <label className="form-label text-xs fw-bold uppercase">Badge</label>
                                                        <input type="text" className="form-control" value={data.warta_badge} onChange={(e) => setData("warta_badge", e.target.value)} placeholder="Warta Gereja" />
                                                    </div>
                                                    <div className="col-md-4">
                                                        <label className="form-label text-xs fw-bold uppercase">Judul</label>
                                                        <input type="text" className="form-control" value={data.warta_title} onChange={(e) => setData("warta_title", e.target.value)} />
                                                    </div>
                                                    <div className="col-md-4">
                                                        <label className="form-label text-xs fw-bold uppercase">Subjudul</label>
                                                        <input type="text" className="form-control" value={data.warta_subtitle} onChange={(e) => setData("warta_subtitle", e.target.value)} placeholder="GKI Martadireja" />
                                                    </div>
                                                </div>
                                                <div className="mb-0">
                                                    <label className="form-label text-xs fw-bold uppercase">Deskripsi Warta</label>
                                                    <textarea className="form-control" rows="6" value={data.warta_description} onChange={(e) => setData("warta_description", e.target.value)} />
                                                </div>
                                            </div>

                                            {/* Agenda Section */}
                                            <div className="col-12 bg-white p-20 rounded border">
                                                <div className="d-flex align-items-center gap-2 mb-16">
                                                    <div className="bg-amber-100 p-8 rounded">
                                                        <i className="ri-calendar-event-line text-amber-600"></i>
                                                    </div>
                                                    <p className="text-md fw-bold text-amber-600 mb-0 uppercase">Pengaturan Agenda</p>
                                                </div>
                                                <div className="row g-3 mb-16">
                                                    <div className="col-md-4">
                                                        <label className="form-label text-xs fw-bold uppercase">Badge</label>
                                                        <input type="text" className="form-control" value={data.agenda_badge} onChange={(e) => setData("agenda_badge", e.target.value)} placeholder="Agenda Gereja" />
                                                    </div>
                                                    <div className="col-md-4">
                                                        <label className="form-label text-xs fw-bold uppercase">Judul</label>
                                                        <input type="text" className="form-control" value={data.agenda_title} onChange={(e) => setData("agenda_title", e.target.value)} />
                                                    </div>
                                                    <div className="col-md-4">
                                                        <label className="form-label text-xs fw-bold uppercase">Subjudul</label>
                                                        <input type="text" className="form-control" value={data.agenda_subtitle} onChange={(e) => setData("agenda_subtitle", e.target.value)} placeholder="GKI Martadireja" />
                                                    </div>
                                                </div>
                                                <div className="mb-0">
                                                    <label className="form-label text-xs fw-bold uppercase">Deskripsi Agenda</label>
                                                    <textarea className="form-control" rows="6" value={data.agenda_description} onChange={(e) => setData("agenda_description", e.target.value)} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                             {/* Alur Pelayanan */}
                            <h6 className="fw-semibold mb-16 text-primary-600 mt-32">Alur Pelayanan (Layanan)</h6>
                            <div className="row g-4">
                                {/* Katekisasi Steps Editor */}
                                <div className="col-12">
                                    <div className="p-24 rounded-3 border bg-light h-100">
                                        <div className="d-flex align-items-center gap-2 mb-16 pb-12 border-bottom">
                                            <i className="ri-book-open-line text-primary-600 text-xl"></i>
                                            <h6 className="text-md fw-bold mb-0">Langkah Pendaftaran Katekisasi</h6>
                                        </div>
                                        
                                        <div className="row g-4">
                                            {(() => {
                                                const steps = parseSteps(data.katekisasi_steps, DEFAULT_KATEKISASI_STEPS);
                                                return steps.map((step, idx) => (
                                                    <div key={idx} className="col-md-6">
                                                        <div className="p-16 rounded bg-white border-start border-primary border-4 h-100 shadow-sm">
                                                            <div className="d-flex align-items-center justify-content-between mb-12">
                                                                <span className="badge bg-primary-100 text-primary-600 px-12 py-6">Langkah {step.number}</span>
                                                                <i className={`${step.icon} text-secondary-light text-lg`}></i>
                                                            </div>
                                                            <div className="mb-12">
                                                                <label className="text-xs fw-bold text-secondary-light mb-4 uppercase">Judul Langkah</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    value={step.title}
                                                                    onChange={(e) => {
                                                                        const newSteps = [...steps];
                                                                        newSteps[idx].title = e.target.value;
                                                                        setData("katekisasi_steps", JSON.stringify(newSteps));
                                                                    }}
                                                                />
                                                            </div>
                                                            <div>
                                                                <label className="text-xs fw-bold text-secondary-light mb-4 uppercase">Deskripsi/Instruksi</label>
                                                                <textarea
                                                                    className="form-control"
                                                                    rows="5"
                                                                    value={step.description}
                                                                    onChange={(e) => {
                                                                        const newSteps = [...steps];
                                                                        newSteps[idx].description = e.target.value;
                                                                        setData("katekisasi_steps", JSON.stringify(newSteps));
                                                                    }}
                                                                ></textarea>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ));
                                            })()}
                                        </div>
                                        {errors.katekisasi_steps && <div className="text-danger text-xs mt-1">{errors.katekisasi_steps}</div>}
                                    </div>
                                </div>

                                {/* Atestasi Steps Editor */}
                                <div className="col-12">
                                    <div className="p-24 rounded-3 border bg-light h-100">
                                        <div className="d-flex align-items-center gap-2 mb-16 pb-12 border-bottom">
                                            <i className="ri-file-list-3-line text-success-600 text-xl"></i>
                                            <h6 className="text-md fw-bold mb-0">Langkah Pengajuan Atestasi</h6>
                                        </div>
                                        
                                        <div className="row g-4">
                                            {(() => {
                                                const steps = parseSteps(data.atestasi_steps, DEFAULT_ATESTASI_STEPS);
                                                return steps.map((step, idx) => (
                                                    <div key={idx} className="col-md-6">
                                                        <div className="p-16 rounded bg-white border-start border-success border-4 h-100 shadow-sm">
                                                            <div className="d-flex align-items-center justify-content-between mb-12">
                                                                <span className="badge bg-success-100 text-success-600 px-12 py-6">Langkah {step.number}</span>
                                                                <i className={`${step.icon} text-secondary-light text-lg`}></i>
                                                            </div>
                                                            <div className="mb-12">
                                                                <label className="text-xs fw-bold text-secondary-light mb-4 uppercase">Judul Langkah</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    value={step.title}
                                                                    onChange={(e) => {
                                                                        const newSteps = [...steps];
                                                                        newSteps[idx].title = e.target.value;
                                                                        setData("atestasi_steps", JSON.stringify(newSteps));
                                                                    }}
                                                                />
                                                            </div>
                                                            <div>
                                                                <label className="text-xs fw-bold text-secondary-light mb-4 uppercase">Deskripsi/Instruksi</label>
                                                                <textarea
                                                                    className="form-control"
                                                                    rows="5"
                                                                    value={step.description}
                                                                    onChange={(e) => {
                                                                        const newSteps = [...steps];
                                                                        newSteps[idx].description = e.target.value;
                                                                        setData("atestasi_steps", JSON.stringify(newSteps));
                                                                    }}
                                                                ></textarea>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ));
                                            })()}
                                        </div>
                                        {errors.atestasi_steps && <div className="text-danger text-xs mt-1">{errors.atestasi_steps}</div>}
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Submit Button */}
                        <div className="d-flex justify-content-end gap-3 mt-32">
                            <Link href={route("admin.dashboard")} className="btn btn-outline-secondary">
                                Kembali
                            </Link>
                            <button type="submit" className="btn btn-primary px-32" disabled={processing}>
                                {processing ? "Menyimpan..." : "Simpan Perubahan Tampilan"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
