import { useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthenticatedLayout } from "./src/components/AuthenticatedLayout";
import { AuthProvider } from "./src/context/AuthContext";
import { NotesProvider } from "./src/context/NotesContext";
import { useAuth } from "./src/hooks/useAuth";
import { LoginScreen } from "./src/screens/LoginScreen";
import { WelcomeScreen } from "./src/screens/WelcomeScreen";

function AppContent() {
	const { session, isInitializing } = useAuth();
	const [showAuthScreen, setShowAuthScreen] = useState<boolean>(false);

	if (isInitializing) {
		return (
			<View style={styles.loader}>
				<ActivityIndicator size="large" color="#43a047" />
			</View>
		);
	}

	if (session) {
		return (
			<NotesProvider>
				<AuthenticatedLayout />
			</NotesProvider>
		);
	}

	if (showAuthScreen) {
		return <LoginScreen onBack={() => setShowAuthScreen(false)} />;
	}

	return <WelcomeScreen onLoginPress={() => setShowAuthScreen(true)} />;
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
