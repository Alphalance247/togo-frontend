import axios from 'axios' 


const devBaseUrl = 'https://togo-backend-development-app.azurewebsites.net/api';
const productionBaseUrl = 'https://togo-backend-production-app.azurewebsites.net/api';

let baseUrl;

if (import.meta.env.DEV || process.env.ENV === 'dev') {
    baseUrl = devBaseUrl
} else {
    baseUrl = productionBaseUrl
}

export const passengerSignup = async credentials => {
  const response = await axios.post(`${baseUrl}/account/passenger/register/`, credentials)
  return response
}

export const riderSignup = async credentials => {
  const response = await axios.post(`${baseUrl}/account/rider/register/`, credentials)
  return response
}

export const sendOTP = async userId => {
  const response = await axios.get(`${baseUrl}/account/send_otp/?user_id=${userId}`)
  return response
}

export const verifyOTP = async credentials => {
  const response = await axios.post(`${baseUrl}/account/verifyotp/`, credentials)
  return response
}

export const signin = async credentials => {
  const response = await axios.post(`${baseUrl}/account/login/`, credentials)
  return response
}

export const forgetPassword = async credentials => {
  const response = await axios.post(`${baseUrl}/account/forget_password/`, credentials)
  return response
}

export const resetPassword = async (credentials, config) => {
  const response = await axios.post(`${baseUrl}/account/reset_password/`, credentials, config)
  return response
}

export const getUserDetails = async token => {
  const config = {
    headers: { Authorization: `Bearer ${token}`}
  }
  const response = await axios.get(`${baseUrl}/account/user`, config)
  return response
}

export const updateUserDetails = async (token, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}`}
  }
  const response = await axios.put(`${baseUrl}/account/user/`, credentials, config)
  return response
}

export const validateReferralCode = async credentials => {
  const response = await axios.post(`${baseUrl}/validate-referral-code/`, credentials)
  return response
}

export const deleteAccount = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const data = {
    reason_for_deletion: ''
  }
  const response = await axios.post(`${baseUrl}/account/user/request-account-delete/`, data, config)
  return response
}