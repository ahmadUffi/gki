/**
 * Central export file untuk semua services
 * Import dari file ini untuk kemudahan penggunaan
 */

// Events API Service (Laravel Backend)
export {
    getAllEvents,
    getEventById,
    getGuestByRFID,
    getGuestByNFC,
    createVIPGuest,
    updateVIPGuest,
    deleteVIPGuest,
    createRegularGuest,
    deleteRegularGuest,
    updateGuestAttendance,
} from "./eventsApi";

// Stub functions for components not yet migrated
// These will be replaced with proper Events API calls
export const getAllRegularGuests = async () => {
    console.warn("getAllRegularGuests is deprecated. Use event props instead.");
    return { success: true, data: [] };
};

export const getLatestRegularGuests = async () => {
    console.warn(
        "getLatestRegularGuests is deprecated. Use event props instead.",
    );
    return { success: true, data: [] };
};

export const getRegularGuestStatistics = async () => {
    console.warn(
        "getRegularGuestStatistics is deprecated. Use event props instead.",
    );
    return { success: true, data: { total: 0, male: 0, female: 0 } };
};

export const getAllGuests = async () => {
    console.warn("getAllGuests is deprecated. Use event props instead.");
    return { success: true, data: [] };
};

export const getGuestById = async () => {
    console.warn("getGuestById is deprecated. Use event props instead.");
    return { success: true, data: null };
};

export const createGuest = async () => {
    console.warn("createGuest is deprecated. Use createVIPGuest instead.");
    return { success: false, error: "Use createVIPGuest instead" };
};

export const updateGuest = async () => {
    console.warn("updateGuest is deprecated. Use updateVIPGuest instead.");
    return { success: false, error: "Use updateVIPGuest instead" };
};

export const deleteGuest = async () => {
    console.warn("deleteGuest is deprecated. Use deleteVIPGuest instead.");
    return { success: false, error: "Use deleteVIPGuest instead" };
};

export const addRegularGuest = async () => {
    console.warn(
        "addRegularGuest is deprecated. Use createRegularGuest instead.",
    );
    return { success: false, error: "Use createRegularGuest instead" };
};

export const getGuestAttended = async () => {
    console.warn("getGuestAttended is deprecated. Use event props instead.");
    return { success: true, data: [] };
};

export const getGuestStatistics = async () => {
    console.warn("getGuestStatistics is deprecated. Use event props instead.");
    return { success: true, data: { total: 0, attended: 0 } };
};
