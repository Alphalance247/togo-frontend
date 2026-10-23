import axios, { AxiosError } from "axios";

// const devBaseURL = "https://togo-backend-development-app.azurewebsites.net/api/v1";
// const productionBaseURL =
//   "https://togo-backend-production-app.azurewebsites.net/api/v1";

const devBaseURL = "http://localhost:8005/api/v1";
const productionBaseURL = "https://togo-production.togomobility.com/api/v1";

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

// Self-service "API Integration" endpoints for the signed-in regulator.
// Authenticated with the regulator's JWT browser session (Bearer token);
// the returned X-API-Key secrets are for the regulator's own backend/ETL.

export const getMyIntegration = async (token) => {
  try {
    const response = await api.get("/regulator/integration/", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch integration details"
      );
    }
    throw error;
  }
};

export const createMyApiKey = async (token) => {
  try {
    const response = await api.post(
      "/regulator/integration/api-keys/",
      {},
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

// Reveal an own API key again. Requires the account password, so a left-open
// browser session alone cannot dump the secret. Returns { api_key, key }.
export const revealMyApiKey = async (token, keyId, password) => {
  try {
    const response = await api.post(
      `/regulator/integration/api-keys/${keyId}/reveal/`,
      { password },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.message || "Failed to reveal API key"
      );
    }
    throw error;
  }
};

export const revokeMyApiKey = async (token, keyId) => {
  try {
    const response = await api.delete(
      `/regulator/integration/api-keys/${keyId}/`,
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
