import { ComponentRef, useCallback, useEffect, useRef, useState } from "react";
import {
	ActivityIndicator,
	NativeScrollEvent,
	NativeSyntheticEvent,
	ScrollView,
	StyleSheet,
	Text,
	useWindowDimensions,
	View,
} from "react-native";
import * as Location from "expo-location";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { BottomBar } from "./src/components/BottomBar";
import { CurrentlyTab } from "./src/components/CurrentlyTab";
import { TodayTab } from "./src/components/TodayTab";
import { TopBar } from "./src/components/TopBar";
import { WeeklyTab } from "./src/components/WeeklyTab";
import {
	fetchWeatherReport,
	resolveCoordinatesLocation,
	searchCities,
	WeatherServiceError,
} from "./src/services/openMeteoApi";
import { CityLocation, WEATHER_TABS, WeatherReport } from "./src/types/weather";

const NETWORK_ERROR_MSG = "The service connection is lost, please check your internet connection or try again later";
const GEO_ERROR_MSG = "Geolocation is not available, please enable it in your App settings";
const NOT_FOUND_ERROR_MSG = "Could not find any result for the supplied address or coordinates.";

export default function App() {
	const { width } = useWindowDimensions();
	const scrollRef = useRef<ComponentRef<typeof ScrollView> | null>(null);

	const [activeIndex, setActiveIndex] = useState<number>(0);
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

	const handleGeolocation = useCallback((): Promise<void> => {
		return runWeatherTask(async () => {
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
		void handleGeolocation();
	}, [handleGeolocation]);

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

	useEffect(() => {
		scrollRef.current?.scrollTo({
			x: activeIndex * width,
			y: 0,
			animated: false,
		});
	}, [width, activeIndex]);

	const handleSelectSuggestion = (city: CityLocation): void => {
		setSearchQuery(city.name);
		void runWeatherTask(() => fetchWeatherReport(city), NETWORK_ERROR_MSG);
	};

	const handleSearchSubmit = (): void => {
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
	};

	const handleSelectTab = (index: number): void => {
		setActiveIndex(index);
		scrollRef.current?.scrollTo({
			x: index * width,
			y: 0,
			animated: true,
		});
	};

	const handleMomentumScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>): void => {
		const pageWidth = event.nativeEvent.layoutMeasurement.width;
		if (pageWidth <= 0) {
			return;
		}
		const rawIndex = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
		setActiveIndex(Math.max(0, Math.min(WEATHER_TABS.length - 1, rawIndex)));
	};

	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.container} edges={["top"]}>
				<TopBar
					searchQuery={searchQuery}
					suggestions={suggestions}
					showSuggestions={suggestions.length > 0}
					onSearchChange={setSearchQuery}
					onSearchSubmit={() => {
						void handleSearchSubmit();
					}}
					onSelectSuggestion={handleSelectSuggestion}
					onGeolocationPress={() => {
						void handleGeolocation();
					}}
				/>

				<ScrollView
					ref={scrollRef}
					horizontal
					pagingEnabled
					showsHorizontalScrollIndicator={false}
					onMomentumScrollEnd={handleMomentumScrollEnd}
					style={styles.pager}
				>
					{WEATHER_TABS.map((tab) => (
						<View key={tab.label} style={[styles.page, { width }]}>
							{isLoading ? (
								<ActivityIndicator size="large" color="#ffffff" />
							) : errorMessage !== null ? (
								<Text style={styles.errorText}>{errorMessage}</Text>
							) : weatherReport !== null ? (
								tab.label === "Currently" ? (
									<CurrentlyTab report={weatherReport} />
								) : tab.label === "Today" ? (
									<TodayTab report={weatherReport} />
								) : (
									<WeeklyTab report={weatherReport} />
								)
							) : (
								<Text style={styles.placeholderText}>{tab.label}</Text>
							)}
						</View>
					))}
				</ScrollView>

				<BottomBar
					activeIndex={activeIndex}
					onSelectTab={handleSelectTab}
				/>
			</SafeAreaView>
		</SafeAreaProvider>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#263238",
	},
	pager: {
		flex: 1,
	},
	page: {
		flex: 1,
	},
	errorText: {
		textAlign: "center",
		color: "#ef5350",
		fontSize: 16,
		paddingHorizontal: 24,
	},
	placeholderText: {
		color: "#ffffff",
		fontSize: 24,
		textAlign: "center",
		marginTop: "auto",
		marginBottom: "auto",
	},
});
