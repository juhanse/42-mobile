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

export type WeatherIconName = ComponentProps<typeof Ionicons>["name"];

interface WeatherVisualInfo {
	label: string;
	icon: WeatherIconName;
}

const WEATHER_CODE_MAP: Readonly<Record<number, WeatherVisualInfo>> = {
	0: { label: "Clear sky", icon: "sunny" },
	1: { label: "Mainly clear", icon: "partly-sunny" },
	2: { label: "Partly cloudy", icon: "partly-sunny" },
	3: { label: "Overcast", icon: "cloudy" },
	45: { label: "Fog", icon: "cloud" },
	48: { label: "Depositing rime fog", icon: "cloud" },
	51: { label: "Light drizzle", icon: "rainy" },
	53: { label: "Moderate drizzle", icon: "rainy" },
	55: { label: "Dense drizzle", icon: "rainy" },
	56: { label: "Light freezing drizzle", icon: "rainy" },
	57: { label: "Dense freezing drizzle", icon: "rainy" },
	61: { label: "Slight rain", icon: "rainy" },
	63: { label: "Moderate rain", icon: "rainy" },
	65: { label: "Heavy rain", icon: "rainy" },
	66: { label: "Light freezing rain", icon: "rainy" },
	67: { label: "Heavy freezing rain", icon: "rainy" },
	71: { label: "Slight snow fall", icon: "snow" },
	73: { label: "Moderate snow fall", icon: "snow" },
	75: { label: "Heavy snow fall", icon: "snow" },
	77: { label: "Snow grains", icon: "snow" },
	80: { label: "Slight rain showers", icon: "rainy" },
	81: { label: "Moderate rain showers", icon: "rainy" },
	82: { label: "Violent rain showers", icon: "thunderstorm" },
	85: { label: "Slight snow showers", icon: "snow" },
	86: { label: "Heavy snow showers", icon: "snow" },
	95: { label: "Thunderstorm", icon: "thunderstorm" },
	96: { label: "Thunderstorm with slight hail", icon: "thunderstorm" },
	99: { label: "Thunderstorm with heavy hail", icon: "thunderstorm" },
};

export function getWeatherDescription(code: number): string {
	return WEATHER_CODE_MAP[code]?.label ?? "Unknown";
}

export function getWeatherIcon(code: number): WeatherIconName {
	return WEATHER_CODE_MAP[code]?.icon ?? "cloudy";
}