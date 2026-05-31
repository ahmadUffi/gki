import { Head } from "@inertiajs/react";
import { useEffect, useState } from "react";
import MemberLayout from "@/Layouts/MemberLayout";
import ProfileHeader from "@/Components/profile/ProfileHeader";
import ProfileBasicInfo from "@/Components/profile/ProfileBasicInfo";
import ProfileWizard from "@/Components/Admin/ProfileWizard";

export default function Profile({ auth, profile: initialProfile }) {
    const user = auth.user;
    const [profile, setProfile] = useState(initialProfile);

    // Sync local state when Inertia props update (e.g. after successful save redirect)
    useEffect(() => {
        setProfile(initialProfile);
    }, [initialProfile]);

    const [isEditingBasicInfo, setIsEditingBasicInfo] = useState(false);
    const [basicInfoData, setBasicInfoData] = useState({
        full_name: user?.full_name || "",
        whatsapp_number: user?.whatsapp_number || "",
        gender: user?.gender || "",
    });
    const [basicInfoErrors, setBasicInfoErrors] = useState({});
    const [isSubmittingBasicInfo, setIsSubmittingBasicInfo] = useState(false);

    const [showBiodata, setShowBiodata] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);

    const fetchProfile = async () => {
        try {
            const response = await fetch(route("member.profile.data"));
            if (response.ok) {
                const data = await response.json();
                setProfile(data.profile);
            }
        } catch (error) {
            console.error("Error fetching profile:", error);
        }
    };

    useEffect(() => {
        let interval;
        // Poll jika biodata ada tapi belum approved atau sedang menunggu revisi
        const needsPolling =
            profile &&
            (!profile.profile_approved || profile.is_pending_revision);
        if (needsPolling) {
            interval = setInterval(() => {
                fetchProfile();
            }, 5000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [profile]);

    const handleBasicInfoChange = (e) => {
        const { name, value } = e.target;
        setBasicInfoData((prev) => ({ ...prev, [name]: value }));
        if (basicInfoErrors[name]) {
            setBasicInfoErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleBasicInfoSubmit = async (e) => {
        e.preventDefault();
        setIsSubmittingBasicInfo(true);
        try {
            const formData = new FormData();
            formData.append("_method", "PUT");
            Object.keys(basicInfoData).forEach((key) => {
                formData.append(key, basicInfoData[key] || "");
            });

            const response = await window.axios.post(
                route("member.profile.update-basic-info"),
                formData,
                {
                    headers: {
                        Accept: "application/json",
                    },
                },
            );

            if (response.data.success) {
                window.location.reload();
            } else {
                alert(
                    response.data.message || "Terjadi kesalahan pada server.",
                );
            }
        } catch (error) {
            if (error.response && error.response.status === 422) {
                setBasicInfoErrors(error.response.data.errors || {});
                alert("Mohon periksa kembali form anda.");
            } else {
                alert("Terjadi kesalahan sistem.");
                console.error(error);
            }
        } finally {
            setIsSubmittingBasicInfo(false);
        }
    };

    const setIsEditing = (value) => {
        setIsEditMode(value);
    };

    return (
        <MemberLayout auth={auth} active="profile" title="Profil Saya">
            {({ darkMode }) => (
                <>
                    <Head title="Profil Saya" />

                    {/* Wrapper max-w-3xl agar lebih slim & proporsional untuk konten profil */}
                    <div className="max-w-full mx-auto space-y-6">
                        {/* Profile Card Container */}
                        <div className="bg-white rounded-lg p-6 md:p-10 border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all">
                            {/* Decorative gradient blur blob on background */}
                            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-blue-50 blur-3xl opacity-50 pointer-events-none group-hover:bg-indigo-50 transition-colors"></div>

                            {/* Reuse Profile Header tapi bungkus logic Tailwindnya dengan styling cantik di komponen sana jika butuh, tapi disini biarkan apa adanya krn kita tdk sentuh inner JSX-nya. 
                                Namun karena Tailwind dipakai, dia akan mengikuti flow form */}
                            <ProfileHeader
                                user={user}
                                profile={profile}
                                darkMode={darkMode}
                                showBiodata={showBiodata}
                                setShowBiodata={setShowBiodata}
                            />

                            <div className="mt-8 border-t border-slate-100 pt-8">
                                <ProfileBasicInfo
                                    user={user}
                                    profile={profile}
                                    darkMode={darkMode}
                                    isEditingBasicInfo={isEditingBasicInfo}
                                    setIsEditingBasicInfo={
                                        setIsEditingBasicInfo
                                    }
                                    basicInfoData={basicInfoData}
                                    basicInfoErrors={basicInfoErrors}
                                    isSubmittingBasicInfo={
                                        isSubmittingBasicInfo
                                    }
                                    handleBasicInfoChange={
                                        handleBasicInfoChange
                                    }
                                    handleBasicInfoSubmit={
                                        handleBasicInfoSubmit
                                    }
                                    setBasicInfoData={setBasicInfoData}
                                    setBasicInfoErrors={setBasicInfoErrors}
                                    setIsEditing={setIsEditing}
                                    isEditMode={isEditMode}
                                    setIsEditMode={setIsEditMode}
                                />
                            </div>
                        </div>

                        {/* Biodata Section - tampil jika akun approved DAN tombol diklik */}
                        {showBiodata && user.status === "approved" && (
                            <div className="bg-white rounded-[.5rem] p-24 md:p-24 border border-slate-100 animate-slideDown shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                                <div>
                                    {/* Banner pesan dari admin jika biodata ditolak */}
                                    {profile &&
                                        !profile.profile_approved &&
                                        !profile.is_pending_revision &&
                                        profile.rejection_reason &&
                                        user.msg_validation && (
                                            <div className="mb-8 p-6 rounded-[.5rem] bg-rose-50 border border-rose-100">
                                                <div className="flex items-start gap-4">
                                                    <div className="w-12 h-12 rounded-lg bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-rose-200">
                                                        <i className="ri-error-warning-line text-2xl"></i>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-rose-900 font-bold text-lg mb-1">
                                                            Biodata Perlu
                                                            Perbaikan
                                                        </h4>
                                                        <p className="text-rose-700/80 text-sm leading-relaxed whitespace-pre-wrap">
                                                            {
                                                                user.msg_validation
                                                            }
                                                        </p>
                                                        <div className="mt-4 flex items-center gap-2 text-rose-600 font-bold text-xs">
                                                            <i className="ri-information-line"></i>
                                                            <span>
                                                                Silakan perbaiki
                                                                data di bawah
                                                                ini sesuai
                                                                arahan admin.
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                    {/* Banner jika revisi sedang ditinjau */}
                                    {profile && profile.is_pending_revision && (
                                        <div className="mb-8 p-6 rounded-lg bg-amber-50 border border-amber-100">
                                            <div className="flex items-start gap-4">
                                                <div className="w-12 h-12 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0">
                                                    <i className="ri-time-line text-2xl"></i>
                                                </div>
                                                <div>
                                                    <h4 className="text-amber-900 font-bold text-lg mb-1">
                                                        Revisi Sedang Ditinjau
                                                    </h4>
                                                    <p className="text-amber-700/80 text-sm leading-relaxed">
                                                        Perubahan biodata Anda
                                                        sedang menunggu
                                                        persetujuan admin. Data
                                                        sebelumnya masih aktif
                                                        sambil menunggu review.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Banner jika menunggu verifikasi pertama kali */}
                                    {profile &&
                                        !profile.profile_approved &&
                                        !profile.rejection_reason &&
                                        !profile.is_pending_revision && (
                                            <div className="mb-8 p-6 rounded-lg bg-blue-50 border border-blue-100">
                                                <div className="flex items-start gap-4">
                                                    <div className="w-12 h-12 rounded-lg bg-blue-500 text-white flex items-center justify-center shrink-0">
                                                        <i className="ri-loader-4-line text-2xl"></i>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-blue-900 font-bold text-lg mb-1">
                                                            Menunggu Verifikasi
                                                            Admin
                                                        </h4>
                                                        <p className="text-blue-700/80 text-sm leading-relaxed">
                                                            Biodata Anda sedang
                                                            diperiksa oleh admin
                                                            gereja. Harap tunggu
                                                            dan kami akan
                                                            memberitahu Anda.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                            <i className="ri-profile-line text-xl"></i>
                                        </div>
                                        <h3 className="text-xl font-bold tracking-tight text-slate-800">
                                            {!profile
                                                ? "Lengkapi Biodata Anda"
                                                : profile.is_pending_revision
                                                  ? "Data Anda (Revisi Sedang Ditinjau)"
                                                  : profile.profile_approved
                                                    ? "Biodata Lengkap (Terverifikasi)"
                                                    : profile.rejection_reason
                                                      ? "Perbaiki Biodata Anda"
                                                      : "Biodata Menunggu Verifikasi"}
                                        </h3>
                                    </div>

                                    {/* Component Biodata */}
                                    <div className="prose-forms">
                                        <ProfileWizard
                                            user={user}
                                            profile={profile}
                                            onProfileUpdate={fetchProfile}
                                            onCancel={() =>
                                                setShowBiodata(false)
                                            }
                                            darkMode={darkMode}
                                            showCancelButton={
                                                !profile ||
                                                !profile.profile_approved_at
                                            }
                                            isDisabled={
                                                // Jika edit mode aktif, selalu enable form
                                                isEditMode
                                                    ? false
                                                    : // Disable jika: sudah approved (dan tidak dalam edit mode)
                                                      (profile &&
                                                          profile.profile_approved) ||
                                                      // Disable jika: menunggu verifikasi pertama kali (bukan ditolak)
                                                      (profile &&
                                                          !profile.profile_approved &&
                                                          !profile.rejection_reason &&
                                                          !profile.is_pending_revision) ||
                                                      // Disable jika: revisi sedang ditinjau
                                                      (profile &&
                                                          profile.is_pending_revision)
                                            }
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Jika akun belum approved, tampilkan pesan */}
                        {showBiodata && user.status !== "approved" && (
                            <div className="bg-amber-50 rounded-lg p-6 md:p-8 border border-amber-100 text-center">
                                <i className="ri-lock-line text-4xl text-amber-400 mb-3 block"></i>
                                <h4 className="text-amber-800 font-bold mb-2">
                                    Akun Belum Disetujui
                                </h4>
                                <p className="text-amber-700 text-sm">
                                    Biodata hanya bisa diisi setelah akun Anda
                                    diverifikasi oleh admin.
                                </p>
                            </div>
                        )}
                    </div>
                </>
            )}
        </MemberLayout>
    );
}
