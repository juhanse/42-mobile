import { Pressable, StyleSheet, Text, View } from "react-native";
import { DiaryNote, getFeelingOption } from "../types/diary";

interface NoteCardProps {
	note: DiaryNote;
	onPress: (note: DiaryNote) => void;
	onDelete: (id: string) => void;
}

export function NoteCard({ note, onPress, onDelete }: NoteCardProps) {
	const parsedDate = new Date(note.date);
	const day = parsedDate.toLocaleDateString("en-GB", { day: "2-digit" });
	const month = parsedDate.toLocaleDateString("en-GB", { month: "long" });
	const year = parsedDate.getFullYear();
	const feeling = getFeelingOption(note.icon);

	return (
		<Pressable
			onPress={() => onPress(note)}
			style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
		>
			<View style={styles.dateColumn}>
				<Text style={styles.dayText}>{day}</Text>
				<Text style={styles.monthText}>{month}</Text>
				<Text style={styles.yearText}>{year}</Text>
			</View>

			<Text style={styles.emoji}>{feeling.emoji}</Text>

			<View style={styles.divider} />

			<Text numberOfLines={1} style={styles.titleText}>
				{note.title}
			</Text>

			<Pressable
				onPress={(event) => {
					event.stopPropagation();
					onDelete(note.id);
				}}
				hitSlop={8}
				style={({ pressed }) => [
					styles.deleteButton,
					pressed && styles.deleteButtonPressed,
				]}
			>
				<Text style={styles.deleteText}>✕</Text>
			</Pressable>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	card: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#ffffff",
		borderWidth: 2,
		borderColor: "#66bb6a",
		borderRadius: 10,
		paddingVertical: 10,
		paddingHorizontal: 12,
		marginBottom: 10,
		gap: 10,
	},
	cardPressed: {
		opacity: 0.85,
	},
	dateColumn: {
		alignItems: "center",
		minWidth: 58,
	},
	dayText: {
		fontSize: 16,
		fontWeight: "700",
		color: "#263238",
	},
	monthText: {
		fontSize: 12,
		color: "#546e7a",
	},
	yearText: {
		fontSize: 11,
		color: "#78909c",
	},
	emoji: {
		fontSize: 24,
	},
	divider: {
		width: 1,
		height: "80%",
		backgroundColor: "#cfd8dc",
	},
	titleText: {
		flex: 1,
		fontSize: 16,
		fontWeight: "600",
		color: "#263238",
	},
	deleteButton: {
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 6,
		backgroundColor: "#ffebee",
	},
	deleteButtonPressed: {
		opacity: 0.7,
	},
	deleteText: {
		color: "#c62828",
		fontSize: 14,
		fontWeight: "700",
	},
});
