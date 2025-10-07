import HourlyCard from "./HourlyCard";

import { useWeatherContext } from "../contexts/weatherContext";

const HourlyForcast = () => {
    const { weatherDatas } = useWeatherContext();
    const hourlyDatas = weatherDatas?.list
        .slice(1, -1)
        .sort((a, b) => new Date(a.dt_txt - b.dt_txt));

    return (
        <div
            className="py-5 px-2.5
        bg-bahama-blue-100 rounded-md"
        >
            <h1 className="text-2xl font-bold mb-5">Forecast</h1>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {hourlyDatas?.map((data, index) => (
                    <HourlyCard key={index} data={data} />
                ))}
            </div>
        </div>
    );
};

export default HourlyForcast;
