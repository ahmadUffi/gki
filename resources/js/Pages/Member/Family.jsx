import { Head } from "@inertiajs/react";
import { useState } from "react";
import { useForm } from "@inertiajs/react";
import MemberLayout from "@/Layouts/MemberLayout";
import MemberChoiceModal from "@/Components/FamilyHub/MemberChoiceModal";
import FamilyMemberCard from "@/Components/FamilyHub/FamilyMemberCard";
import ManualInputForm from "@/Components/FamilyHub/ManualInputForm";
import ImportMemberForm from "@/Components/FamilyHub/ImportMemberForm";
import { formatDateForInput } from "@/utils/dateFormatter";

export default function Family({ auth, listKeluarga = [] }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [mode, setMode] = useState(null); // null | 'manual' | 'import'
    const [selectedMember, setSelectedMember] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        type: "",
        // Personal
        nomor_id: "",
        nik: "",
        nama: "",
        nama_panggilan: "",
        jenis_kelamin: "",
        // Kontak
        no_hp: "",
        email: "",
        alamat: "",
        // Keluarga
        hubungan: "",
        tempat_lahir: "",
        tanggal_lahir: "",
        status_nikah: "",
        golongan_darah: "",
        // Gereja
        gereja_asal: "",
        pendidikan: "",
        profesi: "",
        // Sakramen
        status_baptis: "",
        tanggal_baptis: "",
        tempat_baptis: "",
        tanggal_sidi: "",
        catatan: "",
    });

    const handleChoose = (chosenMode) => {
        setMode(chosenMode);
        setModalOpen(false);
        setData("type", chosenMode);
        
        // Auto-fill nomor_id from user profile for manual mode
        if (chosenMode === "manual" && auth?.user?.memberProfile?.nomor_id) {
            setData("nomor_id", auth.user.memberProfile.nomor_id);
        }
        
        reset("nama", "hubungan", "tanggal_lahir", "catatan");
        setSelectedMember(null);
    };

    const handleCancel = () => {
        setMode(null);
        setSelectedMember(null);
        reset();
    };

    const handleSelectMember = (item) => {
        setSelectedMember(item);
        setData("nomor_id", item.nomor_id ?? "");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("member.family.store"), {
            onSuccess: () => {
                handleCancel();
            },
        });
    };

    return (
        <MemberLayout auth={auth} active="family" title="Family Hub">
            {() => (
                <>
                    <Head title="Family Hub" />

                    <MemberChoiceModal
                        open={modalOpen}
                        onClose={() => setModalOpen(false)}
                        onChoose={handleChoose}
                    />

                    <div className="max-w-full mx-auto space-y-6 mt-24">
                        {/* Header Stats Card */}
                        <div className="bg-white rounded-[1rem] p-6 md:p-8 border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
                            <div className="absolute right-0 top-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl opacity-60 -mr-10 -mt-10 pointer-events-none"></div>
                            <div className="relative z-10 p-8">
                                <p className="text-emerald-600/80 font-bold text-xs uppercase tracking-widest mb-2">
                                    Total Keluarga
                                </p>
                                <div className="flex items-baseline gap-2">
                                    <h4 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tighter">
                                        {listKeluarga.length + 1}
                                    </h4>
                                    <span className="text-slate-500 font-medium">
                                        Orang
                                    </span>
                                </div>
                                <p className="text-slate-400 text-sm mt-1">
                                    Termasuk Kepala Keluarga Anda
                                </p>
                            </div>
                            <div className="relative z-10 w-full md:w-auto">
                                <button
                                    onClick={() => setModalOpen(true)}
                                    className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-50 text-emerald-700 font-semibold rounded-lg hover:bg-emerald-100 transition-colors border border-emerald-100/50"
                                >
                                    <i className="ri-upload-cloud-2-line text-lg"></i>
                                    Import dari KK
                                </button>
                            </div>
                        </div>

                        {/* Section title */}
                        <div className="flex items-center justify-between px-2 pt-2">
                            <h3 className="text-lg font-bold text-slate-800 tracking-tight">
                                Daftar Anggota Keluarga
                            </h3>
                        </div>

                        {/* Inline form (import mode with wizard) */}
                        {mode === "import" && (
                            <ImportMemberForm
                                data={data}
                                setData={setData}
                                errors={errors}
                                onSubmit={handleSubmit}
                                onCancel={handleCancel}
                                processing={processing}
                                selectedMember={selectedMember}
                                setSelectedMember={setSelectedMember}
                                handleSelectMember={handleSelectMember}
                            />
                        )}

                        {/* Manual Input Form with Tab Navigation */}
                        {mode === "manual" && (
                            <ManualInputForm
                                auth={auth}
                                data={data}
                                setData={setData}
                                errors={errors}
                                onSubmit={handleSubmit}
                                onCancel={handleCancel}
                                processing={processing}
                            />
                        )}

                        {/* Member list */}
                        {listKeluarga.length === 0 && !mode ? (
                            <div className="bg-white rounded-lg p-10 border border-dashed border-slate-300 flex flex-col items-center justify-center text-center">
                                <div className="w-20 h-20 flex items-center justify-center bg-slate-50 text-slate-400 rounded-lg mb-4">
                                    <i className="ri-group-line text-3xl"></i>
                                </div>
                                <h4 className="text-lg font-bold text-slate-800 mb-2">
                                    Belum ada anggota
                                </h4>
                                <p className="text-slate-500 text-sm max-w-sm mx-auto">
                                    Daftarkan anggota keluarga Anda untuk
                                    memudahkan pelayanan kedepannya.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {listKeluarga.map((entry, idx) => (
                                    <FamilyMemberCard
                                        key={idx}
                                        entry={entry}
                                        idx={idx}
                                        auth={auth}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Add button */}
                        {!mode && (
                            <button
                                onClick={() => setModalOpen(true)}
                                className="w-full bg-white border-2 border-dashed border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-500 hover:text-emerald-600 rounded-lg p-6 font-bold flex items-center justify-center gap-3 transition-colors"
                            >
                                <i className="ri-add-circle-line text-2xl"></i>
                                Tambah Anggota Keluarga
                            </button>
                        )}
                    </div>
                </>
            )}
        </MemberLayout>
    );
}
