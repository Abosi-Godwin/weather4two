import axios from "axios";
import { getApiURL } from "../utils/url";
const apiURL = getApiURL();
export const fetchWeather = async () => {
    try {
        const response = await axios.get(apiURL);
        return response?.data;
    } catch (e) {
        console.error(e);
    }

    return response;
};
