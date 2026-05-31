import { Link, Head, router } from "@inertiajs/react";
import MemberLayout from "@/Layouts/MemberLayout";
import { useState } from "react";

export default function Directory({ auth, members, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || "");

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route("member.directory"), { search: searchTerm }, { preserveState: true, preserveScroll: true });
    };

    return (
        <MemberLayout auth={auth} active="directory" title="Daftar Jemaat">
            <Head title="Daftar Jemaat - Portal Jemaat" />

            <div className="space-y-6">
                {/* Search Bar */}
                <div className="bg-white rounded-lg p-6 border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
                    <form onSubmit={handleSearch} className="relative max-w-xl">
                        <input
                            type="text"
                            placeholder="Cari nama jemaat..."
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg"></i>
                        <button type="submit" className="hidden">Cari</button>
                    </form>
                    <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
                        <i className="ri-information-line text-blue-500"></i>
                        Menampilkan daftar jemaat yang telah terverifikasi oleh Admin.
                    </p>
                </div>

                {/* Member Grid */}
                {members.data.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {members.data.map((member) => (
                            <div key={member.id} className="bg-white rounded-lg p-5 border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-lg border border-slate-200">
                                    {member.full_name.substring(0, 1).toUpperCase()}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-slate-800 truncate mb-0.5">{member.full_name}</h4>
                                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                                        <span className="text-xs text-slate-500 flex items-center gap-1">
                                            <i className="ri-map-pin-line"></i>
                                            {member.wilayah || "Tanpa Wilayah"}
                                        </span>
                                        <span className="text-xs text-slate-500 flex items-center gap-1">
                                            <i className="ri-user-star-line"></i>
                                            {member.status_gerejawi || "Jemaat"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-lg p-12 border border-slate-100 text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-user-search-line text-3xl text-slate-300"></i>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">Jemaat Tidak Ditemukan</h3>
                        <p className="text-slate-500 max-w-xs mx-auto">
                            Tidak ada jemaat yang sesuai dengan kriteria pencarian Anda.
                        </p>
                    </div>
                )}

                {/* Pagination */}
                {members.last_page > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-8">
                        {members.links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url || "#"}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                    link.active
                                        ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                                        : link.url
                                        ? "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                                        : "bg-slate-50 text-slate-300 cursor-not-allowed"
                                }`}
                                onClick={(e) => !link.url && e.preventDefault()}
                            />
                        ))}
                    </div>
                )}
            </div>
        </MemberLayout>
    );
}
