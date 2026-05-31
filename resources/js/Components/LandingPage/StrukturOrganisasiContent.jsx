import { useState } from "react";
import { usePage } from "@inertiajs/react";

export default function StrukturOrganisasiContent({ darkMode, pendetas = [] }) {
    const { appearance } = usePage().props;
    const [selectedPerson, setSelectedPerson] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const handleCardClick = (person) => {
        setSelectedPerson(person);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setTimeout(() => setSelectedPerson(null), 300);
    };

    // Format data pendeta untuk ditampilkan
    const formattedPendetas = pendetas.map((pendeta) => ({
        name: pendeta.name,
        role: pendeta.role,
        image: pendeta.image,
        period: pendeta.selesai
            ? `Selesai: ${pendeta.selesai}`
            : `Periode: ${pendeta.period}`,
        quote: pendeta.quote,
        email: pendeta.email || null,
        status: pendeta.status,
    }));

    return (
        <div
            className={`py-5 -mt-1 position-relative overflow-hidden ${
                darkMode ? "bg-slate-900" : "bg-light"
            }`}
        >
            {/* Decorative Background Elements */}
            <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{ zIndex: 0, pointerEvents: "none" }}
            >
                <div
                    className="position-absolute rounded-circle"
                    style={{
                        top: "10%",
                        left: "5%",
                        width: "300px",
                        height: "300px",
                        background: darkMode
                            ? "rgba(255, 107, 53, 0.05)"
                            : "rgba(255, 107, 53, 0.08)",
                        filter: "blur(80px)",
                        animation: "float 8s ease-in-out infinite",
                    }}
                />
                <div
                    className="position-absolute rounded-circle"
                    style={{
                        bottom: "15%",
                        right: "8%",
                        width: "250px",
                        height: "250px",
                        background: darkMode
                            ? "rgba(108, 155, 207, 0.05)"
                            : "rgba(108, 155, 207, 0.08)",
                        filter: "blur(80px)",
                        animation: "float 10s ease-in-out infinite reverse",
                    }}
                />
                <div
                    className="position-absolute rounded-circle"
                    style={{
                        top: "50%",
                        right: "15%",
                        width: "200px",
                        height: "200px",
                        background: darkMode
                            ? "rgba(255, 107, 53, 0.03)"
                            : "rgba(255, 107, 53, 0.05)",
                        filter: "blur(60px)",
                        animation: "float 12s ease-in-out infinite",
                    }}
                />
            </div>

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) translateX(0px); }
                    50% { transform: translateY(-20px) translateX(10px); }
                }
            `}</style>

            <div className="container position-relative" style={{ zIndex: 1 }}>
                <div className="py-4 py-lg-5">
                    {/* Section Header */}
                    <div className="text-center mb-5">
                        <p
                            className="text-uppercase fw-semibold small mb-2"
                            style={{
                                color: "#ff6b35",
                                letterSpacing: "0.1em",
                            }}
                        >
                            {appearance?.["appearance.struktur_section_badge"] || "Tim Pelayan Kami"}
                        </p>
                        <h2
                            className={`gki-serif display-6 fw-bold mb-3 ${
                                darkMode ? "text-white" : "text-dark"
                            }`}
                        >
                            {appearance?.["appearance.struktur_section_title"] || "Para Gembala & Pemimpin"}
                        </h2>
                        <div className="d-flex justify-content-center mb-3">
                            <div
                                style={{
                                    width: "60px",
                                    height: "3px",
                                    backgroundColor: "#ff6b35",
                                }}
                            ></div>
                        </div>
                        <p
                            className={`mx-auto ${
                                darkMode ? "text-slate-300" : "text-muted"
                            }`}
                            style={{ maxWidth: "600px" }}
                        >
                            {appearance?.["appearance.struktur_section_description"] || "Berkenalan dengan para pendeta dan penatua yang melayani dengan dedikasi penuh di GKI Martadireja"}
                        </p>
                    </div>

                    {/* Grid Cards */}
                    {formattedPendetas.length > 0 ? (
                        <div className="row g-4">
                            {formattedPendetas.map((person, index) => (
                                <div key={index} className="col-sm-6 col-lg-3">
                                    <div
                                        onClick={() => handleCardClick(person)}
                                        className="card border-0 h-100 position-relative overflow-hidden"
                                        style={{
                                            borderRadius: "20px",
                                            cursor: "pointer",
                                            transition:
                                                "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            backgroundColor: darkMode ? '#1e293b' : '#ffffff',
                                            boxShadow: darkMode
                                                ? "0 4px 6px rgba(0, 0, 0, 0.3)"
                                                : "0 4px 6px rgba(0, 0, 0, 0.07)",
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform =
                                                "translateY(-10px)";
                                            e.currentTarget.style.boxShadow =
                                                darkMode
                                                    ? "0 20px 40px rgba(0, 0, 0, 0.4)"
                                                    : "0 20px 40px rgba(0, 0, 0, 0.12)";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform =
                                                "translateY(0)";
                                            e.currentTarget.style.boxShadow =
                                                darkMode
                                                    ? "0 4px 6px rgba(0, 0, 0, 0.3)"
                                                    : "0 4px 6px rgba(0, 0, 0, 0.07)";
                                        }}
                                    >
                                        {/* Decorative top border */}
                                        <div
                                            className="position-absolute top-0 start-0 w-100"
                                            style={{
                                                height: "4px",
                                                background:
                                                    "linear-gradient(90deg, #ff6b35 0%, #6c9bcf 100%)",
                                            }}
                                        />

                                        {/* Image */}
                                        <div
                                            style={{
                                                height: "240px",
                                                overflow: "hidden",
                                                borderTopLeftRadius: "20px",
                                                borderTopRightRadius: "20px",
                                            }}
                                        >
                                            <img
                                                src={person.image}
                                                alt={person.name}
                                                loading="lazy"
                                                className="card-img-top"
                                                style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "cover",
                                                    objectPosition: "center",
                                                }}
                                            />
                                        </div>

                                        {/* Card Body */}
                                        <div className="card-body p-3">
                                            <h5
                                                className="card-title fw-bold mb-2"
                                                style={{
                                                    fontSize: "1rem",
                                                    lineHeight: "1.3",
                                                    minHeight: "40px",
                                                    color: darkMode ? '#f1f5f9' : '#1f2937'
                                                }}
                                            >
                                                {person.name}
                                            </h5>
                                            <div className="d-flex align-items-center gap-2 mb-2">
                                                <div
                                                    style={{
                                                        width: "25px",
                                                        height: "2px",
                                                        backgroundColor:
                                                            "#ff6b35",
                                                    }}
                                                />
                                                <p
                                                    className="card-text small mb-0 fw-semibold"
                                                    style={{
                                                        color: "#6c9bcf",
                                                        fontSize: "0.85rem",
                                                    }}
                                                >
                                                    {person.role}
                                                </p>
                                            </div>
                                            <div
                                                className="d-flex align-items-center gap-2 small"
                                                style={{ 
                                                    fontSize: "0.8rem",
                                                    color: darkMode ? '#cbd5e1' : '#6b7280'
                                                }}
                                            >
                                                <i
                                                    className="ri-calendar-line"
                                                    style={{ color: "#ff6b35" }}
                                                ></i>
                                                <span>{person.period}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-5">
                            <p
                                className={
                                    darkMode ? "text-slate-300" : "text-muted"
                                }
                            >
                                Belum ada data pendeta yang tersedia.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal Detail */}
            {showModal && selectedPerson && (
                <>
                    <div
                        className="modal fade show"
                        style={{ display: "block" }}
                        tabIndex="-1"
                        onClick={closeModal}
                    >
                        <div
                            className="modal-dialog modal-dialog-centered"
                            onClick={(e) => e.stopPropagation()}
                            style={{ maxWidth: "600px" }}
                        >
                            <div
                                className="modal-content"
                                style={{
                                    borderRadius: "12px",
                                    overflow: "hidden",
                                    backgroundColor: darkMode ? '#1e293b' : '#ffffff'
                                }}
                            >
                                <button
                                    type="button"
                                    className="btn-close position-absolute"
                                    onClick={closeModal}
                                    style={{
                                        top: "10px",
                                        right: "10px",
                                        zIndex: 10,
                                        backgroundColor:
                                            "rgba(255,255,255,0.9)",
                                        borderRadius: "50%",
                                        padding: "6px",
                                        opacity: 1,
                                        width: "24px",
                                        height: "24px",
                                    }}
                                ></button>

                                <div className="row g-0">
                                    {/* Left - Image */}
                                    <div className="col-5">
                                        <img
                                            src={selectedPerson.image}
                                            alt={selectedPerson.name}
                                            loading="lazy"
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                                minHeight: "300px",
                                            }}
                                        />
                                    </div>

                                    {/* Right - Content */}
                                    <div className="col-7">
                                        <div className="p-3 pt-4">
                                            {/* Badge */}
                                            <div className="mb-3">
                                                <span
                                                    className="badge"
                                                    style={{
                                                        backgroundColor:
                                                            "#d4e4f7",
                                                        color: "#6c9bcf",
                                                        fontSize: "0.6rem",
                                                        fontWeight: "600",
                                                        textTransform:
                                                            "uppercase",
                                                        letterSpacing: "0.5px",
                                                        padding: "4px 10px",
                                                    }}
                                                >
                                                    {selectedPerson.role.toUpperCase()}
                                                </span>
                                            </div>

                                            {/* Name */}
                                            <h4
                                                className="fw-bold mb-2"
                                                style={{
                                                    fontSize: "1rem",
                                                    lineHeight: "1.3",
                                                    color: darkMode ? '#f1f5f9' : '#1f2937'
                                                }}
                                            >
                                                {selectedPerson.name}
                                            </h4>

                                            {/* Role */}
                                            <p
                                                className="mb-3"
                                                style={{ 
                                                    fontSize: "0.8rem",
                                                    color: darkMode ? '#cbd5e1' : '#6b7280'
                                                }}
                                            >
                                                {selectedPerson.role}
                                            </p>

                                            {/* Period */}
                                            <div className="d-flex align-items-start mb-3">
                                                <i
                                                    className="ri-calendar-line me-2 mt-1"
                                                    style={{
                                                        color: "#6c9bcf",
                                                        fontSize: "0.8rem",
                                                    }}
                                                ></i>
                                                <span
                                                    style={{
                                                        fontSize: "0.7rem",
                                                        lineHeight: "1.4",
                                                        color: darkMode ? '#cbd5e1' : '#6b7280'
                                                    }}
                                                >
                                                    <strong>
                                                        {selectedPerson.period}
                                                    </strong>
                                                </span>
                                            </div>

                                            {/* Quote */}
                                            {selectedPerson.quote && (
                                                <div
                                                    className="mb-3"
                                                    style={{
                                                        borderLeft:
                                                            "2px solid #6c9bcf",
                                                        backgroundColor:
                                                            darkMode
                                                                ? "#0f172a"
                                                                : "#f8f9fa",
                                                        borderRadius: "4px",
                                                        padding: "8px 10px",
                                                    }}
                                                >
                                                    <p
                                                        className="fst-italic mb-0"
                                                        style={{
                                                            fontSize: "0.75rem",
                                                            lineHeight: "1.5",
                                                            color: darkMode ? '#f1f5f9' : '#1f2937'
                                                        }}
                                                    >
                                                        "{selectedPerson.quote}"
                                                    </p>
                                                </div>
                                            )}

                                            {/* Contact */}
                                            {selectedPerson.email && (
                                                <div className="d-flex align-items-center">
                                                    <i
                                                        className="ri-mail-line me-2"
                                                        style={{
                                                            color: "#6c9bcf",
                                                            fontSize: "0.8rem",
                                                        }}
                                                    ></i>
                                                    <a
                                                        href={`mailto:${selectedPerson.email}`}
                                                        className="text-decoration-none"
                                                        style={{
                                                            color: "#6c9bcf",
                                                            fontSize: "0.75rem",
                                                        }}
                                                    >
                                                        Hubungi
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop fade show"></div>
                </>
            )}
        </div>
    );
}
