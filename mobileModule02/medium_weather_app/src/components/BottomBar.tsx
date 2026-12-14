import React from "react";
import {
	Pressable,
	StyleSheet,
	Text,
	useWindowDimensions,
	View,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { WEATHER_TABS } from "../types/weather";

interface BottomBarProps {
	activeIndex: number;
	onSelectTab: (index: number) => void;
}

export function BottomBar({
	activeIndex,
	onSelectTab,
}: BottomBarProps): React.JSX.Element {
	const { width, height } = useWindowDimensions();
	const isLandscape = width > height;
	const isCompact = width < 360;

	return (
		<View style={[styles.container, isLandscape && styles.containerLandscape]}>
			{WEATHER_TABS.map((tab, index) => {
				const isActive = index === activeIndex;
				const iconSize = isLandscape || isCompact ? 18 : 22;
				const labelSize = isLandscape || isCompact ? 11 : 13;

				return (
					<Pressable
						key={tab.label}
						onPress={() => onSelectTab(index)}
						style={({ pressed }) => [
							styles.tabButton,
							pressed && styles.tabButtonPressed,
						]}
						accessibilityRole="tab"
						accessibilityState={{ selected: isActive }}
					>
						<Ionicons
							name={tab.icon}
							size={iconSize}
							color={isActive ? "#ffffff" : "#90a4ae"}
						/>
						<Text
							numberOfLines={1}
							style={[
								styles.label,
								{ fontSize: labelSize },
								isActive ? styles.activeLabel : styles.inactiveLabel,
							]}
						>
							{tab.label}
						</Text>
					</Pressable>
				);
			})}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		backgroundColor: "#455a64",
		borderTopWidth: 1,
		borderTopColor: "#37474f",
		minHeight: 58,
	},
	containerLandscape: {
		minHeight: 46,
	},
	tabButton: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		paddingVertical: 6,
		paddingHorizontal: 4,
		gap: 2,
	},
	tabButtonPressed: {
		opacity: 0.75,
	},
	label: {
		textAlign: "center",
	},
	activeLabel: {
		color: "#ffffff",
		fontWeight: "700",
	},
	inactiveLabel: {
		color: "#90a4ae",
		fontWeight: "500",
	},
});
