import { ComponentRef, useEffect, RefObject } from "react";
import {
	NativeScrollEvent,
	NativeSyntheticEvent,
	ScrollView,
	StyleSheet,
	Text,
	useWindowDimensions,
	View,
} from "react-native";
import { WEATHER_TABS } from "../types/weather";

interface TabContentViewProps {
	scrollRef: RefObject<ComponentRef<typeof ScrollView> | null>;
	activeIndex: number;
	locationLabel: string;
	onSwipeIndexChange: (index: number) => void;
}

export function TabContentView({
	scrollRef,
	activeIndex,
	locationLabel,
	onSwipeIndexChange,
}: TabContentViewProps): React.JSX.Element {
	const { width, height } = useWindowDimensions();
	const shortestSide = Math.min(width, height);
	const titleFontSize = Math.max(24, Math.min(40, shortestSide * 0.08));
	const subtitleFontSize = Math.max(20, Math.min(34, shortestSide * 0.068));

	useEffect(() => {
		scrollRef.current?.scrollTo({
			x: activeIndex * width,
			y: 0,
			animated: false,
		});
	}, [width, activeIndex, scrollRef]);

	const handleMomentumScrollEnd = (
		event: NativeSyntheticEvent<NativeScrollEvent>
	): void => {
		const pageWidth = event.nativeEvent.layoutMeasurement.width;
		if (pageWidth <= 0) {
			return;
		}
		const rawIndex = Math.round(
			event.nativeEvent.contentOffset.x / pageWidth
		);
		const boundedIndex = Math.max(
			0,
			Math.min(WEATHER_TABS.length - 1, rawIndex)
		);
		onSwipeIndexChange(boundedIndex);
	};

	return (
		<ScrollView
			ref={scrollRef}
			horizontal
			pagingEnabled
			showsHorizontalScrollIndicator={false}
			onMomentumScrollEnd={handleMomentumScrollEnd}
			style={styles.scrollView}
		>
			{WEATHER_TABS.map((tab) => (
				<View key={tab.label} style={[styles.page, { width }]}>
					<Text style={[styles.tabTitle, { fontSize: titleFontSize }]}>
						{tab.label}
					</Text>
					{locationLabel.length > 0 && (
						<Text style={[styles.locationText, { fontSize: subtitleFontSize }]}>
							{locationLabel}
						</Text>
					)}
				</View>
			))}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	scrollView: {
		flex: 1,
	},
	page: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		paddingHorizontal: 16,
		gap: 8,
	},
	tabTitle: {
		color: "#ffffff",
		fontWeight: "600",
		textAlign: "center",
	},
	locationText: {
		color: "#cfd8dc",
		fontWeight: "500",
		textAlign: "center",
	},
});
