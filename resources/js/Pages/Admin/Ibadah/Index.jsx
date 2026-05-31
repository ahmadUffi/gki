import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import { useState } from "react";

export default function IbadahIndex() {
    const [searchTerm, setSearchTerm] = useState("");
    const [filterType, setFilterType] = useState("All");

    // Hardcoded data untuk demo
    const jadwalIbadah = [
        {
            id: 1,
            type: "Ibadah Minggu",
            title: "Ibadah Minggu I",
            date: "2026-04-20",
            time: "08:00 - 10:00",
            location: "Gedung Utama",
            preacher: "Pdt. Dr. Yohanes Kristianto, M.Th",
            theme: "Kasih yang Sejati",
            scripture: "1 Korintus 13:1-13",
            status: "Terjadwal",
            attendees: 250,
        },
        {
            id: 2,
            type: "Ibadah Minggu",
            title: "Ibadah Minggu II",
            date: "2026-04-20",
            time: "10:30 - 12:30",
            location: "Gedung Utama",
            preacher: "Pdt. Maria Magdalena, S.Th",
            theme: "Iman yang Teguh",
            scripture: "Ibrani 11:1-6",
            status: "Terjadwal",
            attendees: 180,
        },
        {
            id: 3,
            type: "Ibadah Pemuda",
            title: "Ibadah Pemuda",
            date: "2026-04-19",
            time: "16:00 - 18:00",
            location: "Aula Pemuda",
            preacher: "Pdt. Sarah Wijaya, S.Th",
            theme: "Generasi yang Berkomitmen",
            scripture: "Yosua 24:14-15",
            status: "Terjadwal",
            attendees: 120,
        },
        {
            id: 4,
            type: "Ibadah Anak",
            title: "Sekolah Minggu",
            date: "2026-04-20",
            time: "08:00 - 10:00",
            location: "Ruang Anak",
            preacher: "Tim Sekolah Minggu",
            theme: "Yesus Sahabatku",
            scripture: "Matius 19:13-15",
            status: "Terjadwal",
            attendees: 85,
        },
        {
            id: 5,
            type: "Ibadah Doa",
            title: "Persekutuan Doa Rabu",
            date: "2026-04-23",
            time: "19:00 - 20:30",
            location: "Ruang Doa",
            preacher: "Pdt. Dr. Yohanes Kristianto, M.Th",
            theme: "Kuasa Doa Bersama",
            scripture: "Matius 18:19-20",
            status: "Terjadwal",
            attendees: 60,
        },
        {
            id: 6,
            type: "Ibadah Minggu",
            title: "Ibadah Minggu I",
            date: "2026-04-13",
            time: "08:00 - 10:00",
            location: "Gedung Utama",
            preacher: "Pdt. Andreas Budiman, M.Div",
            theme: "Pengharapan yang Hidup",
            scripture: "1 Petrus 1:3-9",
            status: "Selesai",
            attendees: 265,
        },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case "Terjadwal":
                return "bg-success-focus text-success-main";
            case "Selesai":
                return "bg-neutral-200 text-neutral-600";
            case "Dibatalkan":
                return "bg-danger-focus text-danger-main";
            default:
                return "bg-warning-focus text-warning-main";
        }
    };

    const getTypeBadge = (type) => {
        switch (type) {
            case "Ibadah Minggu":
                return "bg-primary-focus text-primary-600";
            case "Ibadah Pemuda":
                return "bg-info-focus text-info-main";
            case "Ibadah Anak":
                return "bg-warning-focus text-warning-main";
            case "Ibadah Doa":
                return "bg-purple-focus text-purple-main";
            default:
                return "bg-neutral-200 text-neutral-600";
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const options = {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        };
        return date.toLocaleDateString("id-ID", options);
    };

    const filteredData = jadwalIbadah.filter((item) => {
        const matchesSearch =
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.preacher.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.theme.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesType = filterType === "All" || item.type === filterType;

        return matchesSearch && matchesType;
    });

    return (
        <AdminLayout>
            <Head title="Jadwal Ibadah - Admin GKI" />

            <div className="card">
                <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center flex-wrap gap-3 justify-content-between">
                    <h5 className="card-title mb-0">Jadwal Ibadah</h5>
                    <button className="btn btn-primary text-sm btn-sm px-12 py-12 radius-8 d-flex align-items-center gap-2">
                        <i className="ri-add-line text-xl"></i>
                        Tambah Jadwal
                    </button>
                </div>

                <div className="card-body">
                    {/* Filter Section */}
                    <div className="row mb-4">
                        <div className="col-md-6 mb-3 mb-md-0">
                            <label className="form-label d-block">
                                Filter Jenis Ibadah
                            </label>
                            <select
                                className="form-select"
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                            >
                                <option value="All">Semua Jenis</option>
                                <option value="Ibadah Minggu">
                                    Ibadah Minggu
                                </option>
                                <option value="Ibadah Pemuda">
                                    Ibadah Pemuda
                                </option>
                                <option value="Ibadah Anak">Ibadah Anak</option>
                                <option value="Ibadah Doa">Ibadah Doa</option>
                            </select>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label d-block">Cari</label>
                            <div className="position-relative">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Cari jadwal ibadah..."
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

                    {/* Cards Grid */}
                    <div className="row g-3">
                        {filteredData.length > 0 ? (
                            filteredData.map((item) => (
                                <div
                                    key={item.id}
                                    className="col-md-6 col-lg-4"
                                >
                                    <div className="card shadow-sm h-100">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-start mb-3">
                                                <span
                                                    className={`px-16 py-4 rounded-pill fw-medium text-xs ${getTypeBadge(item.type)}`}
                                                >
                                                    {item.type}
                                                </span>
                                                <span
                                                    className={`px-16 py-4 rounded-pill fw-medium text-xs ${getStatusBadge(item.status)}`}
                                                >
                                                    {item.status}
                                                </span>
                                            </div>

                                            <h6 className="card-title mb-2 fw-bold">
                                                {item.title}
                                            </h6>

                                            <div className="mb-3">
                                                <div className="d-flex align-items-center gap-2 mb-2">
                                                    <i className="ri-calendar-line text-primary-600"></i>
                                                    <span className="text-sm text-secondary-light">
                                                        {formatDate(item.date)}
                                                    </span>
                                                </div>
                                                <div className="d-flex align-items-center gap-2 mb-2">
                                                    <i className="ri-time-line text-primary-600"></i>
                                                    <span className="text-sm text-secondary-light">
                                                        {item.time}
                                                    </span>
                                                </div>
                                                <div className="d-flex align-items-center gap-2 mb-2">
                                                    <i className="ri-map-pin-line text-primary-600"></i>
                                                    <span className="text-sm text-secondary-light">
                                                        {item.location}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="border-top pt-3 mb-3">
                                                <p className="text-sm mb-1">
                                                    <strong>
                                                        Pengkhotbah:
                                                    </strong>
                                                </p>
                                                <p className="text-sm text-secondary-light mb-2">
                                                    {item.preacher}
                                                </p>
                                                <p className="text-sm mb-1">
                                                    <strong>Tema:</strong>
                                                </p>
                                                <p className="text-sm text-secondary-light mb-2">
                                                    {item.theme}
                                                </p>
                                                <p className="text-sm mb-1">
                                                    <strong>Bacaan:</strong>
                                                </p>
                                                <p className="text-sm text-secondary-light mb-0">
                                                    {item.scripture}
                                                </p>
                                            </div>

                                            <div className="d-flex align-items-center justify-content-between border-top pt-3">
                                                <div className="d-flex align-items-center gap-2">
                                                    <i className="ri-group-line text-neutral-600"></i>
                                                    <span className="text-sm text-secondary-light">
                                                        {item.attendees} jemaat
                                                    </span>
                                                </div>
                                                <div className="d-flex gap-2">
                                                    <button className="w-32-px h-32-px bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0">
                                                        <i className="ri-eye-line"></i>
                                                    </button>
                                                    <button className="w-32-px h-32-px bg-success-focus text-success-main rounded-circle d-inline-flex align-items-center justify-content-center border-0">
                                                        <i className="ri-edit-line"></i>
                                                    </button>
                                                    <button className="w-32-px h-32-px bg-danger-focus text-danger-main rounded-circle d-inline-flex align-items-center justify-content-center border-0">
                                                        <i className="ri-delete-bin-line"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-12">
                                <div className="text-center py-5">
                                    <i
                                        className="ri-calendar-line text-neutral-400 mb-3"
                                        style={{ fontSize: "48px" }}
                                    ></i>
                                    <p className="text-neutral-600">
                                        Tidak ada jadwal ibadah yang ditemukan
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
