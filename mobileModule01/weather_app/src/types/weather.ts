export type TabLabel = "Currently" | "Today" | "Weekly";

export type TabIconName = "sunny-outline" | "today-outline" | "calendar-outline";

export interface WeatherTab {
	label: TabLabel;
	icon: TabIconName;
}

export const WEATHER_TABS: readonly WeatherTab[] = [
	{ label: "Currently", icon: "sunny-outline" },
	{ label: "Today", icon: "today-outline" },
	{ label: "Weekly", icon: "calendar-outline" },
];
