import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import ConfirmModal from "@/Components/ui/ConfirmModal";

export default function VisiMisiIndex({ visiMisi, flash }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formData, setFormData] = useState({
        type: "visi",
        text_visi: "",
        quote: "",
        title: "",
        description: "",
        status: "active",
    });

    // Separate visi and misi data
    const visiData = visiMisi.filter(item => item.type === 'visi');
    const misiData = visiMisi.filter(item => item.type === 'misi').sort((a, b) => a.order - b.order);
    const hasVisi = visiData.length > 0;

    // Handle flash messages
    useEffect(() => {
        if (flash?.success) {
            alert(flash.success);
        }
        if (flash?.error) {
            alert(flash.error);
        }
    }, [flash]);

    const handleAddVisi = () => {
        setFormData({
            type: "visi",
            text_visi: "",
            quote: "",
            title: "",
            description: "",
            status: "active",
        });
        setShowAddModal(true);
    };

    const handleAddMisi = () => {
        setFormData({
            type: "misi",
            text_visi: "",
            quote: "",
            title: "",
            description: "",
            status: "active",
        });
        setShowAddModal(true);
    };
    const handleEdit = (item) => {
        setSelectedItem(item);
        setFormData({
            type: item.type,
            text_visi: item.text_visi || "",
            quote: item.quote || "",
            title: item.title || "",
            description: item.description || "",
            status: item.status,
        });
        setShowEditModal(true);
    };

    const handleViewDetail = (item) => {
        setSelectedItem(item);
        setShowDetailModal(true);
    };

    const handleDelete = (item) => {
        setSelectedItem(item);
        setShowDeleteModal(true);
    };

    const handleSubmitAdd = (e) => {
        e.preventDefault();
        
        router.post(route("admin.visi-misi.store"), formData, {
            onSuccess: () => {
                setShowAddModal(false);
                router.reload({ only: ["visiMisi"] });
            },
            onError: (errors) => {
                console.error("Error adding visi/misi:", errors);
                alert("Gagal menambahkan data. Silakan cek console untuk detail error.");
            },
            preserveScroll: true,
        });
    };

    const handleSubmitEdit = (e) => {
        e.preventDefault();

        router.put(route("admin.visi-misi.update", selectedItem.id), formData, {
            onSuccess: () => {
                setShowEditModal(false);
                setSelectedItem(null);
                router.reload({ only: ["visiMisi"] });
            },
            onError: (errors) => {
                console.error("Error updating visi/misi:", errors);
                alert("Gagal mengupdate data. Silakan cek console untuk detail error.");
            },
            preserveScroll: true,
        });
    };

    const confirmDelete = () => {
        if (selectedItem) {
            router.delete(route("admin.visi-misi.destroy", selectedItem.id), {
                onSuccess: () => {
                    setShowDeleteModal(false);
                    setSelectedItem(null);
                    router.reload({ only: ["visiMisi"] });
                },
                onError: (errors) => {
                    console.error("Error deleting visi/misi:", errors);
                    alert("Gagal menghapus data. Silakan cek console untuk detail error.");
                },
                preserveScroll: true,
            });
        }
    };
    const handleMoveUp = (item) => {
        if (item.type !== 'misi') {
            alert("Hanya misi yang dapat diurutkan");
            return;
        }

        if (item.order <= 1) {
            alert("Misi sudah berada di urutan paling atas");
            return;
        }

        router.post(
            route("admin.visi-misi.move-up", item.id),
            {},
            {
                onSuccess: () => {
                    router.reload({ only: ["visiMisi"] });
                },
                onError: (errors) => {
                    console.error("Error moving up:", errors);
                    alert("Gagal mengubah urutan");
                },
                preserveScroll: true,
            }
        );
    };

    const handleMoveDown = (item) => {
        if (item.type !== 'misi') {
            alert("Hanya misi yang dapat diurutkan");
            return;
        }

        const maxOrder = Math.max(...misiData.map((m) => m.order));
        
        if (item.order >= maxOrder) {
            alert("Misi sudah berada di urutan paling bawah");
            return;
        }

        router.post(
            route("admin.visi-misi.move-down", item.id),
            {},
            {
                onSuccess: () => {
                    router.reload({ only: ["visiMisi"] });
                },
                onError: (errors) => {
                    console.error("Error moving down:", errors);
                    alert("Gagal mengubah urutan");
                },
                preserveScroll: true,
            }
        );
    };

    const filteredVisi = visiData.filter((item) => {
        const searchLower = searchTerm.toLowerCase();
        return (
            (item.text_visi && item.text_visi.toLowerCase().includes(searchLower)) ||
            (item.quote && item.quote.toLowerCase().includes(searchLower))
        );
    });

    const filteredMisi = misiData.filter((item) => {
        const searchLower = searchTerm.toLowerCase();
        return (
            (item.title && item.title.toLowerCase().includes(searchLower)) ||
            (item.description && item.description.toLowerCase().includes(searchLower))
        );
    });
    return (
        <AdminLayout>
            <Head title="Management Content - Visi & Misi" />

            {/* VISI SECTION */}
            <div className="card mb-4">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">Management Visi</h5>
                    <button
                        onClick={handleAddVisi}
                        className="btn btn-primary text-sm btn-sm px-12 py-12 radius-8 d-flex align-items-center gap-2"
                        disabled={hasVisi}
                        title={hasVisi ? "Visi sudah ada. Hapus visi yang ada untuk mengganti." : "Tambah Visi"}
                    >
                        <i className="ri-add-line text-xl"></i>
                        Tambah Visi
                    </button>
                </div>

                <div className="card-body">
                    {hasVisi && (
                        <div className="alert alert-info mb-3">
                            <i className="ri-information-line me-2"></i>
                            Visi sudah ada. Untuk mengganti visi, hapus visi yang ada terlebih dahulu.
                        </div>
                    )}

                    {/* Search */}
                    <div className="row mb-3">
                        <div className="col-md-6 ms-auto">
                            <div className="d-flex justify-content-md-end">
                                <div className="position-relative">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Cari visi..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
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
                                    <th scope="col">Nama Visi</th>
                                    <th scope="col">Quote/Firman</th>
                                    <th scope="col">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredVisi.length > 0 ? (
                                    filteredVisi.map((item, index) => (
                                        <tr key={item.id}>
                                            <td>
                                                {String(index + 1).padStart(2, "0")}
                                            </td>
                                            <td>
                                                <h6 className="text-md mb-0 fw-medium">
                                                    {item.text_visi?.substring(0, 100)}
                                                    {item.text_visi?.length > 100 ? "..." : ""}
                                                </h6>
                                            </td>
                                            <td>
                                                {item.quote ? (
                                                    <span className="text-sm text-muted fst-italic">
                                                        "{item.quote.substring(0, 60)}"
                                                        {item.quote.length > 60 ? "..." : ""}
                                                    </span>
                                                ) : (
                                                    "-"
                                                )}
                                            </td>
                                            <td>
                                                {/* View/Edit/Delete Buttons */}
                                                <button
                                                    onClick={() => handleViewDetail(item)}
                                                    className="w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Lihat Detail"
                                                >
                                                    <i className="ri-eye-line"></i>
                                                </button>
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="w-32-px h-32-px me-8 bg-success-focus text-success-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Edit"
                                                >
                                                    <i className="ri-edit-line"></i>
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item)}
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
                                        <td colSpan="4" className="text-center py-4">
                                            Tidak ada data yang ditemukan
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* MISI SECTION */}
            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">Management Misi</h5>
                    <button
                        onClick={handleAddMisi}
                        className="btn btn-primary text-sm btn-sm px-12 py-12 radius-8 d-flex align-items-center gap-2"
                    >
                        <i className="ri-add-line text-xl"></i>
                        Tambah Misi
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
                                        placeholder="Cari misi..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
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
                                    <th scope="col">Nama Misi</th>
                                    <th scope="col">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredMisi.length > 0 ? (
                                    filteredMisi.map((item, index) => (
                                        <tr key={item.id}>
                                            <td>
                                                {String(index + 1).padStart(2, "0")}
                                            </td>
                                            <td>
                                                <div>
                                                    <h6 className="text-md mb-1 fw-medium">
                                                        {item.title}
                                                    </h6>
                                                    <p className="text-sm text-muted mb-0">
                                                        {item.description?.substring(0, 80)}
                                                        {item.description?.length > 80 ? "..." : ""}
                                                    </p>
                                                </div>
                                            </td>
                                            <td>
                                                {/* Move Up/Down Buttons */}
                                                <button
                                                    onClick={() => handleMoveUp(item)}
                                                    className="w-32-px h-32-px me-8 bg-info-focus text-info-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Pindah Ke Atas"
                                                    disabled={item.order <= 1}
                                                    style={{
                                                        opacity: item.order <= 1 ? 0.5 : 1,
                                                        cursor: item.order <= 1 ? "not-allowed" : "pointer",
                                                    }}
                                                >
                                                    <i className="ri-arrow-up-line"></i>
                                                </button>
                                                <button
                                                    onClick={() => handleMoveDown(item)}
                                                    className="w-32-px h-32-px me-8 bg-info-focus text-info-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Pindah Ke Bawah"
                                                    disabled={item.order >= Math.max(...misiData.map((m) => m.order))}
                                                    style={{
                                                        opacity: item.order >= Math.max(...misiData.map((m) => m.order)) ? 0.5 : 1,
                                                        cursor: item.order >= Math.max(...misiData.map((m) => m.order)) ? "not-allowed" : "pointer",
                                                    }}
                                                >
                                                    <i className="ri-arrow-down-line"></i>
                                                </button>

                                                {/* View/Edit/Delete Buttons */}
                                                <button
                                                    onClick={() => handleViewDetail(item)}
                                                    className="w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Lihat Detail"
                                                >
                                                    <i className="ri-eye-line"></i>
                                                </button>
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="w-32-px h-32-px me-8 bg-success-focus text-success-main rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                                                    title="Edit"
                                                >
                                                    <i className="ri-edit-line"></i>
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item)}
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
                                        <td colSpan="4" className="text-center py-4">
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
                    <div className="modal fade show" style={{ display: "block" }} tabIndex="-1">
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Tambah {formData.type === 'visi' ? 'Visi' : 'Misi'}
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowAddModal(false)}
                                    ></button>
                                </div>
                                <form onSubmit={handleSubmitAdd}>
                                    <div className="modal-body">
                                        {/* Conditional Fields based on Type */}
                                        {formData.type === "visi" ? (
                                            <>
                                                {hasVisi && (
                                                    <div className="alert alert-warning mb-3">
                                                        <i className="ri-warning-line me-2"></i>
                                                        Visi sudah ada. Untuk mengganti visi, hapus visi yang ada terlebih dahulu.
                                                    </div>
                                                )}
                                                <div className="row">
                                                    <div className="col-12 mb-3">
                                                        <label className="form-label">
                                                            Nama Visi <span className="text-danger">*</span>
                                                        </label>
                                                        <textarea
                                                            className="form-control"
                                                            rows="4"
                                                            value={formData.text_visi}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    text_visi: e.target.value,
                                                                })
                                                            }
                                                            required
                                                            disabled={hasVisi}
                                                            placeholder="Masukkan visi gereja..."
                                                        ></textarea>
                                                    </div>
                                                    <div className="col-12 mb-3">
                                                        <label className="form-label">Quote/Firman</label>
                                                        <textarea
                                                            className="form-control"
                                                            rows="3"
                                                            value={formData.quote}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    quote: e.target.value,
                                                                })
                                                            }
                                                            disabled={hasVisi}
                                                            placeholder="Masukkan ayat atau quote yang mendukung visi..."
                                                        ></textarea>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <div className="row">
                                                    <div className="col-md-6 mb-3">
                                                        <label className="form-label">
                                                            Nama Misi <span className="text-danger">*</span>
                                                        </label>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            value={formData.title}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    title: e.target.value,
                                                                })
                                                            }
                                                            required
                                                            placeholder="Masukkan nama/judul misi..."
                                                        />
                                                    </div>
                                                    <div className="col-md-6 mb-3">
                                                        <label className="form-label">
                                                            Status <span className="text-danger">*</span>
                                                        </label>
                                                        <select
                                                            className="form-select"
                                                            value={formData.status}
                                                            onChange={(e) =>
                                                                setFormData({ ...formData, status: e.target.value })
                                                            }
                                                            required
                                                        >
                                                            <option value="active">Aktif</option>
                                                            <option value="inactive">Tidak Aktif</option>
                                                        </select>
                                                    </div>
                                                    <div className="col-12 mb-3">
                                                        <label className="form-label">
                                                            Deskripsi Misi <span className="text-danger">*</span>
                                                        </label>
                                                        <textarea
                                                            className="form-control"
                                                            rows="4"
                                                            value={formData.description}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    description: e.target.value,
                                                                })
                                                            }
                                                            required
                                                            placeholder="Masukkan deskripsi detail misi..."
                                                        ></textarea>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                    <div className="modal-footer">
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() => setShowAddModal(false)}
                                        >
                                            Batal
                                        </button>
                                        <button 
                                            type="submit" 
                                            className="btn btn-primary"
                                            disabled={hasVisi && formData.type === "visi"}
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
            {showEditModal && selectedItem && (
                <>
                    <div className="modal fade show" style={{ display: "block" }} tabIndex="-1">
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Edit {selectedItem.type === 'visi' ? 'Visi' : 'Misi'}
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowEditModal(false)}
                                    ></button>
                                </div>
                                <form onSubmit={handleSubmitEdit}>
                                    <div className="modal-body">
                                        {/* Conditional Fields based on Type */}
                                        {formData.type === "visi" ? (
                                            <>
                                                <div className="row">
                                                    <div className="col-12 mb-3">
                                                        <label className="form-label">
                                                            Nama Visi <span className="text-danger">*</span>
                                                        </label>
                                                        <textarea
                                                            className="form-control"
                                                            rows="4"
                                                            value={formData.text_visi}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    text_visi: e.target.value,
                                                                })
                                                            }
                                                            required
                                                            placeholder="Masukkan visi gereja..."
                                                        ></textarea>
                                                    </div>
                                                    <div className="col-12 mb-3">
                                                        <label className="form-label">Quote/Firman</label>
                                                        <textarea
                                                            className="form-control"
                                                            rows="3"
                                                            value={formData.quote}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    quote: e.target.value,
                                                                })
                                                            }
                                                            placeholder="Masukkan ayat atau quote yang mendukung visi..."
                                                        ></textarea>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <div className="row">
                                                    <div className="col-12 mb-3">
                                                        <label className="form-label">
                                                            Nama Misi <span className="text-danger">*</span>
                                                        </label>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            value={formData.title}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    title: e.target.value,
                                                                })
                                                            }
                                                            required
                                                            placeholder="Masukkan nama/judul misi..."
                                                        />
                                                    </div>
                                                    <div className="col-12 mb-3">
                                                        <label className="form-label">
                                                            Deskripsi Misi <span className="text-danger">*</span>
                                                        </label>
                                                        <textarea
                                                            className="form-control"
                                                            rows="4"
                                                            value={formData.description}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    description: e.target.value,
                                                                })
                                                            }
                                                            required
                                                            placeholder="Masukkan deskripsi detail misi..."
                                                        ></textarea>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                    <div className="modal-footer">
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() => setShowEditModal(false)}
                                        >
                                            Batal
                                        </button>
                                        <button type="submit" className="btn btn-primary">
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
            {/* Detail Modal */}
            {showDetailModal && selectedItem && (
                <>
                    <div className="modal fade show" style={{ display: "block" }} tabIndex="-1">
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Detail {selectedItem.type === 'visi' ? 'Visi' : 'Misi'}
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowDetailModal(false)}
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    {selectedItem.type === "visi" ? (
                                        <>
                                            <div className="row">
                                                <div className="col-12 mb-3">
                                                    <label className="form-label">Nama Visi</label>
                                                    <textarea
                                                        className="form-control"
                                                        rows="4"
                                                        value={selectedItem.text_visi}
                                                        readOnly
                                                        disabled
                                                    ></textarea>
                                                </div>
                                                {selectedItem.quote && (
                                                    <div className="col-12 mb-3">
                                                        <label className="form-label">Quote/Firman</label>
                                                        <textarea
                                                            className="form-control"
                                                            rows="3"
                                                            value={selectedItem.quote}
                                                            readOnly
                                                            disabled
                                                        ></textarea>
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="row">
                                                <div className="col-12 mb-3">
                                                    <label className="form-label">Nama Misi</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        value={selectedItem.title}
                                                        readOnly
                                                        disabled
                                                    />
                                                </div>
                                                <div className="col-12 mb-3">
                                                    <label className="form-label">Deskripsi Misi</label>
                                                    <textarea
                                                        className="form-control"
                                                        rows="4"
                                                        value={selectedItem.description}
                                                        readOnly
                                                        disabled
                                                    ></textarea>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setShowDetailModal(false)}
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

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={confirmDelete}
                title="Konfirmasi Hapus"
                message={`Apakah Anda yakin ingin menghapus ${selectedItem?.type === 'visi' ? 'visi' : 'misi'} ini?`}
                confirmText="Hapus"
                confirmButtonClass="btn-danger"
            />
        </AdminLayout>
    );
}