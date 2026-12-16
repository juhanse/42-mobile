import { FlatList, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { HourlyWeatherItem, WeatherReport, getWeatherDescription, getWeatherIcon } from "../types/weather";
import { DailyTemperatureChart } from "./DailyTemperatureChart";
import { LocationHeader } from "./LocationHeader";

interface TodayTabProps {
	report: WeatherReport;
}

export function TodayTab({ report }: TodayTabProps) {
	const { location, today } = report;

	const renderItem = ({ item }: { item: HourlyWeatherItem }) => (
		<View style={styles.row}>
			<Text style={styles.cellTime}>{item.time}</Text>
			<Ionicons
				name={getWeatherIcon(item.weatherCode)}
				size={20}
				color="#ffca28"
			/>
			<Text style={styles.cellTemp}>{`${item.temperature}°C`}</Text>
			<Text style={styles.cellDesc} numberOfLines={1}>
				{getWeatherDescription(item.weatherCode)}
			</Text>
			<Text style={styles.cellWind}>{`${item.windSpeed} km/h`}</Text>
		</View>
	);

	return (
		<FlatList
			data={today}
			keyExtractor={(item) => item.time}
			renderItem={renderItem}
			contentContainerStyle={styles.listContent}
			ListHeaderComponent={
				<View>
					<LocationHeader location={location} />
					<DailyTemperatureChart hourly={today} />
				</View>
			}
		/>
	);
}

const styles = StyleSheet.create({
	listContent: {
		paddingHorizontal: 14,
		paddingVertical: 16,
	},
	row: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "rgba(38, 50, 56, 0.65)",
		borderRadius: 10,
		paddingHorizontal: 12,
		paddingVertical: 10,
		marginBottom: 8,
		gap: 8,
	},
	cellTime: {
		width: 46,
		color: "#ffffff",
		fontSize: 13,
		fontWeight: "600",
	},
	cellTemp: {
		width: 58,
		color: "#ffca28",
		fontSize: 14,
		fontWeight: "700",
	},
	cellDesc: {
		flex: 1,
		color: "#eceff1",
		fontSize: 13,
	},
	cellWind: {
		width: 72,
		color: "#b0bec5",
		fontSize: 12,
		textAlign: "right",
	},
});
