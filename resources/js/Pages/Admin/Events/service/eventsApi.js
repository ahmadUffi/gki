import axios from "axios";

/**
 * Laravel API Service for Events Management
 * Replaces Supabase with Laravel backend
 */

// ==================== EVENTS ====================

/**
 * Get all events with optional filters
 */
export const getAllEvents = async (filters = {}) => {
    try {
        const response = await axios.get(route("admin.events.index"), {
            params: filters,
        });
        return { success: true, data: response.data };
    } catch (error) {
        console.error("Error fetching events:", error);
        return { success: false, error: error.message };
    }
};

/**
 * Get event by ID
 */
export const getEventById = async (id) => {
    try {
        const response = await axios.get(route("admin.events.show", id));
        return { success: true, data: response.data };
    } catch (error) {
        console.error("Error fetching event:", error);
        return { success: false, error: error.message };
    }
};

// ==================== VIP GUESTS ====================

/**
 * Get VIP guest by RFID for check-in
 */
export const getGuestByRFID = async (eventId, rfid) => {
    try {
        const response = await axios.post(
            route("admin.events.rfid-checkin", eventId),
            { rfid },
        );
        return {
            success: true,
            data: response.data.guest,
            message: response.data.message,
        };
    } catch (error) {
        console.error("Error checking in guest:", error);
        if (error.response?.status === 404) {
            return {
                success: false,
                type: "NOT_FOUND",
                error: "Kartu tidak terdaftar",
            };
        }
        return {
            success: false,
            error: error.response?.data?.message || error.message,
        };
    }
};

/**
 * Create VIP guest
 */
export const createVIPGuest = async (eventId, guestData) => {
    try {
        const response = await axios.post(
            route("admin.events.vip-guests.store", eventId),
            guestData,
        );
        return {
            success: true,
            data: response.data,
            message: "Tamu VIP berhasil ditambahkan",
        };
    } catch (error) {
        console.error("Error creating VIP guest:", error);
        return {
            success: false,
            error: error.response?.data?.message || error.message,
            errors: error.response?.data?.errors,
        };
    }
};

/**
 * Update VIP guest
 */
export const updateVIPGuest = async (eventId, guestId, guestData) => {
    try {
        const response = await axios.put(
            route("admin.events.vip-guests.update", [eventId, guestId]),
            guestData,
        );
        return {
            success: true,
            data: response.data,
            message: "Tamu VIP berhasil diperbarui",
        };
    } catch (error) {
        console.error("Error updating VIP guest:", error);
        return {
            success: false,
            error: error.response?.data?.message || error.message,
            errors: error.response?.data?.errors,
        };
    }
};

/**
 * Delete VIP guest
 */
export const deleteVIPGuest = async (eventId, guestId) => {
    try {
        await axios.delete(
            route("admin.events.vip-guests.destroy", [eventId, guestId]),
        );
        return { success: true, message: "Tamu VIP berhasil dihapus" };
    } catch (error) {
        console.error("Error deleting VIP guest:", error);
        return {
            success: false,
            error: error.response?.data?.message || error.message,
        };
    }
};

// ==================== REGULAR GUESTS ====================

/**
 * Create regular guest
 */
export const createRegularGuest = async (eventId, guestData) => {
    try {
        const response = await axios.post(
            route("admin.events.regular-guests.store", eventId),
            guestData,
        );
        return {
            success: true,
            data: response.data,
            message: "Tamu regular berhasil ditambahkan",
        };
    } catch (error) {
        console.error("Error creating regular guest:", error);
        return {
            success: false,
            error: error.response?.data?.message || error.message,
            errors: error.response?.data?.errors,
        };
    }
};

/**
 * Delete regular guest
 */
export const deleteRegularGuest = async (eventId, guestId) => {
    try {
        await axios.delete(
            route("admin.events.regular-guests.destroy", [eventId, guestId]),
        );
        return { success: true, message: "Tamu regular berhasil dihapus" };
    } catch (error) {
        console.error("Error deleting regular guest:", error);
        return {
            success: false,
            error: error.response?.data?.message || error.message,
        };
    }
};

// ==================== LEGACY COMPATIBILITY ====================
// These functions maintain compatibility with existing code

/**
 * Get guest by NFC (alias for getGuestByRFID)
 * @deprecated Use getGuestByRFID instead
 */
export const getGuestByNFC = async (eventId, nfcId) => {
    return await getGuestByRFID(eventId, nfcId);
};

/**
 * Update guest attendance (handled by RFID check-in)
 * @deprecated Attendance is automatically updated during check-in
 */
export const updateGuestAttendance = async (guestId, isAttended) => {
    // This is now handled by the RFID check-in endpoint
    // Keeping for backward compatibility but it's a no-op
    console.warn(
        "updateGuestAttendance is deprecated. Use RFID check-in instead.",
    );
    return { success: true };
};
