import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface WelcomeScreenProps {
	onLoginPress: () => void;
}

export function WelcomeScreen({ onLoginPress }: WelcomeScreenProps) {
	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.content}>
				<Text style={styles.title}>Welcome to your Diary</Text>
				<Pressable
					onPress={onLoginPress}
					style={({ pressed }) => [
						styles.loginButton,
						pressed && styles.buttonPressed,
					]}
				>
					<Text style={styles.loginButtonText}>Login</Text>
				</Pressable>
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
		gap: 24,
	},
	title: {
		fontSize: 30,
		fontWeight: "700",
		color: "#263238",
		textAlign: "center",
	},
	loginButton: {
		backgroundColor: "#43a047",
		paddingVertical: 14,
		paddingHorizontal: 40,
		borderRadius: 10,
		alignItems: "center",
	},
	loginButtonText: {
		color: "#ffffff",
		fontSize: 17,
		fontWeight: "700",
	},
	buttonPressed: {
		opacity: 0.85,
	},
});
