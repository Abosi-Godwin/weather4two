import WeatherCard from "./WeatherCard";
import HourlyForcast from "./HourlyForcast";

import Loader from "./Loader";
import { useLoader } from "../hooks/useLoader";
const WeatherInfo = () => {
    const { isLoading } = useLoader();
    return isLoading ? (
        <Loader />
    ) : (
        <div className="p-3 flex flex-col gap-4">
            <WeatherCard />
            <HourlyForcast />
        </div>
    );
};
export default WeatherInfo;
