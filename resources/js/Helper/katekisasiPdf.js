import { jsPDF } from "jspdf";

const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
];

const formatDateLong = (isoDate) => {
    if (!isoDate) return "";
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return "";
    return `${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
};

const loadImage = (src) =>
    new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });

const drawLogoPlaceholder = (doc, x, y, width, height) => {
    doc.setDrawColor(180);
    doc.rect(x, y, width, height);
    doc.setFontSize(8);
    doc.text("LOGO", x + width / 2, y + height / 2 + 2, {
        align: "center",
    });
};

const drawLinedField = ({
    doc,
    label,
    value,
    y,
    left,
    right,
    labelWidth = 50,
    gap = 2,
}) => {
    const colonX = left + labelWidth;
    const valueX = colonX + 4;

    doc.text(label, left, y);
    doc.text(":", colonX + gap, y);
    doc.text(value || "", valueX, y);

    const lineY = y + 1.2;
    doc.setDrawColor(120);
    doc.line(valueX, lineY, right, lineY);

    return y + 7;
};

export const buildKatekisasiPdf = async ({ formData, churchInfo, logoUrl }) => {
    const doc = new jsPDF({
        unit: "mm",
        format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const left = 14;
    const right = pageWidth - 14;
    const top = 12;
    const bottom = pageHeight - 12;

    // Outer border
    doc.setLineWidth(0.8);
    doc.setDrawColor(40);
    doc.rect(left - 6, top - 6, pageWidth - 16, pageHeight - 16);

    // Logo (optional)
    const logoX = left;
    const logoY = top;
    const logoSize = 18;

    if (logoUrl) {
        try {
            const logoImage = await loadImage(logoUrl);
            doc.addImage(logoImage, "PNG", logoX, logoY, logoSize, logoSize);
        } catch (error) {
            drawLogoPlaceholder(doc, logoX, logoY, logoSize, logoSize);
        }
    }

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("FORMULIR", pageWidth / 2, 24, { align: "center" });
    doc.setFontSize(12);
    doc.text(
        "PERMOHONAN UNTUK MENGIKUTI KATEKISASI",
        pageWidth / 2,
        32,
        { align: "center" },
    );

    // Address block (matches existing printed form style)
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    let y = 44;
    doc.text("Yang Terhormat", left, y);
    y += 5;
    doc.text("M.J. GKI Martadireja", left, y);
    y += 5;
    doc.text("Jl. Martadireja No. 784", left, y);
    y += 5;
    doc.text("Purwokerto - 53113", left, y);

    y += 10;
    doc.text("Dengan hormat,", left, y);

    y += 9;
    doc.text("Yang bertanda tangan di bawah ini :", left, y);

    y += 10;
    doc.setFontSize(10);

    y = drawLinedField({
        doc,
        label: "Nama lengkap",
        value: formData.namaLengkap,
        y,
        left,
        right,
    });

    const ttl = [formData.tempatLahir, formatDateLong(formData.tanggalLahir)]
        .filter(Boolean)
        .join(", ");

    y = drawLinedField({
        doc,
        label: "Tempat & tanggal lahir",
        value: ttl,
        y,
        left,
        right,
    });

    const baptis = [
        formData.tempatBaptis,
        formatDateLong(formData.tanggalBaptis),
    ]
        .filter(Boolean)
        .join(", ");

    y = drawLinedField({
        doc,
        label: "Tempat & tanggal Baptis",
        value: baptis,
        y,
        left,
        right,
    });

    y = drawLinedField({
        doc,
        label: "Alamat jelas",
        value: formData.alamat,
        y,
        left,
        right,
    });

    y = drawLinedField({
        doc,
        label: "No. Telp / HP",
        value: formData.telepon,
        y,
        left,
        right,
    });

    y = drawLinedField({
        doc,
        label: "Nama orang tua (Ayah)",
        value: formData.ayahNama,
        y,
        left,
        right,
    });

    y = drawLinedField({
        doc,
        label: "Anggota Gereja",
        value: formData.ayahAnggotaGereja,
        y,
        left,
        right,
    });

    y = drawLinedField({
        doc,
        label: "Nama orang tua (Ibu)",
        value: formData.ibuNama,
        y,
        left,
        right,
    });

    y = drawLinedField({
        doc,
        label: "Anggota Gereja",
        value: formData.ibuAnggotaGereja,
        y,
        left,
        right,
    });

    y = drawLinedField({
        doc,
        label: "Alamat Orangtua",
        value: formData.alamatOrangtua,
        y,
        left,
        right,
    });

    y += 5;
    doc.setFontSize(10);
    doc.text(
        "Mohon untuk mengikuti Katekisasi - Sidi yang diselenggarakan di",
        left,
        y,
        { maxWidth: right - left },
    );
    y += 6;
    doc.setFont("helvetica", "bold");
    doc.text(
        churchInfo?.name || "Gereja Kristen Indonesia Martadireja Purwokerto",
        left,
        y,
        { maxWidth: right - left },
    );
    doc.setFont("helvetica", "normal");

    // Footer signature
    y = Math.max(y + 18, bottom - 55);

    const tempat = formData.tempatPermohonan || "Purwokerto";
    const tglPermohonan = formatDateLong(formData.tanggalPermohonan);
    doc.text(
        `${tempat}, ${tglPermohonan || "________________"}`,
        pageWidth / 2,
        y,
        { align: "center" },
    );

    y += 10;
    doc.text("Pemohon", pageWidth / 2, y, { align: "center" });

    y += 26;
    doc.setDrawColor(40);
    doc.line(pageWidth / 2 - 35, y, pageWidth / 2 + 35, y);

    y += 6;
    doc.text(
        `(${formData.pemohonNama || formData.namaLengkap || ""})`,
        pageWidth / 2,
        y,
        { align: "center" },
    );

    return doc;
};
