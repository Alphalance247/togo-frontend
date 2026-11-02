import { AxiosError } from "axios";
import { adminApi as api } from "./admin";
export const getMyIntegration = async (token) => {
  try {
    const r = await api.get("/partner/integration/", authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to fetch integration");
  }
};

export const createMyApiKey = async (token) => {
  try {
    const r = await api.post("/partner/integration/api-keys/", {}, authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to create API key");
  }
};

export const revealMyApiKey = async (token, keyId, password) => {
  try {
    const r = await api.post(
      `/partner/integration/api-keys/${keyId}/reveal/`,
      { password },
      authHeaders(token)
    );
    return r.data;
  } catch (e) {
    handleError(e, "Failed to reveal API key");
  }
};

const authHeaders = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

const handleError = (error, fallbackMessage) => {
  if (error instanceof AxiosError) {
    throw new Error(error.response?.data?.detail || fallbackMessage);
  }
  throw error;
};

export const getPartnerRoutes = async (token) => {
  try {
    const r = await api.get("/partner/routes/", authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to fetch routes");
  }
};

export const createPartnerRoute = async (token, data) => {
  try {
    const r = await api.post("/partner/routes/", data, authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to create route");
  }
};

export const deletePartnerRoute = async (token, id) => {
  try {
    await api.delete(`/partner/routes/${id}/`, authHeaders(token));
  } catch (e) {
    handleError(e, "Failed to delete route");
  }
};

export const getPartnerSchedules = async (token, routeId) => {
  try {
    const r = await api.get("/partner/schedules/", {
      params: { route: routeId },
      ...authHeaders(token),
    });
    return r.data;
  } catch (e) {
    handleError(e, "Failed to fetch schedules");
  }
};

export const createPartnerSchedule = async (token, data) => {
  try {
    const r = await api.post("/partner/schedules/", data, authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to create schedule");
  }
};

export const bookPartnerByCode = async (token, bookingCode, seats = 1) => {
  try {
    const r = await api.post(
      "/partner/bookings/by-code/",
      { booking_code: bookingCode, seats },
      authHeaders(token)
    );
    return r.data;
  } catch (e) {
    handleError(e, "Failed to book");
  }
};

export const updatePartnerRoute = async (token, id, data) => {
  try {
    const r = await api.patch(`/partner/routes/${id}/`, data, authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to update route");
  }
};

export const updatePartnerSchedule = async (token, id, data) => {
  try {
    const r = await api.patch(`/partner/schedules/${id}/`, data, authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to update schedule");
  }
};

export const deletePartnerSchedule = async (token, id) => {
  try {
    await api.delete(`/partner/schedules/${id}/`, authHeaders(token));
  } catch (e) {
    handleError(e, "Failed to delete schedule");
  }
};

export const getPartnerSchedule = async (token, id) => {
  try {
    const r = await api.get(`/partner/schedules/${id}/`, authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to fetch schedule");
  }
};

export const getReceivedPartnerBookings = async (token, params = {}) => {
  try {
    const r = await api.get("/partner/bookings/received/", {
      params,
      ...authHeaders(token),
    });
    return r.data;
  } catch (e) {
    handleError(e, "Failed to fetch bookings");
  }
};

export const cancelReceivedPartnerBooking = async (token, id) => {
  try {
    const r = await api.post(`/partner/bookings/${id}/cancel/`, {}, authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to cancel booking");
  }
};

export const getBankAccount = async (token) => {
  try {
    const r = await api.get("/bank-account/", authHeaders(token));
    return r.data;
  } catch (e) {
    if (e instanceof AxiosError && e.response?.status === 404) {
      return null;
    }
    handleError(e, "Failed to fetch bank account");
  }
};

export const saveBankAccount = async (token, data) => {
  try {
    const r = await api.post("/bank-account/", data, authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to save bank account");
  }
};

export const getBanks = async (token) => {
  try {
    const r = await api.get("/banks/", authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to fetch banks");
  }
};

export const verifyBankAccount = async (token, data) => {
  try {
    const r = await api.post("/bank-account/verify/", data, authHeaders(token));
    return r.data;
  } catch (e) {
    handleError(e, "Failed to verify bank account");
  }
};

export const getPartnerDrivers = async (
  token,
  order = "recent",
  query = null,
  page = 1,
  pageSize = 10
) => {
  try {
    const params = { order, page, page_size: pageSize };
    if (query) {
      params.q = query;
    }
    const r = await api.get("/drivers", {
      params,
      ...authHeaders(token),
    });
    return r.data;
  } catch (e) {
    handleError(e, "Failed to fetch drivers");
  }
};

export const lookupDriverByPhone = async (token, phoneNumber) => {
  try {
    const r = await api.post("/partner/driver/lookup/", { phone_number: phoneNumber }, authHeaders(token));
    return r.data;
  } catch (e) {
    if (e instanceof AxiosError) {
      throw new Error(e.response?.data?.error || "Driver lookup failed");
    }
    throw e;
  }
};

export const removeDriverFromPartner = async (token, driverId) => {
  try {
    const r = await api.post(
      `/partner/driver/remove/${driverId}/`,
      {},
      authHeaders(token)
    );
    return r.data;
  } catch (e) {
    if (e instanceof AxiosError) {
      throw new Error(e.response?.data?.error || "Failed to remove driver");
    }
    throw e;
  }
};

export const addDriverToPartner = async (token, phoneNumber) => {
  try {
    const r = await api.post(
      "/partner/driver/add/",
      { phone_number: phoneNumber },
      authHeaders(token)
    );
    return r.data;
  } catch (e) {
    if (e instanceof AxiosError) {
      throw new Error(e.response?.data?.error || "Failed to add driver");
    }
    throw e;
  }
};

export const assignDriverToSchedule = async (token, scheduleId, driverPhone) => {
  try {
    const r = await api.post(`/partner/driver/assign/${scheduleId}/`, { driver_phone: driverPhone }, authHeaders(token));
    return r.data;
  } catch (e) {
    if (e instanceof AxiosError) {
      throw new Error(e.response?.data?.error || "Failed to assign driver");
    }
    throw e;
  }
};
