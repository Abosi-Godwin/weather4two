import axios from "axios";
import { getApiURL } from "../utils/url";
const apiURL = getApiURL();

export const fetchWeather = async () => {
    try {
        const response = await fetch(apiURL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: `);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Fetch error:", error);
    }
};
 