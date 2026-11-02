import axios, { AxiosError } from "axios";

// const devBaseURL = "https://togo-backend-development-app.azurewebsites.net/api/v1";
// const productionBaseURL =
//   "https://togo-backend-production-app.azurewebsites.net/api/v1";

const devBaseURL = "http://localhost:8005/api/v1";
const productionBaseURL =
  "https://togo-production.togomobility.com/api/v1";

let baseURL;

if (import.meta.env.VITE_API_BASE_URL) {
  baseURL = import.meta.env.VITE_API_BASE_URL;
} else if (import.meta.env.DEV || process.env.ENV === "dev") {
  baseURL = devBaseURL;
} else {
  baseURL = productionBaseURL;
}

if (!baseURL.endsWith("/api/v1")) {
  baseURL = baseURL.replace(/\/+$/, "") + "/api/v1";
}

const api = axios.create({
  baseURL,
});

// Exported so the session/401 handling in `src/utils.js` can be attached to
// the very same instance every admin request goes through.
export const adminApi = api;

export const adminSignin = async (data) => {
  try {
    const response = await api.post("/auth/login/", data);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Login failed"
      );
    }
    throw error;
  }
};

export const getDashboardData = async (token, view, startDate, dateCount) => {
  try {
    const response = await api.get("/dashboard", {
      params: {
        view,
        start_date: startDate,
        date_count: dateCount,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch dashboard data"
      );
    }
    throw error;
  }
};
export const getTotalRides = async (
  token,

  query = null,
  order,
  page,
  pageSize,
  filters
) => {
  try {
    const params = {
      order,
      page,
      page_size: pageSize,
      ...filters,
    };
    if (order) {
      params.recent = order;
    }
    if (query) {
      params.search = query;
    }

    const response = await api.get("/dashboard/rides/", {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch user-analytics data"
      );
    }
    throw error;
  }
};
export const getTotalRidesData = async (token, year) => {
  try {
    const params = {
      year,
    };

    const response = await api.get("/dashboard/total-rides", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params,
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch user-analytics data"
      );
    }
    throw error;
  }
};

export const getUserAnalyticsData = async (
  token,
  order,
  query = null,
  page,
  pageSize,
  month = null,
  year = null,
  timeframe = null
) => {
  try {
    const params = {
      order,
      page,
      page_size: pageSize,
    };

    if (query) {
      params.search = query;
    }
    if (month) {
      params.month = month;
    }
    if (year) {
      params.year = year;
    }
    if (timeframe) {
      params.timeframe = timeframe;
    }

    const response = await api.get("/user-analytics", {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch user-analytics data"
      );
    }
    throw error;
  }
};
export const getPassengerData = async (token, id, search, page, pageSize) => {
  const params = {
    search,
    page,
    page_size: pageSize,
  };

  console.log(params);
  try {
    const response = await api.get(`/user-analytics/${id}/order-stats/`, {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch passenger data"
      );
    }
    throw error;
  }
};

export const getPassengerRide = async (
  token,
  id,
  search,
  page,
  pageSize,
  status
) => {
  let path = `/user-analytics/${id}/rides/`;

  try {
    const params = {
      page,
      page_size: pageSize,
    };
    if (search) {
      params.search = search;
    }
    if (status) {
      params.ride_status = status;
    }
    console.log("params", params);

    const response = await api.get(path, {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch passenger data"
      );
    }
    throw error;
  }
};
export const getPassengerActivities = async (token, id) => {
  try {
    const response = await api.get(`/user-analytics/activities/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch passenger data"
      );
    }
    throw error;
  }
};

export const getListOfDrivers = async (
  token,
  order,
  query = null,
  type = "drivers",
  page,
  pageSize,
  partnerId = null
) => {
  let path =
    type === "drivers"
      ? "/drivers"
      : type === "performance"
      ? "/drivers/performance/"
      : "/drivers";
  try {
    // if (order) {
    //   path = `${path.replace("/performance", "")}/filter/?filter=${order}`;
    // }
    // if (query) {
    //   path = `${path.replace("/performance", "")}/search/?q=${query}`;
    // }
    const params = {
      order,
      page,
      page_size: pageSize,
    };
    if (partnerId) {
      params.partner_id = partnerId;
    }
    if (query) {
      params.q = query;
    }
    if (order) {
      params.filter = order;
    }
    if (query) {
      path = `${path + "/search/"}`;
    }
    if (type === "performance" && query) {
      path = `${path.replace("/performance/", "")}`;
    }
    if (order) {
      path = `${path + "/filter/"}`;
    }
    if (type === "performance" && order) {
      path = `${path.replace("/performance/", "")}`;
    }

    const response = await api.get(path, {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch drivers data"
      );
    }
    throw error;
  }
};

export const getDriverData = async (token, id) => {
  try {
    const response = await api.get(`/drivers/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch driver data"
      );
    }
    throw error;
  }
};
export const getDriverRide = async (token, id, filter, query) => {
  let path = `/drivers/${id}/rides/`;
  try {
    if (filter) {
      path = `${path.replace("/rides", "")}/filter-rides/?filter=${filter}`;
    }
    if (query) {
      path = `${path.replace("/rides", "")}/search-rides/?q=${query}`;
    }

    const response = await api.get(path, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch driver data"
      );
    }
    throw error;
  }
};

