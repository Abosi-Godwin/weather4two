import { createContext, useState, useEffect, useContext } from "react";

import { useGetWeather } from "../hooks/useGetWeather";
import { useWeather } from "../hooks/useWeather";

const WeatherContext = createContext({});

const WeatherProvider = ({ children }) => {
    const { getWeather, fetchedWeather, gettingWeatherError, gettingWeather } =
        useGetWeather();

    const { weatherData, weatherError, weatherIsPending, weatherIsSuccess } =
        useWeather();

    const weatherDatas = fetchedWeather || weatherData;
    //console.log(fetchedWeather, weatherData);
    return (
        <WeatherContext.Provider
            value={{
                getWeather,
                gettingWeatherError,
                gettingWeather,
                weatherDatas,
                weatherError,
                weatherIsPending,
                weatherIsSuccess
            }}
        >
            <div className="bg-bahama-blue-50">{children}</div>
        </WeatherContext.Provider>
    );
};

function useWeatherContext() {
    return useContext(WeatherContext);
}

export { WeatherProvider, useWeatherContext };
