import {
	Modal,
	Pressable,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { DiaryNote, getFeelingOption } from "../types/diary";

interface ReadEntryModalProps {
	note: DiaryNote | null;
	onClose: () => void;
	onDelete: (id: string) => Promise<void>;
}

export function ReadEntryModal({ note, onClose,	onDelete }: ReadEntryModalProps) {
	if (!note) {
		return <Modal visible={false} transparent />;
	}

	const feeling = getFeelingOption(note.icon);
	const formattedDate = new Date(note.date).toLocaleDateString("en-US", {
		weekday: "long",
		year: "numeric",
		month: "long",
		day: "numeric",
	});

	const handleDelete = async (): Promise<void> => {
		await onDelete(note.id);
		onClose();
	};

	return (
		<Modal
			visible
			transparent
			animationType="fade"
			onRequestClose={onClose}
		>
			<View style={styles.backdrop}>
				<View style={styles.dialog}>
					<Text style={styles.dateText}>{formattedDate}</Text>
					<Text style={styles.titleText}>{note.title}</Text>

					<View style={styles.separator} />

					<View style={styles.feelingRow}>
						<Text style={styles.feelingLabel}>My feeling</Text>
						<Text style={styles.feelingEmoji}>{feeling.emoji}</Text>
					</View>

					<View style={styles.separator} />

					<ScrollView style={styles.bodyScroll}>
						<Text style={styles.bodyText}>{note.text}</Text>
					</ScrollView>

					<View style={styles.footer}>
						<Pressable
							onPress={() => {
								void handleDelete();
							}}
							style={styles.deleteButton}
						>
							<Text style={styles.deleteText}>
								Delete this entry
							</Text>
						</Pressable>

						<Pressable
							onPress={onClose}
							style={styles.closeButton}
						>
							<Text style={styles.closeText}>Close</Text>
						</Pressable>
					</View>
				</View>
			</View>
		</Modal>
	);
}

const styles = StyleSheet.create({
	backdrop: {
		flex: 1,
		backgroundColor: "rgba(0, 0, 0, 0.55)",
		justifyContent: "center",
		padding: 20,
	},
	dialog: {
		backgroundColor: "#ffffff",
		borderRadius: 12,
		padding: 20,
		maxHeight: "80%",
		gap: 10,
	},
	dateText: {
		fontSize: 15,
		color: "#546e7a",
		textAlign: "center",
	},
	titleText: {
		fontSize: 20,
		fontWeight: "700",
		color: "#263238",
		textAlign: "center",
	},
	separator: {
		height: 1,
		backgroundColor: "#cfd8dc",
	},
	feelingRow: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center",
		gap: 8,
	},
	feelingLabel: {
		fontSize: 16,
		color: "#37474f",
		fontWeight: "600",
	},
	feelingEmoji: {
		fontSize: 24,
	},
	bodyScroll: {
		maxHeight: 240,
	},
	bodyText: {
		fontSize: 15,
		lineHeight: 22,
		color: "#263238",
	},
	footer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginTop: 8,
	},
	deleteButton: {
		paddingVertical: 8,
		paddingHorizontal: 12,
	},
	deleteText: {
		color: "#d32f2f",
		fontSize: 14,
		fontWeight: "600",
	},
	closeButton: {
		backgroundColor: "#455a64",
		paddingVertical: 8,
		paddingHorizontal: 16,
		borderRadius: 8,
	},
	closeText: {
		color: "#ffffff",
		fontSize: 14,
		fontWeight: "600",
	},
});