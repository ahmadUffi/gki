/**
 * Event Helper Functions
 * Utility functions untuk event management
 */

/**
 * Format waktu dari datetime string
 * @param {string} datetimeStr - ISO datetime string
 * @returns {string} - Formatted time (HH:MM:SS)
 */
export function getTimeOnly(datetimeStr) {
    if (!datetimeStr) return "-";
    const date = new Date(datetimeStr);
    const hh = String(date.getHours()).padStart(2, "0");
    const mm = String(date.getMinutes()).padStart(2, "0");
    const ss = String(date.getSeconds()).padStart(2, "0");
    return `${hh}:${mm}:${ss}`;
}

/**
 * Format tanggal Indonesia
 * @param {Date|string} date - Date object atau string
 * @returns {string} - Formatted date (e.g., "27 Maret 2026")
 */
export function formatDateIndonesia(date) {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return dateObj.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

/**
 * Format waktu Indonesia
 * @param {Date|string} date - Date object atau string
 * @returns {string} - Formatted time (e.g., "08:00")
 */
export function formatTimeIndonesia(date) {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return dateObj.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
    });
}

/**
 * Konversi RFID dari MAC Address (HEX) ke Decimal
 * @param {string} macAddress - MAC address dalam format HEX
 * @returns {string} - RFID dalam format decimal (10 digit)
 */
export function convertRFIDtoDecimal(macAddress) {
    try {
        // Hilangkan semua karakter titik dua atau pemisah lainnya
        let hex = macAddress.replace(/[:\-\s]/g, "");

        // Reverse byte order (Little Endian)
        // Pecah menjadi pairs (2 karakter per byte)
        let bytes = hex.match(/.{1,2}/g);

        if (!bytes || bytes.length === 0) {
            return macAddress; // Return original jika format tidak valid
        }

        // Balik urutan byte
        let reversed = bytes.reverse().join("");

        // Konversi hex ke desimal
        let decimal = parseInt(reversed, 16);

        // Format dengan leading zero menjadi 10 digit
        let formatted = decimal.toString().padStart(10, "0");

        console.log(`🔄 RFID Conversion: ${macAddress} → ${formatted}`);
        return formatted;
    } catch (error) {
        console.error("Error converting RFID:", error);
        return macAddress; // Return original jika terjadi error
    }
}

/**
 * Get current date and time in Indonesian format
 * @returns {object} - Object with tanggal and jam properties
 */
export function getCurrentDateTime() {
    const now = new Date();
    return {
        tanggal: formatDateIndonesia(now),
        jam: formatTimeIndonesia(now),
    };
}

/**
 * Calculate statistics from guest list
 * @param {Array} allGuests - Array of all guests
 * @param {Array} arrivedGuests - Array of arrived guests
 * @returns {object} - Statistics object
 */
export function calculateGuestStatistics(allGuests, arrivedGuests) {
    const total = allGuests.length;
    const attended = arrivedGuests.length;
    const notAttended = total - attended;

    return {
        total,
        attended,
        notAttended,
        attendanceRate: total > 0 ? ((attended / total) * 100).toFixed(1) : 0,
    };
}

/**
 * Filter guests by search query
 * @param {Array} guests - Array of guests
 * @param {string} searchQuery - Search query string
 * @returns {Array} - Filtered guests
 */
export function filterGuests(guests, searchQuery) {
    if (!searchQuery) return guests;

    const searchLower = searchQuery.toLowerCase();
    return guests.filter(
        (guest) =>
            guest.nama_tamu?.toLowerCase().includes(searchLower) ||
            guest.asal?.toLowerCase().includes(searchLower) ||
            guest.no_kursi?.toLowerCase().includes(searchLower) ||
            guest.rfid?.toLowerCase().includes(searchLower),
    );
}

/**
 * Paginate array
 * @param {Array} array - Array to paginate
 * @param {number} page - Current page (1-indexed)
 * @param {number} itemsPerPage - Items per page
 * @returns {object} - Paginated data with metadata
 */
export function paginateArray(array, page, itemsPerPage) {
    const total = array.length;
    const totalPages = Math.ceil(total / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = array.slice(startIndex, endIndex);

    return {
        data: paginatedData,
        metadata: {
            total,
            totalPages,
            currentPage: page,
            itemsPerPage,
            from: total > 0 ? startIndex + 1 : 0,
            to: total > 0 ? Math.min(endIndex, total) : 0,
        },
    };
}

/**
 * Generate page numbers for pagination
 * @param {number} currentPage - Current page
 * @param {number} totalPages - Total pages
 * @param {number} maxVisible - Maximum visible page numbers
 * @returns {Array} - Array of page numbers (includes "..." for ellipsis)
 */
export function generatePageNumbers(currentPage, totalPages, maxVisible = 5) {
    const pages = [];

    if (totalPages <= maxVisible) {
        for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
        }
    } else {
        if (currentPage <= 3) {
            for (let i = 1; i <= 4; i++) pages.push(i);
            pages.push("...");
            pages.push(totalPages);
        } else if (currentPage >= totalPages - 2) {
            pages.push(1);
            pages.push("...");
            for (let i = totalPages - 3; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);
            pages.push("...");
            pages.push(currentPage - 1);
            pages.push(currentPage);
            pages.push(currentPage + 1);
            pages.push("...");
            pages.push(totalPages);
        }
    }

    return pages;
}
