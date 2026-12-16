import { useState } from "react";
import {
	ActivityIndicator,
	FlatList,
	Pressable,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CreateEntryModal } from "../components/CreateEntryModal";
import { NoteCard } from "../components/NoteCard";
import { ReadEntryModal } from "../components/ReadEntryModal";
import { useAuth } from "../hooks/useAuth";
import { useNotes } from "../hooks/useNotes";
import { DiaryNote } from "../types/diary";

export function ProfileScreen(): React.JSX.Element {
	const { user, signOut } = useAuth();
	const {
		notes,
		isLoading,
		isMutating,
		notesError,
		refreshNotes,
		createNote,
		deleteNote,
	} = useNotes();

	const [isCreateOpen, setIsCreateOpen] = useState<boolean>(false);
	const [selectedNote, setSelectedNote] = useState<DiaryNote | null>(null);

	const displayName =
		(user?.user_metadata?.full_name as string | undefined) ??
		user?.email ??
		"My Diary";

	return (
		<SafeAreaView style={styles.container}>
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
					<Text style={styles.logoutIcon}>⏻</Text>
				</Pressable>
			</View>

			<Text style={styles.sectionTitle}>Your last diary entries</Text>

			{notesError !== null && (
				<Text style={styles.errorText}>{notesError}</Text>
			)}

			{isLoading ? (
				<View style={styles.centered}>
					<ActivityIndicator size="large" color="#43a047" />
				</View>
			) : (
				<FlatList
					data={notes}
					keyExtractor={(item) => item.id}
					refreshing={isLoading}
					onRefresh={() => {
						void refreshNotes();
					}}
					contentContainerStyle={styles.listContent}
					ListEmptyComponent={
						<Text style={styles.emptyText}>
							No diary entries yet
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
		</SafeAreaView>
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
	logoutButton: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: "#ffebee",
		justifyContent: "center",
		alignItems: "center",
	},
	logoutIcon: {
		color: "#c62828",
		fontSize: 20,
		fontWeight: "700",
	},
	sectionTitle: {
		fontSize: 18,
		fontWeight: "700",
		color: "#263238",
		textAlign: "center",
		marginVertical: 12,
	},
	errorText: {
		color: "#d32f2f",
		fontSize: 14,
		textAlign: "center",
		paddingHorizontal: 16,
		marginBottom: 8,
	},
	centered: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	listContent: {
		paddingHorizontal: 16,
		paddingBottom: 16,
		flexGrow: 1,
	},
	emptyText: {
		textAlign: "center",
		color: "#78909c",
		fontSize: 15,
		marginTop: 40,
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
