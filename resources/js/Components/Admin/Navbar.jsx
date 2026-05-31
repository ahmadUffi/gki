import { Icon } from "@iconify/react/dist/iconify.js";
import { Link, usePage } from "@inertiajs/react";
import { useState, useEffect, useRef } from "react";
import ThemeToggleButton from "@/Helper/ThemeToggleButton";

export default function Navbar({
    sidebarActive,
    onSidebarToggle,
    onMobileMenuToggle,
}) {
    const { auth } = usePage().props;
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setShowDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className="navbar-header">
            <div className="row align-items-center justify-content-between">
                <div className="col-auto">
                    <div className="d-flex flex-wrap align-items-center gap-4">
                        <button
                            type="button"
                            className="sidebar-toggle"
                            onClick={onSidebarToggle}
                        >
                            {sidebarActive ? (
                                <Icon
                                    icon="iconoir:arrow-right"
                                    className="icon text-2xl non-active"
                                />
                            ) : (
                                <Icon
                                    icon="heroicons:bars-3-solid"
                                    className="icon text-2xl non-active"
                                />
                            )}
                        </button>
                        <button
                            type="button"
                            className="sidebar-mobile-toggle"
                            onClick={onMobileMenuToggle}
                        >
                            <Icon
                                icon="heroicons:bars-3-solid"
                                className="icon"
                            />
                        </button>
                    </div>
                </div>
                <div className="col-auto">
                    <div className="d-flex flex-wrap align-items-center gap-3">
                        <ThemeToggleButton />
                        <div className="dropdown" ref={dropdownRef}>
                            <button
                                className="w-40-px h-40-px bg-neutral-200 rounded-circle d-flex justify-content-center align-items-center p-0"
                                type="button"
                                onClick={() => setShowDropdown(!showDropdown)}
                            >
                                <img
                                    src="/assets/images/anonym_icon.png"
                                    alt="Admin"
                                    className="w-32-px h-32-px object-fit-cover rounded-circle"
                                />
                            </button>
                            <div
                                className={`dropdown-menu to-top dropdown-menu-sm ${showDropdown ? "show" : ""}`}
                                style={{
                                    position: "absolute",
                                    right: 0,
                                    top: "100%",
                                    marginTop: "8px",
                                }}
                            >
                                <div className="py-12 px-16 radius-8 bg-primary-50 mb-16 d-flex align-items-center justify-content-between gap-2">
                                    <div>
                                        <h6 className="text-lg text-primary-light fw-semibold mb-2">
                                            {auth?.user?.full_name ||
                                                auth?.user?.name ||
                                                "Admin GKI"}
                                        </h6>
                                        <span className="text-secondary-light fw-medium text-sm">
                                            {auth?.user?.email ||
                                                "Administrator"}
                                        </span>
                                    </div>
                                </div>
                                <ul className="to-top-list">
                                    <li>
                                        <Link
                                            href={route("logout")}
                                            method="post"
                                            as="button"
                                            className="dropdown-item text-black px-0 py-8 hover-bg-transparent hover-text-danger d-flex align-items-center gap-3"
                                            style={{
                                                border: "none",
                                                background: "none",
                                                width: "100%",
                                                textAlign: "left",
                                                cursor: "pointer",
                                            }}
                                        >
                                            <Icon
                                                icon="lucide:power"
                                                className="icon text-xl"
                                            />
                                            Log Out
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
