import { usePage } from "@inertiajs/react";

export default function VisiMisiSection({ darkMode, visi, misiList }) {
    const { appearance } = usePage().props;
    // Debug: Log data yang diterima (hapus setelah testing)
    console.log('VisiMisiSection received:', { visi, misiList });

    // Cek apakah ada data dari database
    const hasVisiData = visi && visi.text_visi;
    const hasMisiData = misiList && Array.isArray(misiList) && misiList.length > 0;

    return (
        <section
            className={`py-5 -mt-1 transition-colors duration-300 ${
                darkMode ? "bg-slate-900" : "bg-amber-50"
            }`}
        >
            <div className="container">
                <div className="p-4 p-lg-5">
                    {/* Header Section */}
                    <div className="text-center mb-4 mb-lg-5">
                        <p 
                            className="text-uppercase fw-semibold small mb-2" 
                            style={{ 
                                color: '#ff6b35',
                                letterSpacing: '0.1em'
                            }}
                        >
                            {appearance?.["appearance.visi_misi_section_badge"] || "Tujuan Kami"}
                        </p>
                        <h2 
                            className={`gki-serif display-6 fw-bold mb-0 ${
                                darkMode ? "text-white" : "text-dark"
                            }`}
                        >
                            {appearance?.["appearance.visi_misi_section_title"] || "Visi & Misi"}
                        </h2>
                        <div className="d-flex justify-content-center mt-2">
                            <div 
                                style={{ 
                                    width: '60px', 
                                    height: '3px', 
                                    backgroundColor: '#ff6b35' 
                                }}
                            ></div>
                        </div>
                    </div>

                    {/* Jika tidak ada data sama sekali */}
                    {!hasVisiData && !hasMisiData && (
                        <div className="text-center py-5">
                            <div 
                                className="card border-0 shadow-sm mx-auto"
                                style={{ 
                                    borderRadius: '20px',
                                    maxWidth: '600px',
                                    backgroundColor: darkMode ? '#1e293b' : '#ffffff'
                                }}
                            >
                                <div className="card-body p-5">
                                    <div className="mb-4">
                                        <i 
                                            className="ri-information-line"
                                            style={{ 
                                                fontSize: '3rem', 
                                                color: '#ff6b35' 
                                            }}
                                        ></i>
                                    </div>
                                    <h4 
                                        className="fw-bold mb-3"
                                        style={{
                                            color: darkMode ? '#f1f5f9' : '#1f2937'
                                        }}
                                    >
                                        Visi & Misi Belum Tersedia
                                    </h4>
                                    <p 
                                        className="mb-0"
                                        style={{
                                            color: darkMode ? '#cbd5e1' : '#6b7280'
                                        }}
                                    >
                                        Visi dan misi gereja sedang dalam proses penyusunan. 
                                        Silakan kembali lagi nanti untuk melihat informasi terbaru.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Jika ada data */}
                    {(hasVisiData || hasMisiData) && (
                        <div className="row g-4 g-lg-5">
                            {/* VISI - Left Column (5 cols) */}
                            <div className="col-lg-5">
                                <div 
                                    className="card border-0 shadow-sm h-100"
                                    style={{ 
                                        borderRadius: '20px',
                                        borderTop: '4px solid #ff6b35',
                                        backgroundColor: darkMode ? '#1e293b' : '#ffffff'
                                    }}
                                >
                                    <div className="card-body p-4">
                                        {/* Header */}
                                        <div className="mb-4">
                                            <h3 
                                                className="gki-serif h4 fw-bold mb-0"
                                                style={{
                                                    color: darkMode ? '#f1f5f9' : '#1f2937'
                                                }}
                                            >
                                                Visi Kami
                                            </h3>
                                        </div>

                                        {/* Visi Content */}
                                        {hasVisiData ? (
                                            <>
                                                {/* Content Box */}
                                                <div 
                                                    className="p-4 rounded-3"
                                                    style={{ 
                                                        borderLeft: '4px solid #ff6b35',
                                                        backgroundColor: darkMode ? '#0f172a' : '#f8f9fa'
                                                    }}
                                                >
                                                    <p 
                                                        className="mb-3"
                                                        style={{
                                                            color: darkMode ? '#f1f5f9' : '#1f2937',
                                                            fontSize: '1rem',
                                                            lineHeight: '1.7'
                                                        }}
                                                    >
                                                        "{visi.text_visi}"
                                                    </p>
                                                </div>

                                                {/* Quote Box */}
                                                {visi.quote && (
                                                    <div 
                                                        className="mt-4 p-3 rounded-3" 
                                                        style={{ 
                                                            backgroundColor: darkMode ? '#0f172a' : '#fff0eb',
                                                            borderLeft: '3px solid #ff6b35'
                                                        }}
                                                    >
                                                        <p 
                                                            className="small fst-italic mb-0"
                                                            style={{
                                                                color: darkMode ? '#cbd5e1' : '#6b7280'
                                                            }}
                                                        >
                                                            "{visi.quote}"
                                                        </p>
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            /* Visi Belum Ada */
                                            <div 
                                                className="p-4 rounded-3 text-center"
                                                style={{ 
                                                    borderLeft: '4px solid #ff6b35',
                                                    backgroundColor: darkMode ? '#0f172a' : '#f8f9fa'
                                                }}
                                            >
                                                <i 
                                                    className="ri-eye-line mb-3"
                                                    style={{ 
                                                        fontSize: '2rem', 
                                                        color: '#ff6b35' 
                                                    }}
                                                ></i>
                                                <p 
                                                    className="mb-0"
                                                    style={{
                                                        color: darkMode ? '#cbd5e1' : '#6b7280'
                                                    }}
                                                >
                                                    Visi gereja sedang dalam proses penyusunan
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* MISI - Right Column (7 cols) */}
                            <div className="col-lg-7">
                                <div 
                                    className="card border-0 shadow-sm h-100"
                                    style={{ 
                                        borderRadius: '20px',
                                        borderTop: '4px solid #ff6b35',
                                        backgroundColor: darkMode ? '#1e293b' : '#ffffff'
                                    }}
                                >
                                    <div className="card-body p-4">
                                        {/* Header Misi */}
                                        <div className="mb-4">
                                            <h3 
                                                className="gki-serif h4 fw-bold mb-0"
                                                style={{
                                                    color: darkMode ? '#f1f5f9' : '#1f2937'
                                                }}
                                            >
                                                Langkah Misi Kami
                                            </h3>
                                        </div>

                                        {/* Misi Content */}
                                        {hasMisiData ? (
                                            /* Misi Items dari Database */
                                            <div className="d-flex flex-column gap-3">
                                                {misiList.map((item, index) => (
                                                    <div 
                                                        key={item.id}
                                                        className="d-flex gap-3 p-3 rounded-3 misi-item"
                                                        style={{
                                                            backgroundColor: darkMode ? '#0f172a' : '#f8f9fa',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.3s ease'
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.currentTarget.style.backgroundColor = darkMode ? '#1e293b' : '#fff0eb';
                                                            e.currentTarget.style.transform = 'translateX(5px)';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.backgroundColor = darkMode ? '#0f172a' : '#f8f9fa';
                                                            e.currentTarget.style.transform = 'translateX(0)';
                                                        }}
                                                    >
                                                        <div 
                                                            className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                            style={{
                                                                width: '45px',
                                                                height: '45px',
                                                                backgroundColor: '#ff6b35',
                                                                color: 'white',
                                                                fontWeight: 'bold',
                                                                fontSize: '1.25rem'
                                                            }}
                                                        >
                                                            {index + 1}
                                                        </div>
                                                        <div className="flex-grow-1">
                                                            <h5 
                                                                className="h6 fw-bold mb-1"
                                                                style={{ 
                                                                    color: darkMode ? '#f1f5f9' : '#1f2937'
                                                                }}
                                                            >
                                                                {item.title}
                                                            </h5>
                                                            <p 
                                                                className="small mb-0"
                                                                style={{
                                                                    color: darkMode ? '#cbd5e1' : '#6b7280'
                                                                }}
                                                            >
                                                                {item.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            /* Misi Belum Ada */
                                            <div 
                                                className="p-4 rounded-3 text-center"
                                                style={{
                                                    backgroundColor: darkMode ? '#0f172a' : '#f8f9fa'
                                                }}
                                            >
                                                <i 
                                                    className="ri-target-line mb-3"
                                                    style={{ 
                                                        fontSize: '2rem', 
                                                        color: '#ff6b35' 
                                                    }}
                                                ></i>
                                                <p 
                                                    className="mb-0"
                                                    style={{
                                                        color: darkMode ? '#cbd5e1' : '#6b7280'
                                                    }}
                                                >
                                                    Misi gereja sedang dalam proses penyusunan
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Bottom Button - Hanya tampil jika ada data */}
                    {(hasVisiData || hasMisiData) && (
                        <div className="text-center mt-4 mt-lg-5">
                            <a
                                href="/profil/visi"
                                className="btn btn-lg px-5 py-3 rounded-pill fw-semibold shadow-sm text-white"
                                style={{ 
                                    backgroundColor: '#ff6b35',
                                    fontSize: '1rem',
                                    border: 'none'
                                }}
                                onMouseOver={(e) => e.target.style.backgroundColor = '#ff5722'}
                                onMouseOut={(e) => e.target.style.backgroundColor = '#ff6b35'}
                            >
                                Bergabung Bersama Kami
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}