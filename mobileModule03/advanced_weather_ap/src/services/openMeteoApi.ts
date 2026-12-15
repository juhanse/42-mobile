import * as Location from "expo-location";
import {
	CityLocation,
	DailyWeatherItem,
	HourlyWeatherItem,
	WeatherReport,
} from "../types/weather";

interface GeocodingResultDto {
	name?: string;
	admin1?: string;
	country?: string;
	latitude?: number;
	longitude?: number;
}

interface GeocodingResponseDto {
	results?: GeocodingResultDto[];
}

interface ForecastResponseDto {
	current?: {
		temperature_2m?: number;
		wind_speed_10m?: number;
		weather_code?: number;
	};
	hourly?: {
		time?: string[];
		temperature_2m?: number[];
		wind_speed_10m?: number[];
		weather_code?: number[];
	};
	daily?: {
		time?: string[];
		temperature_2m_min?: number[];
		temperature_2m_max?: number[];
		weather_code?: number[];
	};
}

export class WeatherServiceError extends Error {
	public readonly kind: "not_found" | "network";

	constructor(kind: "not_found" | "network", message: string) {
		super(message);
		this.kind = kind;
	}
}

export async function searchCities(query: string): Promise<CityLocation[]> {
	const trimmed = query.trim();
	if (trimmed.length === 0) {
		return [];
	}

	const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=6&language=en&format=json`;

	let response: Response;
	try {
		response = await fetch(url);
	} catch {
		throw new WeatherServiceError(
			"network",
			"The service connection is lost, please check your internet connection or try again later"
		);
	}

	if (!response.ok) {
		throw new WeatherServiceError(
			"network",
			"The service connection is lost, please check your internet connection or try again later"
		);
	}

	const data = (await response.json()) as GeocodingResponseDto;
	const results = data.results?.slice(0, 5) ?? [];

	return results
		.filter((item): item is Required<Pick<GeocodingResultDto, "name" | "latitude" | "longitude">> & GeocodingResultDto =>
			typeof item.name === "string" &&
			typeof item.latitude === "number" &&
			typeof item.longitude === "number"
		)
		.map((item) => ({
			name: item.name,
			region: item.admin1 ?? "",
			country: item.country ?? "",
			latitude: item.latitude,
			longitude: item.longitude,
		}));
}

export async function resolveCoordinatesLocation(latitude: number, longitude: number): Promise<CityLocation> {
	try {
		const places = await Location.reverseGeocodeAsync({ latitude, longitude });
		const first = places[0];
		if (first) {
			return {
				name:
					first.city ??
					first.subregion ??
					first.district ??
					`${latitude.toFixed(4)} ${longitude.toFixed(4)}`,
				region: first.region ?? "",
				country: first.country ?? "",
				latitude,
				longitude,
			};
		}
	} catch {
		return {
			name: `${latitude.toFixed(4)} ${longitude.toFixed(4)}`,
			region: "",
			country: "",
			latitude,
			longitude,
		};
	}

	return {
		name: `${latitude.toFixed(4)} ${longitude.toFixed(4)}`,
		region: "",
		country: "",
		latitude,
		longitude,
	};
}

export async function fetchWeatherReport(location: CityLocation): Promise<WeatherReport> {
	const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`;

	let response: Response;
	try {
		response = await fetch(url);
	} catch {
		throw new WeatherServiceError(
			"network",
			"The service connection is lost, please check your internet connection or try again later"
		);
	}

	if (!response.ok) {
		throw new WeatherServiceError(
			"network",
			"The service connection is lost, please check your internet connection or try again later"
		);
	}

	const data = (await response.json()) as ForecastResponseDto;

	if (!data.current || !data.hourly || !data.daily) {
		throw new WeatherServiceError(
			"not_found",
			"Could not find any result for the supplied address or coordinates."
		);
	}

	const hourlyTimes = data.hourly.time ?? [];
	const hourlyTemps = data.hourly.temperature_2m ?? [];
	const hourlyWinds = data.hourly.wind_speed_10m ?? [];
	const hourlyCodes = data.hourly.weather_code ?? [];

	const today: HourlyWeatherItem[] = [];
	const maxHours = Math.min(24, hourlyTimes.length);
	for (let i = 0; i < maxHours; i += 1) {
		const rawTime = hourlyTimes[i] ?? "";
		const formattedHour = rawTime.includes("T") ? rawTime.split("T")[1] : rawTime;
		today.push({
			time: formattedHour,
			temperature: hourlyTemps[i] ?? 0,
			windSpeed: hourlyWinds[i] ?? 0,
			weatherCode: hourlyCodes[i] ?? 0,
		});
	}

	const dailyTimes = data.daily.time ?? [];
	const dailyMins = data.daily.temperature_2m_min ?? [];
	const dailyMaxs = data.daily.temperature_2m_max ?? [];
	const dailyCodes = data.daily.weather_code ?? [];

	const weekly: DailyWeatherItem[] = [];
	for (let i = 0; i < dailyTimes.length; i += 1) {
		weekly.push({
			date: dailyTimes[i] ?? "",
			minTemp: dailyMins[i] ?? 0,
			maxTemp: dailyMaxs[i] ?? 0,
			weatherCode: dailyCodes[i] ?? 0,
		});
	}

	return {
		location,
		current: {
			temperature: data.current.temperature_2m ?? 0,
			windSpeed: data.current.wind_speed_10m ?? 0,
			weatherCode: data.current.weather_code ?? 0,
		},
		today,
		weekly,
	};
}
