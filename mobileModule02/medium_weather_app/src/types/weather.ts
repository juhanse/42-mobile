import { ComponentProps } from "react";
import { Ionicons } from "@react-native-vector-icons/ionicons";

export const NETWORK_ERROR_MSG = "The service connection is lost, please check your internet connection or try again later";
export const GEO_ERROR_MSG = "Geolocation is not available, please enable it in your App settings";
export const NOT_FOUND_ERROR_MSG = "Could not find any result for the supplied address or coordinates.";

export type TabLabel = "Currently" | "Today" | "Weekly";

export type TabIconName = ComponentProps<typeof Ionicons>["name"];

export interface WeatherTab {
	label: TabLabel;
	icon: TabIconName;
}

export interface CityLocation {
	name: string;
	region: string;
	country: string;
	latitude: number;
	longitude: number;
}

export interface CurrentWeatherData {
	temperature: number;
	windSpeed: number;
	weatherCode: number;
}

export interface HourlyWeatherItem {
	time: string;
	temperature: number;
	windSpeed: number;
	weatherCode: number;
}

export interface DailyWeatherItem {
	date: string;
	minTemp: number;
	maxTemp: number;
	weatherCode: number;
}

export interface WeatherReport {
	location: CityLocation;
	current: CurrentWeatherData;
	today: HourlyWeatherItem[];
	weekly: DailyWeatherItem[];
}

export const WEATHER_TABS: readonly WeatherTab[] = [
	{ label: "Currently", icon: "sunny-outline" },
	{ label: "Today", icon: "today-outline" },
	{ label: "Weekly", icon: "calendar-outline" },
];

const WEATHER_CODE_LABELS: Readonly<Record<number, string>> = {
	0: "Clear sky",
	1: "Mainly clear",
	2: "Partly cloudy",
	3: "Overcast",
	45: "Fog",
	48: "Depositing rime fog",
	51: "Light drizzle",
	53: "Moderate drizzle",
	55: "Dense drizzle",
	56: "Light freezing drizzle",
	57: "Dense freezing drizzle",
	61: "Slight rain",
	63: "Moderate rain",
	65: "Heavy rain",
	66: "Light freezing rain",
	67: "Heavy freezing rain",
	71: "Slight snow fall",
	73: "Moderate snow fall",
	75: "Heavy snow fall",
	77: "Snow grains",
	80: "Slight rain showers",
	81: "Moderate rain showers",
	82: "Violent rain showers",
	85: "Slight snow showers",
	86: "Heavy snow showers",
	95: "Thunderstorm",
	96: "Thunderstorm with slight hail",
	99: "Thunderstorm with heavy hail",
};

export function getWeatherDescription(code: number): string {
	return WEATHER_CODE_LABELS[code] ?? "Unknown";
}
