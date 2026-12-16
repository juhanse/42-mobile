import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { WeatherReport, getWeatherDescription, getWeatherIcon } from "../types/weather";
import { LocationHeader } from "./LocationHeader";

interface CurrentlyTabProps {
	report: WeatherReport;
}

export function CurrentlyTab({ report }: CurrentlyTabProps) {
	const { location, current } = report;

	return (
		<View style={styles.container}>
			<LocationHeader location={location} />

			<View style={styles.card}>
				<Ionicons
					name={getWeatherIcon(current.weatherCode)}
					size={76}
					color="#ffca28"
				/>
				<Text style={styles.tempText}>{`${current.temperature}°C`}</Text>
				<Text style={styles.conditionText}>
					{getWeatherDescription(current.weatherCode)}
				</Text>
				<View style={styles.windRow}>
					<Ionicons name="speedometer-outline" size={18} color="#4fc3f7" />
					<Text style={styles.windText}>{`${current.windSpeed} km/h`}</Text>
				</View>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		paddingHorizontal: 20,
		gap: 12,
	},
	card: {
		width: "100%",
		maxWidth: 320,
		backgroundColor: "rgba(38, 50, 56, 0.72)",
		borderRadius: 18,
		paddingVertical: 24,
		paddingHorizontal: 20,
		alignItems: "center",
		gap: 8,
	},
	tempText: {
		color: "#ffffff",
		fontSize: 44,
		fontWeight: "700",
	},
	conditionText: {
		color: "#eceff1",
		fontSize: 19,
		fontWeight: "500",
		textAlign: "center",
	},
	windRow: {
		flexDirection: "row",
		alignItems: "center",
		gap: 6,
		marginTop: 6,
	},
	windText: {
		color: "#cfd8dc",
		fontSize: 16,
		fontWeight: "600",
	},
});
