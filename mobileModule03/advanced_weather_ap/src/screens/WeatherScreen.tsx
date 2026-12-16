import { ComponentRef, useEffect, useRef, useState } from "react";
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
import { SafeAreaView } from "react-native-safe-area-context";
import { Background } from "../components/Background";
import { BottomBar } from "../components/BottomBar";
import { CurrentlyTab } from "../components/CurrentlyTab";
import { TodayTab } from "../components/TodayTab";
import { TopBar } from "../components/TopBar";
import { WeeklyTab } from "../components/WeeklyTab";
import { useWeather } from "../context/WeatherContext";
import { TabLabel, WEATHER_TABS } from "../types/weather";

export function WeatherScreen() {
	const { width } = useWindowDimensions();
	const scrollRef = useRef<ComponentRef<typeof ScrollView> | null>(null);
	const [activeIndex, setActiveIndex] = useState<number>(0);

	const {
		searchQuery,
		setSearchQuery,
		suggestions,
		weatherReport,
		errorMessage,
		isLoading,
		selectSuggestion,
		submitSearch,
		requestGeolocation,
	} = useWeather();

	useEffect(() => {
		scrollRef.current?.scrollTo({
			x: activeIndex * width,
			y: 0,
			animated: false,
		});
	}, [width, activeIndex]);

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

	const renderTabContent = (tabLabel: TabLabel) => {
		if (isLoading) {
			return (
				<View style={styles.centered}>
					<ActivityIndicator size="large" color="#ffffff" />
				</View>
			);
		}
		if (errorMessage !== null) {
			return (
				<View style={styles.centered}>
					<Text style={styles.errorText}>{errorMessage}</Text>
				</View>
			);
		}
		if (weatherReport === null) {
			return (
				<View style={styles.centered}>
					<Text style={styles.placeholderText}>{tabLabel}</Text>
				</View>
			);
		}
		if (tabLabel === "Currently") {
			return <CurrentlyTab report={weatherReport} />;
		}
		if (tabLabel === "Today") {
			return <TodayTab report={weatherReport} />;
		}
		return <WeeklyTab report={weatherReport} />;
	};

	return (
		<SafeAreaView style={styles.container} edges={["top"]}>
			<Background />
			<TopBar
				searchQuery={searchQuery}
				suggestions={suggestions}
				showSuggestions={suggestions.length > 0}
				onSearchChange={setSearchQuery}
				onSearchSubmit={submitSearch}
				onSelectSuggestion={selectSuggestion}
				onGeolocationPress={requestGeolocation}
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
						{renderTabContent(tab.label)}
					</View>
				))}
			</ScrollView>

			<BottomBar
				activeIndex={activeIndex}
				onSelectTab={handleSelectTab}
			/>
		</SafeAreaView>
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
	centered: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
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
	},
});
