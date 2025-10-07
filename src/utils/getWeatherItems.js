import { weatherIcons } from "./weatherIcons";

export const getWeatherIcons = type =>
    weatherIcons.find(icon => icon?.name === type);
