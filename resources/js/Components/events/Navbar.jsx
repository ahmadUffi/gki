import React from "react";
import { Link } from "@inertiajs/react";

const Navbar = () => {
    return (
        <div className="absolute top-0 left-0  w-full flex items-center gap-4 p-4 bg-blue z-10">
            <Link
                href="/"
                className="btn btn-ghost normal-case text-md cursor-pointer text-gray-500 hover:text-gray-900"
            >
                Home
            </Link>

            <Link
                href="/guest-list"
                className="btn btn-ghost normal-case text-md cursor-pointer text-gray-500 hover:text-gray-900"
            >
                List Tamu
            </Link>
            <Link
                href="/arrival-list"
                className="btn btn-ghost normal-case text-md cursor-pointer text-gray-500 hover:text-gray-900"
            >
                List Kedatangan
            </Link>
        </div>
    );
};

export default Navbar;
