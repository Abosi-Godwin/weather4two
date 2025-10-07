import { useMutation } from "@tanstack/react-query";
import { getWeatherApi } from "../api/getWeather";
export const useGetWeather = () => {
    const {
        mutate: getWeather,
        data: fetchedWeather,
        isError: gettingWeatherError,
        isPending: gettingWeather,
        isSuccess
    } = useMutation({
        mutationKey: ["weather"],
        mutationFn: getWeatherApi
    });

    return {
        getWeather,
        fetchedWeather,
        gettingWeatherError,
        gettingWeather,
        isSuccess
    };
};
