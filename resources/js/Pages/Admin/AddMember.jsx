import { Head } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import AddMemberWizard from "@/Components/Admin/AddMemberWizard";

export default function AddMember() {
    return (
        <AdminLayout>
            <Head title="Tambah Anggota Jemaat" />

            <div className="dashboard-main-body">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
                    <h6 className="fw-semibold mb-0">Tambah Anggota Jemaat</h6>
                    <ul className="d-flex align-items-center gap-2">
                        <li className="fw-medium">
                            <a
                                href="/admin/dashboard"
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
                        <li className="fw-medium">Tambah Anggota</li>
                    </ul>
                </div>

                <AddMemberWizard />
            </div>
        </AdminLayout>
    );
}
