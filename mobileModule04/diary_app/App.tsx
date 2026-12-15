import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "./src/context/AuthContext";
import { NotesProvider } from "./src/context/NotesContext";
import { useAuth } from "./src/hooks/useAuth";
import { LoginScreen } from "./src/screens/LoginScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";

function AppContent() {
	const { session, isInitializing } = useAuth();

	if (isInitializing) {
		return (
			<View style={styles.loader}>
				<ActivityIndicator size="large" color="#43a047" />
			</View>
		);
	}

	console.log(session)
	if (!session) {
		return <LoginScreen />;
	}

	return (
		<NotesProvider>
			<ProfileScreen />
		</NotesProvider>
	);
}

export default function App() {
	return (
		<SafeAreaProvider>
			<AuthProvider>
				<AppContent />
			</AuthProvider>
		</SafeAreaProvider>
	);
}

const styles = StyleSheet.create({
	loader: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#f5f7f8",
	},
});
