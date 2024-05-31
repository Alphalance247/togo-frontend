import axios from "axios";
const baseUrl = "https://togo-backend-2e254d713f2f.herokuapp.com/api/rider";

export const getVehicleDetails = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/vehicle`, config);
  return response;
};

export const updateOnlineStatus = async (token, status) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(
    `${baseUrl}/online_status/?status=${status === "False" ? "true" : "false"}`,
    config
  );
  return response;
};

export const getRouteDetails = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/route`, config);
  return response;
};

export const updateRouteDetails = async (token, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.put(`${baseUrl}/route/`, credentials, config);
  return response;
};

export const getRiderOrders = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/orders`, config);
  return response;
};

export const acceptOrder = async (token, orderId, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(
    `${baseUrl}/orders-accept-decline/${orderId}/`, credentials,
    config
  );
  return response;
};

export const getAccountDetails = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/account-details`, config);
  return response;
}

export const postAccountDetails = async (token, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(`${baseUrl}/account-details/`, credentials, config);
  return response;
}

export const getRiderRides = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/orders/accepted`, config);
  return response;
};

export const updateRideStatus = async (token, rideId, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
 
  const response = await axios.post(
    `${baseUrl}/order-status/${rideId}/`, credentials,
    config, 
  );
  return response;
}

export const getLandmarks = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`https://togo-backend-2e254d713f2f.herokuapp.com/api/rider-landmark/`, config);
  return response;
};

export const postLandmarks = async (token, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(`https://togo-backend-2e254d713f2f.herokuapp.com/api/rider-landmark/`, credentials, config);
  return response;
}

export const getTripsDetails = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`${baseUrl}/trip-details/`, config);
  return response;
};

export const getChatConnectedUsers = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.get(`https://togo-backend-2e254d713f2f.herokuapp.com/chat/conntected-users-list/`, config);
  return response;
};

