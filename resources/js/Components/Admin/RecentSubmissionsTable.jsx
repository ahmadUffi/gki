import { useState } from "react";
import { Link } from "@inertiajs/react";

export default function RecentSubmissionsTable({ submissions }) {
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    const handleViewDetail = (submission) => {
        setSelectedSubmission(submission);
        setShowDetailModal(true);
    };

    const closeModal = () => {
        setShowDetailModal(false);
        setSelectedSubmission(null);
    };

    const getDetailLink = (submission) => {
        if (submission.jenis_pengajuan === 'verifikasi_akun') {
            return '/admin/members/account-verification';
        } else if (submission.jenis_pengajuan === 'verifikasi_biodata') {
            return '/admin/members/profile-verification';
        } else if (submission.jenis_pengajuan === 'atestasi') {
            return '/admin/atestasi';
        } else if (submission.jenis_pengajuan === 'katekisasi') {
            return '/admin/katekisasi';
        }
        return '#';
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            pending: {
                text: "Menunggu",
                className: "text-warning-600 bg-warning-100",
            },
            approved: {
                text: "Disetujui",
                className: "text-success-600 bg-success-100",
            },
            rejected: {
                text: "Ditolak",
                className: "text-danger-600 bg-danger-100",
            },
        };

        const config = statusConfig[status] || statusConfig.pending;

        return (
            <span
                className={`badge text-sm fw-semibold ${config.className} px-20 py-9 radius-4`}
            >
                {config.text}
            </span>
        );
    };

    const getJenisBadge = (jenis) => {
        const jenisConfig = {
            atestasi: {
                text: "Atestasi",
                className: "text-primary-600 bg-primary-100",
            },
            katekisasi: {
                text: "Katekisasi",
                className: "text-info-600 bg-info-100",
            },
            verifikasi_akun: {
                text: "Verifikasi Akun",
                className: "text-warning-600 bg-warning-100",
            },
            verifikasi_biodata: {
                text: "Verifikasi Biodata",
                className: "text-success-600 bg-success-100",
            },
        };

        const config = jenisConfig[jenis] || jenisConfig.atestasi;

        return (
            <span
                className={`badge text-sm fw-semibold ${config.className} px-20 py-9 radius-4`}
            >
                {config.text}
            </span>
        );
    };

    return (
        <>
            {/* Detail Modal */}
            {showDetailModal && selectedSubmission && (
                <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered modal-lg">
                        <div className="modal-content">
                            <div className="modal-header bg-primary-50 border-bottom">
                                <div>
                                    <h5 className="modal-title text-primary-600 fw-bold mb-1">
                                        <i className="ri-file-list-3-line me-2"></i>
                                        Detail Pengajuan
                                    </h5>
                                    <p className="text-sm text-secondary-light mb-0">
                                        Informasi lengkap pengajuan
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={closeModal}
                                ></button>
                            </div>
                            <div className="modal-body p-24">
                                {/* Summary Card */}
                                <div className="card bg-gradient-start-1 border-0 mb-20">
                                    <div className="card-body p-20">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="w-60-px h-60-px rounded-circle bg-white d-flex align-items-center justify-center flex-shrink-0">
                                                <img
                                                    src="/assets/images/anonym_icon.png"
                                                    alt={selectedSubmission.nama}
                                                    className="w-100 h-100 object-fit-cover rounded-circle"
                                                />
                                            </div>
                                            <div className="flex-grow-1">
                                                <h6 className="text-white fw-bold mb-1">
                                                    {selectedSubmission.nama}
                                                </h6>
                                                <p className="text-white text-opacity-75 text-sm mb-0">
                                                    ID: {selectedSubmission.id}
                                                </p>
                                            </div>
                                            {getStatusBadge(selectedSubmission.status)}
                                        </div>
                                    </div>
                                </div>

                                {/* Detail Information */}
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <div className="p-16 bg-neutral-50 rounded-8 border border-neutral-200">
                                            <div className="d-flex align-items-start gap-2">
                                                <i className="ri-file-text-line text-primary-600 text-xl"></i>
                                                <div className="flex-grow-1">
                                                    <p className="text-xs text-secondary-light mb-1">
                                                        Jenis Pengajuan
                                                    </p>
                                                    <div>
                                                        {getJenisBadge(selectedSubmission.jenis_pengajuan)}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="p-16 bg-neutral-50 rounded-8 border border-neutral-200">
                                            <div className="d-flex align-items-start gap-2">
                                                <i className="ri-calendar-line text-success-600 text-xl"></i>
                                                <div className="flex-grow-1">
                                                    <p className="text-xs text-secondary-light mb-1">
                                                        Tanggal Pengajuan
                                                    </p>
                                                    <p className="text-sm fw-semibold text-neutral-900 mb-0">
                                                        {selectedSubmission.tanggal_pengajuan}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="p-16 bg-neutral-50 rounded-8 border border-neutral-200">
                                            <div className="d-flex align-items-start gap-2">
                                                <i className="ri-user-line text-info-600 text-xl"></i>
                                                <div className="flex-grow-1">
                                                    <p className="text-xs text-secondary-light mb-1">
                                                        Nama Lengkap
                                                    </p>
                                                    <p className="text-sm fw-semibold text-neutral-900 mb-0">
                                                        {selectedSubmission.nama}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="p-16 bg-neutral-50 rounded-8 border border-neutral-200">
                                            <div className="d-flex align-items-start gap-2">
                                                <i className="ri-information-line text-warning-600 text-xl"></i>
                                                <div className="flex-grow-1">
                                                    <p className="text-xs text-secondary-light mb-1">
                                                        Status Pengajuan
                                                    </p>
                                                    <p className="text-sm fw-semibold text-neutral-900 mb-0">
                                                        {selectedSubmission.status === 'pending' ? 'Menunggu Persetujuan' : 
                                                         selectedSubmission.status === 'approved' ? 'Disetujui' : 'Ditolak'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Info Alert */}
                                <div className="alert alert-info d-flex align-items-start gap-2 mt-20 mb-0">
                                    <i className="ri-lightbulb-line text-xl"></i>
                                    <div>
                                        <p className="text-sm mb-0">
                                            Untuk melihat detail lengkap dan melakukan persetujuan, 
                                            silakan kunjungi halaman khusus pengajuan ini.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer border-top">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={closeModal}
                                >
                                    <i className="ri-close-line me-1"></i>
                                    Tutup
                                </button>
                                <Link
                                    href={getDetailLink(selectedSubmission)}
                                    className="btn btn-primary"
                                >
                                    <i className="ri-external-link-line me-1"></i>
                                    Lihat Detail Lengkap
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Table */}
            <div className="card h-100">
                <div className="card-header">
                    <div className="d-flex align-items-center flex-wrap gap-2 justify-content-between">
                        <h6 className="mb-2 fw-bold text-lg mb-0">
                            Pengajuan Terbaru
                        </h6>
                        <span className="badge bg-warning-100 text-warning-600 px-12 py-6 radius-4 text-sm fw-semibold">
                            <i className="ri-time-line me-1"></i>
                            Menunggu Persetujuan
                        </span>
                    </div>
                </div>
                <div className="card-body p-24">
                    <div className="table-responsive scroll-sm">
                        <table className="table bordered-table mb-0">
                            <thead>
                                <tr>
                                    <th scope="col">ID</th>
                                    <th scope="col">Nama</th>
                                    <th scope="col">Jenis Pengajuan</th>
                                    <th scope="col">Tanggal Pengajuan</th>
                                    <th scope="col">Status</th>
                                    <th scope="col" className="text-center">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {submissions && submissions.length > 0 ? (
                                    submissions.map((submission, index) => (
                                        <tr key={index}>
                                            <td>
                                                <span className="text-sm fw-medium">
                                                    {submission.id}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="w-40-px h-40-px rounded-circle flex-shrink-0 me-12 overflow-hidden">
                                                        <img
                                                            src="/assets/images/anonym_icon.png"
                                                            alt={submission.nama}
                                                            className="w-100 h-100 object-fit-cover"
                                                        />
                                                    </div>
                                                    <span className="text-sm fw-medium">
                                                        {submission.nama}
                                                    </span>
                                                </div>
                                            </td>
                                            <td>
                                                {getJenisBadge(
                                                    submission.jenis_pengajuan,
                                                )}
                                            </td>
                                            <td>
                                                <span className="text-sm">
                                                    {submission.tanggal_pengajuan}
                                                </span>
                                            </td>
                                            <td>
                                                {getStatusBadge(submission.status)}
                                            </td>
                                            <td className="text-center">
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-primary"
                                                    onClick={() => handleViewDetail(submission)}
                                                >
                                                    <i className="ri-eye-line me-1"></i>
                                                    Lihat
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="text-center py-4"
                                        >
                                            <span className="text-secondary-light">
                                                Tidak ada pengajuan atau verifikasi
                                                yang menunggu
                                            </span>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Info Footer */}
                    <div className="mt-20 p-16 bg-neutral-50 rounded-8 border border-neutral-200">
                        <div className="d-flex align-items-start gap-2">
                            <i className="ri-information-line text-primary-600 text-xl mt-2"></i>
                            <div>
                                <p className="text-sm text-secondary-light mb-8">
                                    Data di sini hanya menampilkan{" "}
                                    <strong>dua data terbaru</strong> dari
                                    masing-masing pengajuan yang berstatus{" "}
                                    <strong>menunggu persetujuan</strong>.
                                </p>
                                <p className="text-sm text-secondary-light mb-0">
                                    Untuk selengkapnya, lihat di menu:{" "}
                                    <a
                                        href="/admin/members/account-verification"
                                        className="text-primary-600 hover-text-primary fw-semibold text-decoration-none"
                                    >
                                        Verifikasi Akun
                                    </a>
                                    ,{" "}
                                    <a
                                        href="/admin/members/profile-verification"
                                        className="text-primary-600 hover-text-primary fw-semibold text-decoration-none"
                                    >
                                        Verifikasi Biodata
                                    </a>
                                    ,{" "}
                                    <a
                                        href="/admin/atestasi"
                                        className="text-primary-600 hover-text-primary fw-semibold text-decoration-none"
                                    >
                                        Atestasi
                                    </a>
                                    , dan{" "}
                                    <a
                                        href="/admin/katekisasi"
                                        className="text-primary-600 hover-text-primary fw-semibold text-decoration-none"
                                    >
                                        Katekisasi
                                    </a>
                                    .
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );

}
