import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";
import { useWeatherContext } from "../contexts/weatherContext";

import { getApiURL } from "../utils/url";

const SearchBar = () => {
    const [searchedCity, setSearchedCity] = useState("");

    const { getWeather, fetchedWeather, weatherData } = useWeatherContext();

    const handleSearch = () => {
        if (searchedCity.length === 0 || searchedCity === "") {
            toast.warning("Type the city's name!!!");
            return;
        }

        const apiUrl = getApiURL(searchedCity.toLowerCase());
        getWeather(apiUrl);
        setSearchedCity("");
    };

    return (
        <div className="relative flex items-center justify-center">
            <input
                value={searchedCity}
                onChange={input => {
                    setSearchedCity(input.target.value);
                }}
                type="search"
                className="outline-0 border-0 rounded-md p-2 text-gray-700 
            font-bold w-full md:w-full"
                placeholder="Search for a city..."
            />
            <div
                className="absolute right-0  p-2 bg-bahama-blue-500
            text-white rounded-bl-md rounded-tl-md"
                onClick={handleSearch}
            >
                <FaSearch />
            </div>
        </div>
    );
};
export default SearchBar;
