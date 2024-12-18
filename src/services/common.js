import axios from "axios";

export const getStates = async () => {
    const response = await axios.get(`https://api.paystack.co/bank`);
    return response;
  };


  export const getLandmarkSuggestions = async (query) => {
    try {
      const response = await axios.get(`https://togoridecar.pythonanywhere.com/?search=${encodeURIComponent(query)}`);
      return response.data;
    } catch (error) {
      console.error(error);
      return [];
    }
  };