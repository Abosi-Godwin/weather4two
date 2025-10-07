export const getWindDirection = deg => {
    const windDirections = [
        { min: 0.0, max: 22.5, label: "N" },
        { min: 22.5, max: 45.0, label: "NNE" },
        { min: 45.0, max: 67.5, label: "NE" },
        { min: 67.5, max: 90.0, label: "ENE" },
        { min: 90.0, max: 112.5, label: "E" },
        { min: 112.5, max: 135.0, label: "ESE" },
        { min: 135.0, max: 157.5, label: "SE" },
        { min: 157.5, max: 180.0, label: "SSE" },
        { min: 180.0, max: 202.5, label: "S" },
        { min: 202.5, max: 225.0, label: "SSW" },
        { min: 225.0, max: 247.5, label: "SW" },
        { min: 247.5, max: 270.0, label: "WSW" },
        { min: 270.0, max: 292.5, label: "W" },
        { min: 292.5, max: 315.0, label: "WNW" },
        { min: 315.0, max: 337.5, label: "NW" },
        { min: 337.5, max: 360.0, label: "NNW" }
    ];

    return windDirections.find(
        direction => deg >= direction.min && deg <= direction.max
    )?.label;
};
