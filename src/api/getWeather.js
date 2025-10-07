import axios from "axios";

export const getWeatherApi = async apiURL => {
    try {
        const response = await axios.get(apiURL);
        return response?.data;
    } catch (e) {
        console.error(e);
    }

    return response;
};
