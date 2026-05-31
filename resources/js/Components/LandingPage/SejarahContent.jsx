import { useEffect, useRef, useState } from "react";

export default function SejarahContent({ darkMode }) {
    const [visibleSections, setVisibleSections] = useState([]);
    const sectionRefs = useRef([]);

    useEffect(() => {
        const observers = [];

        sectionRefs.current.forEach((ref, index) => {
            if (!ref) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            setVisibleSections((prev) => [
                                ...new Set([...prev, index]),
                            ]);
                        }
                    });
                },
                { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
            );

            observer.observe(ref);
            observers.push(observer);
        });

        return () => {
            observers.forEach((observer) => observer.disconnect());
        };
    }, []);

    const sections = [
        {
            title: "Awal Mula: Benih Persekutuan",
            content: `Sejarah GKI Martadireja dimulai dari sekelompok kecil warga Kristen di Purwokerto yang mulai berkumpul untuk beribadah bersama. Pada masa itu, belum ada gereja Kristen yang permanen di kawasan Purwokerto, sehingga ibadah dilakukan secara sederhana di rumah-rumah jemaat. Persekutuan ini dipenuhi semangat iman yang tulus dan keinginan kuat untuk membangun komunitas Kristen yang solid di tengah masyarakat Purwokerto. Dari persekutuan sederhana inilah cikal bakal GKI Martadireja lahir, dengan visi untuk menjadi gereja yang melayani dan memberkati masyarakat.`,
            type: "text",
        },
        {
            title: "Pembentukan Jemaat Resmi",
            content: `Pada dekade 1960-an, jemaat resmi dibentuk di bawah naungan Sinode GKI Jawa Tengah. Ini merupakan tonggak penting dalam sejarah gereja, karena menandai pengakuan resmi sebagai bagian dari keluarga besar Gereja Kristen Indonesia. Pendeta pertama ditempatkan untuk melayani warga jemaat yang terus bertumbuh. Fondasi pelayanan mulai diletakkan dengan teratur, mencakup ibadah mingguan, pembinaan warga melalui katekisasi, dan pelayanan pastoral yang semakin terorganisir dengan baik. Jemaat mulai berkembang dengan pesat, menarik warga Kristen dari berbagai kalangan di Purwokerto.`,
            type: "text",
        },
        {
            title: "Tahukah Anda?",
            content: `Gedung gereja pertama GKI Martadireja dibangun dengan gotong royong seluruh jemaat. Setiap keluarga memberikan kontribusi, baik berupa dana, tenaga, maupun material bangunan. Proses pembangunan memakan waktu hampir 2 tahun dan melibatkan ratusan warga jemaat yang bekerja secara sukarela. Nama 'Martadireja' diambil dari nama jalan tempat gereja berdiri, yang kemudian menjadi identitas yang melekat hingga kini.`,
            image: "/assets/images/bg-gki.jpeg",
            type: "highlight",
        },
        {
            title: "Pembangunan Gedung Gereja Pertama",
            content: `Tahun 1970-an menjadi era bersejarah dengan dibangunnya gedung gereja pertama di Jl. Martadireja, Purwokerto. Pembangunan ini merupakan hasil kerja keras, doa, dan pengorbanan seluruh warga jemaat yang dengan penuh semangat bergotong royong membangun rumah Tuhan. Gedung ini menjadi pusat ibadah dan pelayanan yang menandai fase baru dalam perjalanan iman jemaat. Pembangunan gedung gereja ini juga menjadi simbol kesatuan dan komitmen jemaat dalam melayani Tuhan. Arsitektur gedung dirancang sederhana namun kokoh, mencerminkan iman yang teguh dari para pendiri gereja.`,
            type: "text",
        },
        {
            title: "Pertumbuhan dan Pelayanan Berkembang",
            content: `Memasuki dekade 1980-an, jemaat mengalami pertumbuhan signifikan baik secara kuantitas maupun kualitas. Berbagai program pelayanan baru diluncurkan untuk menjangkau semua kalangan: Sekolah Minggu untuk pembinaan anak-anak dalam iman Kristen, Persekutuan Pemuda (GEPEMKA) untuk membina generasi muda, Persekutuan Wanita untuk memberdayakan kaum ibu, dan pelayanan diakonia sosial yang semakin terorganisir. Berbagai komisi pelayanan mulai dibentuk untuk melayani kebutuhan jemaat yang semakin beragam dan kompleks. Era ini menandai transformasi gereja menjadi komunitas yang lebih dinamis dan inklusif.`,
            type: "text",
        },
        {
            title: "Tahukah Anda?",
            content: `Pada tahun 1990-an, renovasi gedung gereja melibatkan partisipasi aktif dari seluruh jemaat. Setiap minggu, setelah ibadah, warga jemaat bergotong royong membersihkan dan mempersiapkan area renovasi. Anak-anak muda bahkan membentuk tim khusus yang bekerja setiap Sabtu untuk mempercepat proses renovasi. Semangat kebersamaan ini menjadi teladan bagi generasi berikutnya tentang pentingnya memelihara rumah Tuhan.`,
            image: "/assets/images/bg-gki.jpeg",
            type: "highlight",
        },
        {
            title: "Pembaruan dan Perluasan Gereja",
            content: `Seiring dengan pertambahan jumlah jemaat, gedung gereja yang ada tidak lagi memadai. Pada tahun 1990-an, dilakukan renovasi besar-besaran dan perluasan gedung gereja untuk menampung jemaat yang semakin bertambah. Berbagai bidang pelayanan semakin terstruktur dengan pembentukan komisi-komisi pelayanan yang aktif dan profesional. Sistem administrasi gereja juga diperbaiki dan dimodernisasi untuk mendukung pelayanan yang lebih efektif, efisien, dan akuntabel. Era ini menandai transformasi dari gereja tradisional menuju gereja yang lebih terorganisir dengan manajemen yang lebih baik.`,
            type: "text",
        },
        {
            title: "Era Modernisasi dan Teknologi",
            content: `Memasuki milenium baru, GKI Martadireja mengadopsi teknologi dalam berbagai aspek pelayanan. Sistem sound system modern dipasang untuk meningkatkan kualitas ibadah, komputer digunakan untuk administrasi gereja, dan website gereja mulai dikembangkan untuk menjangkau jemaat yang lebih luas. Sistem tata kelola diperkuat dengan penerapan manajemen gereja yang lebih profesional dan transparan. Jangkauan pelayanan diperluas ke masyarakat sekitar melalui berbagai program sosial seperti bakti sosial, pelayanan kesehatan gratis, dan bantuan pendidikan bagi anak-anak kurang mampu.`,
            type: "text",
        },
        {
            title: "Pelayanan Holistik Lintas Generasi",
            content: `Dekade 2010-an ditandai dengan fokus pada pelayanan holistik yang menjangkau semua generasi. Program khusus dikembangkan untuk setiap kelompok usia: Sekolah Minggu dan Remaja untuk generasi muda, Pemuda dan Mahasiswa untuk young adult, Dewasa untuk keluarga muda, dan Lansia untuk generasi senior. Gereja semakin aktif dalam pelayanan sosial dan membangun kemitraan dengan gereja-gereja lain serta organisasi Kristen. Berbagai kegiatan pembinaan rohani seperti retreat, seminar, kelompok sel, dan persekutuan doa dilaksanakan secara rutin untuk memperkuat iman dan persekutuan jemaat.`,
            type: "text",
        },
        {
            title: "Melayani dengan Sepenuh Hati",
            content: `Saat ini, GKI Martadireja terus bertumbuh dan melayani jemaat serta masyarakat Purwokerto dengan semangat iman, kasih, dan pengharapan. Di bawah kepemimpinan Pdt. Andreas Wahyudi, gereja terus berinovasi dalam pelayanan sambil tetap mempertahankan nilai-nilai iman Reformed yang telah diwariskan. Visi gereja adalah menjadi komunitas iman yang hidup, bertumbuh, dan bersaksi bagi Kristus di tengah masyarakat. Dengan lebih dari 500 warga jemaat dan 8 bidang pelayanan aktif, GKI Martadireja terus berkomitmen untuk menjadi berkat bagi kota Purwokerto dan sekitarnya.`,
            type: "text",
        },
    ];

    return (
        <section
            className={`pb-16 md:pb-24 -mt-1 transition-colors duration-300 ${
                darkMode ? "bg-gray-900" : "bg-white"
            }`}
        >
            <div className="space-y-16 md:space-y-20">
                {sections.map((section, index) => (
                    <div
                        key={index}
                        ref={(el) => (sectionRefs.current[index] = el)}
                        className={`transition-all duration-1000 ${
                            visibleSections.includes(index)
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-16"
                        }`}
                    >
                        {section.type === "text" ? (
                            // Regular Text Section without background - inside container
                            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                                <div className="px-2 md:px-4">
                                    <h2
                                        className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-5 md:mb-6 transition-colors ${
                                            darkMode
                                                ? "text-white"
                                                : "text-gray-900"
                                        }`}
                                        style={{
                                            fontFamily: "'Georgia', serif",
                                        }}
                                    >
                                        {section.title}
                                    </h2>
                                    <p
                                        className={` md:text-lg leading-relaxed md:leading-loose transition-colors ${
                                            darkMode
                                                ? "text-gray-300"
                                                : "text-gray-700"
                                        }`}
                                    >
                                        {section.content}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            // Highlight Box Full Width - "Tahukah Anda?" - outside container
                            <div
                                className={`relative overflow-hidden transition-colors ${
                                    darkMode ? "bg-amber-800" : "bg-amber-600"
                                }`}
                                style={{ minHeight: "350px" }}
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
                                    {/* Text Content with Skewed White Box */}
                                    <div className="relative py-10 px-6 md:py-12 md:px-12 lg:py-16 lg:px-16 flex items-center min-h-[350px]">
                                        <div
                                            className={`absolute inset-0 transform origin-left transition-colors ${
                                                darkMode
                                                    ? "bg-gray-100"
                                                    : "bg-white"
                                            }`}
                                            style={{
                                                clipPath:
                                                    "polygon(0 0, 100% 0, 92% 100%, 0% 100%)",
                                                WebkitClipPath:
                                                    "polygon(0 0, 100% 0, 92% 100%, 0% 100%)",
                                            }}
                                        />
                                        <div className="relative z-10 w-full pr-8 md:pr-16 lg:pr-24">
                                            <h3
                                                className="text-xl md:text-2xl lg:text-3xl font-bold mb-4 md:mb-5 text-gray-900"
                                                style={{
                                                    fontFamily:
                                                        "'Georgia', serif",
                                                }}
                                            >
                                                {section.title}
                                            </h3>
                                            <p className="text-sm md:text-base lg:text-lg leading-relaxed text-gray-700">
                                                {section.content}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Image */}
                                    <div className="h-64 lg:h-auto min-h-[350px]">
                                        <img
                                            src={section.image}
                                            alt={section.title}
                                            loading="lazy"
                                            className={`w-full h-full object-cover transition-all ${
                                                darkMode
                                                    ? "grayscale opacity-80"
                                                    : "grayscale"
                                            }`}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}

                {/* Stats Section */}
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mt-20 md:mt-28 relative overflow-hidden rounded-xl shadow-2xl">
                        {/* Background Image */}
                        <div className="absolute inset-0">
                            <img
                                src="/assets/images/bg-gki.jpeg"
                                alt="GKI Martadireja"
                                loading="lazy"
                                className="w-full h-full object-cover"
                            />
                            {/* Dark Overlay for text readability - consistent for both modes */}
                            <div
                                className={`absolute inset-0 transition-colors ${
                                    darkMode
                                        ? "bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-gray-900/95"
                                        : "bg-gradient-to-br from-gray-900/90 via-gray-800/90 to-gray-900/90"
                                }`}
                            ></div>
                        </div>

                        {/* Decorative Background Pattern */}
                        <div className="absolute inset-0 opacity-5">
                            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
                        </div>

                        <div className="relative z-10 p-8 md:p-12 lg:p-16">
                            <div className="text-center mb-10 md:mb-14">
                                <h3
                                    className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 md:mb-4"
                                    style={{ fontFamily: "'Georgia', serif" }}
                                >
                                    GKI Martadireja Hari Ini
                                </h3>
                                <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto">
                                    Melayani dengan sepenuh hati untuk kemuliaan
                                    Tuhan
                                </p>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
                                {[
                                    {
                                        value: "70+",
                                        label: "Tahun Berdiri",
                                        desc: "Sejak 1950-an",
                                    },
                                    {
                                        value: "500+",
                                        label: "Warga Jemaat",
                                        desc: "Dan terus bertumbuh",
                                    },
                                    {
                                        value: "8",
                                        label: "Bidang Pelayanan",
                                        desc: "Aktif melayani",
                                    },
                                    {
                                        value: "1",
                                        label: "Pendeta Jemaat",
                                        desc: "Pdt. Andreas Wahyudi",
                                    },
                                ].map((stat, i) => (
                                    <div key={i} className="text-center group">
                                        <div
                                            className={`p-5 md:p-6 rounded-xl transition-all duration-300 border ${
                                                darkMode
                                                    ? "bg-white/10 backdrop-blur-sm group-hover:bg-white/20 border-white/20"
                                                    : "bg-white/15 backdrop-blur-sm group-hover:bg-white/25 border-white/30"
                                            }`}
                                        >
                                            <p
                                                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2"
                                                style={{
                                                    fontFamily:
                                                        "'Georgia', serif",
                                                }}
                                            >
                                                {stat.value}
                                            </p>
                                            <p className="text-white font-semibold text-sm md:text-base mb-1">
                                                {stat.label}
                                            </p>
                                            <p className="text-white/80 text-xs md:text-sm">
                                                {stat.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
