import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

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

export const buildAtestasiPdf = async ({ formData, churchInfo, logoUrl }) => {
    const doc = new jsPDF({
        unit: "mm",
        format: "a4",
    });

    const leftMargin = 15;
    const rightMargin = 15;
    const logoSpace = 25;
    const pageWidth = doc.internal.pageSize.getWidth();
    const usableWidth = pageWidth - leftMargin - rightMargin;
    const headerTextWidth = usableWidth - logoSpace;
    const headerTextX = leftMargin + logoSpace + headerTextWidth / 2;
    const logoX = leftMargin;
    const logoY = 12;
    const logoSize = 22;

    if (logoUrl) {
        try {
            const logoImage = await loadImage(logoUrl);
            doc.addImage(logoImage, "PNG", logoX, logoY, logoSize, logoSize);
        } catch (error) {
            drawLogoPlaceholder(doc, logoX, logoY, logoSize, logoSize);
        }
    } else {
        drawLogoPlaceholder(doc, logoX, logoY, logoSize, logoSize);
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(churchInfo.name.toUpperCase(), headerTextX, 18, {
        align: "center",
    });
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(churchInfo.address, headerTextX, 24, {
        align: "center",
        maxWidth: headerTextWidth,
    });
    doc.text(`Telepon: ${churchInfo.phone}`, headerTextX, 32, {
        align: "center",
    });

    doc.setLineWidth(0.5);
    doc.line(leftMargin, 33, pageWidth - rightMargin, 33);

    let cursorY = 40;
    doc.setFontSize(10);
    doc.text("Nomor", leftMargin, cursorY);
    doc.text(`: ${formData.nomorSurat || "-"}`, leftMargin + 25, cursorY);
    cursorY += 5;
    doc.text("Lampiran", leftMargin, cursorY);
    doc.text(`: ${formData.lampiran || "-"}`, leftMargin + 25, cursorY);
    cursorY += 5;
    doc.text("Perihal", leftMargin, cursorY);
    doc.text(`: ${formData.perihal || "-"}`, leftMargin + 25, cursorY);

    cursorY += 10;
    doc.text("Kepada", leftMargin, cursorY);
    cursorY += 5;
    doc.text(`Yth. ${formData.kepada || "-"}`, leftMargin + 5, cursorY);
    cursorY += 5;
    doc.text(`${formData.tujuanGereja || "-"}`, leftMargin + 5, cursorY);
    cursorY += 5;
    doc.text(`${formData.tujuanAlamat || "-"}`, leftMargin + 5, cursorY);
    cursorY += 5;
    doc.text(`Di - ${formData.tujuanKota || "-"}`, leftMargin + 5, cursorY);

    cursorY += 10;
    doc.setFont("helvetica", "bold");
    doc.text(
        "Salam Sejahtera dalam Kasih Tuhan Yesus Kristus,",
        leftMargin,
        cursorY,
    );
    doc.setFont("helvetica", "normal");

    cursorY += 7;
    doc.text(
        "Majelis Pekerja Harian Jemaat menyampaikan bahwa:",
        leftMargin,
        cursorY,
    );

    const tableRows = formData.anggota.map((member, index) => [
        String(index + 1),
        member.name || "-",
        `${member.birthPlace || "-"}, ${formatDateLong(member.birthDate) || "-"}`,
        member.gender || "-",
        member.relation || "-",
    ]);

    autoTable(doc, {
        startY: cursorY + 5,
        head: [["No", "Nama", "Tempat/Tanggal Lahir", "L/P", "Keterangan"]],
        body: tableRows.length > 0 ? tableRows : [["-", "-", "-", "-", "-"]],
        styles: {
            font: "helvetica",
            fontSize: 9,
        },
        headStyles: {
            fillColor: [240, 240, 240],
            textColor: 20,
        },
        margin: { left: leftMargin, right: rightMargin },
        tableWidth: usableWidth,
    });

    cursorY = doc.lastAutoTable.finalY + 7;
    const bodyText =
        "Adalah benar warga Gereja Kristen Indonesia (GKI) Martadireja yang memohon surat attestasi. Atas permohonan tersebut, jemaat ini mengantar dalam kasih. Mohon kiranya dapat menerima yang bersangkutan beserta keluarganya sebagai anggota jemaat di tempat yang baru.";
    doc.text(bodyText, leftMargin, cursorY, {
        maxWidth: usableWidth,
    });

    if (formData.keteranganTambahan) {
        cursorY += 15;
        doc.text(
            `Keterangan: ${formData.keteranganTambahan}`,
            leftMargin,
            cursorY,
            {
                maxWidth: usableWidth,
            },
        );
    }

    cursorY = doc.lastAutoTable.finalY + 30;
    doc.text(
        `Dikeluarkan di : ${formData.tempatTerbit || "-"}`,
        leftMargin,
        cursorY,
    );
    cursorY += 5;
    doc.text(
        `Pada Tanggal  : ${formatDateLong(formData.tanggalTerbit) || "-"}`,
        leftMargin,
        cursorY,
    );

    cursorY += 12;
    doc.setFont("helvetica", "bold");
    doc.text("GEREJA KRISTEN INDONESIA", pageWidth / 2, cursorY, {
        align: "center",
    });
    cursorY += 5;
    doc.text(
        "MAJELIS PEKERJA HARIAN / JEMAAT GKI MARTADIREJA",
        pageWidth / 2,
        cursorY,
        {
            align: "center",
        },
    );
    doc.setFont("helvetica", "normal");

    cursorY += 15;
    doc.text("Ketua Majelis", leftMargin + 10, cursorY);
    doc.text("Pendeta", pageWidth - rightMargin - 40, cursorY);
    cursorY += 20;
    doc.text(
        formData.ketuaNama || "(Nama Ketua Majelis)",
        leftMargin + 10,
        cursorY,
    );
    doc.text(
        formData.pendetaNama || "(Nama Pendeta)",
        pageWidth - rightMargin - 60,
        cursorY,
    );

    return doc;
};
