import { useState, useEffect } from "react";
import { router } from "@inertiajs/react";
import { formatDateForInput } from "@/utils/dateFormatter";

export default function ProfileWizard({
    user,
    profile,
    isApproved = false,
    isDisabled = false,
    onProfileUpdate = null,
    hideSubmit = false,
    familyIdx = null,
    onFamilySubmit = null,
}) {
    const [currentStep, setCurrentStep] = useState(1);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});
    const [showToast, setShowToast] = useState(false);

    const STORAGE_KEY = `gki_member_profile_draft_${user?.id || "temp"}`;

    const loadSavedData = () => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) return JSON.parse(saved);
        } catch (error) {
            console.error("Error loading saved data:", error);
        }
        return {};
    };

    const mapMaritalStatus = (status) => {
        const mapping = {
            "Belum Menikah": "B",
            Menikah: "M",
            Duda: "C",
            Janda: "T",
        };
        return mapping[status] || status;
    };

    const reverseMapMaritalStatus = (code) => {
        const mapping = {
            B: "Belum Menikah",
            M: "Menikah",
            C: "Duda",
            T: "Janda",
        };
        return mapping[code] || code;
    };

    const [data, setData] = useState(() => {
        const savedData = loadSavedData();
        if (Object.keys(savedData).length > 0 && !profile) return savedData;

        // Use pending_data if available (for revisions), otherwise use regular profile data
        const sourceData =
            profile?.is_pending_revision && profile?.pending_data
                ? profile.pending_data
                : profile;

        return {
            nomor_id: sourceData?.nomor_id || "",
            nama_lengkap: user?.full_name || "",
            nama_alias: sourceData?.nama_alias || "",
            nik: sourceData?.nik || "",
            tempat_lahir: sourceData?.birth_place || "",
            tanggal_lahir: sourceData?.birth_date || "",
            jenis_kelamin:
                sourceData?.gender === "Laki-laki"
                    ? "L"
                    : sourceData?.gender === "Perempuan"
                      ? "W"
                      : "",
            golongan_darah: sourceData?.golongan_darah || "",
            etnis: sourceData?.etnis || "",
            agama: "Kristen",
            pendidikan: sourceData?.education || "",
            jurusan: sourceData?.jurusan || "",
            profesi: sourceData?.occupation || "",
            nomor_induk_siswa: sourceData?.nomor_induk_siswa || "",
            alamat_tinggal: sourceData?.address || "",
            kode_pos_tinggal: sourceData?.postal_code || "",
            alamat_domisili: sourceData?.alamat_domisili || "",
            kode_pos_domisili: sourceData?.kode_pos_domisili || "",
            no_telp_rumah: sourceData?.no_telp_rumah || "",
            no_hp: user?.whatsapp_number || "",
            email: user?.email || "",
            rfid: user?.rfid || "",
            status_nikah: mapMaritalStatus(sourceData?.marital_status) || "",
            nomor_id_pasangan: sourceData?.nomor_id_pasangan || "",
            nama_ayah: sourceData?.father_name || "",
            nama_ibu: sourceData?.mother_name || "",
            status_baptis: sourceData?.status_baptis || "",
            tanggal_baptis: sourceData?.baptism_date || "",
            nomor_induk_baptis: sourceData?.nomor_induk_baptis || "",
            nama_pengesah_satu: sourceData?.nama_pengesah_satu || "",
            nama_pengesah_dua: sourceData?.nama_pengesah_dua || "",
            jabatan_pengesah_satu: sourceData?.jabatan_pengesah_satu || "",
            jabatan_pengesah_dua: sourceData?.jabatan_pengesah_dua || "",
            jam_baptis: sourceData?.jam_baptis || "",
            tempat_baptis: sourceData?.baptism_place || "",
            nama_pendeta: sourceData?.nama_pendeta || "",
            nomor_induk_gereja: sourceData?.nomor_induk_gereja || "",
            gereja_asal: sourceData?.previous_church || "",
            tanggal_sidi: sourceData?.sidi_date || "",
            nomor_induk_sidi: sourceData?.nomor_induk_sidi || "",
            nama_pengesah_satu_sidi: sourceData?.nama_pengesah_satu_sidi || "",
            nama_pengesah_dua_sidi: sourceData?.nama_pengesah_dua_sidi || "",
            jabatan_pengesah_satu_sidi:
                sourceData?.jabatan_pengesah_satu_sidi || "",
            jabatan_pengesah_dua_sidi:
                sourceData?.jabatan_pengesah_dua_sidi || "",
            jam_sidi: sourceData?.jam_sidi || "",
            tempat_sidi: sourceData?.sidi_place || "",
            nama_pendeta_sidi: sourceData?.nama_pendeta_sidi || "",
            lokasi_lahir: sourceData?.lokasi_lahir || "",
            jam_lahir: sourceData?.jam_lahir || "",
            jam_meninggal: sourceData?.jam_meninggal || "",
            tanggal_meninggal: sourceData?.tanggal_meninggal || "",
            lokasi_pemakaman: sourceData?.lokasi_pemakaman || "",
            nama_pendeta_pemakaman: sourceData?.nama_pendeta_pemakaman || "",
        };
    });

    useEffect(() => {
        if (!isApproved && !profile?.profile_approved) {
            const timer = setTimeout(() => {
                try {
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
                } catch (error) {
                    console.error("Error saving data:", error);
                }
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [data, isApproved, profile]);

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
        if (currentStep < 5) setCurrentStep(currentStep + 1);
    };
    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
            if (currentStep < 5) {
                e.preventDefault();
                nextStep();
            }
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // STRICKLY ONLY SUBMIT ON STEP 5 (SAKRAMEN)
        if (currentStep < 5) {
            nextStep();
            return;
        }

        setProcessing(true);
        setErrors({});

        const formData = {
            full_name: data.nama_lengkap,
            email: data.email,
            whatsapp_number: data.no_hp,
            rfid: data.rfid,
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
            postal_code: data.kode_pos_tinggal,
            marital_status: reverseMapMaritalStatus(data.status_nikah),
            father_name: data.nama_ayah,
            mother_name: data.nama_ibu,
            baptism_place: data.tempat_baptis,
            baptism_date: data.tanggal_baptis,
            sidi_place: data.tempat_sidi,
            sidi_date: data.tanggal_sidi,
            previous_church: data.gereja_asal,
            education: data.pendidikan,
            occupation: data.profesi,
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

        const route_name = profile
            ? "member.profile.update"
            : "member.profile.store";
        const method = profile ? "put" : "post";

        // Jika dalam konteks Family Hub (manual entry), kirim ke endpoint biodata
        if (onFamilySubmit) {
            onFamilySubmit(formData);
            setProcessing(false);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 6000);
            return;
        }

        router[method](route(route_name), formData, {
            onSuccess: () => {
                if (isApproved || profile?.profile_approved)
                    localStorage.removeItem(STORAGE_KEY);
                setProcessing(false);
                setShowToast(true);
                if (onProfileUpdate) onProfileUpdate();
                setTimeout(() => setShowToast(false), 6000);
            },
            onError: (responseErrors) => {
                setErrors(responseErrors);
                setProcessing(false);
                alert("Terjadi kesalahan validasi. Silakan periksa form Anda.");
            },
        });
    };

    const renderInput = (
        id,
        label,
        type = "text",
        placeholder = "",
        options = null,
        disabledField = false,
        colSpan = "col-span-12 md:col-span-6",
    ) => {
        const isError = errors[id] ? true : false;

        return (
            <div className={`flex flex-col gap-1.5 ${colSpan}`}>
                <label
                    htmlFor={id}
                    className="text-sm font-medium text-slate-700/80 pl-1"
                >
                    {label}
                </label>
                {type === "select" ? (
                    <select
                        id={id}
                        value={data[id]}
                        onChange={(e) => updateData(id, e.target.value)}
                        disabled={isDisabled || disabledField}
                        className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-4 focus:ring-blue-500/10 outline-none
                        ${isDisabled || disabledField ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed" : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 focus:border-blue-500"}
                        ${isError ? "border-red-500 bg-red-50" : ""}`}
                    >
                        <option value="">Pilih {label}</option>
                        {options?.map((opt, i) => (
                            <option key={i} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                ) : type === "textarea" ? (
                    <textarea
                        id={id}
                        rows="3"
                        placeholder={placeholder}
                        value={data[id]}
                        onChange={(e) => updateData(id, e.target.value)}
                        disabled={isDisabled || disabledField}
                        className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-4 focus:ring-blue-500/10 outline-none resize-none
                        ${isDisabled || disabledField ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed" : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 focus:border-blue-500"}
                        ${isError ? "border-red-500 bg-red-50" : ""}`}
                    />
                ) : (
                    <input
                        id={id}
                        type={type}
                        placeholder={placeholder}
                        value={
                            type === "date"
                                ? formatDateForInput(data[id])
                                : data[id]
                        }
                        onChange={(e) => updateData(id, e.target.value)}
                        disabled={isDisabled || disabledField}
                        className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-4 focus:ring-blue-500/10 outline-none
                        ${isDisabled || disabledField ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed" : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 focus:border-blue-500"}
                        ${isError ? "border-red-500 bg-red-50" : ""}`}
                    />
                )}
                {isError && (
                    <span className="text-xs text-red-500 pl-1">
                        {errors[id]}
                    </span>
                )}
            </div>
        );
    };

    const steps = [
        { title: "Personal", icon: "ri-user-smile-line" },
        { title: "Kontak", icon: "ri-contacts-book-2-line" },
        { title: "Keluarga", icon: "ri-group-line" },
        { title: "Gereja", icon: "ri-home-heart-line" },
        { title: "Sakramen", icon: "ri-water-flash-line" },
    ];

    return (
        <div className="w-full relative p-12">
            {/* Compact Toast Notification */}
            <div
                className={`fixed top-6 right-6 z-[9999] transition-all duration-300 transform ${showToast ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"}`}
            >
                <div className="bg-white border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.08)] rounded-lg p-4 flex items-center gap-3 min-w-[300px]">
                    <div className="flex-shrink-0 w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                        <i className="ri-checkbox-circle-fill text-xl"></i>
                    </div>
                    <div className="flex-grow">
                        <p className="text-[13px] font-bold text-slate-800 m-0 leading-none mb-1">
                            Update Berhasil
                        </p>
                        <p className="text-[11px] text-slate-500 m-0 leading-none">
                            Profil telah diperbarui ke sistem.
                        </p>
                    </div>
                    <button
                        onClick={() => setShowToast(false)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-all"
                    >
                        <i className="ri-close-line text-lg"></i>
                    </button>
                </div>
            </div>

            {/* Main Card */}
            <div className="bg-white/70 backdrop-blur-3xl rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 md:p-10 mb-20 overflow-hidden relative">
                {/* Decorative Background Blur */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/10 rounded-full blur-[80px] -z-10 mix-blend-multiply pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/10 rounded-full blur-[80px] -z-10 mix-blend-multiply pointer-events-none"></div>

                {/* Header & Status */}
                {/* <div className="mb-10 text-center md:text-left">
                    <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-500 mb-2">Lengkapi Profil</h2>
                    <p className="text-slate-500/80 text-sm md:text-base">Perbarui data personal dan administrasi gereja Anda dengan mudah.</p>
                </div> */}

                {/* Progress Indicators */}
                <div className="mb-12 relative">
                    <div className="flex justify-between relative z-10 w-full md:w-3/ mx-auto">
                        {steps.map((step, idx) => {
                            const stepNum = idx + 1;
                            const isActive = currentStep === stepNum;
                            const isCompleted = currentStep > stepNum;
                            return (
                                <div
                                    key={idx}
                                    className="flex flex-col items-center gap-3 flex-1 relative group cursor-pointer"
                                    onClick={() =>
                                        stepNum < currentStep &&
                                        setCurrentStep(stepNum)
                                    }
                                >
                                    <div className="relative">
                                        <div
                                            className={`w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl transition-all duration-500 
                                            ${
                                                isActive
                                                    ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-blue-500/30 ring-4 ring-blue-100 scale-110"
                                                    : isCompleted
                                                      ? "bg-emerald-500 text-white ring-4 ring-emerald-50"
                                                      : "bg-slate-100 text-slate-400 ring-2 ring-transparent group-hover:bg-slate-200"
                                            }`}
                                        >
                                            <i
                                                className={
                                                    isCompleted
                                                        ? "ri-check-line"
                                                        : step.icon
                                                }
                                            ></i>
                                        </div>
                                    </div>
                                    <span
                                        className={`text-[10px] md:text-xs font-semibold uppercase tracking-wider transition-colors duration-300
                                        ${isActive ? "text-blue-600" : isCompleted ? "text-emerald-600" : "text-slate-400"}`}
                                    >
                                        {step.title}
                                    </span>

                                    {/* Line connecting steps */}
                                    {idx < steps.length - 1 && (
                                        <div className="hidden md:block absolute top-7 left-[50%] w-full h-[2px] bg-slate-100 -z-10">
                                            <div
                                                className="h-full bg-gradient-to-r from-emerald-400 to-blue-500 transition-all duration-700 ease-in-out"
                                                style={{
                                                    width:
                                                        currentStep > stepNum
                                                            ? "100%"
                                                            : "0%",
                                                }}
                                            ></div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Form Content Wrapper */}
                <div className="relative">
                    <form onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
                        <div className="bg-white/50 backdrop-blur-sm rounded-lg p-6 ">
                            {/* STEP 1: Personal */}
                            <div
                                className={`transition-all duration-500 transform ${currentStep === 1 ? "opacity-100 translate-x-0 relative" : "opacity-0 translate-x-10 absolute inset-0 pointer-events-none hidden"}`}
                            >
                                <div className="mb-6 pb-4 border-b border-slate-100">
                                    <h3 className="text-xl font-bold text-slate-800">
                                        Data Personal
                                    </h3>
                                    <p className="text-sm text-slate-500">
                                        Informasi identitas dasar anggota.
                                    </p>
                                </div>
                                <div className="grid grid-cols-12 gap-5">
                                    {renderInput(
                                        "nomor_id",
                                        "Nomor ID",
                                        "text",
                                        "Nomor ID Gereja",
                                        null,
                                        true,
                                    )}
                                    {renderInput(
                                        "nik",
                                        "Nomor NIK",
                                        "number",
                                        "320xxxxxxxxxxxxx",
                                    )}
                                    {renderInput(
                                        "nama_lengkap",
                                        "Nama Lengkap Sesuai KTP",
                                        "text",
                                        "",
                                        null,
                                        false,
                                        "col-span-12",
                                    )}
                                    {renderInput(
                                        "nama_alias",
                                        "Nama Panggilan",
                                        "text",
                                        "Biasa dipanggil",
                                    )}
                                    {renderInput(
                                        "jenis_kelamin",
                                        "Jenis Kelamin",
                                        "select",
                                        "",
                                        [
                                            { value: "L", label: "Laki-laki" },
                                            { value: "W", label: "Perempuan" },
                                        ],
                                    )}
                                    {renderInput(
                                        "tempat_lahir",
                                        "Tempat Lahir",
                                        "text",
                                        "Kota Lahir",
                                    )}
                                    {renderInput(
                                        "tanggal_lahir",
                                        "Tanggal Lahir",
                                        "date",
                                    )}
                                    {renderInput(
                                        "golongan_darah",
                                        "Golongan Darah",
                                        "select",
                                        "",
                                        [
                                            { value: "A", label: "A" },
                                            { value: "B", label: "B" },
                                            { value: "AB", label: "AB" },
                                            { value: "O", label: "O" },
                                        ],
                                        false,
                                        "col-span-12 md:col-span-4",
                                    )}
                                    {renderInput(
                                        "etnis",
                                        "Suku / Etnis",
                                        "select",
                                        "",
                                        [
                                            { value: "Jawa", label: "Jawa" },
                                            {
                                                value: "Tionghoa",
                                                label: "Tionghoa",
                                            },
                                            { value: "Batak", label: "Batak" },
                                            {
                                                value: "Lainnya",
                                                label: "Lainnya",
                                            },
                                        ],
                                        false,
                                        "col-span-12 md:col-span-4",
                                    )}
                                    {renderInput(
                                        "agama",
                                        "Agama",
                                        "text",
                                        "",
                                        null,
                                        true,
                                        "col-span-12 md:col-span-4",
                                    )}
                                    {renderInput(
                                        "pendidikan",
                                        "Pendidikan Terakhir",
                                        "select",
                                        "",
                                        [
                                            { value: "SD", label: "SD" },
                                            { value: "SMP", label: "SMP" },
                                            { value: "SMA", label: "SMA" },
                                            { value: "D3", label: "D3" },
                                            { value: "S1", label: "S1" },
                                            { value: "S2", label: "S2" },
                                        ],
                                    )}
                                    {renderInput(
                                        "profesi",
                                        "Pekerjaan / Profesi",
                                        "text",
                                        "Masukkan Profesi",
                                    )}
                                </div>
                            </div>

                            {/* STEP 2: Kontak & Alamat */}
                            <div
                                className={`transition-all duration-500 transform ${currentStep === 2 ? "opacity-100 translate-x-0 relative" : "opacity-0 translate-x-10 absolute inset-0 pointer-events-none hidden"}`}
                            >
                                <div className="mb-6 pb-4 border-b border-slate-100">
                                    <h3 className="text-xl font-bold text-slate-800">
                                        Alamat & Kontak
                                    </h3>
                                    <p className="text-sm text-slate-500">
                                        Alamat tempat tinggal dan informasi
                                        kontak yang bisa dihubungi.
                                    </p>
                                </div>
                                <div className="grid grid-cols-12 gap-5">
                                    {renderInput(
                                        "no_hp",
                                        "Nomor WhatsApp",
                                        "tel",
                                        "0812xxxxxxxx",
                                    )}
                                    {renderInput(
                                        "email",
                                        "Alamat Email",
                                        "email",
                                        "email@contoh.com",
                                    )}
                                    {renderInput(
                                        "alamat_tinggal",
                                        "Alamat Domisili Sekarang",
                                        "textarea",
                                        "Alamat lengkap saat ini",
                                        null,
                                        false,
                                        "col-span-12",
                                    )}
                                    {renderInput(
                                        "kode_pos_tinggal",
                                        "Kode Pos Domisili",
                                        "text",
                                        "Kode Post",
                                    )}
                                    {renderInput(
                                        "no_telp_rumah",
                                        "Telepon Rumah / Darurat",
                                        "tel",
                                        "021xxxxxx",
                                    )}
                                    {renderInput(
                                        "alamat_domisili",
                                        "Alamat Sesuai KTP",
                                        "textarea",
                                        "Isi bila berbeda dengan domisili",
                                        null,
                                        false,
                                        "col-span-12",
                                    )}
                                    {renderInput(
                                        "rfid",
                                        "ID Kartu RFID (Opsional)",
                                        "text",
                                        "Nomor Kartu Access",
                                        null,
                                        false,
                                        "col-span-12 md:col-span-4",
                                    )}
                                </div>
                            </div>

                            {/* STEP 3: Keluarga */}
                            <div
                                className={`transition-all duration-500 transform ${currentStep === 3 ? "opacity-100 translate-x-0 relative" : "opacity-0 translate-x-10 absolute inset-0 pointer-events-none hidden"}`}
                            >
                                <div className="mb-6 pb-4 border-b border-slate-100">
                                    <h3 className="text-xl font-bold text-slate-800">
                                        Data Keluarga
                                    </h3>
                                    <p className="text-sm text-slate-500">
                                        Informasi status perkawinan dan orang
                                        tua.
                                    </p>
                                </div>
                                <div className="grid grid-cols-12 gap-5">
                                    {renderInput(
                                        "status_nikah",
                                        "Status Pernikahan",
                                        "select",
                                        "",
                                        [
                                            {
                                                value: "B",
                                                label: "Belum Menikah",
                                            },
                                            { value: "M", label: "Menikah" },
                                            { value: "C", label: "Cerai" },
                                            { value: "T", label: "Cerai Mati" },
                                        ],
                                    )}
                                    {renderInput(
                                        "nomor_id_pasangan",
                                        "Nomor ID Pasangan",
                                        "text",
                                        "Nomor ID Gereja Suami/Istri",
                                        null,
                                        data.status_nikah !== "M", // Disabled unless married
                                    )}
                                    {renderInput(
                                        "nama_ayah",
                                        "Nama Ayah Kandung",
                                        "text",
                                        "Nama Ayah",
                                    )}
                                    {renderInput(
                                        "nama_ibu",
                                        "Nama Ibu Kandung",
                                        "text",
                                        "Nama Ibu",
                                    )}
                                </div>
                            </div>

                            {/* STEP 4: Gereja & Kedudukan */}
                            <div
                                className={`transition-all duration-500 transform ${currentStep === 4 ? "opacity-100 translate-x-0 relative" : "opacity-0 translate-x-10 absolute inset-0 pointer-events-none hidden"}`}
                            >
                                <div className="mb-6 pb-4 border-b border-slate-100">
                                    <h3 className="text-xl font-bold text-slate-800">
                                        Administrasi Gereja
                                    </h3>
                                    <p className="text-sm text-slate-500">
                                        Identitas keanggotaan dan riwayat gereja
                                        asal.
                                    </p>
                                </div>
                                <div className="grid grid-cols-12 gap-5">
                                    {renderInput(
                                        "nomor_induk_gereja",
                                        "Nomor Induk Gereja (NIG)",
                                        "text",
                                        "Nomor Induk Jemaat",
                                    )}
                                    {renderInput(
                                        "gereja_asal",
                                        "Gereja Asal Sebelumnya",
                                        "text",
                                        "Kosongkan Jika GKI Martadireja sejak lahir",
                                        null,
                                        false,
                                        "col-span-12 md:col-span-6",
                                    )}
                                </div>
                            </div>

                            {/* STEP 5: Sakramen */}
                            <div
                                className={`transition-all duration-500 transform ${currentStep === 5 ? "opacity-100 translate-x-0 relative" : "opacity-0 translate-x-10 absolute inset-0 pointer-events-none hidden"}`}
                            >
                                <div className="mb-6 pb-4 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800">
                                            Sakramen Baptis & Sidi
                                        </h3>
                                        <p className="text-sm text-slate-500">
                                            Riwayat sakramen yang telah
                                            diterima.{" "}
                                            <span className="text-amber-600 font-medium">
                                                Data ini dikelola oleh admin
                                                gereja.
                                            </span>
                                        </p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-12 gap-5 mb-8">
                                    <div className="col-span-12 mt-2">
                                        <h4 className="text-sm font-semibold text-blue-600 bg-blue-50/50 py-2 px-4 rounded-xl">
                                            Riwayat Baptis (Dikelola Admin)
                                        </h4>
                                    </div>
                                    {renderInput(
                                        "status_baptis",
                                        "Status Baptis",
                                        "select",
                                        "",
                                        [
                                            {
                                                value: "a",
                                                label: "Baptis Anak",
                                            },
                                            {
                                                value: "d",
                                                label: "Baptis Dewasa",
                                            },
                                        ],
                                        true,
                                    )}
                                    {renderInput(
                                        "tanggal_baptis",
                                        "Tanggal Baptis",
                                        "date",
                                        "",
                                        null,
                                        true,
                                    )}
                                    {renderInput(
                                        "tempat_baptis",
                                        "Tempat Baptis",
                                        "text",
                                        "Nama Gereja Tempat Baptis",
                                        null,
                                        true,
                                        "col-span-12",
                                    )}
                                    {renderInput(
                                        "nama_pendeta",
                                        "Nama Pendeta / Dilayani Oleh",
                                        "text",
                                        "",
                                        null,
                                        true,
                                    )}
                                    {renderInput(
                                        "nomor_induk_baptis",
                                        "Surat / No. Induk Baptis",
                                        "text",
                                        "",
                                        null,
                                        true,
                                    )}

                                    <div className="col-span-12 mt-4">
                                        <h4 className="text-sm font-semibold text-indigo-600 bg-indigo-50/50 py-2 px-4 rounded-xl">
                                            Riwayat Sidi (Dikelola Admin)
                                        </h4>
                                    </div>
                                    {renderInput(
                                        "tanggal_sidi",
                                        "Tanggal Sidi",
                                        "date",
                                        "",
                                        null,
                                        true,
                                    )}
                                    {renderInput(
                                        "tempat_sidi",
                                        "Tempat Sidi",
                                        "text",
                                        "Nama Gereja Tempat Sidi",
                                        null,
                                        true,
                                    )}
                                    {renderInput(
                                        "nama_pendeta_sidi",
                                        "Nama Pendeta / Dilayani Oleh",
                                        "text",
                                        "",
                                        null,
                                        true,
                                    )}
                                    {renderInput(
                                        "nomor_induk_sidi",
                                        "Surat / No. Induk Sidi",
                                        "text",
                                        "",
                                        null,
                                        true,
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Formatting action buttons differently for premium feel */}
                        <div className="mt-8 flex flex-col-reverse md:flex-row justify-between items-center gap-4 pt-4 border-t border-slate-100/50">
                            {currentStep > 1 ? (
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="w-full md:w-auto px-8 py-3.5 rounded-lg font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-800 transition-all shadow-sm hover:shadow active:scale-95"
                                >
                                    <i className="ri-arrow-left-line mr-2"></i>{" "}
                                    Sebelumnya
                                </button>
                            ) : (
                                <div></div>
                            )}

                            {currentStep < 5 ? (
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        nextStep();
                                    }}
                                    className="w-full md:w-auto px-8 py-3.5 rounded-lg font-semibold text-white bg-primary hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center"
                                >
                                    Langkah Selanjutnya{" "}
                                    <i className="ri-arrow-right-line ml-2"></i>
                                </button>
                            ) : hideSubmit ? null : (
                                <button
                                    type="submit"
                                    disabled={isDisabled || processing}
                                    className="w-full md:w-auto px-10 py-3.5 rounded-lg font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 transition-all transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                                >
                                    {processing ? (
                                        <>
                                            <i className="ri-loader-4-line animate-spin mr-2"></i>{" "}
                                            Menyimpan...
                                        </>
                                    ) : (
                                        <>
                                            <i className="ri-save-3-line mr-2"></i>{" "}
                                            Simpan Profil
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
