import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { getWeatherDescription } from "../types/weather";
import { HourlyWeatherItem, WeatherReport } from "../types/weather";

interface TodayTabProps {
	report: WeatherReport;
}

export function TodayTab({ report }: TodayTabProps): React.JSX.Element {
	const { location, today } = report;

	const renderItem = ({ item }: { item: HourlyWeatherItem }): React.JSX.Element => (
		<View style={styles.row}>
			<Text style={styles.cellTime}>{item.time}</Text>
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
		paddingVertical: 7,
		borderBottomWidth: StyleSheet.hairlineWidth,
		borderBottomColor: "#37474f",
		gap: 8,
	},
	cellTime: {
		width: 52,
		color: "#ffffff",
		fontSize: 14,
	},
	cellTemp: {
		width: 64,
		color: "#eceff1",
		fontSize: 14,
		fontWeight: "600",
	},
	cellDesc: {
		flex: 1,
		color: "#cfd8dc",
		fontSize: 14,
	},
	cellWind: {
		width: 78,
		color: "#b0bec5",
		fontSize: 14,
		textAlign: "right",
	},
});
