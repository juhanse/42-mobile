import { useState } from "react";
import {
	KeyboardAvoidingView,
	Modal,
	Platform,
	Pressable,
	StyleSheet,
	Text,
	TextInput,
	View,
} from "react-native";
import { CreateNoteInput, FeelingKey, FEELING_OPTIONS } from "../types/diary";

interface CreateEntryModalProps {
	visible: boolean;
	isSubmitting: boolean;
	onClose: () => void;
	onSubmit: (input: CreateNoteInput) => Promise<boolean>;
}

export function CreateEntryModal({ visible, isSubmitting, onClose, onSubmit }: CreateEntryModalProps) {
	const [title, setTitle] = useState<string>("");
	const [icon, setIcon] = useState<FeelingKey>("happy");
	const [text, setText] = useState<string>("");

	const canSubmit =
		title.trim().length > 0 && text.trim().length > 0 && !isSubmitting;

	const handleAdd = async (): Promise<void> => {
		if (!canSubmit) {
			return;
		}
		const created = await onSubmit({ title, icon, text });
		if (created) {
			setTitle("");
			setIcon("happy");
			setText("");
			onClose();
		}
	};

	return (
		<Modal
			visible={visible}
			transparent
			animationType="fade"
			onRequestClose={onClose}
		>
			<KeyboardAvoidingView
				behavior={Platform.OS === "ios" ? "padding" : undefined}
				style={styles.backdrop}
			>
				<View style={styles.dialog}>
					<Text style={styles.heading}>Add an entry</Text>

					<TextInput
						value={title}
						onChangeText={setTitle}
						placeholder="Title"
						placeholderTextColor="#90a4ae"
						style={styles.titleInput}
					/>

					<View style={styles.feelingsRow}>
						{FEELING_OPTIONS.map((option) => {
							const selected = option.key === icon;
							return (
								<Pressable
									key={option.key}
									onPress={() => setIcon(option.key)}
									style={[
										styles.feelingChip,
										selected && {
											borderColor: option.color,
											backgroundColor: "#f1f8e9",
										},
									]}
								>
									<Text style={styles.feelingEmoji}>
										{option.emoji}
									</Text>
								</Pressable>
							);
						})}
					</View>

					<TextInput
						value={text}
						onChangeText={setText}
						placeholder="Write your thoughts..."
						placeholderTextColor="#90a4ae"
						multiline
						textAlignVertical="top"
						style={styles.contentInput}
					/>

					<View style={styles.actions}>
						<Pressable onPress={onClose} style={styles.cancelButton}>
							<Text style={styles.cancelText}>Cancel</Text>
						</Pressable>

						<Pressable
							onPress={() => {
								void handleAdd();
							}}
							disabled={!canSubmit}
							style={[
								styles.addButton,
								!canSubmit && styles.addButtonDisabled,
							]}
						>
							<Text style={styles.addText}>
								{isSubmitting ? "Saving..." : "Add"}
							</Text>
						</Pressable>
					</View>
				</View>
			</KeyboardAvoidingView>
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
		gap: 14,
	},
	heading: {
		fontSize: 20,
		fontWeight: "700",
		color: "#263238",
		textAlign: "center",
	},
	titleInput: {
		borderWidth: 1,
		borderColor: "#cfd8dc",
		borderRadius: 8,
		paddingHorizontal: 12,
		paddingVertical: 10,
		fontSize: 16,
		color: "#263238",
	},
	feelingsRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		gap: 8,
	},
	feelingChip: {
		flex: 1,
		alignItems: "center",
		paddingVertical: 8,
		borderWidth: 2,
		borderColor: "#eceff1",
		borderRadius: 8,
	},
	feelingEmoji: {
		fontSize: 24,
	},
	contentInput: {
		borderWidth: 1,
		borderColor: "#cfd8dc",
		borderRadius: 8,
		paddingHorizontal: 12,
		paddingVertical: 10,
		fontSize: 15,
		color: "#263238",
		minHeight: 130,
	},
	actions: {
		flexDirection: "row",
		justifyContent: "flex-end",
		gap: 12,
	},
	cancelButton: {
		paddingVertical: 10,
		paddingHorizontal: 16,
	},
	cancelText: {
		color: "#607d8b",
		fontSize: 15,
		fontWeight: "600",
	},
	addButton: {
		backgroundColor: "#43a047",
		paddingVertical: 10,
		paddingHorizontal: 20,
		borderRadius: 8,
	},
	addButtonDisabled: {
		opacity: 0.45,
	},
	addText: {
		color: "#ffffff",
		fontSize: 15,
		fontWeight: "700",
	},
});
