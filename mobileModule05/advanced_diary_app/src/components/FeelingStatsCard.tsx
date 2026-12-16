import { StyleSheet, Text, View } from "react-native";
import { FeelingStatItem } from "../hooks/useNotesStats";

interface FeelingStatsCardProps {
	totalCount: number;
	stats: FeelingStatItem[];
}

export function FeelingStatsCard({ totalCount, stats }: FeelingStatsCardProps) {
	return (
		<View style={styles.card}>
			<Text style={styles.title}>
				{`Your feel for your ${totalCount} ${totalCount <= 1 ? "entry" : "entries"
					}`}
			</Text>

			<View style={styles.list}>
				{stats.map((item) => (
					<View key={item.feeling.key} style={styles.row}>
						<Text style={styles.emoji}>{item.feeling.emoji}</Text>
						<Text style={styles.label}>{item.feeling.label}</Text>
						<Text style={styles.percentage}>
							{`${item.percentage}%`}
						</Text>
					</View>
				))}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: "#ffffff",
		borderRadius: 12,
		borderWidth: 1,
		borderColor: "#cfd8dc",
		padding: 16,
		marginTop: 12,
		gap: 12,
	},
	title: {
		fontSize: 17,
		fontWeight: "700",
		color: "#263238",
		textAlign: "center",
	},
	list: {
		gap: 10,
	},
	row: {
		flexDirection: "row",
		alignItems: "center",
		paddingVertical: 4,
		paddingHorizontal: 8,
		gap: 12,
	},
	emoji: {
		fontSize: 24,
	},
	label: {
		flex: 1,
		fontSize: 15,
		color: "#37474f",
		fontWeight: "500",
	},
	percentage: {
		fontSize: 16,
		fontWeight: "700",
		color: "#2e7d32",
		minWidth: 46,
		textAlign: "right",
	},
});
