import { Head, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import ConfirmModal from "@/Components/ui/ConfirmModal";
import { useState } from "react";
import { formatDisplayDate } from "@/utils/dateFormatter";

export default function ProfileVerificationDetail({ profile }) {
    const [showApproveModal, setShowApproveModal] = useState(false);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [rejectionReason, setRejectionReason] = useState("");
    const [rejectionValidation, setRejectionValidation] = useState("");
    const [rejectModalError, setRejectModalError] = useState("");

    const handleApprove = () => {
        router.post(
            route("admin.members.profile-verification.approve", profile.id),
            {},
            {
                onSuccess: () => {
                    setShowApproveModal(false);
                },
            },
        );
    };

    const handleConfirmReject = () => {
        if (!rejectionReason.trim() || !rejectionValidation.trim()) {
            setRejectModalError(
                "Alasan penolakan atau Pesan untuk user belum diisi!",
            );
            return;
        }

        router.post(
            route("admin.members.profile-verification.reject", profile.id),
            {
                rejection_reason: rejectionReason.trim(),
                msg_validation: rejectionValidation.trim(),
            },
            {
                onSuccess: () => {
                    setShowRejectModal(false);
                },
            },
        );
    };

    // Helper to compare data
    const CompareRow = ({
        label,
        currentValue,
        fieldName,
        col = "col-md-6",
        isDate = false,
    }) => {
        const newValue = profile.pending_data
            ? profile.pending_data[fieldName]
            : undefined;
        const isChanged =
            profile.is_pending_revision &&
            newValue !== undefined &&
            newValue !== null &&
            newValue?.toString() !== currentValue?.toString();

        return (
            <div className={`${col} mb-3`}>
                <label className="form-label text-sm mb-1 fw-semibold text-primary-light">
                    {label}
                </label>
                <div
                    className={`p-8 radius-8 border ${isChanged ? "bg-amber-50 border-amber-200" : "bg-base border-neutral-200"}`}
                >
                    <div className="text-secondary-light">
                        {isDate
                            ? formatDisplayDate(currentValue)
                            : currentValue || "-"}
                    </div>
                    {isChanged && (
                        <div className="mt-8 pt-8 border-top border-amber-100 text-xs text-amber-700 fw-bold">
                            <i className="ri-history-line me-1"></i>
                            Perubahan:{" "}
                            <span className="text-amber-900">
                                {isDate
                                    ? formatDisplayDate(newValue)
                                    : newValue || "(Kosong)"}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <AdminLayout>
            <Head title="Review Biodata" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0 text-lg">
                    Review Biodata Anggota
                </h6>
                <div className="d-flex align-items-center gap-2">
                    {profile.is_pending_revision ? (
                        <span className="px-16 py-4 rounded-pill fw-medium text-sm bg-warning-focus text-warning-main">
                            <i className="ri-history-line me-1"></i> Revisi Data
                        </span>
                    ) : profile.profile_approved ? (
                        <span className="px-16 py-4 rounded-pill fw-medium text-sm bg-success-focus text-success-main">
                            <i className="ri-check-line me-1"></i> Terverifikasi
                        </span>
                    ) : profile.rejection_reason ? (
                        <span className="px-16 py-4 rounded-pill fw-medium text-sm bg-danger-focus text-danger-main">
                            <i className="ri-close-line me-1"></i> Perlu
                            Perbaikan
                        </span>
                    ) : (
                        <span className="px-16 py-4 rounded-pill fw-medium text-sm bg-info-focus text-info-main">
                            <i className="ri-time-line me-1"></i> Baru /
                            Menunggu
                        </span>
                    )}
                </div>
            </div>

            <div className="card h-100 p-0 radius-12 overflow-hidden shadow-none border">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3">
                        <div className="w-48-px h-48-px bg-primary-50 text-primary-600 rounded-circle d-flex align-items-center justify-content-center">
                            <i className="ri-user-settings-line text-2xl"></i>
                        </div>
                        <div>
                            <h6 className="text-md fw-semibold mb-0">
                                {profile.user.full_name}
                            </h6>
                            <p className="text-sm text-secondary-light mb-0">
                                {profile.user.email}
                            </p>
                        </div>
                    </div>
                    {/* Tampilkan tombol jika: profile belum approved, ATAU ada revisi pending */}
                    {(!profile.profile_approved ||
                        profile.is_pending_revision) && (
                        <div className="d-flex gap-2">
                            <button
                                type="button"
                                onClick={() => setShowRejectModal(true)}
                                className="btn btn-danger-600 text-sm px-24 py-8 radius-8 d-flex align-items-center gap-2"
                            >
                                <i className="ri-close-circle-line"></i> Tolak
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowApproveModal(true)}
                                className="btn btn-success-600 text-sm px-24 py-8 radius-8 d-flex align-items-center gap-2"
                            >
                                <i className="ri-checkbox-circle-line"></i>{" "}
                                {profile.is_pending_revision
                                    ? "Terima Revisi"
                                    : "Setujui"}
                            </button>
                        </div>
                    )}
                </div>

                <div className="card-body p-24">
                    {profile.is_pending_revision && (
                        <div className="alert alert-warning border-warning-200 bg-warning-50 d-flex align-items-start gap-3 mb-24 px-20 py-16 radius-12">
                            <i className="ri-error-warning-fill text-warning-600 fs-4"></i>
                            <div>
                                <h6 className="text-warning-800 text-md fw-bold mb-1">
                                    Pemberitahuan Revisi Data
                                </h6>
                                <p className="text-warning-700 text-sm mb-0">
                                    Anggota ini telah melakukan perubahan data.
                                    Bagian yang berwarna <b>Kuning</b>{" "}
                                    menunjukkan data baru yang diajukan. Klik
                                    "Terima Revisi" untuk menerapkan perubahan
                                    ini ke database.
                                </p>
                            </div>
                        </div>
                    )}

                    {profile.rejection_reason && !profile.profile_approved && (
                        <div className="alert alert-danger border-danger-200 bg-danger-50 d-flex align-items-start gap-3 mb-24 px-20 py-16 radius-12">
                            <i className="ri-error-warning-fill text-danger-600 fs-4"></i>
                            <div>
                                <h6 className="text-danger-800 text-md fw-bold mb-1">
                                    Status: Menunggu Perbaikan (Ditolak)
                                </h6>
                                <p className="text-danger-700 text-sm mb-2">
                                    <b>Alasan Internal:</b>{" "}
                                    {profile.rejection_reason}
                                </p>
                                <p className="text-danger-700 text-sm mb-0">
                                    <b>Pesan Jemaat:</b>{" "}
                                    {profile.user.msg_validation}
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="row">
                        {/* Section 1: Data Pribadi */}
                        <div className="col-12 mb-24 pt-16 border-top">
                            <h6 className="text-md fw-bold mb-16 text-primary-600 d-flex align-items-center gap-2">
                                <i className="ri-id-card-line"></i> Data Pribadi
                            </h6>
                            <div className="row gy-2 text-sm">
                                <CompareRow
                                    label="Nomor ID"
                                    currentValue={profile.nomor_id}
                                    fieldName="nomor_id"
                                />
                                <CompareRow
                                    label="Nama Alias"
                                    currentValue={profile.nama_alias}
                                    fieldName="nama_alias"
                                />
                                <CompareRow
                                    label="NIK"
                                    currentValue={profile.nik}
                                    fieldName="nik"
                                />
                                <CompareRow
                                    label="Jenis Kelamin"
                                    currentValue={profile.gender}
                                    fieldName="gender"
                                />
                                <CompareRow
                                    label="Tempat Lahir"
                                    currentValue={profile.birth_place}
                                    fieldName="birth_place"
                                    col="col-md-4"
                                />
                                <CompareRow
                                    label="Tanggal Lahir"
                                    currentValue={profile.birth_date}
                                    fieldName="birth_date"
                                    col="col-md-4"
                                    isDate={true}
                                />
                                <CompareRow
                                    label="Jam Lahir"
                                    currentValue={profile.jam_lahir}
                                    fieldName="jam_lahir"
                                    col="col-md-4"
                                />
                                <CompareRow
                                    label="Lokasi Lahir (Kel/Kec)"
                                    currentValue={profile.lokasi_lahir}
                                    fieldName="lokasi_lahir"
                                    col="col-12"
                                />
                                <CompareRow
                                    label="Golongan Darah"
                                    currentValue={profile.golongan_darah}
                                    fieldName="golongan_darah"
                                />
                                <CompareRow
                                    label="Etnis"
                                    currentValue={profile.etnis}
                                    fieldName="etnis"
                                />
                            </div>
                        </div>

                        {/* Section 2: Alamat */}
                        <div className="col-12 mb-24 pt-16 border-top">
                            <h6 className="text-md fw-bold mb-16 text-primary-600 d-flex align-items-center gap-2">
                                <i className="ri-map-pin-line"></i> Alamat &
                                Kontak
                            </h6>
                            <div className="row gy-2 text-sm">
                                <CompareRow
                                    label="Alamat Sesuai KTP"
                                    currentValue={profile.address}
                                    fieldName="address"
                                    col="col-12"
                                />
                                <CompareRow
                                    label="Kode Pos KTP"
                                    currentValue={profile.postal_code}
                                    fieldName="postal_code"
                                    col="col-md-4"
                                />
                                <CompareRow
                                    label="Alamat Domisili"
                                    currentValue={profile.alamat_domisili}
                                    fieldName="alamat_domisili"
                                    col="col-12"
                                />
                                <CompareRow
                                    label="Kode Pos Domisili"
                                    currentValue={profile.kode_pos_domisili}
                                    fieldName="kode_pos_domisili"
                                    col="col-md-6"
                                />
                                <CompareRow
                                    label="Nomor Telp Rumah"
                                    currentValue={profile.no_telp_rumah}
                                    fieldName="no_telp_rumah"
                                    col="col-md-6"
                                />
                            </div>
                        </div>

                        {/* Section 3: Keluarga */}
                        <div className="col-12 mb-24 pt-16 border-top">
                            <h6 className="text-md fw-bold mb-16 text-primary-600 d-flex align-items-center gap-2">
                                <i className="ri-parent-line"></i> Data Keluarga
                            </h6>
                            <div className="row gy-2 text-sm">
                                <CompareRow
                                    label="Status Pernikahan"
                                    currentValue={profile.marital_status}
                                    fieldName="marital_status"
                                />
                                <CompareRow
                                    label="No. ID Pasangan"
                                    currentValue={profile.nomor_id_pasangan}
                                    fieldName="nomor_id_pasangan"
                                />
                                <CompareRow
                                    label="Nama Ayah"
                                    currentValue={profile.father_name}
                                    fieldName="father_name"
                                />
                                <CompareRow
                                    label="Nama Ibu"
                                    currentValue={profile.mother_name}
                                    fieldName="mother_name"
                                />
                            </div>
                        </div>

                        {/* Section 4: Baptis & Sidi */}
                        <div className="col-12 mb-24 pt-16 border-top">
                            <h6 className="text-md fw-bold mb-16 text-primary-600 d-flex align-items-center gap-2">
                                <i className="ri-home-heart-line"></i> Data
                                Sakramen & Gereja
                            </h6>
                            <div className="row gy-2 text-sm">
                                <CompareRow
                                    label="Status Baptis"
                                    currentValue={profile.status_baptis}
                                    fieldName="status_baptis"
                                    col="col-md-6"
                                />
                                <CompareRow
                                    label="No. Induk Baptis"
                                    currentValue={profile.nomor_induk_baptis}
                                    fieldName="nomor_induk_baptis"
                                    col="col-md-6"
                                />
                                <CompareRow
                                    label="Tempat Baptis"
                                    currentValue={profile.baptism_place}
                                    fieldName="baptism_place"
                                    col="col-md-4"
                                />
                                <CompareRow
                                    label="Tanggal Baptis"
                                    currentValue={profile.baptism_date}
                                    fieldName="baptism_date"
                                    col="col-md-4"
                                    isDate={true}
                                />
                                <CompareRow
                                    label="Jam Baptis"
                                    currentValue={profile.jam_baptis}
                                    fieldName="jam_baptis"
                                    col="col-md-4"
                                />
                                <CompareRow
                                    label="Pendeta Baptis"
                                    currentValue={profile.nama_pendeta}
                                    fieldName="nama_pendeta"
                                    col="col-md-12"
                                />

                                <div className="col-12 my-8 border-top border-dashed"></div>

                                <CompareRow
                                    label="No. Induk Sidi"
                                    currentValue={profile.nomor_induk_sidi}
                                    fieldName="nomor_induk_sidi"
                                    col="col-md-6"
                                />
                                <CompareRow
                                    label="Tempat Sidi"
                                    currentValue={profile.sidi_place}
                                    fieldName="sidi_place"
                                    col="col-md-6"
                                />
                                <CompareRow
                                    label="Tanggal Sidi"
                                    currentValue={profile.sidi_date}
                                    fieldName="sidi_date"
                                    col="col-md-6"
                                    isDate={true}
                                />
                                <CompareRow
                                    label="Jam Sidi"
                                    currentValue={profile.jam_sidi}
                                    fieldName="jam_sidi"
                                    col="col-md-6"
                                />

                                <div className="col-12 my-8 border-top border-dashed"></div>

                                <CompareRow
                                    label="No. Induk Gereja"
                                    currentValue={profile.nomor_induk_gereja}
                                    fieldName="nomor_induk_gereja"
                                    col="col-md-6"
                                />
                                <CompareRow
                                    label="Gereja Sebelumnya"
                                    currentValue={profile.previous_church}
                                    fieldName="previous_church"
                                    col="col-md-6"
                                />
                            </div>
                        </div>

                        {/* Section 5: Sosial & Pendidikan */}
                        <div className="col-12 mb-24 pt-16 border-top">
                            <h6 className="text-md fw-bold mb-16 text-primary-600 d-flex align-items-center gap-2">
                                <i className="ri-graduation-cap-line"></i>{" "}
                                Pendidikan & Pekerjaan
                            </h6>
                            <div className="row gy-2 text-sm">
                                <CompareRow
                                    label="Pendidikan Terakhir"
                                    currentValue={profile.education}
                                    fieldName="education"
                                    col="col-md-4"
                                />
                                <CompareRow
                                    label="Jurusan"
                                    currentValue={profile.jurusan}
                                    fieldName="jurusan"
                                    col="col-md-4"
                                />
                                <CompareRow
                                    label="Pekerjaan"
                                    currentValue={profile.occupation}
                                    fieldName="occupation"
                                    col="col-md-4"
                                />
                            </div>
                        </div>

                        {/* Section 6: Data Kematian (Optional highlight if changed) */}
                        {(profile.tanggal_meninggal ||
                            (profile.pending_data &&
                                profile.pending_data.tanggal_meninggal)) && (
                            <div className="col-12 mb-24 pt-16 border-top">
                                <h6 className="text-md fw-bold mb-16 text-primary-600 d-flex align-items-center gap-2">
                                    <i className="ri-ghost-line"></i> Data
                                    Kematian
                                </h6>
                                <div className="row gy-2 text-sm">
                                    <CompareRow
                                        label="Tanggal Meninggal"
                                        currentValue={profile.tanggal_meninggal}
                                        fieldName="tanggal_meninggal"
                                        col="col-md-4"
                                        isDate={true}
                                    />
                                    <CompareRow
                                        label="Jam Meninggal"
                                        currentValue={profile.jam_meninggal}
                                        fieldName="jam_meninggal"
                                        col="col-md-4"
                                    />
                                    <CompareRow
                                        label="Pemakaman"
                                        currentValue={profile.lokasi_pemakaman}
                                        fieldName="lokasi_pemakaman"
                                        col="col-md-4"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="d-flex align-items-center justify-content-between mt-24 pt-24 border-top">
                            <button
                                type="button"
                                onClick={() => window.history.back()}
                                className="btn btn-outline-secondary px-32 py-12 radius-8"
                            >
                                Kembali ke Daftar
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Rejection Modal */}
            {showRejectModal && (
                <>
                    <div
                        className="modal fade show"
                        style={{ display: "block" }}
                        tabIndex="-1"
                    >
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content radius-12 overflow-hidden border-0 shadow-lg">
                                <div className="modal-header bg-danger-600 text-white border-0 py-16">
                                    <h5 className="modal-title text-white">
                                        Tolak Biodata
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close btn-close-white"
                                        onClick={() =>
                                            setShowRejectModal(false)
                                        }
                                    ></button>
                                </div>
                                <div className="modal-body p-24">
                                    {rejectModalError && (
                                        <div
                                            className="alert alert-danger d-flex align-items-center mb-3"
                                            role="alert"
                                        >
                                            <i className="ri-error-warning-line me-2 fs-5"></i>
                                            <div>{rejectModalError}</div>
                                        </div>
                                    )}

                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-uppercase tracking-wider">
                                            Alasan Penolakan (Admin)
                                        </label>
                                        <textarea
                                            className="form-control radius-8"
                                            rows="3"
                                            placeholder="Catatan rahasia admin..."
                                            value={rejectionReason}
                                            onChange={(e) => {
                                                setRejectionReason(
                                                    e.target.value,
                                                );
                                                if (rejectModalError)
                                                    setRejectModalError("");
                                            }}
                                        ></textarea>
                                        <small className="text-muted text-xs">
                                            Hanya bisa dilihat oleh admin
                                            gereja.
                                        </small>
                                    </div>
                                    <div className="mb-0">
                                        <label className="form-label fw-bold small text-uppercase tracking-wider">
                                            Pesan Saran untuk Jemaat
                                        </label>
                                        <textarea
                                            className="form-control radius-8"
                                            rows="4"
                                            placeholder="Contoh: NIK salah, mohon foto ulang KTP..."
                                            value={rejectionValidation}
                                            onChange={(e) => {
                                                setRejectionValidation(
                                                    e.target.value,
                                                );
                                                if (rejectModalError)
                                                    setRejectModalError("");
                                            }}
                                        ></textarea>
                                        <small className="text-muted text-xs">
                                            Pesan ini AKAN dikirim ke jemaat.
                                        </small>
                                    </div>
                                </div>
                                <div className="modal-footer bg-light border-0 py-16">
                                    <button
                                        type="button"
                                        className="btn btn-link text-secondary text-decoration-none fw-semibold"
                                        onClick={() =>
                                            setShowRejectModal(false)
                                        }
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-danger-600 px-32 radius-8"
                                        onClick={handleConfirmReject}
                                    >
                                        Tolak Sekarang
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        className="modal-backdrop fade show"
                        onClick={() => setShowRejectModal(false)}
                    ></div>
                </>
            )}

            {/* Approve Confirmation Modal */}
            <ConfirmModal
                show={showApproveModal}
                onClose={() => setShowApproveModal(false)}
                onConfirm={handleApprove}
                title={
                    profile.is_pending_revision
                        ? "Terima Revisi Data"
                        : "Setujui Biodata"
                }
                message={
                    profile.is_pending_revision
                        ? "Apakah Anda yakin ingin menyetujui perubahan data ini? Data lama akan ditimpa dengan data baru."
                        : "Apakah Anda yakin ingin menyetujui biodata ini? Jemaat akan mendapatkan akses penuh."
                }
                confirmText={
                    profile.is_pending_revision
                        ? "Ya, Terima Revisi"
                        : "Ya, Setujui"
                }
                type="success"
            />
        </AdminLayout>
    );
}
