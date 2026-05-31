import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import MemberCombobox from "@/Components/Admin/MemberCombobox";
import { buildAtestasiPdf } from "@/Helper/atestasiPdf";
import { formatDateForInput } from "@/utils/dateFormatter";

const emptyMember = {
    name: "",
    birthPlace: "",
    birthDate: "",
    gender: "L",
    relation: "",
    user_id: null, // null for manual entry
};

export default function CreateAtestasi({ members }) {
    const memberOptions = members || [];

    const [formData, setFormData] = useState({
        nomorSurat: "",
        lampiran: "-",
        perihal: "Surat Attestasi (Pindah Keanggotaan Gereja)",
        kepada: "Ketua MPH Jemaat",
        tujuanGereja: "",
        tujuanAlamat: "",
        tujuanKota: "",
        tempatTerbit: "Purwokerto",
        tanggalTerbit: "",
        tanggalPermohonan: "",
        anggota: [], // Default 0 anggota
        keteranganTambahan: "",
        ketuaNama: "",
        pendetaNama: "",
    });

    const [previewData, setPreviewData] = useState(null);
    const [savedAt, setSavedAt] = useState(null);

    // Modal states
    const [showChoiceModal, setShowChoiceModal] = useState(false);
    const [showImportModal, setShowImportModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [selectedMemberId, setSelectedMemberId] = useState("");
    const [selectedMemberData, setSelectedMemberData] = useState(null);

    const churchInfo = {
        name: "Gereja Kristen Indonesia (GKI) Martadireja",
        address:
            "Jl. Martadireja 1 No.784, Kejawar, Arcawinangun, Kec. Purwokerto Tim., Kabupaten Banyumas, Jawa Tengah 53312",
        phone: "(0281) 637980",
    };

    const logoUrl = null; // Logo will be handled by PDF generator

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleMemberChange = (index, field, value) => {
        setFormData((prev) => {
            const updatedMembers = prev.anggota.map((member, idx) => {
                if (idx !== index) return member;
                return {
                    ...member,
                    [field]: value,
                };
            });

            return {
                ...prev,
                anggota: updatedMembers,
            };
        });
    };

    const addMember = () => {
        setShowChoiceModal(true);
    };

    const handleManualAdd = () => {
        setFormData((prev) => ({
            ...prev,
            anggota: [...prev.anggota, { ...emptyMember }],
        }));
        setShowChoiceModal(false);
    };

    const handleImportAdd = () => {
        setShowChoiceModal(false);
        setShowImportModal(true);
        setSelectedMemberId("");
        setSelectedMemberData(null);
    };

    const handleMemberSelect = (memberData) => {
        console.log("Selected Member Data (full object):", memberData);
        // MemberCombobox now passes full member object
        setSelectedMemberId(memberData.user_id);
        setSelectedMemberData(memberData);
    };

    const handleSaveImportedMember = () => {
        console.log("Save clicked, selectedMemberData:", selectedMemberData);
        if (!selectedMemberData) {
            console.log("No member data, returning");
            return;
        }

        const profile = selectedMemberData.profile || {};
        const newMember = {
            name: selectedMemberData.name || "",
            birthPlace: profile.birth_place || "",
            birthDate: profile.birth_date || "",
            gender:
                profile.gender &&
                (profile.gender === "L" || profile.gender === "P")
                    ? profile.gender
                    : "L",
            relation: "", // Keterangan tetap kosong
            user_id: selectedMemberData.user_id, // Store user_id for imported member
        };

        console.log("Adding new member:", newMember);

        setFormData((prev) => ({
            ...prev,
            anggota: [...prev.anggota, newMember],
        }));

        // Reset and close modal
        setShowImportModal(false);
        setSelectedMemberId("");
        setSelectedMemberData(null);
    };

    const removeMember = (index) => {
        setFormData((prev) => ({
            ...prev,
            anggota: prev.anggota.filter((_, idx) => idx !== index),
        }));
    };

    const handleSave = () => {
        setPreviewData({ ...formData });
        setSavedAt(new Date());
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate at least one member
        if (formData.anggota.length === 0) {
            setErrorMessages(["Minimal harus ada 1 anggota yang pindah"]);
            setShowErrorModal(true);
            return;
        }

        // Validate required fields
        const errors = [];
        if (!formData.tujuanGereja) errors.push("Tujuan Gereja wajib diisi");
        if (!formData.tujuanKota) errors.push("Kota Tujuan wajib diisi");

        // Validate each member
        formData.anggota.forEach((member, index) => {
            if (!member.name)
                errors.push(`Nama anggota ke-${index + 1} wajib diisi`);
            if (
                !member.gender ||
                (member.gender !== "L" && member.gender !== "P")
            )
                errors.push(
                    `Jenis kelamin anggota ke-${index + 1} harus L atau P`,
                );
        });

        if (errors.length > 0) {
            setErrorMessages(errors);
            setShowErrorModal(true);
            return;
        }

        // Prepare data for backend
        const submitData = {
            destination_church: formData.tujuanGereja,
            destination_city: formData.tujuanKota,
            reason: formData.keteranganTambahan,
            members: formData.anggota.map((member) => ({
                name: member.name,
                birthPlace: member.birthPlace || "",
                birthDate: member.birthDate || "",
                gender: member.gender,
                relation: member.relation || "",
                user_id: member.user_id || null, // Will be null for manual entry
            })),
            form_data: formData, // Send full form data for PDF generation
        };

        console.log("Submitting data:", submitData);

        router.post(route("admin.atestasi.store"), submitData, {
            onSuccess: () => {
                console.log("Success! Redirecting...");
            },
            onError: (errors) => {
                console.error("Validation errors:", errors);
                const errorList = Object.values(errors).flat();
                setErrorMessages(errorList);
                setShowErrorModal(true);
            },
        });
    };

    const handleCreatePdf = async () => {
        const doc = await buildAtestasiPdf({ formData, churchInfo, logoUrl });
        doc.save("surat-atestasi.pdf");
    };

    const handlePreviewPdf = async () => {
        const doc = await buildAtestasiPdf({ formData, churchInfo, logoUrl });
        const pdfBlob = doc.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(pdfUrl, "_blank", "noopener,noreferrer");
    };

    return (
        <AdminLayout>
            <Head title="Create Atestasi" />

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                <h6 className="fw-semibold mb-0">Create Atestasi</h6>
                <ul className="d-flex align-items-center gap-2">
                    <li className="fw-medium">
                        <a
                            href="/dashboard"
                            className="d-flex align-items-center gap-1 hover-text-primary"
                        >
                            <iconify-icon
                                icon="solar:home-smile-angle-outline"
                                className="icon text-lg"
                            ></iconify-icon>
                            Dashboard
                        </a>
                    </li>
                    <li>-</li>
                    <li className="fw-medium">Create Atestasi</li>
                </ul>
            </div>

            <div className="card mb-24">
                <div className="card-header border-bottom bg-base py-16 px-24">
                    <h5 className="card-title mb-0">
                        Informasi Gereja (Data Header Surat)
                    </h5>
                </div>
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-12">
                            <label className="form-label">Nama Gereja</label>
                            <input
                                type="text"
                                className="form-control"
                                value={churchInfo.name}
                                readOnly
                            />
                        </div>
                        <div className="col-12">
                            <label className="form-label">Alamat</label>
                            <textarea
                                className="form-control"
                                rows={2}
                                value={churchInfo.address}
                                readOnly
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Telepon</label>
                            <input
                                type="text"
                                className="form-control"
                                value={churchInfo.phone}
                                readOnly
                            />
                        </div>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="card mb-24">
                    <div className="card-header border-bottom bg-base py-16 px-24">
                        <h5 className="card-title mb-0">Informasi Surat</h5>
                    </div>
                    <div className="card-body">
                        <div className="row g-3">
                            <div className="col-md-4">
                                <label className="form-label">
                                    Nomor Surat
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Contoh: 02/MPH-GKI-MRD/2025"
                                    value={formData.nomorSurat}
                                    onChange={(event) =>
                                        handleChange(
                                            "nomorSurat",
                                            event.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Lampiran</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.lampiran}
                                    onChange={(event) =>
                                        handleChange(
                                            "lampiran",
                                            event.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Perihal</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.perihal}
                                    onChange={(event) =>
                                        handleChange(
                                            "perihal",
                                            event.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Kepada</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Contoh: Ketua MPH Jemaat"
                                    value={formData.kepada}
                                    onChange={(event) =>
                                        handleChange(
                                            "kepada",
                                            event.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">
                                    Tujuan Gereja <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Nama gereja tujuan"
                                    value={formData.tujuanGereja}
                                    onChange={(event) =>
                                        handleChange(
                                            "tujuanGereja",
                                            event.target.value,
                                        )
                                    }
                                    required
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">
                                    Tanggal Terbit <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={formatDateForInput(
                                        formData.tanggalTerbit,
                                    )}
                                    onChange={(event) =>
                                        handleChange(
                                            "tanggalTerbit",
                                            event.target.value,
                                        )
                                    }
                                    required
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">
                                    Alamat Gereja Tujuan <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Alamat lengkap gereja tujuan"
                                    value={formData.tujuanAlamat}
                                    onChange={(event) =>
                                        handleChange(
                                            "tujuanAlamat",
                                            event.target.value,
                                        )
                                    }
                                    required
                                />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">Kota <span className="text-danger">*</span></label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Kecamatan/Kota"
                                    value={formData.tujuanKota}
                                    onChange={(event) =>
                                        handleChange(
                                            "tujuanKota",
                                            event.target.value,
                                        )
                                    }
                                    required
                                />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">
                                    Tempat Terbit <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.tempatTerbit}
                                    onChange={(event) =>
                                        handleChange(
                                            "tempatTerbit",
                                            event.target.value,
                                        )
                                    }
                                    required
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">
                                    Tanggal Permohonan <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={formatDateForInput(
                                        formData.tanggalPermohonan,
                                    )}
                                    onChange={(event) =>
                                        handleChange(
                                            "tanggalPermohonan",
                                            event.target.value,
                                        )
                                    }
                                    required
                                />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">
                                    Nama Ketua Majelis <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Nama lengkap Ketua Majelis"
                                    value={formData.ketuaNama}
                                    onChange={(event) =>
                                        handleChange(
                                            "ketuaNama",
                                            event.target.value,
                                        )
                                    }
                                    required
                                />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">
                                    Nama Pendeta <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Nama lengkap Pendeta"
                                    value={formData.pendetaNama}
                                    onChange={(event) =>
                                        handleChange(
                                            "pendetaNama",
                                            event.target.value,
                                        )
                                    }
                                    required
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card mb-24">
                    <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center justify-content-between flex-wrap gap-3">
                        <h5 className="card-title mb-0">Data Jemaat Pindah</h5>
                        <button
                            type="button"
                            className="btn btn-outline-primary btn-sm"
                            onClick={addMember}
                        >
                            Tambah Anggota
                        </button>
                    </div>
                    <div className="card-body">
                        <div className="table-responsive">
                            <table className="table bordered-table mb-0">
                                <thead>
                                    <tr>
                                        <th style={{ width: "60px" }}>No</th>
                                        <th>Nama</th>
                                        <th>Tempat Lahir</th>
                                        <th>Tanggal Lahir</th>
                                        <th
                                            style={{
                                                width: "100px",
                                                minWidth: "100px",
                                            }}
                                        >
                                            L/P
                                        </th>
                                        <th>Keterangan</th>
                                        <th style={{ width: "80px" }}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {formData.anggota.map((member, index) => (
                                        <tr key={`member-${index}`}>
                                            <td className="align-middle">
                                                {index + 1}
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Nama lengkap *"
                                                    value={member.name}
                                                    onChange={(event) =>
                                                        handleMemberChange(
                                                            index,
                                                            "name",
                                                            event.target.value,
                                                        )
                                                    }
                                                    required
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Kota lahir"
                                                    value={member.birthPlace}
                                                    onChange={(event) =>
                                                        handleMemberChange(
                                                            index,
                                                            "birthPlace",
                                                            event.target.value,
                                                        )
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    value={formatDateForInput(
                                                        member.birthDate,
                                                    )}
                                                    onChange={(event) =>
                                                        handleMemberChange(
                                                            index,
                                                            "birthDate",
                                                            event.target.value,
                                                        )
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <select
                                                    className="form-select"
                                                    value={member.gender || "L"}
                                                    onChange={(event) =>
                                                        handleMemberChange(
                                                            index,
                                                            "gender",
                                                            event.target.value,
                                                        )
                                                    }
                                                >
                                                    <option value="L">L</option>
                                                    <option value="P">P</option>
                                                </select>
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Kepala keluarga / Anak"
                                                    value={member.relation}
                                                    onChange={(event) =>
                                                        handleMemberChange(
                                                            index,
                                                            "relation",
                                                            event.target.value,
                                                        )
                                                    }
                                                />
                                            </td>
                                            <td className="text-center">
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() =>
                                                        removeMember(index)
                                                    }
                                                >
                                                    <i className="ri-delete-bin-line"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="card mb-24">
                    <div className="card-header border-bottom bg-base py-16 px-24">
                        <h5 className="card-title mb-0">Keterangan Tambahan</h5>
                    </div>
                    <div className="card-body">
                        <textarea
                            className="form-control"
                            rows={4}
                            placeholder="Tambahkan keterangan jika diperlukan"
                            value={formData.keteranganTambahan}
                            onChange={(event) =>
                                handleChange(
                                    "keteranganTambahan",
                                    event.target.value,
                                )
                            }
                        />
                    </div>
                </div>

                <div className="d-flex flex-wrap gap-3 align-items-center">
                    <button type="submit" className="btn btn-success">
                        Simpan Pengajuan
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline-primary"
                        onClick={handlePreviewPdf}
                    >
                        Preview PDF
                    </button>
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleCreatePdf}
                    >
                        Download PDF
                    </button>
                    <span className="text-secondary-light d-flex align-items-center">
                        Klik "Simpan Pengajuan" untuk menyimpan ke database
                    </span>
                </div>
            </form>

            {previewData && (
                <div className="card mt-24">
                    <div className="card-header border-bottom bg-base py-16 px-24">
                        <h5 className="card-title mb-0">Pratinjau Data</h5>
                    </div>
                    <div className="card-body">
                        {savedAt && (
                            <p className="text-success-600 fw-medium mb-12">
                                Data tersimpan sementara pada{" "}
                                {savedAt.toLocaleString()}.
                            </p>
                        )}
                        <pre className="mb-0">
                            {JSON.stringify(previewData, null, 2)}
                        </pre>
                    </div>
                </div>
            )}

            {/* Modal Pilihan: Manual atau Import DB */}
            {showChoiceModal && (
                <div
                    className="modal fade show d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Pilih Metode Input
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowChoiceModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <p className="text-secondary-light mb-3">
                                    Pilih cara menambahkan anggota:
                                </p>
                                <div className="d-grid gap-3">
                                    <button
                                        type="button"
                                        className="btn btn-outline-primary btn-lg"
                                        onClick={handleManualAdd}
                                    >
                                        <i className="ri-edit-line me-2"></i>
                                        Manual
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary btn-lg"
                                        onClick={handleImportAdd}
                                    >
                                        <i className="ri-database-2-line me-2"></i>
                                        Import DB
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Import dari Database */}
            {showImportModal && (
                <div
                    className="modal fade show d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Import Data dari Database
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowImportModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <label className="form-label">
                                    Pilih Anggota
                                </label>
                                <MemberCombobox
                                    value={selectedMemberId}
                                    onChange={handleMemberSelect}
                                    placeholder="Cari nama anggota..."
                                />

                                {selectedMemberData && (
                                    <div className="mt-3 p-3 bg-light rounded">
                                        <h6 className="mb-2">
                                            Data yang akan diimport:
                                        </h6>
                                        <ul className="mb-0">
                                            <li>
                                                <strong>Nama:</strong>{" "}
                                                {selectedMemberData.name}
                                            </li>
                                            <li>
                                                <strong>Tempat Lahir:</strong>{" "}
                                                {selectedMemberData.profile
                                                    ?.birth_place || "-"}
                                            </li>
                                            <li>
                                                <strong>Tanggal Lahir:</strong>{" "}
                                                {selectedMemberData.profile
                                                    ?.birth_date || "-"}
                                            </li>
                                            <li>
                                                <strong>Gender:</strong>{" "}
                                                {selectedMemberData.profile
                                                    ?.gender || "L"}
                                            </li>
                                            <li className="text-muted">
                                                <em>
                                                    Keterangan: (akan diisi
                                                    manual)
                                                </em>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowImportModal(false)}
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handleSaveImportedMember}
                                    disabled={!selectedMemberId}
                                >
                                    Simpan Profil
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Error Modal */}
            {showErrorModal && (
                <div
                    className="modal fade show d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header bg-danger-focus">
                                <h5 className="modal-title text-danger-main">
                                    <i className="ri-error-warning-line me-2"></i>
                                    Informasi Wajib Diisi
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowErrorModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <p className="mb-3">
                                    Mohon lengkapi informasi berikut:
                                </p>
                                <ul className="text-danger-main">
                                    {errorMessages.map((error, index) => (
                                        <li key={index}>{error}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => setShowErrorModal(false)}
                                >
                                    Mengerti
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
