import { useQuery } from "@tanstack/react-query";
import { fetchWeather } from "../api/fetchWeather";
export const useWeather = () => {
    const {
        data: weatherData,
        isError: weatherError,
        isPending: weatherIsPending,
        isSuccess: weatherIsSuccess
    } = useQuery({
        queryKey: ["weather"],
        queryFn: fetchWeather,
        enabled: true
    });

    return { weatherData, weatherError, weatherIsPending, weatherIsSuccess };
};
