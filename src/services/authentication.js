import axios from 'axios' 

const devBaseUrl = 'https://togo-backend-development-app.azurewebsites.net/api/account';
const productionBaseUrl = 'https://togo-backend-production-app.azurewebsites.net/api/account';

let baseUrl;

if (import.meta.env.DEV || process.env.ENV === 'dev') {
    baseUrl = devBaseUrl
} else {
    baseUrl = productionBaseUrl 
}

export const passengerSignup = async credentials => {
  const response = await axios.post(`${baseUrl}/passenger/register/`, credentials)
  return response
}

export const riderSignup = async credentials => {
  const response = await axios.post(`${baseUrl}/rider/register/`, credentials)
  return response
}

export const sendOTP = async userId => {
  const response = await axios.get(`${baseUrl}/send_otp/?user_id=${userId}`)
  return response
}

export const verifyOTP = async credentials => {
  const response = await axios.post(`${baseUrl}/verifyotp/`, credentials)
  return response
}

export const signin = async credentials => {
  const response = await axios.post(`${baseUrl}/login/`, credentials)
  return response
}

export const forgetPassword = async credentials => {
  const response = await axios.post(`${baseUrl}/forget_password/`, credentials)
  return response
}

export const resetPassword = async (credentials, config) => {
  const response = await axios.post(`${baseUrl}/reset_password/`, credentials, config)
  return response
}

export const getUserDetails = async token => {
  const config = {
    headers: { Authorization: `Bearer ${token}`}
  }
  const response = await axios.get(`${baseUrl}/user`, config)
  return response
}

export const updateUserDetails = async (token, credentials) => {
  const config = {
    headers: { Authorization: `Bearer ${token}`}
  }
  const response = await axios.put(`${baseUrl}/user/`, credentials, config)
  return response
}