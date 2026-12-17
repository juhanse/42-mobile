import { useState } from "react";
import {
	ActivityIndicator,
	Pressable,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { CreateEntryModal } from "../components/CreateEntryModal";
import { FeelingStatsCard } from "../components/FeelingStatsCard";
import { NoteCard } from "../components/NoteCard";
import { ReadEntryModal } from "../components/ReadEntryModal";
import { useAuth } from "../hooks/useAuth";
import { useNotes } from "../hooks/useNotes";
import { useNotesStats } from "../hooks/useNotesStats";
import { DiaryNote } from "../types/diary";

export function ProfileScreen() {
	const { user, signOut } = useAuth();
	const {
		notes,
		isLoading,
		isMutating,
		notesError,
		createNote,
		deleteNote,
	} = useNotes();

	const { latestTwoNotes, totalCount, feelingStats } = useNotesStats(notes);

	const [isCreateOpen, setIsCreateOpen] = useState<boolean>(false);
	const [selectedNote, setSelectedNote] = useState<DiaryNote | null>(null);

	const displayName =
		(user?.user_metadata?.full_name as string | undefined) ??
		user?.email ??
		"My Diary";

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<View style={styles.userInfo}>
					<Text numberOfLines={1} style={styles.userName}>
						{displayName}
					</Text>
					{user?.email !== undefined && (
						<Text numberOfLines={1} style={styles.userEmail}>
							{user.email}
						</Text>
					)}
				</View>

				<Pressable
					onPress={() => {
						void signOut();
					}}
					hitSlop={8}
					accessibilityRole="button"
					accessibilityLabel="Logout"
					style={({ pressed }) => [
						styles.logoutButton,
						pressed && styles.buttonPressed,
					]}
				>
					<Ionicons name="log-out-outline" size={24} color="#ffffff" />
				</Pressable>
			</View>

			{notesError !== null && (
				<Text style={styles.errorText}>{notesError}</Text>
			)}

			{isLoading ? (
				<View style={styles.centered}>
					<ActivityIndicator size="large" color="#43a047" />
				</View>
			) : (
				<ScrollView contentContainerStyle={styles.scrollContent}>
					<Text style={styles.sectionTitle}>
						Your last diary entries
					</Text>

					{latestTwoNotes.length === 0 ? (
						<Text style={styles.emptyText}>
							No diary entries yet
						</Text>
					) : (
						latestTwoNotes.map((item) => (
							<NoteCard
								key={item.id}
								note={item}
								onPress={setSelectedNote}
								onDelete={(id) => {
									void deleteNote(id);
								}}
							/>
						))
					)}

					<FeelingStatsCard
						totalCount={totalCount}
						stats={feelingStats}
					/>
				</ScrollView>
			)}

			<View style={styles.footer}>
				<Pressable
					onPress={() => setIsCreateOpen(true)}
					style={({ pressed }) => [
						styles.newEntryButton,
						pressed && styles.buttonPressed,
					]}
				>
					<Text style={styles.newEntryText}>New diary entry</Text>
				</Pressable>
			</View>

			<CreateEntryModal
				visible={isCreateOpen}
				isSubmitting={isMutating}
				onClose={() => setIsCreateOpen(false)}
				onSubmit={createNote}
			/>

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
	header: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		backgroundColor: "#66bb6a",
		paddingHorizontal: 16,
		paddingVertical: 14,
		gap: 12,
	},
	logoutButton: {
		padding: 8,
		justifyContent: "center",
		alignItems: "center",
	},
	userInfo: {
		flex: 1,
	},
	userName: {
		color: "#ffffff",
		fontSize: 18,
		fontWeight: "700",
	},
	userEmail: {
		color: "#e8f5e9",
		fontSize: 13,
	},
	logoutIcon: {
		color: "#ffffff",
		fontSize: 20,
		fontWeight: "700",
	},
	sectionTitle: {
		fontSize: 18,
		fontWeight: "700",
		color: "#263238",
		textAlign: "center",
		marginBottom: 12,
	},
	errorText: {
		color: "#d32f2f",
		fontSize: 14,
		textAlign: "center",
		paddingHorizontal: 16,
		marginTop: 8,
	},
	centered: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	scrollContent: {
		padding: 16,
		paddingBottom: 24,
	},
	emptyText: {
		textAlign: "center",
		color: "#78909c",
		fontSize: 15,
		marginVertical: 16,
	},
	footer: {
		padding: 16,
		borderTopWidth: 1,
		borderTopColor: "#e0e0e0",
		backgroundColor: "#ffffff",
	},
	newEntryButton: {
		backgroundColor: "#43a047",
		paddingVertical: 14,
		borderRadius: 10,
		alignItems: "center",
	},
	newEntryText: {
		color: "#ffffff",
		fontSize: 16,
		fontWeight: "700",
	},
	buttonPressed: {
		opacity: 0.85,
	},
});
