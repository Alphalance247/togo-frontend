import axios from "axios";

const devBaseUrl = "https://togo-backend-development-app.azurewebsites.net/api";
const productionBaseUrl =
  "https://togo-backend-production-app.azurewebsites.net/api";

let baseUrl;

if (import.meta.env.DEV || process.env.ENV === "dev") {
  baseUrl = devBaseUrl;
} else {
  baseUrl = productionBaseUrl;
}

export const searchWhereTo = async (token, query) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(
    `${baseUrl}/where-to-search/?search=${query}`,
    config
  );
  return response;
};
export const searchOptions = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/search-option`, config);
  return response;
};

export const searchTrips = async (token, dataObj) => {
  const { route_from, route_to, vehicle } = dataObj;

  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  let url = `${baseUrl}/trip-search/?$route_from=${route_from}&route_to=${route_to}`;
  if (vehicle) {
    url += `&vehicle=${vehicle}`;
  }
  const response = await axios.get(
    url, config
  );
  return response;
};

export const rideRequest = async (token, dataObj) => {
  

  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  let url = `${baseUrl}/ride-requests/create/`;
 
  const response = await axios.post(
    url, dataObj, config
  );
  return response;
};

export const UpdateRideRequestOffer = async (token, rideRequestId, dataObj) => {
  

  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  let url = `${baseUrl}/ride-request/${rideRequestId}/update-price/`;
 
  const response = await axios.post(
    url, dataObj, config
  );
  return response;
};

export const rideRequestPaymentMethod = async (token, rideRequestId, dataObj) => {
  

  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  let url = `${baseUrl}/ride-requests/${rideRequestId}/select-rider-create-trip/`;
 
  const response = await axios.post(
    url, dataObj, config
  );
  return response;
};



export const confirmOrder = async (token, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const response = await axios.post(
    `${baseUrl}/passenger/order/`,
    credentials,
    config
  );
  return response;
};

export const getTrip = async (token, tripId) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(
    `${baseUrl}/passenger/trip/${tripId}`,
    config
  );
  return response;
};

export const getRideRequestList = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(
    `${baseUrl}/passenger/ride-requests-status/`,
    config
  );
  return response;
};

export const paymentMethod = async (token, tripId, paymentData) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(
    `${baseUrl}/passenger/payment-method/${tripId}/`,
    paymentData,
    config
  );
  return response;
};

export const confirmPaymentStatus = async (token, ref) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/payment/${ref}/`, config);
  return response;
};

export const getPendingPayments = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/pending-payments/`, config);
  return response;
};

export const retryPayment = async (token, tripId, paymentReference) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(
    `${baseUrl}/passenger/payment-method/${tripId}/`,
    { payment_method: "Card" },
    config
  );
  return response;
};

export const cancelOrder = async (token, orderId) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.delete(
    `${baseUrl}/orders/cancel/${orderId}`,
    config
  );
  return response;
};

export const getPassengerRideStatus = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/passenger/orders/ride-status/`, config);
  return response;
};

export const confirmPickup = async (token, tripId) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(
    `${baseUrl}/passenger/yes_confirmed/${tripId}/`,
    config
  );
  return response;
};

export const confirmRideStatus = async (token, tripId, status) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const data = {
    passenger_order_status: status,
  };

  const response = await axios.put(
    `${baseUrl}/passenger/order-status/${tripId}/`,
    data,
    config
  );
  return response;
};



export const getRideTicket = (token, paymentRef) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = axios.get(
    `${baseUrl}/passenger/receipt/${paymentRef}/`,
    config
  );
  return response;
};

export const getTickets = (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = axios.get(`${baseUrl}/passenger/tickets/`, config);
  return response;
};

export const searchBusStops = (token, serach) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = axios.get(
    `${baseUrl}/search-bus-stops/?search=${serach}`,
    config
  );
  return response;
};
