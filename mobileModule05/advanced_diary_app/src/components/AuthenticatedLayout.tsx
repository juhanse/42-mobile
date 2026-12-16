import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AgendaScreen } from "../screens/AgendaScreen";
import { ProfileScreen } from "../screens/ProfileScreen";

type AuthenticatedTab = "profile" | "agenda";

export function AuthenticatedLayout() {
	const [activeTab, setActiveTab] = useState<AuthenticatedTab>("profile");

	return (
		<SafeAreaView style={styles.container} edges={["top"]}>
			<View style={styles.content}>
				{activeTab === "profile" ? <ProfileScreen /> : <AgendaScreen />}
			</View>

			<View style={styles.bottomBar}>
				<Pressable
					onPress={() => setActiveTab("profile")}
					style={[
						styles.tabButton,
						activeTab === "profile" && styles.tabButtonActive,
					]}
				>
					<Text
						style={[
							styles.tabIcon,
							activeTab === "profile" && styles.tabTextActive,
						]}
					>
						👤
					</Text>
					<Text
						style={[
							styles.tabLabel,
							activeTab === "profile" && styles.tabTextActive,
						]}
					>
						Profile
					</Text>
				</Pressable>

				<Pressable
					onPress={() => setActiveTab("agenda")}
					style={[
						styles.tabButton,
						activeTab === "agenda" && styles.tabButtonActive,
					]}
				>
					<Text
						style={[
							styles.tabIcon,
							activeTab === "agenda" && styles.tabTextActive,
						]}
					>
						📅
					</Text>
					<Text
						style={[
							styles.tabLabel,
							activeTab === "agenda" && styles.tabTextActive,
						]}
					>
						Agenda
					</Text>
				</Pressable>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#66bb6a",
	},
	content: {
		flex: 1,
		backgroundColor: "#f5f7f8",
	},
	bottomBar: {
		flexDirection: "row",
		backgroundColor: "#ffffff",
		borderTopWidth: 1,
		borderTopColor: "#cfd8dc",
		minHeight: 58,
	},
	tabButton: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		paddingVertical: 6,
		gap: 2,
	},
	tabButtonActive: {
		borderTopWidth: 3,
		borderTopColor: "#43a047",
	},
	tabIcon: {
		fontSize: 18,
		color: "#78909c",
	},
	tabLabel: {
		fontSize: 12,
		fontWeight: "600",
		color: "#78909c",
	},
	tabTextActive: {
		color: "#2e7d32",
		fontWeight: "700",
	},
});
