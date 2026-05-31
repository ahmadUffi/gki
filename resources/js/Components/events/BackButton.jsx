import { Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";

export default function BackButton({ href = "/admin/events" }) {
    return (
        <div style={{ marginBottom: "1rem", position: "relative", zIndex: 10 }}>
            <Link href={href} className="event-back-button">
                <ArrowLeft />
                <span>Kembali ke Daftar Event</span>
            </Link>
        </div>
    );
}
