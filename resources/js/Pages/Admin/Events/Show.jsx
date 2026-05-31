import { Head, Link, usePage, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import VIPGuestsTab from "./Show/VIPGuestsTab";
import RegularGuestsTab from "./Show/RegularGuestsTab";
import ArrivalTrackingTab from "./Show/ArrivalTrackingTab";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/Components/events/ui/navigation-menu";

export default function EventsShow({ event, vipGuests }) {
    // Initialize activeView from URL query parameter if present, otherwise default to "vip-scan"
    const [activeView, setActiveView] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        return params.get("tab") || "vip-scan";
    });

    // Handle tab synchronization with URL and clean up pagination
    useEffect(() => {
        const url = new URL(window.location.href);
        const tabParam = url.searchParams.get("tab");
        
        // Sync state if URL param changes (e.g., via back button)
        if (tabParam && tabParam !== activeView) {
            setActiveView(tabParam);
        }

        // Clean up old pagination query parameters on mount
        if (
            url.searchParams.has("vip_page") ||
            url.searchParams.has("vip_per_page")
        ) {
            url.searchParams.delete("vip_page");
            url.searchParams.delete("vip_per_page");
            window.history.replaceState({}, "", url.toString());
        }
    }, [activeView]);

    const handleTabChange = (newView) => {
        setActiveView(newView);
        const url = new URL(window.location.href);
        url.searchParams.set("tab", newView);
        window.history.replaceState({}, "", url.toString());
    };

    const renderContent = () => {
        switch (activeView) {
            case "vip-scan":
                return <ArrivalTrackingTab event={event} />;
            case "vip-arrivals":
                return (
                    <VIPGuestsTab
                        event={event}
                        vipGuests={vipGuests}
                        mode="arrivals"
                    />
                );
            case "vip-list":
                return (
                    <VIPGuestsTab
                        event={event}
                        vipGuests={vipGuests}
                        mode="list"
                    />
                );
            case "regular-scan":
                return <RegularGuestsTab event={event} mode="scan" />;
            case "regular-list":
                return <RegularGuestsTab event={event} mode="list" />;
            default:
                return <ArrivalTrackingTab event={event} />;
        }
    };

    return (
        <>
            <Head title={`${event.nama_event} - Admin GKI`} />

            <div className="min-h-screen bg-white">
                <div className="w-full bg-white">
                    {/* Back Button */}
                    <div className="max-w-9xl mx-auto px-8 sm:px-12 lg:px-16 pt-6">
                        <Link
                            href={route("admin.events.index")}
                            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span className="text-sm sm:text-base">
                                Kembali ke Daftar Event
                            </span>
                        </Link>
                    </div>

                    {/* Navigation Menu */}
                    <div className="max-w-9xl mx-auto px-8 sm:px-12 lg:px-16">
                        <NavigationMenu className="w-full bg-white mb-4">
                            <NavigationMenuList className="flex items-center px-2 py-1">
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600 font-medium">
                                        Tamu VIP
                                    </NavigationMenuTrigger>

                                    <NavigationMenuContent className="bg-black">
                                        <ul className="w-max p-3">
                                            <ListItem
                                                onClick={() =>
                                                    handleTabChange("vip-scan")
                                                }
                                                title="Scan Kedatangan"
                                                active={
                                                    activeView === "vip-scan"
                                                }
                                            />
                                            <ListItem
                                                onClick={() =>
                                                    handleTabChange(
                                                        "vip-arrivals",
                                                    )
                                                }
                                                title="List Kedatangan"
                                                active={
                                                    activeView ===
                                                    "vip-arrivals"
                                                }
                                            />
                                            <ListItem
                                                onClick={() =>
                                                    handleTabChange("vip-list")
                                                }
                                                title="List Tamu"
                                                active={
                                                    activeView === "vip-list"
                                                }
                                            />
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>

                                <NavigationMenuItem>
                                    <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600 font-medium">
                                        Tamu Reguler
                                    </NavigationMenuTrigger>

                                    <NavigationMenuContent className="bg-black text-white">
                                        <ul className="w-max p-3">
                                            <ListItem
                                                onClick={() =>
                                                    handleTabChange(
                                                        "regular-scan",
                                                    )
                                                }
                                                title="Scan Kedatangan"
                                                active={
                                                    activeView ===
                                                    "regular-scan"
                                                }
                                            />
                                            <ListItem
                                                onClick={() =>
                                                    handleTabChange(
                                                        "regular-list",
                                                    )
                                                }
                                                title="List Kedatangan"
                                                active={
                                                    activeView ===
                                                    "regular-list"
                                                }
                                            />
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    {/* Content */}
                    <div className="max-w-9xl mx-auto px-8 sm:px-12 lg:px-16 py-6">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </>
    );
}

function ListItem({ title, onClick, active, ...props }) {
    return (
        <li {...props}>
            <button
                onClick={onClick}
                className={`block w-full text-left rounded-lg px-3 py-2 transition-colors ${
                    active
                        ? "bg-gray-700 text-white"
                        : "hover:bg-gray-700 text-white"
                }`}
            >
                <div className="flex flex-col gap-1 text-sm">
                    <div className="font-medium">{title}</div>
                </div>
            </button>
        </li>
    );
}
