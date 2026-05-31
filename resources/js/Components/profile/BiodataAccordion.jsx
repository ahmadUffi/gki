export default function BiodataAccordion({
    user,
    profile,
    darkMode,
    isLoadingProfile,
}) {
    if (isLoadingProfile) {
        return (
            <div className="text-center py-8">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="text-center py-8">
                <p
                    className={`${darkMode ? "text-gray-400" : "text-gray-500"}`}
                >
                    Belum ada data biodata. Silakan lengkapi profil Anda
                    terlebih dahulu.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Data Pribadi */}
            <div>
                <h6
                    className={`text-lg font-semibold mb-4 ${darkMode ? "text-blue-400" : "text-blue-600"}`}
                >
                    Data Pribadi
                </h6>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nomor ID
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nomor_id || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Lengkap
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {user.full_name}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Alias
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nama_alias || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            NIK
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nik || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Jenis Kelamin
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.gender || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Agama
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            Kristen
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Tempat Lahir
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.birth_place || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Tanggal Lahir
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.birth_date || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Jam Lahir
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.jam_lahir || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Lokasi Lahir
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.lokasi_lahir || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Golongan Darah
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.golongan_darah || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Etnis
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.etnis || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Pendidikan
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.education || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Jurusan
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.jurusan || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Profesi
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.occupation || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nomor Induk Siswa
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nomor_induk_siswa || "-"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Alamat & Kontak */}
            <div>
                <h6
                    className={`text-lg font-semibold mb-4 ${darkMode ? "text-blue-400" : "text-blue-600"}`}
                >
                    Alamat & Kontak
                </h6>
                <div className="row g-3">
                    <div className="col-12">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Alamat Tinggal
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.address || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Kode Pos Tinggal
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.postal_code || "-"}
                        </p>
                    </div>
                    <div className="col-12">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Alamat Domisili
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.alamat_domisili || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Kode Pos Domisili
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.kode_pos_domisili || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            No. Telp Rumah
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.no_telp_rumah || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            No. HP
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {user.whatsapp_number || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Email
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {user.email}
                        </p>
                    </div>
                </div>
            </div>

            {/* Data Keluarga */}
            <div>
                <h6
                    className={`text-lg font-semibold mb-4 ${darkMode ? "text-blue-400" : "text-blue-600"}`}
                >
                    Data Keluarga
                </h6>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Status Pernikahan
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.marital_status || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nomor ID Pasangan
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nomor_id_pasangan || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Ayah
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.father_name || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Ibu
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.mother_name || "-"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Data Baptis */}
            <div>
                <h6
                    className={`text-lg font-semibold mb-4 ${darkMode ? "text-blue-400" : "text-blue-600"}`}
                >
                    Data Baptis
                </h6>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Status Baptis
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.status_baptis || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nomor Induk Baptis
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nomor_induk_baptis || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Tempat Baptis
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.baptism_place || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Tanggal Baptis
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.baptism_date || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Jam Baptis
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.jam_baptis || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Pendeta
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nama_pendeta || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Pengesah 1
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nama_pengesah_satu || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Jabatan Pengesah 1
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.jabatan_pengesah_satu || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Pengesah 2
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nama_pengesah_dua || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Jabatan Pengesah 2
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.jabatan_pengesah_dua || "-"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Data Gereja & Sidi */}
            <div>
                <h6
                    className={`text-lg font-semibold mb-4 ${darkMode ? "text-blue-400" : "text-blue-600"}`}
                >
                    Data Gereja & Sidi
                </h6>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nomor Induk Gereja
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nomor_induk_gereja || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Gereja Asal
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.previous_church || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nomor Induk Sidi
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nomor_induk_sidi || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Tempat Sidi
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.sidi_place || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Tanggal Sidi
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.sidi_date || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Jam Sidi
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.jam_sidi || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Pendeta Sidi
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nama_pendeta_sidi || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Pengesah 1 Sidi
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nama_pengesah_satu_sidi || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Jabatan Pengesah 1 Sidi
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.jabatan_pengesah_satu_sidi || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Pengesah 2 Sidi
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nama_pengesah_dua_sidi || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Jabatan Pengesah 2 Sidi
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.jabatan_pengesah_dua_sidi || "-"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Data Kematian */}
            <div>
                <h6
                    className={`text-lg font-semibold mb-4 ${darkMode ? "text-blue-400" : "text-blue-600"}`}
                >
                    Data Kematian
                </h6>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Tanggal Meninggal
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.tanggal_meninggal || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Jam Meninggal
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.jam_meninggal || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Lokasi Pemakaman
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.lokasi_pemakaman || "-"}
                        </p>
                    </div>
                    <div className="col-md-6">
                        <label
                            className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            Nama Pendeta Pemakaman
                        </label>
                        <p
                            className={`text-sm mt-1 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                        >
                            {profile.nama_pendeta_pemakaman || "-"}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
