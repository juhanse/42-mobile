import { StyleSheet, Text, View } from "react-native";
import { CityLocation } from "../types/weather";

interface LocationHeaderProps {
	location: CityLocation;
}

export function LocationHeader({ location }: LocationHeaderProps) {
	const subLocation = [location.region, location.country]
		.filter((part) => part.length > 0)
		.join(", ");

	return (
		<View style={styles.container}>
			<Text style={styles.cityText}>{location.name}</Text>
			{subLocation.length > 0 && (
				<Text style={styles.subText}>{subLocation}</Text>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		alignItems: "center",
		marginBottom: 12,
		gap: 2,
	},
	cityText: {
		color: "#ffffff",
		fontSize: 22,
		fontWeight: "700",
		textAlign: "center",
	},
	subText: {
		color: "#cfd8dc",
		fontSize: 15,
		textAlign: "center",
	},
});
