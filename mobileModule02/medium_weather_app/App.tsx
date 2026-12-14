import { ComponentRef, useRef, useState, useEffect } from "react";
import {
	ScrollView,
	StatusBar,
	StyleSheet,
	useWindowDimensions,
	Text
} from "react-native";
import {
	SafeAreaView,
	SafeAreaProvider,
} from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { BottomBar } from "./src/components/BottomBar";
import { TabContentView } from "./src/components/TabContentView";
import { TopBar } from "./src/components/TopBar";

export default function App(): React.JSX.Element {
	const { width } = useWindowDimensions();
	const scrollRef = useRef<ComponentRef<typeof ScrollView> | null>(null);
	const [activeIndex, setActiveIndex] = useState<number>(0);
	const [searchQuery, setSearchQuery] = useState<string>("");
	const [displayedLocation, setDisplayedLocation] = useState<string>("");

	const [location, setLocation] = useState<Location.LocationObject | null>(null);
	const [errorMsg, setErrorMsg] = useState<string | null>(null);

	useEffect(() => {
		async function getCurrentLocation() {
		
		let { status } = await Location.requestForegroundPermissionsAsync();
		if (status !== 'granted') {
			setErrorMsg('Permission to access location was denied');
			return;
		}

		let location = await Location.getCurrentPositionAsync({});
			setLocation(location);
		}

		getCurrentLocation();
	}, []);

	let text = 'Waiting...';
	if (errorMsg) {
		text = errorMsg;
	} else if (location) {
		text = JSON.stringify(location);
	}

	const handleSelectTab = (index: number): void => {
		setActiveIndex(index);
		scrollRef.current?.scrollTo({
			x: index * width,
			y: 0,
			animated: true,
		});
	};

	const handleSearchChange = (text: string): void => {
		setSearchQuery(text);
		setDisplayedLocation(text);
	};

	const handleSearchSubmit = (): void => {
		setDisplayedLocation(searchQuery);
	};

	const handleGeolocationPress = (): void => {
		setDisplayedLocation("Geolocation");
	};

	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.container}>
				<StatusBar barStyle="light-content" />
				<TopBar
					searchQuery={searchQuery}
					onSearchChange={handleSearchChange}
					onSearchSubmit={handleSearchSubmit}
					onGeolocationPress={handleGeolocationPress}
				/>
				<TabContentView
					scrollRef={scrollRef}
					activeIndex={activeIndex}
					locationLabel={displayedLocation}
					onSwipeIndexChange={setActiveIndex}
				/>
				<Text style={styles.paragraph}>{text}</Text>
				<BottomBar
					activeIndex={activeIndex}
					onSelectTab={handleSelectTab}
				/>
			</SafeAreaView>
		</SafeAreaProvider>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#263238",
	},
	paragraph: {
		fontSize: 24,
		color: "#ffff",
		textAlign: 'center',
	},
});
