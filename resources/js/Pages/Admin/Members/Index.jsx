import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";

export default function MembersIndex({ members, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || "");
    const [itemsPerPage, setItemsPerPage] = useState(filters?.per_page || 10);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);
    const [editData, setEditData] = useState({});
    const [originalEditData, setOriginalEditData] = useState({});
    const [editStep, setEditStep] = useState(1);
    const [detailStep, setDetailStep] = useState(1);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [toastType, setToastType] = useState("success");

    // Handle search
    const handleSearch = (value) => {
        setSearchTerm(value);
        router.get(
            route("admin.members.index"),
            {
                search: value,
                per_page: itemsPerPage,
            },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    // Handle items per page change
    const handleItemsPerPageChange = (value) => {
        setItemsPerPage(value);
        router.get(
            route("admin.members.index"),
            {
                search: searchTerm,
                per_page: value,
            },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    // Handle detail view
    const handleViewDetail = (member) => {
        setSelectedMember(member);
        setDetailStep(1);
        setShowDetailModal(true);
    };

    // Handle edit
    const handleEdit = (member) => {
        setSelectedMember(member);
        const profile = member.profile || {};
        const initialData = {
            full_name: member.name || "",
            email: member.email || "",
            whatsapp_number: member.whatsapp || "",
            rfid: member.rfid || "",
            // Profile data
            nomor_id: profile.nomor_id || "",
            nama_alias: profile.nama_alias || "",
            nik: profile.nik || "",
            birth_place: profile.birth_place || "",
            birth_date: profile.birth_date || "",
            gender: profile.gender || "",
            golongan_darah: profile.golongan_darah || "",
            etnis: profile.etnis || "",
            education: profile.education || "",
            jurusan: profile.jurusan || "",
            occupation: profile.occupation || "",
            nomor_induk_siswa: profile.nomor_induk_siswa || "",
            jam_lahir: profile.jam_lahir || "",
            lokasi_lahir: profile.lokasi_lahir || "",
            // Address
            address: profile.address || "",
            postal_code: profile.postal_code || "",
            alamat_domisili: profile.alamat_domisili || "",
            kode_pos_domisili: profile.kode_pos_domisili || "",
            no_telp_rumah: profile.no_telp_rumah || "",
            // Family
            marital_status: profile.marital_status || "",
            nomor_id_pasangan: profile.nomor_id_pasangan || "",
            father_name: profile.father_name || "",
            mother_name: profile.mother_name || "",
            // Baptism
            status_baptis: profile.status_baptis || "",
            baptism_date: profile.baptism_date || "",
            nomor_induk_baptis: profile.nomor_induk_baptis || "",
            jam_baptis: profile.jam_baptis || "",
            baptism_place: profile.baptism_place || "",
            nama_pendeta: profile.nama_pendeta || "",
            nama_pengesah_satu: profile.nama_pengesah_satu || "",
            jabatan_pengesah_satu: profile.jabatan_pengesah_satu || "",
            nama_pengesah_dua: profile.nama_pengesah_dua || "",
            jabatan_pengesah_dua: profile.jabatan_pengesah_dua || "",
            // Church & Sidi
            nomor_induk_gereja: profile.nomor_induk_gereja || "",
            previous_church: profile.previous_church || "",
            sidi_date: profile.sidi_date || "",
            nomor_induk_sidi: profile.nomor_induk_sidi || "",
            jam_sidi: profile.jam_sidi || "",
            sidi_place: profile.sidi_place || "",
            nama_pendeta_sidi: profile.nama_pendeta_sidi || "",
            nama_pengesah_satu_sidi: profile.nama_pengesah_satu_sidi || "",
            jabatan_pengesah_satu_sidi:
                profile.jabatan_pengesah_satu_sidi || "",
            nama_pengesah_dua_sidi: profile.nama_pengesah_dua_sidi || "",
            jabatan_pengesah_dua_sidi: profile.jabatan_pengesah_dua_sidi || "",
            // Death
            tanggal_meninggal: profile.tanggal_meninggal || "",
            jam_meninggal: profile.jam_meninggal || "",
            lokasi_pemakaman: profile.lokasi_pemakaman || "",
            nama_pendeta_pemakaman: profile.nama_pendeta_pemakaman || "",
        };
        setEditData(initialData);
        setOriginalEditData(initialData); // Store original data for comparison
        setEditStep(1);
        setShowEditModal(true);
    };

    const handleSaveEdit = () => {
        // Always include required fields, plus any changed fields
        const changedData = {
            // Required fields - always send
            full_name: editData.full_name,
            email: editData.email,
            whatsapp_number: editData.whatsapp_number,
        };

        Object.keys(editData).forEach((key) => {
            // Skip required fields as they're already added
            if (
                key === "full_name" ||
                key === "email" ||
                key === "whatsapp_number"
            ) {
                return;
            }

            if (editData[key] !== originalEditData[key]) {
                // Convert empty string to null for nullable fields
                changedData[key] = editData[key] === "" ? null : editData[key];
            }
        });

        console.log("Sending changed data:", changedData);
        console.log("Member user_id:", selectedMember.user_id);

        router.put(
            route("admin.members.update", selectedMember.user_id),
            changedData,
            {
                onSuccess: () => {
                    console.log("Update successful");
                    setShowEditModal(false);
                    setSelectedMember(null);
                    setEditData({});
                    setOriginalEditData({});
                    setEditStep(1);
                    setToastMessage("Data anggota berhasil diperbarui");
                    setToastType("success");
                    setShowToast(true);
                    setTimeout(() => setShowToast(false), 5000);
                },
                onError: (errors) => {
                    console.error("Update errors:", errors);
                    // Get first error message if available
                    const firstError =
                        errors && typeof errors === "object"
                            ? Object.values(errors)[0]
                            : "Gagal memperbarui data anggota";
                    setToastMessage(firstError);
                    setToastType("danger");
                    setShowToast(true);
                    setTimeout(() => setShowToast(false), 5000);
                },
            },
        );
    };

    const updateEditData = (field, value) => {
        setEditData((prev) => {
            const newData = { ...prev, [field]: value };

            // Clear nomor_id_pasangan if marital status is not "Menikah"
            if (field === "marital_status" && value !== "Menikah") {
                newData.nomor_id_pasangan = "";
            }

            return newData;
        });
    };

    const currentMembers = members.data || [];
    const startIndex = (members.current_page - 1) * members.per_page;

    return (
        <AdminLayout>
            <Head title="Daftar Anggota - Admin GKI" />

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">Daftar Anggota Jemaat</h5>
                    <Link
                        href="/admin/members/create"
                        className="btn btn-primary text-sm btn-sm px-12 py-12 radius-8 d-flex align-items-center gap-2"
                    >
                        <i className="ri-add-line text-xl"></i>
                        Tambah Anggota
                    </Link>
                </div>

                <div className="card-body">
                    {/* Search and Items Per Page */}
                    <div className="row mb-3">
                        <div className="col-md-6 mb-3 mb-md-0">
                            <label className="form-label">
                                Tampilkan{" "}
                                <select
                                    className="form-select d-inline-block w-auto"
                                    value={itemsPerPage}
                                    onChange={(e) =>
                                        handleItemsPerPageChange(
                                            Number(e.target.value),
                                        )
                                    }
                                >
                                    <option value={5}>5</option>
                                    <option value={10}>10</option>
                                    <option value={25}>25</option>
                                    <option value={50}>50</option>
                                </select>{" "}
                                data per halaman
                            </label>
                        </div>
                        <div className="col-md-6">
                            <div className="d-flex justify-content-md-end">
                                <div className="position-relative">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Cari anggota..."
                                        value={searchTerm}
                                        onChange={(e) =>
                                            handleSearch(e.target.value)
                                        }
                                        style={{ paddingRight: "40px" }}
                                    />
                                    <i
                                        className="ri-search-line position-absolute"
                                        style={{
                                            right: "12px",
                                            top: "50%",
                                            transform: "translateY(-50%)",
                                            color: "#6c757d",
                                        }}
                                    ></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="table-responsive">
                        <table className="table bordered-table mb-0">
                            <thead>
                                <tr>
                                    <th scope="col">
                                        <div className="form-check style-check d-flex align-items-center">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                            />
                                            <label className="form-check-label">
                                                No
                                            </label>
                                        </div>
                                    </th>
                                    <th scope="col">ID Anggota</th>
                                    <th scope="col">Nama</th>
                                    <th scope="col">No. Whatsapp</th>
                                    <th scope="col">Tanggal Bergabung</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentMembers.length > 0 ? (
                                    currentMembers.map((member, index) => (
                                        <tr key={member.id}>
                                            <td>
                                                <div className="form-check style-check d-flex align-items-center">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                    />
                                                    <label className="form-check-label">
                                                        {String(
                                                            startIndex +
                                                                index +
                                                                1,
                                                        ).padStart(2, "0")}
                                                    </label>
                                                </div>
                                            </td>
                                            <td>
                                                <Link
                                                    href="#"
                                                    className="text-primary-600"
                                                >
                                                    {member.id}
                                                </Link>
                                            </td>
                                            <td>
                                                <h6 className="text-md mb-0 fw-medium">
                                                    {member.name}
                                                </h6>
                                            </td>
                                            <td>{member.whatsapp}</td>
                                            <td>{member.joinDate}</td>
                                            <td>
                                                <span
                                                    className={`px-24 py-4 rounded-pill fw-medium text-sm ${
                                                        member.status ===
                                                        "Aktif"
                                                            ? "bg-success-focus text-success-main"
                                                            : "bg-neutral-200 text-neutral-600"
                                                    }`}
                                                >
                                                    {member.status}
                                                </span>
                                            </td>
                                            <td>
                                                <button
                                                    onClick={() =>
                                                        handleViewDetail(member)
                                                    }
                                                    className="w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Lihat Detail"
                                                >
                                                    <i className="ri-eye-line"></i>
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleEdit(member)
                                                    }
                                                    className="w-32-px h-32-px me-8 bg-success-focus text-success-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Edit"
                                                >
                                                    <i className="ri-edit-line"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="text-center py-4"
                                        >
                                            Tidak ada data yang ditemukan
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mt-3">
                        <span className="text-neutral-600">
                            Menampilkan {members.from || 0} sampai{" "}
                            {members.to || 0} dari {members.total || 0} anggota
                        </span>
                        <ul className="pagination d-flex flex-wrap align-items-center gap-2 justify-content-center mb-0">
                            <li className="page-item">
                                <Link
                                    href={members.prev_page_url || "#"}
                                    className="page-link bg-neutral-200 text-secondary-light fw-semibold radius-8 border-0 d-flex align-items-center justify-content-center h-32-px w-32-px"
                                    style={{
                                        opacity: !members.prev_page_url
                                            ? 0.5
                                            : 1,
                                        cursor: !members.prev_page_url
                                            ? "not-allowed"
                                            : "pointer",
                                        pointerEvents: !members.prev_page_url
                                            ? "none"
                                            : "auto",
                                    }}
                                    preserveState
                                >
                                    <i className="ri-arrow-left-s-line"></i>
                                </Link>
                            </li>
                            {members.links?.slice(1, -1).map((link, index) => (
                                <li key={index} className="page-item">
                                    <Link
                                        href={link.url || "#"}
                                        className={`page-link fw-semibold radius-8 border-0 d-flex align-items-center justify-content-center h-32-px w-32-px ${
                                            link.active
                                                ? "bg-primary-600 text-white"
                                                : "bg-neutral-200 text-secondary-light"
                                        }`}
                                        preserveState
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li className="page-item">
                                <Link
                                    href={members.next_page_url || "#"}
                                    className="page-link bg-neutral-200 text-secondary-light fw-semibold radius-8 border-0 d-flex align-items-center justify-content-center h-32-px w-32-px"
                                    style={{
                                        opacity: !members.next_page_url
                                            ? 0.5
                                            : 1,
                                        cursor: !members.next_page_url
                                            ? "not-allowed"
                                            : "pointer",
                                        pointerEvents: !members.next_page_url
                                            ? "none"
                                            : "auto",
                                    }}
                                    preserveState
                                >
                                    <i className="ri-arrow-right-s-line"></i>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Detail Modal - Wizard Format */}
            {showDetailModal && selectedMember && (
                <>
                    <div
                        className="modal fade show"
                        style={{ display: "block" }}
                        tabIndex="-1"
                    >
                        <div className="modal-dialog modal-xl modal-dialog-scrollable">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        <i className="ri-user-line me-2"></i>
                                        Detail Anggota - {selectedMember.name}
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => {
                                            setShowDetailModal(false);
                                            setDetailStep(1);
                                        }}
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <style>{`
                                            .form-wizard-list { display: flex !important; justify-content: space-between !important; align-items: center !important; min-width: 600px !important; padding: 0 1rem !important; }
                                            .form-wizard-list__item { flex: 1 !important; text-align: center !important; min-width: 100px !important; }
                                            .form-wizard-list__line .count { width: 40px !important; height: 40px !important; display: flex !important; align-items: center !important; justify-content: center !important; margin: 0 auto !important; }
                                        `}</style>

                                    <div className="form-wizard-header overflow-x-auto scroll-sm pb-4 mb-4">
                                        <ul className="list-unstyled form-wizard-list">
                                            {[
                                                {
                                                    num: 1,
                                                    label: "Data Pribadi",
                                                },
                                                {
                                                    num: 2,
                                                    label: "Alamat & Kontak",
                                                },
                                                {
                                                    num: 3,
                                                    label: "Data Keluarga",
                                                },
                                                {
                                                    num: 4,
                                                    label: "Data Baptis",
                                                },
                                                {
                                                    num: 5,
                                                    label: "Data Gereja",
                                                },
                                                {
                                                    num: 6,
                                                    label: "Info Tambahan",
                                                },
                                            ].map((step) => (
                                                <li
                                                    key={step.num}
                                                    className={`form-wizard-list__item ${detailStep > step.num && "activated"} ${detailStep === step.num && "active"}`}
                                                >
                                                    <div className="form-wizard-list__line">
                                                        <span className="count">
                                                            {step.num}
                                                        </span>
                                                    </div>
                                                    <span className="text text-xs fw-semibold">
                                                        {step.label}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {detailStep === 1 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Data Pribadi
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nomor ID
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nomor_id || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nama Lengkap
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.name ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nama Alias
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nama_alias || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        NIK
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nik || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Jenis Kelamin
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.gender || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Agama
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        Kristen
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Tempat Lahir
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.birth_place ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Tanggal Lahir
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.birth_date || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Jam Lahir
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.jam_lahir || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-12">
                                                    <label className="form-label fw-semibold">
                                                        Lokasi Lahir
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.lokasi_lahir ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Golongan Darah
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.golongan_darah ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Etnis
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.etnis || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Pendidikan
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.education || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Jurusan
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.jurusan || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Profesi
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.occupation || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Nomor Induk Siswa
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nomor_induk_siswa ||
                                                            "-"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {detailStep === 2 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Alamat & Kontak
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-8">
                                                    <label className="form-label fw-semibold">
                                                        Alamat Tinggal
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.address || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Kode Pos
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.postal_code ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-8">
                                                    <label className="form-label fw-semibold">
                                                        Alamat Domisili
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.alamat_domisili ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Kode Pos Domisili
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.kode_pos_domisili ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        No. Telp Rumah
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.no_telp_rumah ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        No. HP
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.whatsapp ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-12">
                                                    <label className="form-label fw-semibold">
                                                        Email
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.email ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-12">
                                                    <label className="form-label fw-semibold">
                                                        RFID
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.rfid ||
                                                            "-"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {detailStep === 3 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Data Keluarga
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Status Pernikahan
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.marital_status ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nomor ID Pasangan
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nomor_id_pasangan ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nama Ayah
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.father_name ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nama Ibu
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.mother_name ||
                                                            "-"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {detailStep === 4 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Data Baptis
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Status Baptis
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.status_baptis ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Tanggal Baptis
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.baptism_date ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nomor Induk Baptis
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nomor_induk_baptis ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Jam Baptis
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.jam_baptis || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-12">
                                                    <label className="form-label fw-semibold">
                                                        Tempat Baptis
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.baptism_place ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-12">
                                                    <label className="form-label fw-semibold">
                                                        Nama Pendeta
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nama_pendeta ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nama Pengesah Satu
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nama_pengesah_satu ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Jabatan Pengesah Satu
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.jabatan_pengesah_satu ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nama Pengesah Dua
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nama_pengesah_dua ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Jabatan Pengesah Dua
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.jabatan_pengesah_dua ||
                                                            "-"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {detailStep === 5 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Data Gereja & Sidi
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nomor Induk Gereja
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nomor_induk_gereja ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Gereja Asal
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.previous_church ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-12 mt-3">
                                                    <h6 className="text-sm text-neutral-600 mb-3">
                                                        Data Sidi
                                                    </h6>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Tanggal Sidi
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.sidi_date || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Jam Sidi
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.jam_sidi || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label fw-semibold">
                                                        Nomor Induk Sidi
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nomor_induk_sidi ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Tempat Sidi
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.sidi_place || "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nama Pendeta Sidi
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nama_pendeta_sidi ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nama Pengesah Satu Sidi
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nama_pengesah_satu_sidi ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Jabatan Pengesah Satu
                                                        Sidi
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.jabatan_pengesah_satu_sidi ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nama Pengesah Dua Sidi
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nama_pengesah_dua_sidi ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Jabatan Pengesah Dua
                                                        Sidi
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.jabatan_pengesah_dua_sidi ||
                                                            "-"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {detailStep === 6 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Data Kematian (Opsional)
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Tanggal Meninggal
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.tanggal_meninggal ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Jam Meninggal
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.jam_meninggal ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Lokasi Pemakaman
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.lokasi_pemakaman ||
                                                            "-"}
                                                    </p>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label fw-semibold">
                                                        Nama Pendeta Pemakaman
                                                    </label>
                                                    <p className="form-control-plaintext">
                                                        {selectedMember.profile
                                                            ?.nama_pendeta_pemakaman ||
                                                            "-"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    {detailStep > 1 && (
                                        <button
                                            type="button"
                                            className="btn btn-neutral-500"
                                            onClick={() =>
                                                setDetailStep(detailStep - 1)
                                            }
                                        >
                                            <i className="ri-arrow-left-line me-1"></i>{" "}
                                            Kembali
                                        </button>
                                    )}
                                    {detailStep < 6 ? (
                                        <button
                                            type="button"
                                            className="btn btn-primary-600"
                                            onClick={() =>
                                                setDetailStep(detailStep + 1)
                                            }
                                        >
                                            Selanjutnya{" "}
                                            <i className="ri-arrow-right-line ms-1"></i>
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() => {
                                                setShowDetailModal(false);
                                                setDetailStep(1);
                                            }}
                                        >
                                            Tutup
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop fade show"></div>
                </>
            )}

            {/* Edit Modal - Wizard Format */}
            {showEditModal && selectedMember && (
                <>
                    <div
                        className="modal fade show"
                        style={{ display: "block" }}
                        tabIndex="-1"
                    >
                        <div className="modal-dialog modal-xl modal-dialog-scrollable">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        <i className="ri-edit-line me-2"></i>
                                        Edit Anggota - {selectedMember.name}
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => {
                                            setShowEditModal(false);
                                            setEditStep(1);
                                        }}
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <style>{`
                                        .form-wizard-list { display: flex !important; justify-content: space-between !important; align-items: center !important; min-width: 600px !important; padding: 0 1rem !important; }
                                        .form-wizard-list__item { flex: 1 !important; text-align: center !important; min-width: 100px !important; }
                                        .form-wizard-list__line .count { width: 40px !important; height: 40px !important; display: flex !important; align-items: center !important; justify-content: center !important; margin: 0 auto !important; }
                                    `}</style>

                                    <div className="form-wizard-header overflow-x-auto scroll-sm pb-4 mb-4">
                                        <ul className="list-unstyled form-wizard-list">
                                            {[
                                                {
                                                    num: 1,
                                                    label: "Data Pribadi",
                                                },
                                                {
                                                    num: 2,
                                                    label: "Alamat & Kontak",
                                                },
                                                {
                                                    num: 3,
                                                    label: "Data Keluarga",
                                                },
                                                {
                                                    num: 4,
                                                    label: "Data Baptis",
                                                },
                                                {
                                                    num: 5,
                                                    label: "Data Gereja",
                                                },
                                                {
                                                    num: 6,
                                                    label: "Info Tambahan",
                                                },
                                            ].map((step) => (
                                                <li
                                                    key={step.num}
                                                    className={`form-wizard-list__item ${editStep > step.num && "activated"} ${editStep === step.num && "active"}`}
                                                >
                                                    <div className="form-wizard-list__line">
                                                        <span className="count">
                                                            {step.num}
                                                        </span>
                                                    </div>
                                                    <span className="text text-xs fw-semibold">
                                                        {step.label}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Step 1: Data Pribadi */}
                                    {editStep === 1 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Data Pribadi
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nomor ID
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control bg-light"
                                                        value={
                                                            editData.nomor_id ||
                                                            ""
                                                        }
                                                        disabled
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nama Lengkap
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.full_name ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "full_name",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nama Alias
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nama_alias ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nama_alias",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        NIK
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nik || ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nik",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Jenis Kelamin
                                                    </label>
                                                    <select
                                                        className="form-control form-select"
                                                        value={
                                                            editData.gender ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "gender",
                                                                e.target.value,
                                                            )
                                                        }
                                                    >
                                                        <option value="">
                                                            Pilih
                                                        </option>
                                                        <option value="Laki-laki">
                                                            Laki-laki
                                                        </option>
                                                        <option value="Perempuan">
                                                            Perempuan
                                                        </option>
                                                    </select>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Agama
                                                    </label>
                                                    <input
                                                        className="form-control"
                                                        value="Kristen"
                                                        disabled
                                                    />
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Tempat Lahir
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.birth_place ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "birth_place",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Tanggal Lahir
                                                    </label>
                                                    <input
                                                        type="date"
                                                        className="form-control"
                                                        value={
                                                            editData.birth_date ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "birth_date",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Jam Lahir
                                                    </label>
                                                    <input
                                                        type="time"
                                                        className="form-control"
                                                        value={
                                                            editData.jam_lahir ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "jam_lahir",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-12">
                                                    <label className="form-label">
                                                        Lokasi Lahir
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.lokasi_lahir ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "lokasi_lahir",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Golongan Darah
                                                    </label>
                                                    <select
                                                        className="form-control form-select"
                                                        value={
                                                            editData.golongan_darah ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "golongan_darah",
                                                                e.target.value,
                                                            )
                                                        }
                                                    >
                                                        <option value="">
                                                            Pilih
                                                        </option>
                                                        <option value="A">
                                                            A
                                                        </option>
                                                        <option value="B">
                                                            B
                                                        </option>
                                                        <option value="AB">
                                                            AB
                                                        </option>
                                                        <option value="O">
                                                            O
                                                        </option>
                                                    </select>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Etnis
                                                    </label>
                                                    <select
                                                        className="form-control form-select"
                                                        value={
                                                            editData.etnis || ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "etnis",
                                                                e.target.value,
                                                            )
                                                        }
                                                    >
                                                        <option value="">
                                                            Pilih
                                                        </option>
                                                        <option value="Jawa">
                                                            Jawa
                                                        </option>
                                                        <option value="Tionghoa">
                                                            Tionghoa
                                                        </option>
                                                        <option value="Batak">
                                                            Batak
                                                        </option>
                                                        <option value="Menado">
                                                            Menado
                                                        </option>
                                                        <option value="Lainnya">
                                                            Lainnya
                                                        </option>
                                                    </select>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Pendidikan
                                                    </label>
                                                    <select
                                                        className="form-control form-select"
                                                        value={
                                                            editData.education ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "education",
                                                                e.target.value,
                                                            )
                                                        }
                                                    >
                                                        <option value="">
                                                            Pilih
                                                        </option>
                                                        <option value="SD">
                                                            SD
                                                        </option>
                                                        <option value="SMP">
                                                            SMP
                                                        </option>
                                                        <option value="SMA">
                                                            SMA
                                                        </option>
                                                        <option value="D3">
                                                            D3
                                                        </option>
                                                        <option value="S1">
                                                            S1
                                                        </option>
                                                        <option value="S2">
                                                            S2
                                                        </option>
                                                        <option value="S3">
                                                            S3
                                                        </option>
                                                    </select>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Jurusan
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.jurusan ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "jurusan",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Profesi
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.occupation ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "occupation",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Nomor Induk Siswa
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nomor_induk_siswa ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nomor_induk_siswa",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Step 2: Alamat & Kontak */}
                                    {editStep === 2 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Alamat & Kontak
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-8">
                                                    <label className="form-label">
                                                        Alamat Tinggal
                                                    </label>
                                                    <textarea
                                                        className="form-control"
                                                        rows="2"
                                                        value={
                                                            editData.address ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "address",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Kode Pos
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.postal_code ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "postal_code",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-8">
                                                    <label className="form-label">
                                                        Alamat Domisili
                                                    </label>
                                                    <textarea
                                                        className="form-control"
                                                        rows="2"
                                                        value={
                                                            editData.alamat_domisili ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "alamat_domisili",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Kode Pos Domisili
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.kode_pos_domisili ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "kode_pos_domisili",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        No. Telp Rumah
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.no_telp_rumah ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "no_telp_rumah",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        No. HP/WhatsApp
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.whatsapp_number ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "whatsapp_number",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-12">
                                                    <label className="form-label">
                                                        Email
                                                    </label>
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        value={
                                                            editData.email || ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "email",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-12">
                                                    <label className="form-label">
                                                        RFID
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.rfid || ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "rfid",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                    <small className="text-muted">
                                                        Opsional - Nomor kartu
                                                        RFID/NFC anggota
                                                    </small>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Step 3: Data Keluarga */}
                                    {editStep === 3 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Data Keluarga
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Status Pernikahan
                                                    </label>
                                                    <select
                                                        className="form-control form-select"
                                                        value={
                                                            editData.marital_status ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "marital_status",
                                                                e.target.value,
                                                            )
                                                        }
                                                    >
                                                        <option value="">
                                                            Pilih
                                                        </option>
                                                        <option value="Belum Menikah">
                                                            Belum Menikah
                                                        </option>
                                                        <option value="Menikah">
                                                            Menikah
                                                        </option>
                                                        <option value="Duda">
                                                            Duda
                                                        </option>
                                                        <option value="Janda">
                                                            Janda
                                                        </option>
                                                    </select>
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nomor ID Pasangan
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nomor_id_pasangan ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nomor_id_pasangan",
                                                                e.target.value,
                                                            )
                                                        }
                                                        disabled={
                                                            editData.marital_status !==
                                                            "Menikah"
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nama Ayah
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.father_name ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "father_name",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nama Ibu
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.mother_name ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "mother_name",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Step 4: Data Baptis */}
                                    {editStep === 4 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Data Baptis
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Status Baptis
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.status_baptis ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "status_baptis",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Tanggal Baptis
                                                    </label>
                                                    <input
                                                        type="date"
                                                        className="form-control"
                                                        value={
                                                            editData.baptism_date ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "baptism_date",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nomor Induk Baptis
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nomor_induk_baptis ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nomor_induk_baptis",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Jam Baptis
                                                    </label>
                                                    <input
                                                        type="time"
                                                        className="form-control"
                                                        value={
                                                            editData.jam_baptis ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "jam_baptis",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-12">
                                                    <label className="form-label">
                                                        Tempat Baptis
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.baptism_place ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "baptism_place",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-12">
                                                    <label className="form-label">
                                                        Nama Pendeta
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nama_pendeta ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nama_pendeta",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nama Pengesah Satu
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nama_pengesah_satu ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nama_pengesah_satu",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Jabatan Pengesah Satu
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.jabatan_pengesah_satu ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "jabatan_pengesah_satu",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nama Pengesah Dua
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nama_pengesah_dua ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nama_pengesah_dua",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Jabatan Pengesah Dua
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.jabatan_pengesah_dua ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "jabatan_pengesah_dua",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Step 5: Data Gereja & Sidi */}
                                    {editStep === 5 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Data Gereja & Sidi
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nomor Induk Gereja
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nomor_induk_gereja ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nomor_induk_gereja",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Gereja Asal
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.previous_church ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "previous_church",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-12 mt-3">
                                                    <h6 className="text-sm text-neutral-600 mb-3">
                                                        Data Sidi
                                                    </h6>
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Tanggal Sidi
                                                    </label>
                                                    <input
                                                        type="date"
                                                        className="form-control"
                                                        value={
                                                            editData.sidi_date ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "sidi_date",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Jam Sidi
                                                    </label>
                                                    <input
                                                        type="time"
                                                        className="form-control"
                                                        value={
                                                            editData.jam_sidi ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "jam_sidi",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-4">
                                                    <label className="form-label">
                                                        Nomor Induk Sidi
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nomor_induk_sidi ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nomor_induk_sidi",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Tempat Sidi
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.sidi_place ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "sidi_place",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nama Pendeta Sidi
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nama_pendeta_sidi ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nama_pendeta_sidi",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nama Pengesah Satu Sidi
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nama_pengesah_satu_sidi ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nama_pengesah_satu_sidi",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Jabatan Pengesah Satu
                                                        Sidi
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.jabatan_pengesah_satu_sidi ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "jabatan_pengesah_satu_sidi",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nama Pengesah Dua Sidi
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nama_pengesah_dua_sidi ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nama_pengesah_dua_sidi",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Jabatan Pengesah Dua
                                                        Sidi
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.jabatan_pengesah_dua_sidi ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "jabatan_pengesah_dua_sidi",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Step 6: Data Kematian */}
                                    {editStep === 6 && (
                                        <div>
                                            <h6 className="text-md text-neutral-500 mb-3">
                                                Data Kematian (Opsional)
                                            </h6>
                                            <div className="row gy-3">
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Tanggal Meninggal
                                                    </label>
                                                    <input
                                                        type="date"
                                                        className="form-control"
                                                        value={
                                                            editData.tanggal_meninggal ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "tanggal_meninggal",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Jam Meninggal
                                                    </label>
                                                    <input
                                                        type="time"
                                                        className="form-control"
                                                        value={
                                                            editData.jam_meninggal ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "jam_meninggal",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Lokasi Pemakaman
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.lokasi_pemakaman ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "lokasi_pemakaman",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <label className="form-label">
                                                        Nama Pendeta Pemakaman
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={
                                                            editData.nama_pendeta_pemakaman ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            updateEditData(
                                                                "nama_pendeta_pemakaman",
                                                                e.target.value,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    {editStep > 1 && (
                                        <button
                                            type="button"
                                            className="btn btn-neutral-500"
                                            onClick={() =>
                                                setEditStep(editStep - 1)
                                            }
                                        >
                                            <i className="ri-arrow-left-line me-1"></i>{" "}
                                            Kembali
                                        </button>
                                    )}
                                    {editStep < 6 ? (
                                        <button
                                            type="button"
                                            className="btn btn-primary-600"
                                            onClick={() =>
                                                setEditStep(editStep + 1)
                                            }
                                        >
                                            Selanjutnya{" "}
                                            <i className="ri-arrow-right-line ms-1"></i>
                                        </button>
                                    ) : (
                                        <>
                                            <button
                                                type="button"
                                                className="btn btn-secondary"
                                                onClick={() => {
                                                    setShowEditModal(false);
                                                    setEditStep(1);
                                                }}
                                            >
                                                Batal
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-primary"
                                                onClick={handleSaveEdit}
                                            >
                                                <i className="ri-save-line me-1"></i>{" "}
                                                Simpan
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop fade show"></div>
                </>
            )}

            {/* Toast Notification */}
            {showToast && (
                <div
                    className="position-fixed top-0 end-0 p-3"
                    style={{ zIndex: 9999 }}
                >
                    <div
                        className={`toast show align-items-center text-white bg-${toastType} border-0`}
                        role="alert"
                        style={{ minWidth: "300px" }}
                    >
                        <div className="d-flex">
                            <div className="toast-body">
                                <div className="d-flex align-items-center gap-2">
                                    <i
                                        className={`ri-${toastType === "success" ? "check-circle" : "error-warning"}-line fs-5`}
                                    ></i>
                                    <span>{toastMessage}</span>
                                </div>
                            </div>
                            <button
                                type="button"
                                className="btn-close btn-close-white me-2 m-auto"
                                onClick={() => setShowToast(false)}
                            ></button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
