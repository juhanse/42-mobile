import { SafeAreaProvider } from "react-native-safe-area-context";
import { WeatherProvider } from "./src/context/WeatherContext";
import { WeatherScreen } from "./src/screens/WeatherScreen";

export default function App() {
	return (
		<SafeAreaProvider>
			<WeatherProvider>
				<WeatherScreen />
			</WeatherProvider>
		</SafeAreaProvider>
	);
}
