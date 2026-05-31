import { Head } from "@inertiajs/react";
import MemberLayout from "@/Layouts/MemberLayout";

export default function Ibadah({ auth }) {
    return (
        <MemberLayout auth={auth} active="ibadah" title="Jadwal Ibadah">
            {({ darkMode }) => (
                <>
                    <Head title="Jadwal Ibadah" />

                    <div className="max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
                        <div className="text-center w-full bg-white rounded-[3rem] p-12 lg:p-16 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
                            
                            {/* Abstract Decor */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-50 rounded-full blur-[80px] -z-10"></div>
                            
                            <div className="w-24 h-24 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-8 shadow-inner relative group cursor-default">
                                <div className="absolute inset-0 bg-indigo-200 rounded-lg scale-110 opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
                                <i className="ri-church-line text-[2.5rem]"></i>
                            </div>
                            
                            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-4">
                                Segera Hadir
                            </h2>
                            
                            <p className="text-slate-500 text-lg max-w-md mx-auto mb-10 leading-relaxed font-medium">
                                Modul pendaftaran dan jadwal ibadah sedang dalam tahap pengembangan. Kami akan memberi tahu Anda saat layanan ini tersedia.
                            </p>
                            
                            <button className="bg-slate-100 text-slate-400 font-bold py-4 px-10 rounded-lg cursor-not-allowed border border-slate-200" disabled>
                                Fitur Terkunci
                            </button>
                        </div>
                    </div>
                </>
            )}
        </MemberLayout>
    );
}
