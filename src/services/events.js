import axios from "axios";

const devBaseUrl = 'https://event-api-dev.example.com';
const productionBaseUrl = 'https://event-api.example.com';

let baseUrl;

if (import.meta.env.DEV || process.env.ENV === 'dev') {
    baseUrl = devBaseUrl;
} else {
    baseUrl = productionBaseUrl;
}

export const eventService = {
    registerEvent: async (formData) => {
        const config = {
            headers: { 'Content-Type': 'multipart/form-data' },
        };
        const response = await axios.post(`${baseUrl}/events/register/`, formData, config);
        return response;
    },

    getStates: async (token) => {
        const config = {
            headers: { Authorization: `Bearer ${token}` },
        };
        const response = await axios.get(`${baseUrl}/locations/states/`, config);
        return response;
    },

    getLGAs: async (token, state) => {
        const config = {
            headers: { Authorization: `Bearer ${token}` },
        };
        const response = await axios.get(`${baseUrl}/locations/lgas/${state}/`, config);
        return response;
    }
};

