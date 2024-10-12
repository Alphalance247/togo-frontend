export const getStates = async () => {
    const response = await axios.get(`https://api.paystack.co/bank`);
    return response;
  };