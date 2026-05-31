import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "./ui/navigation-menu";
import { Link, usePage } from "@inertiajs/react";

export default function NavbarTwo() {
    const { eventId } = usePage().props;

    return (
        <div className="relative">
            {/* Navigation Menu */}
            <NavigationMenu className="w-full bg-white mb-4">
                <NavigationMenuList className="flex items-center px-2 py-1">
                    <NavigationMenuItem>
                        <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600 font-medium">
                            Tamu VIP
                        </NavigationMenuTrigger>

                        <NavigationMenuContent className="bg-black">
                            <ul className="w-max p-3">
                                <ListItem
                                    href={`/admin/events/${eventId}`}
                                    title="Scan Kedatangan"
                                />
                                <ListItem
                                    href={`/admin/events/${eventId}/arrivals`}
                                    title="List Kedatangan"
                                />
                                <ListItem
                                    href={`/admin/events/${eventId}/guests`}
                                    title="List Tamu"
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
                                    href={`/admin/events/${eventId}/regular-register`}
                                    title="Scan Kedatangan"
                                />
                                <ListItem
                                    href={`/admin/events/${eventId}/regular-arrivals`}
                                    title="List Kedatangan"
                                />
                            </ul>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        </div>
    );
}

function ListItem({ title, children, href, ...props }) {
    return (
        <li {...props}>
            <NavigationMenuLink asChild>
                <Link
                    href={href}
                    className="block rounded-lg px-3 py-2 transition-colors hover:bg-gray-100"
                >
                    <div className="flex flex-col gap-1 text-sm">
                        <div className="font-medium text-white hover:text-black">
                            {title}
                        </div>
                        {children && (
                            <div className="text-xs text-gray-500 line-clamp-2">
                                {children}
                            </div>
                        )}
                    </div>
                </Link>
            </NavigationMenuLink>
        </li>
    );
}
