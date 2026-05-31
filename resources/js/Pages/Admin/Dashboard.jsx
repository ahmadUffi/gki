import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import StatCard from "@/Components/Admin/StatCard";
import RecentSubmissionsTable from "@/Components/Admin/RecentSubmissionsTable";
import GenderChart from "@/Components/Admin/GenderChart";
import { useState } from "react";

export default function Dashboard({ stats, recentSubmissions, genderData }) {
    const [searchQuery, setSearchQuery] = useState("");

    const statCards = [
        {
            icon: {
                className: "ri-user-line",
                bgColor: "bg-primary-600",
            },
            title: "Jumlah Jemaat",
            value: stats.totalMembers,
            description: "Total anggota jemaat terdaftar",
            bgClass: "bg-gradient-start-1",
        },
        {
            icon: {
                className: "ri-file-list-line",
                bgColor: "bg-success-600",
            },
            title: "Pengajuan Atestasi",
            value: stats.pendingAtestasi,
            description: "Pengajuan perpindahan jemaat",
            bgClass: "bg-gradient-start-2",
        },
        {
            icon: {
                className: "ri-calendar-event-line",
                bgColor: "bg-info-600",
            },
            title: "Jumlah Event",
            value: 8,
            description: "Event gereja yang akan datang",
            bgClass: "bg-gradient-start-3",
        },
        {
            icon: {
                className: "ri-newspaper-line",
                bgColor: "bg-warning-600",
            },
            title: "Warta",
            value: stats.publishedWartaThisYear,
            description: "Warta gereja terpublikasi",
            bgClass: "bg-gradient-start-4",
        },
    ];

    return (
        <AdminLayout>
            <Head title="Dashboard - Admin GKI" />

            {/* Search and Add Member Section */}
            <div className="row mb-24">
                <div className="col-12">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                        <div
                            className="flex-grow-1"
                            style={{ maxWidth: "400px" }}
                        >
                            <div className="position-relative">
                                <input
                                    type="text"
                                    className="form-control ps-40"
                                    placeholder="Cari anggota jemaat..."
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                />
                                <span className="position-absolute top-50 translate-middle-y ms-12">
                                    <i className="ri-search-line text-secondary-light"></i>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row gy-4">
                {/* Stat Cards */}
                {statCards.map((card, index) => (
                    <div key={index} className="col-xxl-3 col-sm-6">
                        <StatCard {...card} />
                    </div>
                ))}

                {/* Recent Submissions Table */}
                <div className="col-xxl-8">
                    <RecentSubmissionsTable submissions={recentSubmissions} />
                </div>

                {/* Gender Chart */}
                <div className="col-xxl-4">
                    <GenderChart
                        genderData={genderData}
                        totalMembers={stats.totalMembers}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
