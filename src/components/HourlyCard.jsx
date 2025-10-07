import { useState, useCallback } from "react";
import { FaRobot } from "react-icons/fa";

import AiReport from "../components/aiReport";

import { getWeatherInfo } from "../utils/getWeatherInfos";
import { getWeatherIcons } from "../utils/getWeatherItems";
import { getAiPrompt } from "../utils/getAiPrompt";
import { formatDate } from "../utils/dateFormat";

import { useGetReport } from "../hooks/useGetReport";
import { useWeatherContext } from "../contexts/weatherContext";

const HourlyCard = ({ data: todayData }) => {
    const [openReport, setOpenReport] = useState(false);

    const { weatherDatas } = useWeatherContext();

    const { getReport, report, gettingReport } = useGetReport();
    const weatherInfos = getWeatherInfo(todayData);
    const weatherCelsius = weatherInfos[0];
    const otherWeatherInfos = weatherInfos.slice(1);
    const weatherIcons = getWeatherIcons(todayData?.weather[0]?.main);
    const date = formatDate(todayData.dt_txt);

    const openReportHandler = useCallback(() => {
        const prompt = getAiPrompt(weatherDatas, todayData);
        getReport(prompt);
        setOpenReport(prev => !prev);
    }, [openReport]);

    return (
        <div className="p-4 bg-bahama-blue-50 rounded-md">
            {openReport && (
                <AiReport
                    date={date}
                    report={report}
                    onHandleClose={openReportHandler}
                    loading={gettingReport}
                />
            )}
            <div className="flex items-center justify-between">
                <p className="text-sm font-bold">{date}</p>
                <div
                    className="p-2 bg-bahama-blue-500 text-white rounded-full"
                    onClick={openReportHandler}
                >
                    <FaRobot className="text-xl" />
                </div>
            </div>
            <div className="py-4 grid grid-cols-[1fr_3fr] gap-3">
                <div className="flex flex-col gap-1 items-center justify-center">
                    <weatherIcons.icon size={60} color={weatherIcons?.color} />

                    <h1 className="font-bold">
                        {weatherCelsius.value}
                        {weatherCelsius.unit}
                    </h1>
                    <p className="text-sm">{todayData.weather[0].main}</p>
                </div>
                <ul>
                    {otherWeatherInfos.map(info => (
                        <li key={info.id} className="text-sm">
                            <span className="pr-3">
                                <span
                                    className="p-1 rounded-full
                                bg-bahama-blue-100 mr-1"
                                >
                                    {info.icon}
                                </span>
                                {info.label}:
                            </span>
                            {info.value}
                            {info.unit}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
export default HourlyCard;
