import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { getWeatherDescription } from "../types/weather";
import { WeatherReport } from "../types/weather";

interface CurrentlyTabProps {
	report: WeatherReport;
}

export function CurrentlyTab({ report }: CurrentlyTabProps): React.JSX.Element {
	const { location, current } = report;

	return (
		<View style={styles.container}>
			<Text style={styles.cityText}>{location.name}</Text>
			{location.region.length > 0 && (
				<Text style={styles.subLocationText}>{location.region}</Text>
			)}
			{location.country.length > 0 && (
				<Text style={styles.subLocationText}>{location.country}</Text>
			)}
			<Text style={styles.tempText}>{`${current.temperature}°C`}</Text>
			<Text style={styles.conditionText}>
				{getWeatherDescription(current.weatherCode)}
			</Text>
			<Text style={styles.windText}>{`${current.windSpeed} km/h`}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		paddingHorizontal: 16,
		gap: 6,
	},
	cityText: {
		color: "#ffffff",
		fontSize: 24,
		fontWeight: "700",
		textAlign: "center",
	},
	subLocationText: {
		color: "#cfd8dc",
		fontSize: 18,
		textAlign: "center",
	},
	tempText: {
		color: "#ffffff",
		fontSize: 32,
		fontWeight: "600",
		marginTop: 8,
	},
	conditionText: {
		color: "#eceff1",
		fontSize: 18,
	},
	windText: {
		color: "#b0bec5",
		fontSize: 16,
	},
});
