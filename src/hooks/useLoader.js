import { useWeatherContext } from "../contexts/weatherContext";

export const useLoader = () => {
    const { gettingWeather, weatherIsPending } = useWeatherContext();

    const isLoading = weatherIsPending || gettingWeather;

    return { isLoading };
};
