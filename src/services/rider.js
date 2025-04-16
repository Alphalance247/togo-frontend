import axios from "axios";

const devBaseUrl = 'https://togo-backend-development-app.azurewebsites.net';
const productionBaseUrl = 'https://togo-backend-production-app.azurewebsites.net';

let baseUrl;

if (import.meta.env.DEV || process.env.ENV === 'dev') {
    baseUrl = devBaseUrl
} else {
    baseUrl = productionBaseUrl 
}

export const getVehicleDetails = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/api/rider/vehicle`, config);
  return response;
};

export const updateVehicleImage = async (token, formData) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.patch(`${baseUrl}/api/vehicle/update-car-pic/`, formData, config);
  return response;
};

export const updateOnlineStatus = async (token, status) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(
    `${baseUrl}/api/rider/online_status/?status=${status === "False" ? "true" : "false"}`,
    config
  );
  return response;
};

export const getRouteDetails = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/api/rider/route`, config);
  return response;
};

export const updateRouteDetails = async (token, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.put(`${baseUrl}/api/rider/route/`, credentials, config);
  return response;
};

export const getRiderOrders = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/api/rider/orders`, config);
  return response;
};

export const acceptOrder = async (token, orderId, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(
    `${baseUrl}/api/rider/orders-accept-decline/${orderId}/`, credentials,
    config
  );
  return response;
};

export const acceptOrDeclineRideRequest = async (token, rideRequestId, action) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(
    `${baseUrl}/api/ride-requests/${rideRequestId}/action/`, {action},
    config
  );
  return response;
};

export const rideRequestCounterOffer = async (token, rideRequestId, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(
    `${baseUrl}/api/ride-requests/${rideRequestId}/counter-offer/`, credentials,
    config
  );
  return response;
};

export const getAccountDetails = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/api/rider/account-details`, config);
  return response;
}

export const postAccountDetails = async (token, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(`${baseUrl}/api/rider/account-details/`, credentials, config);
  return response;
}

export const getRiderRides = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/api/rider/orders/accepted`, config);
  return response;
};

export const updateRideStatus = async (token, rideId, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
 
  const response = await axios.post(
    `${baseUrl}/api/rider/order-status/${rideId}/`, credentials,
    config, 
  );
  return response;
}

export const getLandmarks = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/api/rider-landmark/`, config);
  return response;
};

export const postLandmarks = async (token, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(`${baseUrl}/api/rider-landmark/`, credentials, config);
  return response;
}

export const getTripsDetails = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/api/rider/trip-details/`, config);
  return response;
};

export const getChatConnectedUsers = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/chat/conntected-users-list/`, config);
  return response;
};

