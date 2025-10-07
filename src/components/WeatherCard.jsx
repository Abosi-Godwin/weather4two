import { useState, useEffect } from "react";

import { useWeatherContext } from "../contexts/weatherContext";
import { getWeatherIcons } from "../utils/getWeatherItems";
import { getWeatherInfo } from "../utils/getWeatherInfos";
import { formatDate } from "../utils/dateFormat";
const WeatherCard = () => {
    const { weatherDatas } = useWeatherContext();

    const locationInfo = weatherDatas?.city;
    const todayWeatherInfo = weatherDatas?.list?.at(0);
    const weatherInfos = getWeatherInfo(todayWeatherInfo);
    const weatherCelcius = weatherInfos[0];
    const otherWeatherInfos = weatherInfos.slice(1);
    const weatherIcons = getWeatherIcons(todayWeatherInfo?.weather[0]?.main);

    return (
        <div className="bg-bahama-blue-100 rounded-md">
            <div className="flex items-center justify-center flex-col gap-1 pt-4">
                <div className="flex gap-1">
                    <h1 className="font-bold">{locationInfo?.name},</h1>
                    <h1>{locationInfo?.country}.</h1>
                </div>
                <h1>{formatDate(todayWeatherInfo?.dt_txt)}</h1>
            </div>

            <div className="flex items-center justify-center flex-col">
                <weatherIcons.icon size={170} color={weatherIcons?.color} />
                <h1 className="text-5xl font-extrabold">
                    {weatherCelcius.value}
                    {weatherCelcius.unit}
                </h1>
                <span className="uppercase font-bold pt-1.5">
                    {todayWeatherInfo?.weather[0]?.description}
                </span>
            </div>

            <div className="grid grid-cols-3 gap-2 px-3 py-5">
                {otherWeatherInfos.map((data, ind) => (
                    <div
                        key={ind}
                        className="flex items-center justify-center flex-col text-white
                        bg-bahama-blue-600 gap-3 ring-1 p-2 ring-bahama-blue-200 rounded-md"
                    >
                        <p
                            className="text-xl font-bold p-1.5 rounded-full
                        bg-bahama-blue-500"
                        >
                            {data.icon}
                        </p>
                        <div
                            className="flex flex-col items-center
                        justify-center gap-2"
                        >
                            <p className="text-lg font-bold">
                                {data.value}
                                {data.unit}
                            </p>
                            <p className="text-xs uppercase text-center">
                                {data.label}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeatherCard;
