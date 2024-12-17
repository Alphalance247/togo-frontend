import axios, { AxiosError } from "axios";

const devBaseURL = "https://togo-backend-development-app.azurewebsites.net";
const productionBaseURL =
  "https://togo-backend-production-app.azurewebsites.net";

let baseURL;

if (import.meta.env.DEV || process.env.ENV === "dev") {
  baseURL = devBaseURL;
} else {
  baseURL = productionBaseURL;
}

const api = axios.create({
  baseURL,
});

export const adminSignin = async (data) => {
  try {
    const response = await api.post("dashboard/login/", data);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(error.response?.data?.message || "Login failed");
    }
    throw error;
  }
};
