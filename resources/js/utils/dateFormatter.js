/**
 * Converts ISO 8601 datetime string to yyyy-MM-dd format for HTML date inputs
 * @param {string|null|undefined} dateString - ISO 8601 date string (e.g., "2026-04-03T00:00:00.000000Z")
 * @returns {string} - Date in yyyy-MM-dd format or empty string if invalid
 */
export function formatDateForInput(dateString) {
    if (!dateString) return "";

    try {
        // Handle ISO 8601 format with timezone
        const date = new Date(dateString);

        // Check if date is valid
        if (isNaN(date.getTime())) return "";

        // Extract year, month, day
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    } catch (error) {
        console.error("Error formatting date:", error);
        return "";
    }
}

/**
 * Converts yyyy-MM-dd format to ISO 8601 datetime string
 * @param {string} dateString - Date in yyyy-MM-dd format
 * @returns {string} - ISO 8601 date string or empty string if invalid
 */
export function formatDateToISO(dateString) {
    if (!dateString) return "";

    try {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return "";

        return date.toISOString();
    } catch (error) {
        console.error("Error converting to ISO:", error);
        return "";
    }
}
/**
 * Converts ISO 8601 datetime string to human-readable Indonesian format
 * @param {string|null|undefined} dateString - ISO 8601 date string
 * @returns {string} - Date in D MMMM YYYY format (e.g., "29 April 2026")
 */
export function formatDisplayDate(dateString) {
    if (!dateString) return "-";

    try {
        const date = new Date(dateString);

        // Check if date is valid
        if (isNaN(date.getTime())) return dateString;

        return date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    } catch (error) {
        return dateString;
    }
}
