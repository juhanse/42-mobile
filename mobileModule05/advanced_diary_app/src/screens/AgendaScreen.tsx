import { useMemo, useState } from "react";
import {
	ActivityIndicator,
	FlatList,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { CalendarView, toLocalDateKey } from "../components/CalendarView";
import { NoteCard } from "../components/NoteCard";
import { ReadEntryModal } from "../components/ReadEntryModal";
import { useNotes } from "../hooks/useNotes";
import { DiaryNote } from "../types/diary";

export function AgendaScreen() {
	const { notes, isLoading, notesError, deleteNote } = useNotes();
	const [selectedDateKey, setSelectedDateKey] = useState<string>(() =>
		toLocalDateKey(new Date())
	);
	const [selectedNote, setSelectedNote] = useState<DiaryNote | null>(null);

	const markedDateKeys = useMemo(() => {
		const keys = new Set<string>();
		for (const note of notes) {
			keys.add(toLocalDateKey(new Date(note.date)));
		}
		return keys;
	}, [notes]);

	const entriesForSelectedDate = useMemo(() => {
		return notes.filter(
			(note) => toLocalDateKey(new Date(note.date)) === selectedDateKey
		);
	}, [notes, selectedDateKey]);

	const formattedSelectedDate = useMemo(() => {
		const parsed = new Date(`${selectedDateKey}T00:00:00`);
		if (Number.isNaN(parsed.getTime())) {
			return selectedDateKey;
		}
		return parsed.toLocaleDateString("en-US", {
			weekday: "long",
			year: "numeric",
			month: "long",
			day: "numeric",
		});
	}, [selectedDateKey]);

	return (
		<View style={styles.container}>
			{notesError !== null && (
				<Text style={styles.errorText}>{notesError}</Text>
			)}

			{isLoading ? (
				<View style={styles.centered}>
					<ActivityIndicator size="large" color="#43a047" />
				</View>
			) : (
				<FlatList
					data={entriesForSelectedDate}
					keyExtractor={(item) => item.id}
					contentContainerStyle={styles.listContent}
					ListHeaderComponent={
						<View>
							<CalendarView
								selectedDateKey={selectedDateKey}
								markedDateKeys={markedDateKeys}
								onSelectDate={setSelectedDateKey}
							/>
							<Text style={styles.selectedDateTitle}>
								{formattedSelectedDate}
							</Text>
						</View>
					}
					ListEmptyComponent={
						<Text style={styles.emptyText}>
							No diary entries for this date
						</Text>
					}
					renderItem={({ item }) => (
						<NoteCard
							note={item}
							onPress={setSelectedNote}
							onDelete={(id) => {
								void deleteNote(id);
							}}
						/>
					)}
				/>
			)}

			<ReadEntryModal
				note={selectedNote}
				onClose={() => setSelectedNote(null)}
				onDelete={deleteNote}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#f5f7f8",
	},
	centered: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	listContent: {
		padding: 16,
		paddingBottom: 24,
		flexGrow: 1,
	},
	selectedDateTitle: {
		fontSize: 16,
		fontWeight: "700",
		color: "#263238",
		textAlign: "center",
		marginBottom: 12,
	},
	emptyText: {
		textAlign: "center",
		color: "#78909c",
		fontSize: 15,
		marginTop: 20,
	},
	errorText: {
		color: "#d32f2f",
		fontSize: 14,
		textAlign: "center",
		paddingHorizontal: 16,
		marginTop: 8,
	},
});
