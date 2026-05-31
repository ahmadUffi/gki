import { Head } from "@inertiajs/react";
import { useMemo, useState } from "react";
import MemberLayout from "@/Layouts/MemberLayout";
import { formatDateForInput } from "@/utils/dateFormatter";

export default function Services({ user, auth }) {
    const [open, setOpen] = useState(null);

    const atestasiInitial = useMemo(() => ({ destination_church: "", destination_city: "", reason: "" }), []);
    const katekisasiInitial = useMemo(() => ({ nama: user?.full_name || "", tempatLahir: "", tanggalLahir: "", telepon: user?.whatsapp_number || "", catatan: "" }), [user]);
    const nikahInitial = useMemo(() => ({ namaPasangan: "", tanggalRencana: "", catatan: "" }), []);

    const [atestasi, setAtestasi] = useState(atestasiInitial);
    const [katekisasi, setKatekisasi] = useState(katekisasiInitial);
    const [nikah, setNikah] = useState(nikahInitial);

    const toggle = (key) => setOpen((prev) => (prev === key ? null : key));

    const onSubmitDummy = (e) => {
        e.preventDefault();
        alert("Pengajuan tersimpan (dummy).");
        setOpen(null);
    };

    return (
        <MemberLayout auth={auth} active="services" title="Pengajuan Layanan">
            {({ darkMode }) => (
                <>
                    <Head title="Layanan" />

                    <div className="max-full mx-auto space-y-6">

                        {/* Status Header */}
                        <div className="bg-white rounded-lg p-6 md:p-8 border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] flex flex-row justify-between items-center relative overflow-hidden">
                            <div className="text-center w-full">
                                <div className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">Total Aktif</div>
                                <div className="text-4xl font-extrabold text-blue-600">0</div>
                            </div>
                            <div className="w-px h-16 bg-slate-100"></div>
                            <div className="text-center w-full">
                                <div className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">Menunggu</div>
                                <div className="text-4xl font-extrabold text-amber-500 flex items-center justify-center gap-1">
                                    0
                                </div>
                            </div>
                            <div className="w-px h-16 bg-slate-100"></div>
                            <div className="text-center w-full">
                                <div className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">Selesai</div>
                                <div className="text-4xl font-extrabold text-emerald-500 flex items-center justify-center gap-1">
                                    0
                                </div>
                            </div>
                        </div>

                        <div className="pt-2 pb-1 px-2 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-800 tracking-tight">Katalog Layanan</h3>
                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800 cursor-pointer transition-colors">
                                <i className="ri-filter-3-line"></i> Filter
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-x-2 gap-y-2 md:grid-cols-2 lg:grid-cols-3">


                            {/* Service Item - Atestasi */}
                            <div className="bg-white p-8 rounded-xl border border-slate-100 overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-all duration-300">
                                <div onClick={() => toggle("atestasi")} className="p-6 md:p-8 flex items-center gap-1 cursor-pointer group select-none">
                                    <div className="w-14 h-14 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                                        <i className="ri-file-transfer-line text-2xl"></i>
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className="text-lg font-bold text-slate-800 mb-1">Surat Atestasi</h4>
                                        <p className="text-sm font-medium text-slate-500">Pindah keanggotaan gereja </p>
                                    </div>
                                    {/* <div className={`w-10 h-10 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center transition-all ${open === 'atestasi' ? 'bg-blue-600 text-white' : 'group-hover:bg-slate-100 text-lg'}`}>
                                        <i className={`ri-arrow-down-s-line transition-transform duration-300 ${open === 'atestasi' ? 'rotate-180' : ''}`}></i>
                                    </div> */}
                                </div>

                            </div>

                            {/* Service Item - Katekisasi */}
                            <div className="bg-white p-8 rounded-xl border border-slate-100 overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-all duration-300">
                                <div onClick={() => toggle("katekisasi")} className="p-6 md:p-8 flex items-center gap-1 cursor-pointer group select-none">
                                    <div className="w-14 h-14 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                                        <i className="ri-book-open-line text-2xl"></i>
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className="text-lg font-bold text-slate-800 mb-1">Katekisasi (Sidi)</h4>
                                        <p className="text-sm font-medium text-slate-500">Pendaftaran kelas bina iman</p>
                                    </div>
                                    {/* <div className={`w-10 h-10 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center transition-all ${open === 'katekisasi' ? 'bg-amber-500 text-white' : 'group-hover:bg-slate-100 text-lg'}`}>
                                        <i className={`ri-arrow-down-s-line transition-transform duration-300 ${open === 'katekisasi' ? 'rotate-180' : ''}`}></i>
                                    </div> */}
                                </div>

                            </div>

                            {/* Service Item - Nikah */}
                            <div className="bg-white rounded-xl p-8 border border-slate-100 overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-all duration-300">
                                <div onClick={() => toggle("nikah")} className="p-6 md:p-8 flex items-center gap-1 cursor-pointer group select-none">
                                    <div className="w-14 h-14 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                                        <i className="ri-heart-3-line text-2xl"></i>
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className="text-lg font-bold text-slate-800 mb-1">Pemberkatan Nikah</h4>
                                        <p className="text-sm font-medium text-slate-500">Permohonan pelayanan pernikahan</p>
                                    </div>
                                    {/* <div className={`w-10 h-10 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center transition-all ${open === 'nikah' ? 'bg-rose-500 text-white' : 'group-hover:bg-slate-100 text-lg'}`}>
                                        <i className={`ri-arrow-down-s-line transition-transform duration-300 ${open === 'nikah' ? 'rotate-180' : ''}`}></i>
                                    </div> */}
                                </div>


                            </div>
                        </div>

                    </div>
                </>
            )}
        </MemberLayout>
    );
}
