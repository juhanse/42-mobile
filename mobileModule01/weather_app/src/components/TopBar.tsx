import React from "react";
import {
	Pressable,
	StyleSheet,
	TextInput,
	useWindowDimensions,
	View,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

interface TopBarProps {
	searchQuery: string;
	onSearchChange: (text: string) => void;
	onSearchSubmit: () => void;
	onGeolocationPress: () => void;
}

export function TopBar({
	searchQuery,
	onSearchChange,
	onSearchSubmit,
	onGeolocationPress,
}: TopBarProps): React.JSX.Element {
	const { width } = useWindowDimensions();
	const isCompact = width < 360;

	return (
		<View style={[styles.container, isCompact && styles.containerCompact]}>
			<View style={styles.searchBox}>
				<Ionicons
					name="search"
					size={isCompact ? 18 : 20}
					color="#cfd8dc"
					style={styles.searchIcon}
				/>
				<TextInput
					value={searchQuery}
					onChangeText={onSearchChange}
					onSubmitEditing={onSearchSubmit}
					placeholder="Search location..."
					placeholderTextColor="#90a4ae"
					returnKeyType="search"
					style={[styles.input, { fontSize: isCompact ? 14 : 16 }]}
				/>
			</View>

			<Pressable
				onPress={onGeolocationPress}
				style={({ pressed }) => [
					styles.geoButton,
					pressed && styles.geoButtonPressed,
				]}
				accessibilityRole="button"
				accessibilityLabel="Geolocation"
			>
				<Ionicons
					name="locate"
					size={isCompact ? 20 : 22}
					color="#ffffff"
				/>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#455a64",
		paddingHorizontal: 12,
		paddingVertical: 8,
		gap: 8,
	},
	containerCompact: {
		paddingHorizontal: 8,
		paddingVertical: 6,
		gap: 6,
	},
	searchBox: {
		flex: 1,
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#37474f",
		borderRadius: 8,
		paddingHorizontal: 10,
		minHeight: 40,
	},
	searchIcon: {
		marginRight: 8,
	},
	input: {
		flex: 1,
		color: "#ffffff",
		paddingVertical: 6,
	},
	geoButton: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: "#263238",
		justifyContent: "center",
		alignItems: "center",
	},
	geoButtonPressed: {
		opacity: 0.7,
	},
});
