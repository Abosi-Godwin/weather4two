const weatherApiKey = import.meta.env.VITE_WEATHER_API;
export const getApiURL = (
    city = "Abuja",
    country = "NG"
) => `http://api.openweathermap.org/data/2.5/forecast?q=${city},
${country}&appid=${weatherApiKey}`;
