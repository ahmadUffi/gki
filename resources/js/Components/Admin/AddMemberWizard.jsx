import { useState, useEffect } from "react";
import { router } from "@inertiajs/react";
import { formatDateForInput } from "@/utils/dateFormatter";

const STORAGE_KEY = "gki_add_member_draft";

export default function AddMemberWizard() {
    const [currentStep, setCurrentStep] = useState(1);

    // Generate auto-increment Nomor ID
    const generateNomorId = () => {
        const year = new Date().getFullYear();
        const random = Math.floor(Math.random() * 10000)
            .toString()
            .padStart(4, "0");
        return `GKI-${year}-${random}`;
    };

    // Map marital status from form codes to backend values
    const mapMaritalStatus = (code) => {
        const mapping = {
            B: "Belum Menikah",
            M: "Menikah",
            C: "Duda", // Cerai → Duda
            T: "Janda", // Cerai Mati → Janda
        };
        return mapping[code] || "";
    };

    // Load saved data from localStorage
    const loadSavedData = () => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                console.log("Loaded saved data from localStorage");
                return parsed;
            }
        } catch (error) {
            console.error("Error loading saved data:", error);
        }
        return {};
    };

    const [data, setData] = useState({
        // Data Umum
        nomor_id: generateNomorId(),

        // Step 1: Data Pribadi
        nama_lengkap: "",
        nama_alias: "",
        nik: "",
        tempat_lahir: "",
        tanggal_lahir: "",
        jenis_kelamin: "",
        golongan_darah: "",
        etnis: "",
        agama: "Kristen",
        pendidikan: "",
        jurusan: "",
        profesi: "",
        nomor_induk_siswa: "",

        // Step 2: Alamat & Kontak
        alamat_tinggal: "",
        kode_pos_tinggal: "",
        alamat_domisili: "",
        kode_pos_domisili: "",
        no_telp_rumah: "",
        no_hp: "",
        email: "",
        password: "", // Add password field
        rfid: "",

        // Step 3: Data Keluarga
        status_nikah: "",
        nomor_id_pasangan: "",
        nama_ayah: "",
        nama_ibu: "",

        // Step 4: Data Baptis
        status_baptis: "",
        tanggal_baptis: "",
        nomor_induk_baptis: "",
        nama_pengesah_satu: "",
        nama_pengesah_dua: "",
        jabatan_pengesah_satu: "",
        jabatan_pengesah_dua: "",
        jam_baptis: "",
        tempat_baptis: "",
        nama_pendeta: "",

        // Step 5: Data Gereja & Sidi
        nomor_induk_gereja: "",
        gereja_asal: "",
        tanggal_sidi: "",
        nomor_induk_sidi: "",
        nama_pengesah_satu_sidi: "",
        nama_pengesah_dua_sidi: "",
        jabatan_pengesah_satu_sidi: "",
        jabatan_pengesah_dua_sidi: "",
        jam_sidi: "",
        tempat_sidi: "",
        nama_pendeta_sidi: "",

        // Data Kelahiran
        lokasi_lahir: "",
        jam_lahir: "",

        // Data Kematian
        jam_meninggal: "",
        tanggal_meninggal: "",
        lokasi_pemakaman: "",
        nama_pendeta_pemakaman: "",

        // Load saved data
        ...loadSavedData(),
    });

    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);

    // Auto-save to localStorage whenever data changes
    useEffect(() => {
        const timer = setTimeout(() => {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            } catch (error) {
                console.error("Error saving data:", error);
            }
        }, 500); // Debounce 500ms

        return () => clearTimeout(timer);
    }, [data]);

    const updateData = (field, value) => {
        setData((prev) => {
            const newData = { ...prev, [field]: value };

            // Clear nomor_id_pasangan if marital status is not "Menikah"
            if (field === "status_nikah" && value !== "M") {
                newData.nomor_id_pasangan = "";
            }

            return newData;
        });
    };

    const nextStep = () => {
        if (currentStep < 6) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        // Map form data to backend expected format
        const formData = {
            // Required fields
            full_name: data.nama_lengkap,
            email: data.email,
            password: data.password, // Add password to form data
            whatsapp_number: data.no_hp,
            rfid: data.rfid,

            // Profile data - Basic
            nik: data.nik,
            birth_date: data.tanggal_lahir,
            birth_place: data.tempat_lahir,
            gender:
                data.jenis_kelamin === "L"
                    ? "Laki-laki"
                    : data.jenis_kelamin === "W"
                      ? "Perempuan"
                      : data.jenis_kelamin,
            address: data.alamat_tinggal,
            city: "", // Not in original form
            province: "", // Not in original form
            postal_code: data.kode_pos_tinggal,
            marital_status: mapMaritalStatus(data.status_nikah),
            spouse_name: "", // Not in original form
            father_name: data.nama_ayah,
            mother_name: data.nama_ibu,
            baptism_place: data.tempat_baptis,
            baptism_date: data.tanggal_baptis,
            sidi_place: data.tempat_sidi,
            sidi_date: data.tanggal_sidi,
            previous_church: data.gereja_asal,
            education: data.pendidikan,
            occupation: data.profesi,
            company: "", // Not in original form

            // Additional 52 fields
            nomor_id: data.nomor_id,
            nama_alias: data.nama_alias,
            golongan_darah: data.golongan_darah,
            etnis: data.etnis,
            jurusan: data.jurusan,
            nomor_induk_siswa: data.nomor_induk_siswa,
            alamat_domisili: data.alamat_domisili,
            kode_pos_domisili: data.kode_pos_domisili,
            no_telp_rumah: data.no_telp_rumah,
            nomor_id_pasangan: data.nomor_id_pasangan,
            status_baptis: data.status_baptis,
            nomor_induk_baptis: data.nomor_induk_baptis,
            nama_pengesah_satu: data.nama_pengesah_satu,
            nama_pengesah_dua: data.nama_pengesah_dua,
            jabatan_pengesah_satu: data.jabatan_pengesah_satu,
            jabatan_pengesah_dua: data.jabatan_pengesah_dua,
            jam_baptis: data.jam_baptis,
            nama_pendeta: data.nama_pendeta,
            nomor_induk_gereja: data.nomor_induk_gereja,
            nomor_induk_sidi: data.nomor_induk_sidi,
            nama_pengesah_satu_sidi: data.nama_pengesah_satu_sidi,
            nama_pengesah_dua_sidi: data.nama_pengesah_dua_sidi,
            jabatan_pengesah_satu_sidi: data.jabatan_pengesah_satu_sidi,
            jabatan_pengesah_dua_sidi: data.jabatan_pengesah_dua_sidi,
            jam_sidi: data.jam_sidi,
            nama_pendeta_sidi: data.nama_pendeta_sidi,
            lokasi_lahir: data.lokasi_lahir,
            jam_lahir: data.jam_lahir,
            jam_meninggal: data.jam_meninggal,
            tanggal_meninggal: data.tanggal_meninggal,
            lokasi_pemakaman: data.lokasi_pemakaman,
            nama_pendeta_pemakaman: data.nama_pendeta_pemakaman,
        };

        console.log("Submitting data:", formData);

        // Submit to backend
        router.post("/admin/members", formData, {
            onSuccess: () => {
                // Clear localStorage on success
                localStorage.removeItem(STORAGE_KEY);
                setProcessing(false);
                // Don't reset form here, let the redirect handle it
            },
            onError: (responseErrors) => {
                setErrors(responseErrors);
                setProcessing(false);
                console.error("Validation errors:", responseErrors);

                // Show detailed error message
                const errorMessages = Object.entries(responseErrors)
                    .map(
                        ([field, messages]) =>
                            `${field}: ${Array.isArray(messages) ? messages.join(", ") : messages}`,
                    )
                    .join("\n");
                alert(`Terjadi kesalahan validasi:\n\n${errorMessages}`);
            },
        });
    };

    const clearDraft = () => {
        if (
            confirm("Apakah Anda yakin ingin menghapus draft yang tersimpan?")
        ) {
            localStorage.removeItem(STORAGE_KEY);
            window.location.reload();
        }
    };

    return (
        <div className="card">
            <style>{`
                .form-wizard-list {
                    display: flex !important;
                    justify-content: space-between !important;
                    align-items: center !important;
                    min-width: 600px !important;
                    padding: 0 1rem !important;
                }
                .form-wizard-list__item {
                    flex: 1 !important;
                    text-align: center !important;
                    min-width: 100px !important;
                }
                .form-wizard-list__line .count {
                    width: 40px !important;
                    height: 40px !important;
                    display: flex !important;
                    align-items-center: center !important;
                    justify-content: center !important;
                    margin: 0 auto !important;
                }
                /* Toggle Switch Fix */
                .form-check-input {
                    width: 3rem !important;
                    height: 1.5rem !important;
                    cursor: pointer !important;
                    background-position: left center !important;
                    transition: background-position 0.15s ease-in-out !important;
                }
                .form-check-input:checked {
                    background-color: #487fff !important;
                    border-color: #487fff !important;
                    background-position: right center !important;
                }
                .form-check-input:focus {
                    box-shadow: 0 0 0 0.25rem rgba(72, 127, 255, 0.25) !important;
                }
                @media (max-width: 768px) {
                    .form-wizard-list {
                        min-width: 500px !important;
                    }
                    .form-wizard-list__line .count {
                        width: 32px !important;
                        height: 32px !important;
                        font-size: 12px !important;
                    }
                    .form-wizard-list__item .text {
                        font-size: 10px !important;
                    }
                }
            `}</style>
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h6 className="text-xl mb-2">
                            Tambah Anggota Jemaat GKI Martadireja
                        </h6>
                        <p className="text-neutral-500 text-sm">
                            <i className="ri-save-line me-1"></i>
                            Data otomatis tersimpan saat Anda mengisi form
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={clearDraft}
                        className="btn btn-outline-danger btn-sm"
                    >
                        <i className="ri-delete-bin-line me-1"></i>
                        Hapus Draft
                    </button>
                </div>
                <p className="text-neutral-500">
                    Lengkapi data anggota jemaat sesuai dengan format data
                    gereja. Semua field akan tersimpan otomatis.
                </p>

                <div className="form-wizard">
                    <form onSubmit={handleSubmit}>
                        <div className="form-wizard-header overflow-x-auto scroll-sm pb-8 my-32">
                            <ul
                                className="list-unstyled form-wizard-list"
                                style={{
                                    minWidth: "600px",
                                    display: "flex",
                                    justifyContent: "space-between",
                                }}
                            >
                                <li
                                    className={`form-wizard-list__item ${[2, 3, 4, 5, 6].includes(currentStep) && "activated"} ${currentStep === 1 && "active"}`}
                                    style={{ flex: 1, textAlign: "center" }}
                                >
                                    <div className="form-wizard-list__line">
                                        <span className="count">1</span>
                                    </div>
                                    <span className="text text-xs fw-semibold">
                                        Data Pribadi
                                    </span>
                                </li>
                                <li
                                    className={`form-wizard-list__item ${[3, 4, 5, 6].includes(currentStep) && "activated"} ${currentStep === 2 && "active"}`}
                                    style={{ flex: 1, textAlign: "center" }}
                                >
                                    <div className="form-wizard-list__line">
                                        <span className="count">2</span>
                                    </div>
                                    <span className="text text-xs fw-semibold">
                                        Alamat & Kontak
                                    </span>
                                </li>
                                <li
                                    className={`form-wizard-list__item ${[4, 5, 6].includes(currentStep) && "activated"} ${currentStep === 3 && "active"}`}
                                    style={{ flex: 1, textAlign: "center" }}
                                >
                                    <div className="form-wizard-list__line">
                                        <span className="count">3</span>
                                    </div>
                                    <span className="text text-xs fw-semibold">
                                        Data Keluarga
                                    </span>
                                </li>
                                <li
                                    className={`form-wizard-list__item ${[5, 6].includes(currentStep) && "activated"} ${currentStep === 4 && "active"}`}
                                    style={{ flex: 1, textAlign: "center" }}
                                >
                                    <div className="form-wizard-list__line">
                                        <span className="count">4</span>
                                    </div>
                                    <span className="text text-xs fw-semibold">
                                        Data Baptis
                                    </span>
                                </li>
                                <li
                                    className={`form-wizard-list__item ${[6].includes(currentStep) && "activated"} ${currentStep === 5 && "active"}`}
                                    style={{ flex: 1, textAlign: "center" }}
                                >
                                    <div className="form-wizard-list__line">
                                        <span className="count">5</span>
                                    </div>
                                    <span className="text text-xs fw-semibold">
                                        Data Gereja
                                    </span>
                                </li>
                                <li
                                    className={`form-wizard-list__item ${currentStep === 6 && "active"}`}
                                    style={{ flex: 1, textAlign: "center" }}
                                >
                                    <div className="form-wizard-list__line">
                                        <span className="count">6</span>
                                    </div>
                                    <span className="text text-xs fw-semibold">
                                        Selesai
                                    </span>
                                </li>
                            </ul>
                        </div>

                        {/* Step 1: Data Pribadi */}
                        <fieldset
                            className={`wizard-fieldset ${currentStep === 1 && "show"}`}
                        >
                            <h6 className="text-md text-neutral-500">
                                Data Pribadi
                            </h6>
                            <div className="row gy-3">
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nomor ID
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control bg-light"
                                        placeholder="Auto-generated"
                                        value={data.nomor_id}
                                        disabled
                                    />
                                    <small className="text-muted">
                                        Nomor ID dibuat otomatis
                                    </small>
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nama Lengkap
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Lengkap"
                                        value={data.nama_lengkap}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_lengkap",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nama Alias
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Alias"
                                        value={data.nama_alias}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_alias",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">NIK</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan NIK"
                                        value={data.nik}
                                        onChange={(e) =>
                                            updateData("nik", e.target.value)
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Jenis Kelamin
                                    </label>
                                    <select
                                        className="form-control form-select"
                                        value={data.jenis_kelamin}
                                        onChange={(e) =>
                                            updateData(
                                                "jenis_kelamin",
                                                e.target.value,
                                            )
                                        }
                                    >
                                        <option value="">Pilih</option>
                                        <option value="L">Laki-laki</option>
                                        <option value="W">Perempuan</option>
                                    </select>
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">Agama</label>
                                    <input
                                        className="form-control form-select"
                                        value={data.agama}
                                        disabled={true}
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Tempat Lahir
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Tempat Lahir"
                                        value={data.tempat_lahir}
                                        onChange={(e) =>
                                            updateData(
                                                "tempat_lahir",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Tanggal Lahir
                                    </label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={formatDateForInput(
                                            data.tanggal_lahir,
                                        )}
                                        onChange={(e) =>
                                            updateData(
                                                "tanggal_lahir",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Jam Lahir
                                    </label>
                                    <input
                                        type="time"
                                        className="form-control"
                                        value={data.jam_lahir}
                                        onChange={(e) =>
                                            updateData(
                                                "jam_lahir",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-12">
                                    <label className="form-label">
                                        Lokasi Lahir
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Lokasi Lahir (Rumah Sakit/Klinik)"
                                        value={data.lokasi_lahir}
                                        onChange={(e) =>
                                            updateData(
                                                "lokasi_lahir",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Golongan Darah
                                    </label>
                                    <select
                                        className="form-control form-select"
                                        value={data.golongan_darah}
                                        onChange={(e) =>
                                            updateData(
                                                "golongan_darah",
                                                e.target.value,
                                            )
                                        }
                                    >
                                        <option value="">Pilih</option>
                                        <option value="A">A</option>
                                        <option value="B">B</option>
                                        <option value="AB">AB</option>
                                        <option value="O">O</option>
                                    </select>
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">Etnis</label>
                                    <select
                                        className="form-control form-select"
                                        value={data.etnis}
                                        onChange={(e) =>
                                            updateData("etnis", e.target.value)
                                        }
                                    >
                                        <option value="">Pilih</option>
                                        <option value="Jawa">Jawa</option>
                                        <option value="Tionghoa">
                                            Tionghoa
                                        </option>
                                        <option value="Batak">Batak</option>
                                        <option value="Menado">Menado</option>
                                        <option value="Lainnya">Lainnya</option>
                                    </select>
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Pendidikan
                                    </label>
                                    <select
                                        className="form-control form-select"
                                        value={data.pendidikan}
                                        onChange={(e) =>
                                            updateData(
                                                "pendidikan",
                                                e.target.value,
                                            )
                                        }
                                    >
                                        <option value="">Pilih</option>
                                        <option value="SD">SD</option>
                                        <option value="SMP">SMP</option>
                                        <option value="SMA">SMA</option>
                                        <option value="D3">D3</option>
                                        <option value="S1">S1</option>
                                        <option value="S2">S2</option>
                                        <option value="S3">S3</option>
                                    </select>
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Jurusan
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Jurusan"
                                        value={data.jurusan}
                                        onChange={(e) =>
                                            updateData(
                                                "jurusan",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Profesi
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Profesi"
                                        value={data.profesi}
                                        onChange={(e) =>
                                            updateData(
                                                "profesi",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Nomor Induk Siswa
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nomor Induk Siswa"
                                        value={data.nomor_induk_siswa}
                                        onChange={(e) =>
                                            updateData(
                                                "nomor_induk_siswa",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="form-group text-end">
                                    <button
                                        onClick={nextStep}
                                        type="button"
                                        className="form-wizard-next-btn btn btn-primary-600 px-32"
                                    >
                                        Selanjutnya
                                    </button>
                                </div>
                            </div>
                        </fieldset>

                        {/* Step 2-6 dan closing tags */}
                        <fieldset
                            className={`wizard-fieldset ${currentStep === 2 && "show"}`}
                        >
                            <h6 className="text-md text-neutral-500">
                                Alamat & Kontak
                            </h6>
                            <div className="row gy-3">
                                <div className="col-sm-8">
                                    <label className="form-label">
                                        Alamat Tinggal
                                    </label>
                                    <textarea
                                        className="form-control"
                                        placeholder="Masukkan Alamat Tinggal"
                                        rows="2"
                                        value={data.alamat_tinggal}
                                        onChange={(e) =>
                                            updateData(
                                                "alamat_tinggal",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Kode Pos
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Kode Pos"
                                        value={data.kode_pos_tinggal}
                                        onChange={(e) =>
                                            updateData(
                                                "kode_pos_tinggal",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-8">
                                    <label className="form-label">
                                        Alamat Domisili
                                    </label>
                                    <textarea
                                        className="form-control"
                                        placeholder="Masukkan Alamat Domisili (Kosongkan jika sama dengan Alamat Tinggal)"
                                        rows="2"
                                        value={data.alamat_domisili}
                                        onChange={(e) =>
                                            updateData(
                                                "alamat_domisili",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Kode Pos Domisili
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Kode Pos"
                                        value={data.kode_pos_domisili}
                                        onChange={(e) =>
                                            updateData(
                                                "kode_pos_domisili",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        No. Telp Rumah
                                    </label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        placeholder="Masukkan No. Telp Rumah"
                                        value={data.no_telp_rumah}
                                        onChange={(e) =>
                                            updateData(
                                                "no_telp_rumah",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">No. HP</label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        placeholder="Masukkan No. HP"
                                        value={data.no_hp}
                                        onChange={(e) =>
                                            updateData("no_hp", e.target.value)
                                        }
                                    />
                                </div>
                                <div className="col-sm-12">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Masukkan Email"
                                        value={data.email}
                                        onChange={(e) =>
                                            updateData("email", e.target.value)
                                        }
                                    />
                                </div>
                                <div className="col-sm-12">
                                    <label className="form-label">
                                        Password
                                    </label>
                                    <div className="input-group">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            className="form-control"
                                            placeholder="Masukkan Password (kosongkan untuk auto-generate)"
                                            value={data.password}
                                            onChange={(e) =>
                                                updateData(
                                                    "password",
                                                    e.target.value,
                                                )
                                            }
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() =>
                                                setShowPassword((visible) => !visible)
                                            }
                                            aria-label={
                                                showPassword
                                                    ? "Sembunyikan password"
                                                    : "Tampilkan password"
                                            }
                                            title={
                                                showPassword
                                                    ? "Sembunyikan password"
                                                    : "Tampilkan password"
                                            }
                                        >
                                            <i
                                                className={
                                                    showPassword
                                                        ? "ri-eye-off-line"
                                                        : "ri-eye-line"
                                                }
                                            ></i>
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() => {
                                                const generatedPassword =
                                                    Math.random()
                                                        .toString(36)
                                                        .slice(-8) +
                                                    Math.random()
                                                        .toString(36)
                                                        .slice(-8);
                                                updateData(
                                                    "password",
                                                    generatedPassword,
                                                );
                                            }}
                                        >
                                            Generate
                                        </button>
                                    </div>
                                    <small className="text-muted">
                                        Kosongkan untuk password otomatis, atau
                                        klik "Generate" untuk membuat password
                                        acak
                                    </small>
                                </div>
                                <div className="col-sm-12">
                                    <label className="form-label">RFID</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan RFID"
                                        value={data.rfid}
                                        onChange={(e) =>
                                            updateData("rfid", e.target.value)
                                        }
                                    />
                                    <small className="text-muted">
                                        Opsional - Nomor kartu RFID/NFC anggota
                                    </small>
                                </div>

                                <div className="form-group d-flex align-items-center justify-content-end gap-8">
                                    <button
                                        onClick={prevStep}
                                        type="button"
                                        className="btn btn-neutral-500 border-neutral-100 px-32"
                                    >
                                        Kembali
                                    </button>
                                    <button
                                        onClick={nextStep}
                                        type="button"
                                        className="btn btn-primary-600 px-32"
                                    >
                                        Selanjutnya
                                    </button>
                                </div>
                            </div>
                        </fieldset>

                        <fieldset
                            className={`wizard-fieldset ${currentStep === 3 && "show"}`}
                        >
                            <h6 className="text-md text-neutral-500">
                                Data Keluarga
                            </h6>
                            <div className="row gy-3">
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Status Pernikahan
                                    </label>
                                    <select
                                        className="form-control form-select"
                                        value={data.status_nikah}
                                        onChange={(e) =>
                                            updateData(
                                                "status_nikah",
                                                e.target.value,
                                            )
                                        }
                                    >
                                        <option value="">Pilih</option>
                                        <option value="B">Belum Menikah</option>
                                        <option value="M">Menikah</option>
                                        <option value="C">Cerai</option>
                                        <option value="T">Cerai Mati</option>
                                    </select>
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nomor ID Pasangan
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nomor ID Pasangan (jika menikah)"
                                        value={data.nomor_id_pasangan}
                                        onChange={(e) =>
                                            updateData(
                                                "nomor_id_pasangan",
                                                e.target.value,
                                            )
                                        }
                                        disabled={data.status_nikah !== "M"}
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nama Ayah
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Ayah"
                                        value={data.nama_ayah}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_ayah",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nama Ibu
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Ibu"
                                        value={data.nama_ibu}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_ibu",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="form-group d-flex align-items-center justify-content-end gap-8">
                                    <button
                                        onClick={prevStep}
                                        type="button"
                                        className="btn btn-neutral-500 border-neutral-100 px-32"
                                    >
                                        Kembali
                                    </button>
                                    <button
                                        onClick={nextStep}
                                        type="button"
                                        className="btn btn-primary-600 px-32"
                                    >
                                        Selanjutnya
                                    </button>
                                </div>
                            </div>
                        </fieldset>

                        <fieldset
                            className={`wizard-fieldset ${currentStep === 4 && "show"}`}
                        >
                            <h6 className="text-md text-neutral-500">
                                Data Baptis
                            </h6>
                            <div className="row gy-3">
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Status Baptis
                                    </label>
                                    <select
                                        className="form-control form-select"
                                        value={data.status_baptis}
                                        onChange={(e) =>
                                            updateData(
                                                "status_baptis",
                                                e.target.value,
                                            )
                                        }
                                    >
                                        <option value="">Pilih</option>
                                        <option value="a">Baptis Anak</option>
                                        <option value="d">Baptis Dewasa</option>
                                        <option value="s">Sidi</option>
                                    </select>
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Tanggal Baptis
                                    </label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={formatDateForInput(
                                            data.tanggal_baptis,
                                        )}
                                        onChange={(e) =>
                                            updateData(
                                                "tanggal_baptis",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nomor Induk Baptis
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nomor Induk Baptis"
                                        value={data.nomor_induk_baptis}
                                        onChange={(e) =>
                                            updateData(
                                                "nomor_induk_baptis",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Jam Baptis
                                    </label>
                                    <input
                                        type="time"
                                        className="form-control"
                                        value={data.jam_baptis}
                                        onChange={(e) =>
                                            updateData(
                                                "jam_baptis",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-12">
                                    <label className="form-label">
                                        Tempat Baptis
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Tempat Baptis"
                                        value={data.tempat_baptis}
                                        onChange={(e) =>
                                            updateData(
                                                "tempat_baptis",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-12">
                                    <label className="form-label">
                                        Nama Pendeta
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Pendeta"
                                        value={data.nama_pendeta}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_pendeta",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nama Pengesah Satu
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Pengesah Satu"
                                        value={data.nama_pengesah_satu}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_pengesah_satu",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Jabatan Pengesah Satu
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Jabatan Pengesah Satu"
                                        value={data.jabatan_pengesah_satu}
                                        onChange={(e) =>
                                            updateData(
                                                "jabatan_pengesah_satu",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nama Pengesah Dua
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Pengesah Dua"
                                        value={data.nama_pengesah_dua}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_pengesah_dua",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Jabatan Pengesah Dua
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Jabatan Pengesah Dua"
                                        value={data.jabatan_pengesah_dua}
                                        onChange={(e) =>
                                            updateData(
                                                "jabatan_pengesah_dua",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="form-group d-flex align-items-center justify-content-end gap-8">
                                    <button
                                        onClick={prevStep}
                                        type="button"
                                        className="btn btn-neutral-500 border-neutral-100 px-32"
                                    >
                                        Kembali
                                    </button>
                                    <button
                                        onClick={nextStep}
                                        type="button"
                                        className="btn btn-primary-600 px-32"
                                    >
                                        Selanjutnya
                                    </button>
                                </div>
                            </div>
                        </fieldset>

                        <fieldset
                            className={`wizard-fieldset ${currentStep === 5 && "show"}`}
                        >
                            <h6 className="text-md text-neutral-500">
                                Data Gereja & Sidi
                            </h6>
                            <div className="row gy-3">
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nomor Induk Gereja
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nomor Induk Gereja"
                                        value={data.nomor_induk_gereja}
                                        onChange={(e) =>
                                            updateData(
                                                "nomor_induk_gereja",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Gereja Asal
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Gereja Asal"
                                        value={data.gereja_asal}
                                        onChange={(e) =>
                                            updateData(
                                                "gereja_asal",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>

                                <div className="col-12 mt-4">
                                    <h6 className="text-sm text-neutral-600 mb-3">
                                        Data Sidi
                                    </h6>
                                </div>

                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Tanggal Sidi
                                    </label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={formatDateForInput(
                                            data.tanggal_sidi,
                                        )}
                                        onChange={(e) =>
                                            updateData(
                                                "tanggal_sidi",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Jam Sidi
                                    </label>
                                    <input
                                        type="time"
                                        className="form-control"
                                        value={data.jam_sidi}
                                        onChange={(e) =>
                                            updateData(
                                                "jam_sidi",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label className="form-label">
                                        Nomor Induk Sidi
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nomor Induk Sidi"
                                        value={data.nomor_induk_sidi}
                                        onChange={(e) =>
                                            updateData(
                                                "nomor_induk_sidi",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Tempat Sidi
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Tempat Sidi"
                                        value={data.tempat_sidi}
                                        onChange={(e) =>
                                            updateData(
                                                "tempat_sidi",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nama Pendeta Sidi
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Pendeta Sidi"
                                        value={data.nama_pendeta_sidi}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_pendeta_sidi",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nama Pengesah Satu Sidi
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Pengesah Satu"
                                        value={data.nama_pengesah_satu_sidi}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_pengesah_satu_sidi",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Jabatan Pengesah Satu Sidi
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Jabatan Pengesah Satu"
                                        value={data.jabatan_pengesah_satu_sidi}
                                        onChange={(e) =>
                                            updateData(
                                                "jabatan_pengesah_satu_sidi",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nama Pengesah Dua Sidi
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Pengesah Dua"
                                        value={data.nama_pengesah_dua_sidi}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_pengesah_dua_sidi",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Jabatan Pengesah Dua Sidi
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Jabatan Pengesah Dua"
                                        value={data.jabatan_pengesah_dua_sidi}
                                        onChange={(e) =>
                                            updateData(
                                                "jabatan_pengesah_dua_sidi",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>

                                <div className="col-12 mt-4">
                                    <h6 className="text-sm text-neutral-600 mb-3">
                                        Data Kematian (Opsional)
                                    </h6>
                                </div>

                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Tanggal Meninggal
                                    </label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={formatDateForInput(
                                            data.tanggal_meninggal,
                                        )}
                                        onChange={(e) =>
                                            updateData(
                                                "tanggal_meninggal",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Jam Meninggal
                                    </label>
                                    <input
                                        type="time"
                                        className="form-control"
                                        value={data.jam_meninggal}
                                        onChange={(e) =>
                                            updateData(
                                                "jam_meninggal",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Lokasi Pemakaman
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Lokasi Pemakaman"
                                        value={data.lokasi_pemakaman}
                                        onChange={(e) =>
                                            updateData(
                                                "lokasi_pemakaman",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">
                                        Nama Pendeta Pemakaman
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Masukkan Nama Pendeta Pemakaman"
                                        value={data.nama_pendeta_pemakaman}
                                        onChange={(e) =>
                                            updateData(
                                                "nama_pendeta_pemakaman",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>

                                <div className="form-group d-flex align-items-center justify-content-end gap-8">
                                    <button
                                        onClick={prevStep}
                                        type="button"
                                        className="btn btn-neutral-500 border-neutral-100 px-32"
                                    >
                                        Kembali
                                    </button>
                                    <button
                                        onClick={nextStep}
                                        type="button"
                                        className="btn btn-primary-600 px-32"
                                    >
                                        Selanjutnya
                                    </button>
                                </div>
                            </div>
                        </fieldset>

                        <fieldset
                            className={`wizard-fieldset ${currentStep === 6 && "show"}`}
                        >
                            <div className="text-center mb-40">
                                <div className="mb-24">
                                    <i
                                        className="ri-checkbox-circle-line"
                                        style={{
                                            fontSize: "80px",
                                            color: "#487FFF",
                                        }}
                                    ></i>
                                </div>
                                <h6 className="text-md text-neutral-600">
                                    Selamat!
                                </h6>
                                <p className="text-neutral-400 text-sm mb-0">
                                    Data anggota jemaat GKI Martadireja telah
                                    lengkap. Klik Simpan untuk menyimpan data ke
                                    database.
                                </p>
                            </div>
                            <div className="form-group d-flex align-items-center justify-content-end gap-8">
                                <button
                                    onClick={prevStep}
                                    type="button"
                                    className="btn btn-neutral-500 border-neutral-100 px-32"
                                >
                                    Kembali
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary-600 px-32"
                                    disabled={processing}
                                >
                                    {processing
                                        ? "Menyimpan..."
                                        : "Simpan Data"}
                                </button>
                            </div>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    );
}
