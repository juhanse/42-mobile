import {
	createContext,
	ReactNode,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";
import * as Location from "expo-location";
import {
	fetchWeatherReport,
	resolveCoordinatesLocation,
	searchCities,
	WeatherServiceError,
} from "../services/openMeteoApi";
import {
	CityLocation,
	WeatherReport,
	GEO_ERROR_MSG,
	NETWORK_ERROR_MSG,
	NOT_FOUND_ERROR_MSG
} from "../types/weather";

interface WeatherContextValue {
	searchQuery: string;
	setSearchQuery: (query: string) => void;
	suggestions: CityLocation[];
	weatherReport: WeatherReport | null;
	errorMessage: string | null;
	isLoading: boolean;
	selectSuggestion: (city: CityLocation) => void;
	submitSearch: () => void;
	requestGeolocation: () => void;
}

const WeatherContext = createContext<WeatherContextValue | undefined>(undefined);

interface WeatherProviderProps {
	children: ReactNode;
}

export function WeatherProvider({ children }: WeatherProviderProps): React.JSX.Element {
	const [searchQuery, setSearchQuery] = useState<string>("");
	const [suggestions, setSuggestions] = useState<CityLocation[]>([]);
	const [weatherReport, setWeatherReport] = useState<WeatherReport | null>(null);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(false);

	const runWeatherTask = useCallback(
		async (task: () => Promise<WeatherReport>, fallbackError: string): Promise<void> => {
			setSuggestions([]);
			setIsLoading(true);
			setErrorMessage(null);
			try {
				const report = await task();
				setWeatherReport(report);
			} catch (error) {
				setWeatherReport(null);
				setErrorMessage(
					error instanceof WeatherServiceError ? error.message : fallbackError
				);
			} finally {
				setIsLoading(false);
			}
		},
		[]
	);

	const requestGeolocation = useCallback((): void => {
		void runWeatherTask(async () => {
			const { status } = await Location.requestForegroundPermissionsAsync();
			if (status !== "granted") {
				throw new WeatherServiceError("not_found", GEO_ERROR_MSG);
			}
			const { coords } = await Location.getCurrentPositionAsync({});
			const location = await resolveCoordinatesLocation(
				coords.latitude,
				coords.longitude
			);
			return fetchWeatherReport(location);
		}, GEO_ERROR_MSG);
	}, [runWeatherTask]);

	useEffect(() => {
		requestGeolocation();
	}, [requestGeolocation]);

	useEffect(() => {
		const trimmed = searchQuery.trim();
		if (trimmed.length === 0) {
			setSuggestions([]);
			return;
		}

		let cancelled = false;
		const timer = setTimeout(() => {
			void (async () => {
				try {
					const matches = await searchCities(trimmed);
					if (!cancelled) {
						setSuggestions(matches);
					}
				} catch (error) {
					if (!cancelled) {
						setSuggestions([]);
						if (error instanceof WeatherServiceError && error.kind === "network") {
							setWeatherReport(null);
							setErrorMessage(error.message);
						}
					}
				}
			})();
		}, 300);

		return () => {
			cancelled = true;
			clearTimeout(timer);
		};
	}, [searchQuery]);

	const selectSuggestion = useCallback(
		(city: CityLocation): void => {
			setSearchQuery(city.name);
			void runWeatherTask(() => fetchWeatherReport(city), NETWORK_ERROR_MSG);
		},
		[runWeatherTask]
	);

	const submitSearch = useCallback((): void => {
		const trimmed = searchQuery.trim();
		if (trimmed.length === 0) {
			return;
		}
		void runWeatherTask(async () => {
			const [bestMatch] = await searchCities(trimmed);
			if (!bestMatch) {
				throw new WeatherServiceError("not_found", NOT_FOUND_ERROR_MSG);
			}
			return fetchWeatherReport(bestMatch);
		}, NETWORK_ERROR_MSG);
	}, [searchQuery, runWeatherTask]);

	return (
		<WeatherContext.Provider
			value={{
				searchQuery,
				setSearchQuery,
				suggestions,
				weatherReport,
				errorMessage,
				isLoading,
				selectSuggestion,
				submitSearch,
				requestGeolocation,
			}}
		>
			{children}
		</WeatherContext.Provider>
	);
}

export function useWeather(): WeatherContextValue {
	const context = useContext(WeatherContext);
	if (!context) {
		throw new Error("useWeather must be used within a WeatherProvider");
	}
	return context;
}
