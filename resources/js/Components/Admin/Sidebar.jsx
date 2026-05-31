import { Link, usePage } from "@inertiajs/react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect } from "react";

export default function Sidebar({
    sidebarActive,
    mobileMenu,
    onMobileMenuClose,
}) {
    const { url } = usePage();

    // Helper function to check if menu is active
    const isActive = (path) => {
        return url === path || url.startsWith(path);
    };

    useEffect(() => {
        const handleDropdownClick = (event) => {
            event.preventDefault();
            const clickedLink = event.currentTarget;
            const clickedDropdown = clickedLink.closest(".dropdown");

            if (!clickedDropdown) return;

            const isActive = clickedDropdown.classList.contains("open");

            const allDropdowns = document.querySelectorAll(
                ".sidebar-menu .dropdown",
            );
            allDropdowns.forEach((dropdown) => {
                dropdown.classList.remove("open");
                const submenu = dropdown.querySelector(".sidebar-submenu");
                if (submenu) {
                    submenu.style.maxHeight = "0px";
                }
            });

            if (!isActive) {
                clickedDropdown.classList.add("open");
                const submenu =
                    clickedDropdown.querySelector(".sidebar-submenu");
                if (submenu) {
                    submenu.style.maxHeight = `${submenu.scrollHeight}px`;
                }
            }
        };

        const dropdownTriggers = document.querySelectorAll(
            ".sidebar-menu .dropdown > a, .sidebar-menu .dropdown > Link",
        );

        dropdownTriggers.forEach((trigger) => {
            trigger.addEventListener("click", handleDropdownClick);
        });

        const openActiveDropdown = () => {
            const allDropdowns = document.querySelectorAll(
                ".sidebar-menu .dropdown",
            );
            allDropdowns.forEach((dropdown) => {
                const submenuLinks = dropdown.querySelectorAll(
                    ".sidebar-submenu li a",
                );
                submenuLinks.forEach((link) => {
                    if (
                        link.getAttribute("href") ===
                            window.location.pathname ||
                        link.getAttribute("to") === window.location.pathname
                    ) {
                        dropdown.classList.add("open");
                        const submenu =
                            dropdown.querySelector(".sidebar-submenu");
                        if (submenu) {
                            submenu.style.maxHeight = `${submenu.scrollHeight}px`;
                        }
                    }
                });
            });
        };

        openActiveDropdown();

        return () => {
            dropdownTriggers.forEach((trigger) => {
                trigger.removeEventListener("click", handleDropdownClick);
            });
        };
    }, []);

    return (
        <aside
            className={
                sidebarActive
                    ? "sidebar active"
                    : mobileMenu
                      ? "sidebar sidebar-open"
                      : "sidebar"
            }
        >
            <button
                onClick={onMobileMenuClose}
                type="button"
                className="sidebar-close-btn"
            >
                <Icon icon="radix-icons:cross-2" />
            </button>
            <div>
                <Link href={route("landing")} className="sidebar-logo">
                    <img
                        src="/assets/images/logo.png"
                        alt="GKI Martadireja"
                        className="light-logo"
                        style={{
                            width: "500px",
                            height: "500px",
                            objectFit: "contain",
                        }}
                    />
                    <img
                        src="/assets/images/logo-white.png"
                        alt="GKI Martadireja"
                        className="dark-logo"
                        style={{
                            width: "500px",
                            height: "500px",
                            objectFit: "contain",
                        }}
                    />
                    <img
                        src="/assets/images/logo-icon.png"
                        alt="GKI Martadireja"
                        className="logo-icon"
                    />
                </Link>
            </div>
            <div className="sidebar-menu-area">
                <ul className="sidebar-menu" id="sidebar-menu">
                    <li
                        className={isActive("/admin/dashboard") ? "active" : ""}
                    >
                        <Link href={route("admin.dashboard")}>
                            <Icon
                                icon="solar:home-smile-angle-outline"
                                className="menu-icon"
                            />
                            <span>Dashboard</span>
                        </Link>
                    </li>

                    <li
                        className={`dropdown ${isActive("/admin/members") ? "open" : ""}`}
                    >
                        <Link href="#">
                            <Icon
                                icon="flowbite:users-group-outline"
                                className="menu-icon"
                            />
                            <span>manajemen Anggota</span>
                        </Link>
                        <ul className="sidebar-submenu">
                            <li
                                className={
                                    isActive("/admin/members/create")
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link href={route("admin.members.create")}>
                                    <i className="ri-circle-fill circle-icon text-primary-600 w-auto" />
                                    Buat Anggota
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive("/admin/members") &&
                                    !isActive("/admin/members/create") &&
                                    !isActive(
                                        "/admin/members/account-verification",
                                    ) &&
                                    !isActive(
                                        "/admin/members/profile-verification",
                                    )
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link href={route("admin.members.index")}>
                                    <i className="ri-circle-fill circle-icon text-warning-main w-auto" />
                                    List Anggota
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive(
                                        "/admin/members/account-verification",
                                    )
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link
                                    href={route(
                                        "admin.members.account-verification",
                                    )}
                                >
                                    <i className="ri-circle-fill circle-icon text-success-main w-auto" />
                                    Verifikasi Akun
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive(
                                        "/admin/members/profile-verification",
                                    )
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link
                                    href={route(
                                        "admin.members.profile-verification",
                                    )}
                                >
                                    <i className="ri-circle-fill circle-icon text-danger-main w-auto" />
                                    Verifikasi Biodata
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive("/admin/family-hub")
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link href={route("admin.family-hub.index")}>
                                    <i className="ri-circle-fill circle-icon text-info-main w-auto" />
                                    Verifikasi Hub
                                </Link>
                            </li>
                        </ul>
                    </li>

                    <li
                        className={`dropdown ${isActive("/admin/atestasi") || isActive("/admin/katekisasi") ? "open" : ""}`}
                    >
                        <Link href="#">
                            <Icon
                                icon="mdi:file-document-multiple-outline"
                                className="menu-icon"
                            />
                            <span>Manajemen Informasi</span>
                        </Link>
                        <ul className="sidebar-submenu">
                            <li
                                className={
                                    isActive("/admin/atestasi") ? "active" : ""
                                }
                            >
                                <Link href={route("admin.atestasi.index")}>
                                    <i className="ri-circle-fill circle-icon text-info-main w-auto" />
                                    Atestasi
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive("/admin/katekisasi")
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link href={route("admin.katekisasi.index")}>
                                    <i className="ri-circle-fill circle-icon text-warning-main w-auto" />
                                    Katekisasi
                                </Link>
                            </li>
                        </ul>
                    </li>

                    <li
                        className={`dropdown ${isActive("/admin/pendeta") ? "open" : ""}`}
                    >
                        <Link href="#">
                            <Icon
                                icon="mdi:account-tie"
                                className="menu-icon"
                            />
                            <span>Manajemen Pendeta</span>
                        </Link>
                        <ul className="sidebar-submenu">
                            <li
                                className={
                                    isActive("/admin/pendeta") ? "active" : ""
                                }
                            >
                                <Link href={route("admin.pendeta.index")}>
                                    <i className="ri-circle-fill circle-icon text-primary-600 w-auto" />
                                    List Pendeta
                                </Link>
                            </li>
                        </ul>
                    </li>

                    <li
                        className={`dropdown ${isActive("/admin/visi-misi") || isActive("/admin/warta") || isActive("/admin/agenda") || isActive("/admin/settings") ? "open" : ""}`}
                    >
                        <Link href="#">
                            <Icon
                                icon="mdi:book-open-page-variant-outline"
                                className="menu-icon"
                            />
                            <span>Manajemen Konten</span>
                        </Link>
                        <ul className="sidebar-submenu">
                            <li
                                className={
                                    isActive("/admin/visi-misi") ? "active" : ""
                                }
                            >
                                <Link href={route("admin.visi-misi.index")}>
                                    <i className="ri-circle-fill circle-icon text-success-main w-auto" />
                                    List Visi & Misi
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive("/admin/warta") ? "active" : ""
                                }
                            >
                                <Link href={route("admin.warta.index")}>
                                    <i className="ri-circle-fill circle-icon text-warning-main w-auto" />
                                    Warta
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive("/admin/agenda") ? "active" : ""
                                }
                            >
                                <Link href={route("admin.agenda.index")}>
                                    <i className="ri-circle-fill circle-icon text-info-main w-auto" />
                                    Agenda
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive("/admin/settings/homepage")
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link href={route("admin.settings.homepage")}>
                                    <i className="ri-circle-fill circle-icon text-primary-600 w-auto" />
                                    Homepage Settings
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive("/admin/settings/donation")
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link href={route("admin.settings.donation")}>
                                    <i className="ri-circle-fill circle-icon text-danger-main w-auto" />
                                    Persembahan Settings
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive("/admin/settings/page-thumbnails")
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link
                                    href={route(
                                        "admin.settings.page-thumbnails",
                                    )}
                                >
                                    <i className="ri-circle-fill circle-icon text-info-600 w-auto" />
                                    Page Thumbnails
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive("/admin/settings/footer")
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link href={route("admin.settings.footer")}>
                                    <i className="ri-circle-fill circle-icon text-purple-600 w-auto" />
                                    Footer Settings
                                </Link>
                            </li>
                            <li
                                className={
                                    isActive("/admin/settings/appearance")
                                        ? "active"
                                        : ""
                                }
                            >
                                <Link href={route("admin.settings.appearance")}>
                                    <i className="ri-circle-fill circle-icon text-indigo-600 w-auto" />
                                    Appearance Settings
                                </Link>
                            </li>
                        </ul>
                    </li>

                    <li
                        className={`dropdown ${isActive("/admin/events") ? "open" : ""}`}
                    >
                        <Link href="#">
                            <Icon icon="mdi:church" className="menu-icon" />
                            <span>Ibadah</span>
                        </Link>
                        <ul className="sidebar-submenu">
                            <li
                                className={
                                    isActive("/admin/events") ? "active" : ""
                                }
                            >
                                <Link href={route("admin.events.index")}>
                                    <i className="ri-circle-fill circle-icon text-info-main w-auto" />
                                    Event
                                </Link>
                            </li>
                        </ul>
                    </li>
                </ul>
            </div>
        </aside>
    );
}
