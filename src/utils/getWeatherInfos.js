export const getWeatherInfo = data => {
    return [
        {
            id: 1,
            label: "Temperature",
            key: "main.temp",
            extra: "main.feels_like",
            unit: "°C",
            icon: "🌡️",
            description: "Current temperature and feels-like",
            value: Math.round(data?.main?.temp - 273.15)
        },
        {
            id: 2,
            label: "Humidity",
            key: "main.humidity",
            unit: "%",
            icon: "💧",
            description: "Percentage of air moisture",
            value: data?.main?.humidity
        },
        {
            id: 3,
            label: "Wind",
            key: "wind.speed",
            extra: "wind.deg",
            unit: "km/h",
            icon: "💨",
            description: "Wind speed and direction",
            value: data?.wind?.speed
        },
        {
            id: 4,
            label: "Visibility",
            key: "visibility",
            unit: "km",
            icon: "👀",
            description: "Distance you can clearly see",
            value: data?.visibility
        },
        {
            id: 5,
            label: "Cloud Cover",
            key: "clouds.all",
            unit: "%",
            icon: "☁️",
            description: "Percentage of sky covered by clouds",
            value: data?.clouds?.all
        },
        {
            id: 6,
            label: "Pressure",
            key: "main.pressure",
            unit: "hPa",
            icon: "🧭",
            description: "Atmospheric pressure at sea level",
            value: data?.main?.pressure
        },
        {
            id: 7,
            label: "Chance of Rain",
            key: "pop",
            unit: "%",
            icon: "☔",
            description: "Probability of precipitation",
            value: data?.pop
        }
    ];
};
