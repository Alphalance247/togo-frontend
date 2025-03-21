import axios from "axios";

const devBaseUrl = 'https://togo-backend-development-app.azurewebsites.net';
const productionBaseUrl = 'https://togo-backend-production-app.azurewebsites.net';

let baseUrl;

if (import.meta.env.DEV || process.env.ENV === 'dev') {
    baseUrl = devBaseUrl;
} else {
    baseUrl = productionBaseUrl;
}

export const tourService = {
    createTour: async (token, formData) => {
        const config = {
            headers: { Authorization: `Bearer ${token}` },
        };
        const response = await axios.post(`${baseUrl}/tour/create/`, formData, config);
        return response;
    },
    updateTour: async (id, token, formData) => {
        const config = {
            headers: { Authorization: `Bearer ${token}` },
        };
        const response = await axios.put(`${baseUrl}/tour/${id}/update/`, formData, config);
        return response;
    },
    registerTour: async (formData) => {
        const response = await axios.post(`${baseUrl}/event/create/`, formData);
        return response;
    },
    listTours: async () => {
        const response = await axios.get(`${baseUrl}/tour/all`);
        return response;
    },
    bookedTours: async () => {
        const response = await axios.get(`${baseUrl}/tour/bookings`);
        return response;
    },
    tourPayment: async (id, formData) => {
        const response = await axios.post(`${baseUrl}/tour/${id}/book/`, formData);
        return response;
    },
    confirmPaymentStatus: async (ref) => {
        const response = await axios.get(`${baseUrl}/tour/verify-payment/${ref}/`)
        return response;
    },
    tourTicketDetails: async (ref) => {
        const response = await axios.get(`${baseUrl}/tour/ticket/${ref}`)
        return response;
    },
    viewTourTicket: async (ref) => {
        const response = await axios.get(`${baseUrl}/tour/ticket/view/${ref}`)
        return response;
    }
};

