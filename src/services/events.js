import axios from "axios";

const devBaseUrl = 'https://togo-backend-development-app.azurewebsites.net';
const productionBaseUrl = 'https://togo-backend-production-app.azurewebsites.net';

let baseUrl;

if (import.meta.env.DEV || process.env.ENV === 'dev') {
    baseUrl = devBaseUrl;
    console.log({baseUrl})
} else {
    baseUrl = productionBaseUrl;
}

export const eventService = {
    registerEvent: async (formData) => {
        const config = {
            headers: { 'Content-Type': 'multipart/form-data' },
        };
        const response = await axios.post(`${baseUrl}/event/create/`, formData, config);
        return response;
    }
};

