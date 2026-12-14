import React, { ComponentRef, useCallback, useEffect, useRef, useState } from "react";
import {
	ActivityIndicator,
	NativeScrollEvent,
	NativeSyntheticEvent,
	ScrollView,
	StatusBar,
	StyleSheet,
	Text,
	useWindowDimensions,
	View
} from "react-native";
import * as Location from "expo-location";
import { BottomBar } from "./src/components/BottomBar";
import { CurrentlyTab } from "./src/components/CurrentlyTab";
import { TodayTab } from "./src/components/TodayTab";
import { TopBar } from "./src/components/TopBar";
import { WeeklyTab } from "./src/components/WeeklyTab";
import { WEATHER_TABS } from "./src/types/weather";
import {
	fetchWeatherReport,
	resolveCoordinatesLocation,
	searchCities,
	WeatherServiceError,
} from "./src/services/openMeteoApi";
import { CityLocation, WeatherReport } from "./src/types/weather";

export default function App(): React.JSX.Element {
	const { width } = useWindowDimensions();
	const scrollRef = useRef<ComponentRef<typeof ScrollView> | null>(null);

	const [activeIndex, setActiveIndex] = useState<number>(0);
	const [searchQuery, setSearchQuery] = useState<string>("");
	const [suggestions, setSuggestions] = useState<CityLocation[]>([]);
	const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
	const [weatherReport, setWeatherReport] = useState<WeatherReport | null>(null);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(false);

	const loadWeatherForCity = useCallback(async (city: CityLocation): Promise<void> => {
		setIsLoading(true);
		setErrorMessage(null);
		setShowSuggestions(false);
		try {
			const report = await fetchWeatherReport(city);
			setWeatherReport(report);
		} catch (error) {
			setWeatherReport(null);
			if (error instanceof WeatherServiceError) {
				setErrorMessage(error.message);
			} else {
				setErrorMessage("The service connection is lost, please check your internet connection or try again later");
			}
		} finally {
			setIsLoading(false);
		}
	}, []);

	const handleGeolocation = useCallback(async (): Promise<void> => {
		setShowSuggestions(false);
		setIsLoading(true);
		setErrorMessage(null);

		try {
			const { status } = await Location.requestForegroundPermissionsAsync();
			if (status !== "granted") {
				setWeatherReport(null);
				setErrorMessage("Geolocation is not available, please enable it in your App settings");
				return;
			}

			const position = await Location.getCurrentPositionAsync({});
			const resolvedLocation = await resolveCoordinatesLocation(
				position.coords.latitude,
				position.coords.longitude
			);
			const report = await fetchWeatherReport(resolvedLocation);
			setWeatherReport(report);
		} catch (error) {
			setWeatherReport(null);
			if (error instanceof WeatherServiceError) {
				setErrorMessage(error.message);
			} else {
				setErrorMessage("Geolocation is not available, please enable it in your App settings");
			}
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		void handleGeolocation();
	}, [handleGeolocation]);

	useEffect(() => {
		const trimmed = searchQuery.trim();
		if (trimmed.length === 0) {
			setSuggestions([]);
			setShowSuggestions(false);
			return;
		}

		let cancelled = false;
		const timer = setTimeout(() => {
			void (async () => {
				try {
					const matches = await searchCities(trimmed);
					if (!cancelled) {
						setSuggestions(matches);
						setShowSuggestions(matches.length > 0);
					}
				} catch (error) {
					if (!cancelled) {
						setSuggestions([]);
						setShowSuggestions(false);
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

	const handleSearchChange = (text: string): void => {
		setSearchQuery(text);
	};

	const handleSelectSuggestion = (city: CityLocation): void => {
		setSearchQuery(city.name);
		setSuggestions([]);
		setShowSuggestions(false);
		void loadWeatherForCity(city);
	};

	const handleSearchSubmit = async (): Promise<void> => {
		const trimmed = searchQuery.trim();
		if (trimmed.length === 0) {
			return;
		}

		setShowSuggestions(false);
		setIsLoading(true);
		setErrorMessage(null);

		try {
			const matches = await searchCities(trimmed);
			const bestMatch = matches[0];
			if (!bestMatch) {
				setWeatherReport(null);
				setErrorMessage("Could not find any result for the supplied address or coordinates.");
				return;
			}
			const report = await fetchWeatherReport(bestMatch);
			setWeatherReport(report);
		} catch (error) {
			setWeatherReport(null);
			if (error instanceof WeatherServiceError) {
				setErrorMessage(error.message);
			} else {
				setErrorMessage("The service connection is lost, please check your internet connection or try again later");
			}
		} finally {
			setIsLoading(false);
		}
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
		const boundedIndex = Math.max(0, Math.min(WEATHER_TABS.length - 1, rawIndex));
		setActiveIndex(boundedIndex);
	};

	return (
		<View style={styles.container}>
			<StatusBar barStyle="light-content" />
			<TopBar
				searchQuery={searchQuery}
				suggestions={suggestions}
				showSuggestions={showSuggestions}
				onSearchChange={handleSearchChange}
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
		</View>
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
		flex: 1,
		textAlign: "center",
		textAlignVertical: "center",
		color: "#ef5350",
		fontSize: 16,
		paddingHorizontal: 24,
		marginTop: "auto",
		marginBottom: "auto",
	},
	placeholderText: {
		color: "#ffffff",
		fontSize: 24,
		textAlign: "center",
		marginTop: "auto",
		marginBottom: "auto",
	},
});
