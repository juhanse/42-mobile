import { FlatList, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { DailyWeatherItem, WeatherReport, getWeatherDescription, getWeatherIcon } from "../types/weather";
import { LocationHeader } from "./LocationHeader";
import { WeeklyTemperatureChart } from "./WeeklyTemperatureChart";

interface WeeklyTabProps {
	report: WeatherReport;
}

function formatDayName(dateStr: string): string {
	const parsed = new Date(`${dateStr}T00:00:00`);
	if (Number.isNaN(parsed.getTime())) {
		return dateStr;
	}
	return parsed.toLocaleDateString("en-US", { weekday: "long" });
}

export function WeeklyTab({ report }: WeeklyTabProps) {
	const { location, weekly } = report;

	const renderItem = ({ item }: { item: DailyWeatherItem }) => (
		<View style={styles.row}>
			<Text style={styles.cellDay} numberOfLines={1}>
				{formatDayName(item.date)}
			</Text>
			<Ionicons
				name={getWeatherIcon(item.weatherCode)}
				size={20}
				color="#ffca28"
			/>
			<Text style={styles.cellMin}>{`${item.minTemp}°C`}</Text>
			<Text style={styles.cellMax}>{`${item.maxTemp}°C`}</Text>
			<Text style={styles.cellDesc} numberOfLines={1}>
				{getWeatherDescription(item.weatherCode)}
			</Text>
		</View>
	);

	return (
		<FlatList
			data={weekly}
			keyExtractor={(item) => item.date}
			renderItem={renderItem}
			contentContainerStyle={styles.listContent}
			ListHeaderComponent={
				<View>
					<LocationHeader location={location} />
					<WeeklyTemperatureChart weekly={weekly} />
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
		paddingVertical: 11,
		marginBottom: 8,
		gap: 8,
	},
	cellDay: {
		width: 86,
		color: "#ffffff",
		fontSize: 13,
		fontWeight: "600",
	},
	cellMin: {
		width: 52,
		color: "#4fc3f7",
		fontSize: 13,
		fontWeight: "700",
	},
	cellMax: {
		width: 52,
		color: "#ff7043",
		fontSize: 13,
		fontWeight: "700",
	},
	cellDesc: {
		flex: 1,
		color: "#eceff1",
		fontSize: 13,
	},
});
