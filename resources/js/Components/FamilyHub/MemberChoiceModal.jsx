export default function MemberChoiceModal({ open, onClose, onChoose }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm mx-4 animate-slideDown">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-800">
                        Tambah Anggota Keluarga
                    </h3>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-lg bg-slate-100 text-slate-400 hover:bg-slate-200 flex items-center justify-center"
                    >
                        <i className="ri-close-line"></i>
                    </button>
                </div>
                <p className="text-sm text-slate-500 mb-6">
                    Pilih cara menambahkan anggota keluarga:
                </p>
                <div className="space-y-3">
                    <button
                        onClick={() => onChoose("import")}
                        className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-emerald-100 bg-emerald-50 hover:border-emerald-300 hover:bg-emerald-100 transition-all text-left"
                    >
                        <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                            <i className="ri-database-2-line text-lg"></i>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 text-sm">
                                Import dari Database
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Cari anggota yang sudah terdaftar di sistem
                            </p>
                        </div>
                    </button>
                    <button
                        onClick={() => onChoose("manual")}
                        className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-slate-100 bg-slate-50 hover:border-slate-300 hover:bg-slate-100 transition-all text-left"
                    >
                        <div className="w-10 h-10 rounded-lg bg-slate-600 text-white flex items-center justify-center flex-shrink-0">
                            <i className="ri-edit-line text-lg"></i>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 text-sm">
                                Input Manual
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Isi data anggota secara manual
                            </p>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
}
