import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import ConfirmModal from "@/Components/ui/ConfirmModal";

export default function PendetaIndex({ pendetas, flash }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedPendeta, setSelectedPendeta] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [formData, setFormData] = useState({
        nama_pendeta: "",
        gambar: null,
        jabatan: "",
        quote: "",
        order: 0,
        periode: "",
        selesai: "",
        status: "active",
    });

    // Handle flash messages
    useEffect(() => {
        if (flash?.success) {
            console.log("Success:", flash.success);
            alert(flash.success);
        }
        if (flash?.error) {
            console.error("Error:", flash.error);
            alert(flash.error);
        }
    }, [flash]);

    const handleAdd = () => {
        setFormData({
            nama_pendeta: "",
            gambar: null,
            jabatan: "",
            quote: "",
            order: 0,
            periode: "",
            selesai: "",
            status: "active",
        });
        setImagePreview(null);
        setShowAddModal(true);
    };

    const handleEdit = (pendeta) => {
        setSelectedPendeta(pendeta);
        // Format date untuk input type="date" (YYYY-MM-DD)
        const formattedDate = pendeta.selesai
            ? pendeta.selesai.split("T")[0]
            : "";
        setFormData({
            nama_pendeta: pendeta.nama_pendeta,
            gambar: null,
            jabatan: pendeta.jabatan || "",
            quote: pendeta.quote || "",
            order: pendeta.order || 0,
            periode: pendeta.periode,
            selesai: formattedDate,
            status: pendeta.status,
        });
        setImagePreview(pendeta.gambar ? `/${pendeta.gambar}` : null);
        setShowEditModal(true);
    };

    const handleViewDetail = (pendeta) => {
        setSelectedPendeta(pendeta);
        setShowDetailModal(true);
    };

    const handleDelete = (pendeta) => {
        console.log("handleDelete called with:", pendeta);
        setSelectedPendeta(pendeta);
        setShowDeleteModal(true);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, gambar: file });
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmitAdd = (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append("nama_pendeta", formData.nama_pendeta);
        if (formData.gambar) data.append("gambar", formData.gambar);
        data.append("jabatan", formData.jabatan);
        data.append("quote", formData.quote);
        data.append("order", formData.order);
        data.append("periode", formData.periode);
        data.append("selesai", formData.selesai);
        data.append("status", formData.status);

        router.post(route("admin.pendeta.store"), data, {
            onSuccess: () => {
                setShowAddModal(false);
                setImagePreview(null);
                router.reload({ only: ["pendetas"] });
            },
            onError: (errors) => {
                console.error("Error adding pendeta:", errors);
                alert(
                    "Gagal menambahkan data. Silakan cek console untuk detail error.",
                );
            },
            preserveScroll: true,
            forceFormData: true,
        });
    };

    const handleSubmitEdit = (e) => {
        e.preventDefault();

        console.log("=== EDIT SUBMIT START ===");
        console.log("Selected Pendeta:", selectedPendeta);
        console.log("Form Data:", formData);

        const data = new FormData();
        data.append("_method", "PUT");
        data.append("nama_pendeta", formData.nama_pendeta);
        if (formData.gambar) data.append("gambar", formData.gambar);
        data.append("jabatan", formData.jabatan || "");
        data.append("quote", formData.quote || "");
        data.append("order", formData.order || 0);
        data.append("periode", formData.periode);
        data.append("selesai", formData.selesai);
        data.append("status", formData.status);

        router.post(route("admin.pendeta.update", selectedPendeta.id), data, {
            onSuccess: (response) => {
                console.log("Update successful:", response);
                setShowEditModal(false);
                setSelectedPendeta(null);
                setImagePreview(null);
                router.reload({ only: ["pendetas"] });
            },
            onError: (errors) => {
                console.error("Error updating pendeta:", errors);
                alert(
                    "Gagal mengupdate data. Silakan cek console untuk detail error.",
                );
            },
            onFinish: () => {
                console.log("=== EDIT SUBMIT FINISH ===");
            },
            preserveScroll: true,
            forceFormData: true,
        });
    };

    const confirmDelete = () => {
        if (selectedPendeta) {
            console.log("Deleting pendeta:", selectedPendeta);
            console.log("Pendeta ID:", selectedPendeta.id);
            console.log(
                "Route:",
                route("admin.pendeta.destroy", selectedPendeta.id),
            );

            router.delete(route("admin.pendeta.destroy", selectedPendeta.id), {
                onSuccess: () => {
                    console.log("Delete successful");
                    setShowDeleteModal(false);
                    setSelectedPendeta(null);
                    router.reload({ only: ["pendetas"] });
                },
                onError: (errors) => {
                    console.error("Error deleting pendeta:", errors);
                    alert(
                        "Gagal menghapus data. Silakan cek console untuk detail error.",
                    );
                },
                preserveScroll: true,
            });
        } else {
            console.error("No pendeta selected for deletion");
            alert("Tidak ada data yang dipilih untuk dihapus");
        }
    };

    const handleMoveUp = (pendeta) => {
        if (pendeta.order <= 1) {
            alert("Pendeta sudah berada di urutan paling atas");
            return;
        }

        router.post(
            route("admin.pendeta.move-up", pendeta.id),
            {},
            {
                onSuccess: () => {
                    router.reload({ only: ["pendetas"] });
                },
                onError: (errors) => {
                    console.error("Error moving pendeta up:", errors);
                    alert("Gagal mengubah urutan");
                },
                preserveScroll: true,
            },
        );
    };

    const handleMoveDown = (pendeta) => {
        const maxOrder = Math.max(...pendetas.map((p) => p.order));
        if (pendeta.order >= maxOrder) {
            alert("Pendeta sudah berada di urutan paling bawah");
            return;
        }

        router.post(
            route("admin.pendeta.move-down", pendeta.id),
            {},
            {
                onSuccess: () => {
                    router.reload({ only: ["pendetas"] });
                },
                onError: (errors) => {
                    console.error("Error moving pendeta down:", errors);
                    alert("Gagal mengubah urutan");
                },
                preserveScroll: true,
            },
        );
    };

    const filteredPendetas = pendetas.filter((pendeta) =>
        pendeta.nama_pendeta.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
        <AdminLayout>
            <Head title="Management Pendeta - Admin GKI" />

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">Management Pendeta</h5>
                    <button
                        onClick={handleAdd}
                        className="btn btn-primary text-sm btn-sm px-12 py-12 radius-8 d-flex align-items-center gap-2"
                    >
                        <i className="ri-add-line text-xl"></i>
                        Tambah Pendeta
                    </button>
                </div>

                <div className="card-body">
                    {/* Search */}
                    <div className="row mb-3">
                        <div className="col-md-6 ms-auto">
                            <div className="d-flex justify-content-md-end">
                                <div className="position-relative">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Cari pendeta..."
                                        value={searchTerm}
                                        onChange={(e) =>
                                            setSearchTerm(e.target.value)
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
                                    <th scope="col">No</th>
                                    <th scope="col">Gambar</th>
                                    <th scope="col">Nama Pendeta</th>
                                    <th scope="col">Jabatan</th>
                                    <th scope="col">Periode</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPendetas.length > 0 ? (
                                    filteredPendetas.map((pendeta, index) => (
                                        <tr key={pendeta.id}>
                                            <td>
                                                {String(index + 1).padStart(
                                                    2,
                                                    "0",
                                                )}
                                            </td>
                                            <td>
                                                {pendeta.gambar ? (
                                                    <img
                                                        src={`/${pendeta.gambar}`}
                                                        alt={
                                                            pendeta.nama_pendeta
                                                        }
                                                        style={{
                                                            width: "50px",
                                                            height: "50px",
                                                            objectFit: "cover",
                                                            borderRadius: "8px",
                                                        }}
                                                    />
                                                ) : (
                                                    <div
                                                        style={{
                                                            width: "50px",
                                                            height: "50px",
                                                            backgroundColor:
                                                                "#e9ecef",
                                                            borderRadius: "8px",
                                                            display: "flex",
                                                            alignItems:
                                                                "center",
                                                            justifyContent:
                                                                "center",
                                                        }}
                                                    >
                                                        <i className="ri-image-line text-muted"></i>
                                                    </div>
                                                )}
                                            </td>
                                            <td>
                                                <h6 className="text-md mb-0 fw-medium">
                                                    {pendeta.nama_pendeta}
                                                </h6>
                                            </td>
                                            <td>{pendeta.jabatan || "-"}</td>
                                            <td>{pendeta.periode}</td>
                                            <td>
                                                <span
                                                    className={`px-24 py-4 rounded-pill fw-medium text-sm ${
                                                        pendeta.status ===
                                                        "active"
                                                            ? "bg-success-focus text-success-main"
                                                            : "bg-neutral-200 text-neutral-600"
                                                    }`}
                                                >
                                                    {pendeta.status === "active"
                                                        ? "Aktif"
                                                        : "Tidak Aktif"}
                                                </span>
                                            </td>
                                            <td>
                                                {/* Move Up/Down Buttons */}
                                                <button
                                                    onClick={() =>
                                                        handleMoveUp(pendeta)
                                                    }
                                                    className="w-32-px h-32-px me-8 bg-info-focus text-info-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Pindah Ke Atas"
                                                    disabled={
                                                        pendeta.order <= 1
                                                    }
                                                    style={{
                                                        opacity:
                                                            pendeta.order <= 1
                                                                ? 0.5
                                                                : 1,
                                                        cursor:
                                                            pendeta.order <= 1
                                                                ? "not-allowed"
                                                                : "pointer",
                                                    }}
                                                >
                                                    <i className="ri-arrow-up-line"></i>
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleMoveDown(pendeta)
                                                    }
                                                    className="w-32-px h-32-px me-8 bg-info-focus text-info-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Pindah Ke Bawah"
                                                    disabled={
                                                        pendeta.order >=
                                                        Math.max(
                                                            ...pendetas.map(
                                                                (p) => p.order,
                                                            ),
                                                        )
                                                    }
                                                    style={{
                                                        opacity:
                                                            pendeta.order >=
                                                            Math.max(
                                                                ...pendetas.map(
                                                                    (p) =>
                                                                        p.order,
                                                                ),
                                                            )
                                                                ? 0.5
                                                                : 1,
                                                        cursor:
                                                            pendeta.order >=
                                                            Math.max(
                                                                ...pendetas.map(
                                                                    (p) =>
                                                                        p.order,
                                                                ),
                                                            )
                                                                ? "not-allowed"
                                                                : "pointer",
                                                    }}
                                                >
                                                    <i className="ri-arrow-down-line"></i>
                                                </button>

                                                {/* View/Edit/Delete Buttons */}
                                                <button
                                                    onClick={() =>
                                                        handleViewDetail(
                                                            pendeta,
                                                        )
                                                    }
                                                    className="w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Lihat Detail"
                                                >
                                                    <i className="ri-eye-line"></i>
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleEdit(pendeta)
                                                    }
                                                    className="w-32-px h-32-px me-8 bg-success-focus text-success-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Edit"
                                                >
                                                    <i className="ri-edit-line"></i>
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleDelete(pendeta)
                                                    }
                                                    className="w-32-px h-32-px me-8 bg-danger-focus text-danger-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Hapus"
                                                >
                                                    <i className="ri-delete-bin-line"></i>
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
                </div>
            </div>

            {/* Add Modal */}
            {showAddModal && (
                <>
                    <div
                        className="modal fade show"
                        style={{ display: "block" }}
                        tabIndex="-1"
                    >
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Tambah Pendeta
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowAddModal(false)}
                                    ></button>
                                </div>
                                <form onSubmit={handleSubmitAdd}>
                                    <div className="modal-body">
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Nama Pendeta{" "}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={
                                                        formData.nama_pendeta
                                                    }
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            nama_pendeta:
                                                                e.target.value,
                                                        })
                                                    }
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Jabatan{" "}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={formData.jabatan}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            jabatan:
                                                                e.target.value,
                                                        })
                                                    }
                                                    required
                                                />
                                            </div>
                                            <div className="col-12 mb-3">
                                                <label className="form-label">
                                                    Quote
                                                </label>
                                                <textarea
                                                    className="form-control"
                                                    rows="3"
                                                    value={formData.quote}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            quote: e.target
                                                                .value,
                                                        })
                                                    }
                                                ></textarea>
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Periode Mulai{" "}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    value={formData.periode}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            periode:
                                                                e.target.value,
                                                        })
                                                    }
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Tanggal Selesai{" "}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    value={formData.selesai}
                                                    min={formData.periode ? new Date(new Date(formData.periode).getTime() + 86400000).toISOString().split('T')[0] : ''}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            selesai:
                                                                e.target.value,
                                                        })
                                                    }
                                                    required
                                                />
                                                {formData.periode && (
                                                    <small className="text-muted">
                                                        Tanggal selesai harus lebih dari periode mulai
                                                    </small>
                                                )}
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Status{" "}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <select
                                                    className="form-select"
                                                    value={formData.status}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            status: e.target
                                                                .value,
                                                        })
                                                    }
                                                    required
                                                >
                                                    <option value="active">
                                                        Aktif
                                                    </option>
                                                    <option value="inactive">
                                                        Tidak Aktif
                                                    </option>
                                                </select>
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Gambar
                                                </label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    accept="image/*"
                                                    onChange={handleImageChange}
                                                />
                                                {imagePreview && (
                                                    <div className="mt-2">
                                                        <img
                                                            src={imagePreview}
                                                            alt="Preview"
                                                            style={{
                                                                width: "100px",
                                                                height: "100px",
                                                                objectFit:
                                                                    "cover",
                                                                borderRadius:
                                                                    "8px",
                                                            }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() =>
                                                setShowAddModal(false)
                                            }
                                        >
                                            Batal
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                        >
                                            Simpan
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop fade show"></div>
                </>
            )}

            {/* Edit Modal */}
            {showEditModal && selectedPendeta && (
                <>
                    <div
                        className="modal fade show"
                        style={{ display: "block" }}
                        tabIndex="-1"
                    >
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Edit Pendeta
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowEditModal(false)}
                                    ></button>
                                </div>
                                <form onSubmit={handleSubmitEdit}>
                                    <div className="modal-body">
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Nama Pendeta{" "}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={
                                                        formData.nama_pendeta
                                                    }
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            nama_pendeta:
                                                                e.target.value,
                                                        })
                                                    }
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Jabatan{" "}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={formData.jabatan}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            jabatan:
                                                                e.target.value,
                                                        })
                                                    }
                                                    required
                                                />
                                            </div>
                                            <div className="col-12 mb-3">
                                                <label className="form-label">
                                                    Quote
                                                </label>
                                                <textarea
                                                    className="form-control"
                                                    rows="3"
                                                    value={formData.quote}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            quote: e.target
                                                                .value,
                                                        })
                                                    }
                                                ></textarea>
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Periode Mulai{" "}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    value={formData.periode}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            periode:
                                                                e.target.value,
                                                        })
                                                    }
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Tanggal Selesai{" "}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    value={formData.selesai}
                                                    min={formData.periode ? new Date(new Date(formData.periode).getTime() + 86400000).toISOString().split('T')[0] : ''}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            selesai:
                                                                e.target.value,
                                                        })
                                                    }
                                                    required
                                                />
                                                {formData.periode && (
                                                    <small className="text-muted">
                                                        Tanggal selesai harus lebih dari periode mulai
                                                    </small>
                                                )}
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Status{" "}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <select
                                                    className="form-select"
                                                    value={formData.status}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            status: e.target
                                                                .value,
                                                        })
                                                    }
                                                    required
                                                >
                                                    <option value="active">
                                                        Aktif
                                                    </option>
                                                    <option value="inactive">
                                                        Tidak Aktif
                                                    </option>
                                                </select>
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Gambar
                                                </label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    accept="image/*"
                                                    onChange={handleImageChange}
                                                />
                                                {imagePreview && (
                                                    <div className="mt-2">
                                                        <img
                                                            src={imagePreview}
                                                            alt="Preview"
                                                            style={{
                                                                width: "100px",
                                                                height: "100px",
                                                                objectFit:
                                                                    "cover",
                                                                borderRadius:
                                                                    "8px",
                                                            }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() =>
                                                setShowEditModal(false)
                                            }
                                        >
                                            Batal
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                        >
                                            Update
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop fade show"></div>
                </>
            )}

            {/* Delete Modal */}
            <ConfirmModal
                show={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setSelectedPendeta(null);
                }}
                onConfirm={confirmDelete}
                title="Hapus Pendeta"
                message={`Apakah Anda yakin ingin menghapus pendeta "${selectedPendeta?.nama_pendeta}"? Tindakan ini tidak dapat dibatalkan.`}
                confirmText="Hapus"
                confirmButtonClass="btn-danger"
            />

            {/* Detail Modal */}
            {showDetailModal && selectedPendeta && (
                <>
                    <div
                        className="modal fade show"
                        style={{ display: "block" }}
                        tabIndex="-1"
                    >
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Detail Pendeta
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() =>
                                            setShowDetailModal(false)
                                        }
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <div className="row">
                                        <div className="col-md-4 text-center mb-3">
                                            {selectedPendeta.gambar ? (
                                                <img
                                                    src={`/${selectedPendeta.gambar}`}
                                                    alt={
                                                        selectedPendeta.nama_pendeta
                                                    }
                                                    style={{
                                                        width: "150px",
                                                        height: "150px",
                                                        objectFit: "cover",
                                                        borderRadius: "8px",
                                                    }}
                                                />
                                            ) : (
                                                <div
                                                    style={{
                                                        width: "150px",
                                                        height: "150px",
                                                        backgroundColor:
                                                            "#e9ecef",
                                                        borderRadius: "8px",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent:
                                                            "center",
                                                        margin: "0 auto",
                                                    }}
                                                >
                                                    <i className="ri-image-line text-muted fs-1"></i>
                                                </div>
                                            )}
                                        </div>
                                        <div className="col-md-8">
                                            <table className="table table-borderless">
                                                <tbody>
                                                    <tr>
                                                        <th width="150">
                                                            Nama Pendeta
                                                        </th>
                                                        <td>
                                                            {
                                                                selectedPendeta.nama_pendeta
                                                            }
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Jabatan</th>
                                                        <td>
                                                            {selectedPendeta.jabatan ||
                                                                "-"}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Quote</th>
                                                        <td>
                                                            {selectedPendeta.quote ||
                                                                "-"}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Periode</th>
                                                        <td>
                                                            {
                                                                selectedPendeta.periode
                                                            }
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Tanggal Selesai</th>
                                                        <td>
                                                            {new Date(
                                                                selectedPendeta.selesai,
                                                            ).toLocaleDateString(
                                                                "id-ID",
                                                            )}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Order</th>
                                                        <td>
                                                            {selectedPendeta.order ||
                                                                0}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Status</th>
                                                        <td>
                                                            <span
                                                                className={`px-24 py-4 rounded-pill fw-medium text-sm ${
                                                                    selectedPendeta.status ===
                                                                    "active"
                                                                        ? "bg-success-focus text-success-main"
                                                                        : "bg-neutral-200 text-neutral-600"
                                                                }`}
                                                            >
                                                                {selectedPendeta.status ===
                                                                "active"
                                                                    ? "Aktif"
                                                                    : "Tidak Aktif"}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            setShowDetailModal(false)
                                        }
                                    >
                                        Tutup
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop fade show"></div>
                </>
            )}
        </AdminLayout>
    );
}
