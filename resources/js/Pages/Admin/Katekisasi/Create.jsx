import { Head, Link, router } from "@inertiajs/react";
import { useMemo, useState, useEffect } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import MemberCombobox from "@/Components/Admin/MemberCombobox";
import { buildKatekisasiPdf } from "@/Helper/katekisasiPdf";
import { formatDateForInput } from "@/utils/dateFormatter";

const buildInitialForm = (selectedMember) => {
    const member = selectedMember || {};
    const profile = member.profile || {};

    return {
        namaLengkap: member.name || "",
        tempatLahir: profile.birth_place || "",
        tanggalLahir: profile.birth_date || "",
        tempatBaptis: profile.baptism_place || "",
        tanggalBaptis: profile.baptism_date || "",
        alamat: profile.address || "",
        telepon: member.whatsapp || "",
        ayahNama: profile.father_name || "",
        ayahAnggotaGereja: "",
        ibuNama: profile.mother_name || "",
        ibuAnggotaGereja: "",
        alamatOrangtua: "",
        tempatPermohonan: "Purwokerto",
        tanggalPermohonan: "",
        pemohonNama: member.name || "",
    };
};

export default function CreateKatekisasi({ members }) {
    const memberOptions = members || [];

    const [selectedUserId, setSelectedUserId] = useState("");

    const [autoFillEnabled, setAutoFillEnabled] = useState(false);

    const selectedMember = useMemo(
        () =>
            memberOptions.find(
                (m) => String(m.user_id) === String(selectedUserId),
            ),
        [memberOptions, selectedUserId],
    );

    const [formData, setFormData] = useState(() => buildInitialForm(null));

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

    const handleMemberChange = (memberData) => {
        // MemberCombobox now passes full object
        const userId =
            typeof memberData === "object" ? memberData.user_id : memberData;
        setSelectedUserId(userId);

        if (autoFillEnabled) {
            // If we got full object, use it directly
            const nextMember =
                typeof memberData === "object"
                    ? memberData
                    : memberOptions.find(
                          (m) => String(m.user_id) === String(userId),
                      );
            setFormData(buildInitialForm(nextMember));
        }
    };

    // Auto-fill when toggle is enabled
    useEffect(() => {
        if (autoFillEnabled && selectedUserId) {
            const member = memberOptions.find(
                (m) => String(m.user_id) === String(selectedUserId),
            );
            if (member) {
                setFormData(buildInitialForm(member));
            }
        }
    }, [autoFillEnabled, selectedUserId, memberOptions]);

    const handlePreviewPdf = async () => {
        const doc = await buildKatekisasiPdf({ formData, churchInfo, logoUrl });
        const pdfBlob = doc.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(pdfUrl, "_blank", "noopener,noreferrer");
    };

    const handleDownloadPdf = async () => {
        const doc = await buildKatekisasiPdf({ formData, churchInfo, logoUrl });
        doc.save("form-katekisasi.pdf");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        router.post(route("admin.katekisasi.store"), {
            user_id: selectedUserId,
            form_data: formData,
        });
    };

    return (
        <AdminLayout>
            <Head title="Tambah Katekisasi" />

            <div className="dashboard-main-body">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                    <h6 className="fw-semibold mb-0">
                        Tambah Pengajuan Katekisasi
                    </h6>
                    <ul className="d-flex align-items-center gap-2">
                        <li className="fw-medium">
                            <Link
                                href={route("admin.dashboard")}
                                className="d-flex align-items-center gap-1 hover-text-primary"
                            >
                                <iconify-icon
                                    icon="solar:home-smile-angle-outline"
                                    className="icon text-lg"
                                ></iconify-icon>
                                Dashboard
                            </Link>
                        </li>
                        <li>-</li>
                        <li className="fw-medium">
                            <Link
                                href={route("admin.katekisasi.index")}
                                className="hover-text-primary"
                            >
                                Katekisasi
                            </Link>
                        </li>
                        <li>-</li>
                        <li className="fw-medium">Tambah</li>
                    </ul>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="card mb-24">
                        <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center justify-content-between flex-wrap gap-3">
                            <h5 className="card-title mb-0">Data Pengajuan</h5>
                            <div className="d-flex gap-2">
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
                                    onClick={handleDownloadPdf}
                                >
                                    Download PDF
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-success"
                                >
                                    Simpan Pengajuan
                                </button>
                            </div>
                        </div>
                        <div className="card-body">
                            <style>{`
                                /* Force Bootstrap toggle styling */
                                .bootstrap-toggle-override.form-check-input[type="checkbox"] {
                                    width: 3em;
                                    height: 1.5em;
                                    margin-top: 0;
                                    margin-bottom: 0.5rem;
                                    vertical-align: top;
                                    background-color: #dee2e6;
                                    border: 1px solid rgba(0, 0, 0, 0.25);
                                    border-radius: 2em;
                                    appearance: none;
                                    -webkit-appearance: none;
                                    -moz-appearance: none;
                                    cursor: pointer;
                                    flex-shrink: 0;
                                    position: relative;
                                    display: block;
                                }
                                /* Hide any other pseudo-elements */
                                .bootstrap-toggle-override.form-check-input[type="checkbox"]::before {
                                    display: none !important;
                                }
                                /* Only use ::after for the white ball */
                                .bootstrap-toggle-override.form-check-input[type="checkbox"]::after {
                                    content: '';
                                    position: absolute;
                                    top: 50%;
                                    left: 2px;
                                    width: calc(1.5em - 4px);
                                    height: calc(1.5em - 4px);
                                    background-color: #fff;
                                    border-radius: 50%;
                                    transform: translateY(-50%);
                                    transition: left 0.15s ease-in-out, transform 0.15s ease-in-out;
                                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
                                }
                                .bootstrap-toggle-override.form-check-input[type="checkbox"]:checked {
                                    background-color: #0d6efd;
                                    border-color: #0d6efd;
                                }
                                .bootstrap-toggle-override.form-check-input[type="checkbox"]:checked::after {
                                    left: calc(100% - 1.5em + 2px);
                                }
                                .bootstrap-toggle-override.form-check-input[type="checkbox"]:focus {
                                    box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
                                    outline: 0;
                                }
                                .bootstrap-toggle-override.form-check-input[type="checkbox"]:disabled {
                                    opacity: 0.5;
                                    cursor: not-allowed;
                                }
                                .toggle-label-block {
                                    display: block;
                                    margin-top: 0.5rem;
                                    cursor: pointer;
                                    user-select: none;
                                }
                            `}</style>
                            <div className="row g-3">
                                <div className="col-12 mb-3">
                                    <div
                                        className="form-check form-switch"
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "flex-start",
                                        }}
                                    >
                                        <input
                                            className="form-check-input bootstrap-toggle-override"
                                            type="checkbox"
                                            role="switch"
                                            id="autoFillToggle"
                                            checked={autoFillEnabled}
                                            onChange={(e) =>
                                                setAutoFillEnabled(
                                                    e.target.checked,
                                                )
                                            }
                                        />
                                        <label
                                            className="form-check-label toggle-label-block"
                                            htmlFor="autoFillToggle"
                                        >
                                            Ambil data dari database
                                        </label>
                                        <small
                                            className="text-secondary-light"
                                            style={{
                                                marginTop: "0.25rem",
                                            }}
                                        >
                                            Aktifkan untuk mengisi kolom
                                            otomatis dari data profil anggota
                                        </small>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">
                                        Pilih Anggota
                                    </label>
                                    <MemberCombobox
                                        value={selectedUserId}
                                        onChange={handleMemberChange}
                                        placeholder="Pilih anggota..."
                                        disabled={!autoFillEnabled}
                                    />
                                    {!autoFillEnabled && (
                                        <small className="text-secondary-light d-block mt-1">
                                            Aktifkan toggle di atas untuk
                                            memilih dari database
                                        </small>
                                    )}
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">
                                        Nama lengkap <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.namaLengkap}
                                        onChange={(e) =>
                                            handleChange(
                                                "namaLengkap",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        Tempat lahir <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.tempatLahir}
                                        onChange={(e) =>
                                            handleChange(
                                                "tempatLahir",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">
                                        Tanggal lahir <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={formatDateForInput(
                                            formData.tanggalLahir,
                                        )}
                                        onChange={(e) =>
                                            handleChange(
                                                "tanggalLahir",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">
                                        No. Telp / HP <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.telepon}
                                        onChange={(e) =>
                                            handleChange(
                                                "telepon",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        Tempat baptis <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.tempatBaptis}
                                        onChange={(e) =>
                                            handleChange(
                                                "tempatBaptis",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">
                                        Tanggal baptis <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={formatDateForInput(
                                            formData.tanggalBaptis,
                                        )}
                                        onChange={(e) =>
                                            handleChange(
                                                "tanggalBaptis",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">
                                        Alamat jelas <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.alamat}
                                        onChange={(e) =>
                                            handleChange(
                                                "alamat",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        Nama orang tua (Ayah) <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.ayahNama}
                                        onChange={(e) =>
                                            handleChange(
                                                "ayahNama",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">
                                        Anggota gereja (Ayah) <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.ayahAnggotaGereja}
                                        onChange={(e) =>
                                            handleChange(
                                                "ayahAnggotaGereja",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">
                                        Alamat orangtua <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.alamatOrangtua}
                                        onChange={(e) =>
                                            handleChange(
                                                "alamatOrangtua",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        Nama orang tua (Ibu) <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.ibuNama}
                                        onChange={(e) =>
                                            handleChange(
                                                "ibuNama",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">
                                        Anggota gereja (Ibu) <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.ibuAnggotaGereja}
                                        onChange={(e) =>
                                            handleChange(
                                                "ibuAnggotaGereja",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">
                                        Tanggal permohonan <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={formatDateForInput(
                                            formData.tanggalPermohonan,
                                        )}
                                        onChange={(e) =>
                                            handleChange(
                                                "tanggalPermohonan",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">
                                        Tempat permohonan <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.tempatPermohonan}
                                        onChange={(e) =>
                                            handleChange(
                                                "tempatPermohonan",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">
                                        Nama pemohon (ttd) <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.pemohonNama}
                                        onChange={(e) =>
                                            handleChange(
                                                "pemohonNama",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mt-16">
                                <small className="text-secondary-light">
                                    Kamu bisa Preview/Download PDF dulu, lalu
                                    Simpan Pengajuan.
                                </small>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
