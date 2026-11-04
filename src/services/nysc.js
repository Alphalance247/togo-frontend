import { AxiosError } from "axios";
import { adminApi as api } from "./admin";

/**
 * NYSC analytics service. Uses the shared admin axios instance so NYSC
 * dashboard requests go through the same base URL resolution and the same
 * session/401 interceptors as every other admin request.
 *
 * All endpoints are `admin/Partner` scoped on the backend.
 */

const authHeaders = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

const handleError = (error, fallbackMessage) => {
  if (error instanceof AxiosError) {
    throw new Error(
      error.response?.data?.message ||
        error.response?.data?.error ||
        error.response?.data?.detail ||
        fallbackMessage
    );
  }
  throw error;
};

/** Overview: summary cards, trends, status breakdown, top routes, occupancy. */
export const getNyscAnalytics = async (token, { timeframe, year } = {}) => {
  try {
    const response = await api.get("/nysc/analytics/", {
      params: { timeframe, year },
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to fetch NYSC analytics");
  }
};

/** Paginated NYSC bookings table (data + pagination envelope). */
export const getNyscBookings = async (token, params = {}) => {
  try {
    const response = await api.get("/nysc/analytics/bookings/", {
      params,
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to fetch NYSC bookings");
  }
};

/** Every route with its occupancy, revenue and upcoming departures. */
export const getNyscRoutesReport = async (token) => {
  try {
    const response = await api.get("/nysc/analytics/routes/", {
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to fetch NYSC routes report");
  }
};

/* ------------------------------------------------------------------ *
 * Management (create / update routes, schedules, settings, bookings)
 * ------------------------------------------------------------------ */

/** Every route (including inactive) with schedule counters. */
export const getNyscAdminRoutes = async (token, params = {}) => {
  try {
    const response = await api.get("/nysc/admin/routes/", {
      params,
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to fetch NYSC routes");
  }
};

export const createNyscRoute = async (token, data) => {
  try {
    const response = await api.post("/nysc/admin/routes/", data, {
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to create the route");
  }
};

export const updateNyscRoute = async (token, routeId, data) => {
  try {
    const response = await api.patch(`/nysc/admin/routes/${routeId}/`, data, {
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to update the route");
  }
};

export const deleteNyscRoute = async (token, routeId) => {
  try {
    const response = await api.delete(`/nysc/admin/routes/${routeId}/`, {
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to delete the route");
  }
};

/** Paginated departures (data + pagination envelope) for the UI. */
export const getNyscAdminSchedules = async (token, params = {}) => {
  try {
    const response = await api.get("/nysc/admin/schedules/", {
      params,
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to fetch NYSC departures");
  }
};

/** One departure (incl. its bookings/revenue roll-ups) for the detail page. */
export const getNyscSchedule = async (token, scheduleId) => {
  try {
    const response = await api.get(`/nysc/admin/schedules/${scheduleId}/`, {
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to fetch the departure");
  }
};

export const createNyscSchedule = async (token, data) => {
  try {
    const response = await api.post("/nysc/admin/schedules/", data, {
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to create the departure");
  }
};

export const updateNyscSchedule = async (token, scheduleId, data) => {
  try {
    const response = await api.patch(
      `/nysc/admin/schedules/${scheduleId}/`,
      data,
      { ...authHeaders(token) }
    );
    return response.data;
  } catch (error) {
    handleError(error, "Failed to update the departure");
  }
};

export const deleteNyscSchedule = async (token, scheduleId) => {
  try {
    const response = await api.delete(`/nysc/admin/schedules/${scheduleId}/`, {
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to delete the departure");
  }
};

/** Cancel a departure: cancels open bookings and releases their seats. */
export const cancelNyscSchedule = async (token, scheduleId, reason = "") => {
  try {
    const response = await api.post(
      `/nysc/admin/schedules/${scheduleId}/cancel/`,
      { reason },
      { ...authHeaders(token) }
    );
    return response.data;
  } catch (error) {
    handleError(error, "Failed to cancel the departure");
  }
};

export const assignDriverToNYSCSchedule = async (token, scheduleId, driverPhone) => {
  try {
    const r = await api.post(`/nysc/driver/assign/${scheduleId}/`, { driver_phone: driverPhone }, authHeaders(token));
    return r.data;
  } catch (e) {
    if (e instanceof AxiosError) {
      throw new Error(e.response?.data?.error || "Failed to assign driver");
    }
    throw e;
  }
};


/** NYSC feature switches (WhatsApp booking entry point). */
export const getNyscSettings = async (token) => {
  try {
    const response = await api.get("/nysc/admin/settings/", {
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to fetch NYSC settings");
  }
};

export const updateNyscSettings = async (token, data) => {
  try {
    const response = await api.patch("/nysc/admin/settings/", data, {
      ...authHeaders(token),
    });
    return response.data;
  } catch (error) {
    handleError(error, "Failed to update NYSC settings");
  }
};

/** Cancel any booking from the dashboard (releases its seats). */
export const cancelNyscBooking = async (token, bookingRef, reason = "") => {
  try {
    const response = await api.post(
      `/nysc/admin/bookings/${bookingRef}/cancel/`,
      { reason },
      { ...authHeaders(token) }
    );
    return response.data;
  } catch (error) {
    handleError(error, "Failed to cancel the booking");
  }
};