export const getDriverActivities = async (token, id) => {
  try {
    const response = await api.get(`/drivers/activities/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch driver data"
      );
    }
    throw error;
  }
};

export const getDriversLeaderboardList = async (token, order, query = null) => {
  let path = `/drivers/leaderboard/`;
  try {
    if (order) {
      path = `${path.replace("/leaderboard", "")}/filter/?filter=${order}`;
    }
    if (query) {
      path = `${path.replace("/leaderboard", "")}/search/?q=${query}`;
    }
    const response = await api.get(path, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch drivers data"
      );
    }
    throw error;
  }
};
export const getDriverDocuments = async (token, id) => {
  try {
    const response = await api.get(`/drivers/${id}/documents/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch driver documents"
      );
    }
    throw error;
  }
};
export const getEventsData = async (
  token,
  order,
  query = null,
  page,
  pageSize
) => {
  let path = `/event/lists/`;
  try {
    const params = {
      order,
      page,
      page_size: pageSize,
    };
    if (query) {
      params.q = query;
    }
    if (order) {
      params.filter = order;
    }
    // if (query) {
    //   path = `${path + "/search/"}`;
    // }
    // if (order) {
    //   path = `${path + "/filter/"}`;
    // }

    // if (order) {
    //   path = `${path.replace("/lists", "")}/filter/?filter=${order}`;
    // }
    // if (query) {
    //   path = `${path.replace("/lists", "")}/search/?q=${query}`;
    // }

    const response = await api.get(path, {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch events data"
      );
    }
    throw error;
  }
};

export const getFinanceData = async (
  token,
  query = null,
  page,
  pageSize,
  filters
) => {
  try {
    let path = `/finance/transactions/list/`;
    const params = {
      page,
      page_size: pageSize,
      ...filters,
    };
    if (query) {
      params.search = query;
    }
    // if (order) {
    //   params.filter = order;
    // }

    const response = await api.get(path, {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch finance data"
      );
    }
    throw error;
  }
};
export const getRevenueTracking = async (token, start_date, end_date) => {
  try {
    // revenue-tracking/
    const response = await api.get("/finance/revenue-tracking/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {
        start_date,
        end_date,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch revenue data"
      );
    }
    throw error;
  }
};
export const getRevenueByState = async (token) => {
  try {
    const response = await api.get("/finance/revenue/by-state/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch revenue data"
      );
    }
    throw error;
  }
};

export const getPromptsNotifications = async (token) => {
  try {
    const response = await api.get("/prompt/notifications/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch prompts data"
      );
    }
    throw error;
  }
};

export const getPromptNotification = async (token, id) => {
  try {
    const response = await api.get(`/prompt/notifications/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch prompt data"
      );
    }
    throw error;
  }
};

export const createPromptNotification = async (token, data) => {
  console.log(data);
  try {
    const response = await api.post("/prompt/notifications/create/", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to create prompt notification"
      );
    }
    throw error;
  }
};
export const deletePromptNotification = async (token, id) => {
  try {
    const response = await api.delete(`/prompt/notifications/${id}/delete/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to delete prompt notification"
      );
    }
    throw error;
  }
};
export const updatePromptNotification = async (token, id, data) => {
  try {
    const response = await api.put(
      `/prompt/notifications/${id}/update/`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to update prompt notification"
      );
    }
    throw error;
  }
};

export const getToursList = async (
  token,
  order,
  query = null,
  page,
  pageSize
) => {
  try {
    let path = `/tour/lists/`;
    const params = {
      page,
      page_size: pageSize,
    };
    if (query) {
      params.search = query;
    }
    if (order) {
      params.filter = order;
    }
    const response = await api.get(path, {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch tours data"
      );
    }
    throw error;
  }
};


export const forgotPassword = async (email) => {
  try {
    const response = await api.post("/auth/forgot-password/", { email });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Failed to send reset link"
      );
    }
    throw error;
  }
};

export const resetPassword = async (token, new_password) => {
  try {
    const response = await api.post("/auth/reset-password/", {
      token,
      new_password,
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Failed to reset password"
      );
    }
    throw error;
  }
};

export const getPartnerAnalytics = async (token) => {
  try {
    const response = await api.get("/partner/analytics/", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch Partner analytics"
      );
    }
    throw error;
  }
};


export const invitePartner = async (token, payload) => {
  try {
    const response = await api.post("/admin/partners/invite/", payload, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message ||
          error.response?.data?.detail ||
          "Failed to invite Partner"
      );
    }
    throw error;
  }
};

export const getPartnersList = async (token, params = {}) => {
  try {
    const response = await api.get("/admin/partners/", {
      params,
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch Partners"
      );
    }
    throw error;
  }
};

export const updatePartner = async (token, id, data) => {
  try {
    const response = await api.patch(`/admin/partners/${id}/`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to update Partner"
      );
    }
    throw error;
  }
};

export const deletePartner = async (token, id) => {
  try {
    const response = await api.delete(`/admin/partners/${id}/delete/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to delete Partner"
      );
    }
    throw error;
  }
};

export const setPartnerActive = async (token, id, isActive) => {
  try {
    const response = await api.post(
      `/admin/partners/${id}/set-active/`,
      { is_active: isActive },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to update Partner status"
      );
    }
    throw error;
  }
};

export const getPartnerApiKeys = async (token, PartnerId) => {
  try {
    const response = await api.get(
      `/admin/partners/${PartnerId}/api-keys/`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch API keys"
      );
    }
    throw error;
  }
};

export const createPartnerApiKey = async (token, PartnerId, name) => {
  try {
    const response = await api.post(
      `/admin/partners/${PartnerId}/api-keys/`,
      { name },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message ||
          error.response?.data?.detail ||
          "Failed to create API key"
      );
    }
    throw error;
  }
};

export const revokePartnerApiKey = async (token, PartnerId, keyId) => {
  try {
    const response = await api.delete(
      `/admin/partners/${PartnerId}/api-keys/${keyId}/`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to revoke API key"
      );
    }
    throw error;
  }
};
