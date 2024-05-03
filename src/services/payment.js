import axios from "axios";

export const getBanks = async () => {
  const response = await axios.get(`https://api.paystack.co/bank`);
  return response;
};