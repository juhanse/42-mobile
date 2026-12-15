import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { getWeatherDescription } from "../types/weather";
import { DailyWeatherItem, WeatherReport } from "../types/weather";

interface WeeklyTabProps {
	report: WeatherReport;
}

export function WeeklyTab({ report }: WeeklyTabProps): React.JSX.Element {
	const { location, weekly } = report;

	const renderItem = ({ item }: { item: DailyWeatherItem }): React.JSX.Element => (
		<View style={styles.row}>
			<Text style={styles.cellDate}>{item.date}</Text>
			<Text style={styles.cellTemp}>{`${item.minTemp}°C`}</Text>
			<Text style={styles.cellTemp}>{`${item.maxTemp}°C`}</Text>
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
				<View style={styles.header}>
					<Text style={styles.cityText}>{location.name}</Text>
					{location.region.length > 0 && (
						<Text style={styles.subLocationText}>{location.region}</Text>
					)}
					{location.country.length > 0 && (
						<Text style={styles.subLocationText}>{location.country}</Text>
					)}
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
	header: {
		alignItems: "center",
		marginBottom: 14,
		gap: 2,
	},
	cityText: {
		color: "#ffffff",
		fontSize: 22,
		fontWeight: "700",
		textAlign: "center",
	},
	subLocationText: {
		color: "#cfd8dc",
		fontSize: 16,
		textAlign: "center",
	},
	row: {
		flexDirection: "row",
		alignItems: "center",
		paddingVertical: 8,
		borderBottomWidth: StyleSheet.hairlineWidth,
		borderBottomColor: "#37474f",
		gap: 8,
	},
	cellDate: {
		width: 92,
		color: "#ffffff",
		fontSize: 14,
	},
	cellTemp: {
		width: 58,
		color: "#eceff1",
		fontSize: 14,
		fontWeight: "600",
	},
	cellDesc: {
		flex: 1,
		color: "#cfd8dc",
		fontSize: 14,
	},
});
