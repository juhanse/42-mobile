import React from "react";
import {
	FlatList,
	Pressable,
	StyleSheet,
	Text,
	TextInput,
	useWindowDimensions,
	View,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { CityLocation } from "../types/weather";

interface TopBarProps {
	searchQuery: string;
	suggestions: CityLocation[];
	showSuggestions: boolean;
	onSearchChange: (text: string) => void;
	onSearchSubmit: () => void;
	onSelectSuggestion: (city: CityLocation) => void;
	onGeolocationPress: () => void;
}

export function TopBar({
	searchQuery,
	suggestions,
	showSuggestions,
	onSearchChange,
	onSearchSubmit,
	onSelectSuggestion,
	onGeolocationPress,
}: TopBarProps): React.JSX.Element {
	const { width } = useWindowDimensions();
	const isCompact = width < 360;

	return (
		<View style={styles.wrapper}>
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

			{showSuggestions && suggestions.length > 0 && (
				<View style={styles.suggestionsContainer}>
					<FlatList
						data={suggestions}
						keyExtractor={(item, index) =>
							`${item.name}-${item.latitude}-${item.longitude}-${index}`
						}
						keyboardShouldPersistTaps="handled"
						renderItem={({ item }) => {
							const details = [item.region, item.country]
								.filter((part) => part.length > 0)
								.join(", ");

							return (
								<Pressable
									onPress={() => onSelectSuggestion(item)}
									style={({ pressed }) => [
										styles.suggestionRow,
										pressed && styles.suggestionRowPressed,
									]}
								>
									<Ionicons name="location-outline" size={16} color="#90a4ae" />
									<Text numberOfLines={1} style={styles.suggestionText}>
										<Text style={styles.suggestionName}>{item.name}</Text>
										{details.length > 0 ? ` — ${details}` : ""}
									</Text>
								</Pressable>
							);
						}}
					/>
				</View>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	wrapper: {
		zIndex: 10,
	},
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
	suggestionsContainer: {
		backgroundColor: "#37474f",
		borderBottomWidth: 1,
		borderBottomColor: "#546e7a",
		maxHeight: 220,
	},
	suggestionRow: {
		flexDirection: "row",
		alignItems: "center",
		paddingHorizontal: 14,
		paddingVertical: 11,
		borderBottomWidth: StyleSheet.hairlineWidth,
		borderBottomColor: "#455a64",
		gap: 8,
	},
	suggestionRowPressed: {
		backgroundColor: "#455a64",
	},
	suggestionText: {
		flex: 1,
		color: "#cfd8dc",
		fontSize: 14,
	},
	suggestionName: {
		color: "#ffffff",
		fontWeight: "700",
	},
});
