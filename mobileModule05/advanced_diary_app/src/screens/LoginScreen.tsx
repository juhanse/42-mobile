import {
	ActivityIndicator,
	Pressable,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../hooks/useAuth";

interface LoginScreenProps {
	onBack: () => void;
}

export function LoginScreen({ onBack }: LoginScreenProps) {
	const { isAuthenticating, authError, signInWithProvider } = useAuth();

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.content}>
				<Text style={styles.title}>Welcome to your Diary</Text>
				<Text style={styles.subtitle}>
					Sign in to access and manage your personal entries
				</Text>

				{isAuthenticating ? (
					<ActivityIndicator size="large" color="#43a047" />
				) : (
					<View style={styles.buttonsGroup}>
						<Pressable
							onPress={() => {
								void signInWithProvider("google");
							}}
							style={({ pressed }) => [
								styles.googleButton,
								pressed && styles.buttonPressed,
							]}
						>
							<Text style={styles.googleButtonText}>
								Continue with Google
							</Text>
						</Pressable>

						<Pressable
							onPress={() => {
								void signInWithProvider("github");
							}}
							style={({ pressed }) => [
								styles.githubButton,
								pressed && styles.buttonPressed,
							]}
						>
							<Text style={styles.githubButtonText}>
								Continue with GitHub
							</Text>
						</Pressable>

						<Pressable onPress={onBack} style={styles.backButton}>
							<Text style={styles.backButtonText}>Back</Text>
						</Pressable>
					</View>
				)}

				{authError !== null && (
					<Text style={styles.errorText}>{authError}</Text>
				)}
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#f5f7f8",
	},
	content: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		paddingHorizontal: 24,
		gap: 16,
	},
	title: {
		fontSize: 28,
		fontWeight: "700",
		color: "#263238",
		textAlign: "center",
	},
	subtitle: {
		fontSize: 15,
		color: "#607d8b",
		textAlign: "center",
		marginBottom: 12,
	},
	buttonsGroup: {
		width: "100%",
		maxWidth: 320,
		gap: 12,
	},
	googleButton: {
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#cfd8dc",
		paddingVertical: 14,
		borderRadius: 10,
		alignItems: "center",
	},
	googleButtonText: {
		color: "#263238",
		fontSize: 16,
		fontWeight: "600",
	},
	githubButton: {
		backgroundColor: "#24292e",
		paddingVertical: 14,
		borderRadius: 10,
		alignItems: "center",
	},
	githubButtonText: {
		color: "#ffffff",
		fontSize: 16,
		fontWeight: "600",
	},
	backButton: {
		paddingVertical: 10,
		alignItems: "center",
	},
	backButtonText: {
		color: "#607d8b",
		fontSize: 14,
		fontWeight: "600",
	},
	buttonPressed: {
		opacity: 0.8,
	},
	errorText: {
		color: "#d32f2f",
		fontSize: 14,
		textAlign: "center",
		marginTop: 8,
	},
});
