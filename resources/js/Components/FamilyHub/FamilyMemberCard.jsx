import { useState } from "react";
import { router } from "@inertiajs/react";
import ProfileWizard from "@/Components/Admin/ProfileWizard";

const STATUS_CONFIG = {
    menunggu: {
        label: "Menunggu Verifikasi",
        bg: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-200",
        icon: "ri-time-line",
    },
    disetujui: {
        label: "Disetujui",
        bg: "bg-emerald-50",
        text: "text-emerald-700",
        border: "border-emerald-200",
        icon: "ri-checkbox-circle-line",
    },
    ditolak: {
        label: "Ditolak",
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
        icon: "ri-close-circle-line",
    },
};

export default function FamilyMemberCard({ entry, idx }) {
    const [expanded, setExpanded] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const status = entry.status ?? "menunggu";
    const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.menunggu;

    // Nama: dari profile_data (import DB) atau dari entry.nama (manual)
    const displayName =
        entry.profile_data?.user?.full_name ?? entry.nama ?? "Anggota";
    const initials = displayName.substring(0, 2).toUpperCase();

    // Accordion hanya bisa diklik saat disetujui
    const canExpand = status === "disetujui";

    const handleAccordionToggle = () => {
        if (!canExpand) return;
        setExpanded(!expanded);
    };

    const confirmDelete = () => {
        setDeleting(true);
        setShowDeleteModal(false);
        router.delete(route("member.family.destroy", idx), {
            onFinish: () => setDeleting(false),
        });
    };

    // Bangun data profil untuk accordion (import DB atau manual)
    const buildProfileData = () => {
        if (entry.profile_data) {
            // Import DB — gunakan data profil langsung
            return {
                user: entry.profile_data.user,
                profile: entry.profile_data,
            };
        }
        // Manual — bangun dari biodata yang tersimpan
        const biodata = entry.biodata ?? {};
        return {
            user: {
                id: `manual-${idx}`,
                full_name: entry.nama ?? "",
                email: biodata.email ?? "",
                whatsapp_number: biodata.no_hp ?? "",
                rfid: "",
            },
            profile:
                Object.keys(biodata).length > 0
                    ? {
                          ...biodata,
                          birth_place:
                              biodata.birth_place ?? biodata.tempat_lahir ?? "",
                          birth_date:
                              biodata.birth_date ?? biodata.tanggal_lahir ?? "",
                          gender:
                              biodata.gender ??
                              (biodata.jenis_kelamin === "L"
                                  ? "Laki-laki"
                                  : biodata.jenis_kelamin === "W"
                                    ? "Perempuan"
                                    : ""),
                          address:
                              biodata.address ?? biodata.alamat_tinggal ?? "",
                          postal_code:
                              biodata.postal_code ??
                              biodata.kode_pos_tinggal ??
                              "",
                          education:
                              biodata.education ?? biodata.pendidikan ?? "",
                          occupation:
                              biodata.occupation ?? biodata.profesi ?? "",
                          marital_status:
                              biodata.marital_status ??
                              biodata.status_nikah ??
                              "",
                          father_name:
                              biodata.father_name ?? biodata.nama_ayah ?? "",
                          mother_name:
                              biodata.mother_name ?? biodata.nama_ibu ?? "",
                          baptism_date:
                              biodata.baptism_date ??
                              biodata.tanggal_baptis ??
                              "",
                          baptism_place:
                              biodata.baptism_place ??
                              biodata.tempat_baptis ??
                              "",
                          sidi_date:
                              biodata.sidi_date ?? biodata.tanggal_sidi ?? "",
                          sidi_place:
                              biodata.sidi_place ?? biodata.tempat_sidi ?? "",
                          profile_approved: true,
                          is_pending_revision: false,
                          pending_data: null,
                      }
                    : null,
        };
    };

    return (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            {/* Card Header */}
            <div className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-emerald-200 flex-shrink-0">
                        {initials}
                    </div>
                    <div className="min-w-0">
                        <h4 className="font-bold text-slate-800 truncate">
                            {displayName}
                        </h4>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 uppercase tracking-wider">
                            {entry.hubungan}
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                    {/* Status badge */}
                    <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${cfg.bg} ${cfg.text} ${cfg.border}`}
                    >
                        <i className={cfg.icon}></i>
                        {cfg.label}
                    </span>

                    {/* Accordion toggle — hanya aktif saat disetujui */}
                    <button
                        onClick={handleAccordionToggle}
                        disabled={!canExpand}
                        title={
                            !canExpand
                                ? "Data hanya bisa dilihat setelah disetujui"
                                : "Lihat biodata"
                        }
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                            canExpand
                                ? "bg-slate-50 hover:bg-slate-100 text-slate-400 cursor-pointer"
                                : "bg-slate-50 text-slate-200 cursor-not-allowed"
                        }`}
                    >
                        <i
                            className={`ri-arrow-${expanded ? "up" : "down"}-s-line`}
                        ></i>
                    </button>

                    {/* Delete — selalu tampil */}
                    <button
                        onClick={() => setShowDeleteModal(true)}
                        disabled={deleting}
                        className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-400 hover:text-red-600 flex items-center justify-center transition-colors"
                    >
                        <i className="ri-delete-bin-line text-sm"></i>
                    </button>
                </div>
            </div>

            {/* Catatan admin jika ditolak */}
            {status === "ditolak" && entry.catatan_admin && (
                <div className="mx-5 mb-3 px-4 py-3 bg-red-50 border border-red-100 rounded-lg">
                    <p className="text-xs font-semibold text-red-700 mb-1">
                        Catatan Admin:
                    </p>
                    <p className="text-xs text-red-600">
                        {entry.catatan_admin}
                    </p>
                </div>
            )}

            {/* Accordion Content — hanya tampil saat disetujui & expanded */}
            {canExpand &&
                expanded &&
                (() => {
                    const { user, profile } = buildProfileData();
                    return (
                        <div className="border-t border-slate-100 p-4">
                            <ProfileWizard
                                user={user}
                                profile={profile}
                                isApproved={true}
                                isDisabled={true}
                                hideSubmit={true}
                            />
                        </div>
                    );
                })()}

            {/* Delete Confirm Modal */}
            {showDeleteModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
                    onClick={() => setShowDeleteModal(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm mx-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-col items-center text-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
                                <i className="ri-delete-bin-line text-2xl text-red-500"></i>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-800 mb-1">
                                    Hapus Anggota?
                                </h3>
                                <p className="text-sm text-slate-500">
                                    Hapus <strong>{displayName}</strong> dari
                                    daftar keluarga Anda? Tindakan ini tidak
                                    dapat dibatalkan.
                                </p>
                            </div>
                            <div className="flex gap-3 w-full pt-2">
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="flex-1 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    onClick={confirmDelete}
                                    disabled={deleting}
                                    className="flex-1 py-3 px-4 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-colors disabled:opacity-50"
                                >
                                    {deleting ? "Menghapus..." : "Hapus"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
