import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Svg, { Circle, Line, Polyline, Text as SvgText } from "react-native-svg";
import { DailyWeatherItem } from "../types/weather";

interface WeeklyTemperatureChartProps {
	weekly: DailyWeatherItem[];
}

function formatShortDay(dateStr: string): string {
	const parsed = new Date(`${dateStr}T00:00:00`);
	if (Number.isNaN(parsed.getTime())) {
		return dateStr.slice(5);
	}
	return parsed.toLocaleDateString("en-US", { weekday: "short" });
}

export function WeeklyTemperatureChart({ weekly }: WeeklyTemperatureChartProps) {
	const { width } = useWindowDimensions();
	const chartWidth = Math.max(260, width - 56);
	const chartHeight = 175;
	const padLeft = 36;
	const padRight = 16;
	const padTop = 18;
	const padBottom = 26;

	if (weekly.length === 0) {
		return <View />;
	}

	const allTemps = weekly.flatMap((item) => [item.minTemp, item.maxTemp]);
	const rawMin = Math.min(...allTemps);
	const rawMax = Math.max(...allTemps);
	const minTemp = Math.floor(rawMin - 1);
	const maxTemp = Math.ceil(rawMax + 1);
	const range = Math.max(1, maxTemp - minTemp);

	const plotWidth = chartWidth - padLeft - padRight;
	const plotHeight = chartHeight - padTop - padBottom;

	const getX = (index: number): number => {
		if (weekly.length <= 1) {
			return padLeft + plotWidth / 2;
		}
		return padLeft + (index / (weekly.length - 1)) * plotWidth;
	};

	const getY = (temp: number): number => {
		return padTop + plotHeight - ((temp - minTemp) / range) * plotHeight;
	};

	const minPoints = weekly
		.map((item, idx) => `${getX(idx)},${getY(item.minTemp)}`)
		.join(" ");

	const maxPoints = weekly
		.map((item, idx) => `${getX(idx)},${getY(item.maxTemp)}`)
		.join(" ");

	const midTemp = Math.round((minTemp + maxTemp) / 2);
	const yTicks = [maxTemp, midTemp, minTemp];

	return (
		<View style={styles.card}>
			<Text style={styles.title}>Weekly temperatures</Text>
			<Svg width={chartWidth} height={chartHeight}>
				{yTicks.map((tick, index) => (
					<Line
						key={`grid-${index}`}
						x1={padLeft}
						y1={getY(tick)}
						x2={chartWidth - padRight}
						y2={getY(tick)}
						stroke="rgba(255,255,255,0.15)"
						strokeWidth={1}
					/>
				))}

				{yTicks.map((tick, index) => (
					<SvgText
						key={`ylabel-${index}`}
						x={padLeft - 6}
						y={getY(tick) + 4}
						fill="#cfd8dc"
						fontSize={10}
						textAnchor="end"
					>
						{`${tick}°`}
					</SvgText>
				))}

				<Polyline
					fill="none"
					stroke="#4fc3f7"
					strokeWidth={2.5}
					points={minPoints}
				/>

				<Polyline
					fill="none"
					stroke="#ff7043"
					strokeWidth={2.5}
					points={maxPoints}
				/>

				{weekly.map((item, idx) => {
					const x = getX(idx);
					return (
						<Circle
							key={`min-${item.date}`}
							cx={x}
							cy={getY(item.minTemp)}
							r={3.5}
							fill="#4fc3f7"
						/>
					);
				})}

				{weekly.map((item, idx) => {
					const x = getX(idx);
					return (
						<Circle
							key={`max-${item.date}`}
							cx={x}
							cy={getY(item.maxTemp)}
							r={3.5}
							fill="#ff7043"
						/>
					);
				})}

				{weekly.map((item, idx) => (
					<SvgText
						key={`xlabel-${item.date}`}
						x={getX(idx)}
						y={chartHeight - 6}
						fill="#cfd8dc"
						fontSize={10}
						textAnchor="middle"
					>
						{formatShortDay(item.date)}
					</SvgText>
				))}
			</Svg>

			<View style={styles.legend}>
				<View style={styles.legendItem}>
					<View style={[styles.dot, { backgroundColor: "#4fc3f7" }]} />
					<Text style={styles.legendText}>Min temperature</Text>
				</View>
				<View style={styles.legendItem}>
					<View style={[styles.dot, { backgroundColor: "#ff7043" }]} />
					<Text style={styles.legendText}>Max temperature</Text>
				</View>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: "rgba(38, 50, 56, 0.72)",
		borderRadius: 14,
		paddingVertical: 12,
		paddingHorizontal: 14,
		marginBottom: 14,
		alignItems: "center",
	},
	title: {
		color: "#eceff1",
		fontSize: 14,
		fontWeight: "600",
		marginBottom: 6,
	},
	legend: {
		flexDirection: "row",
		justifyContent: "center",
		gap: 18,
		marginTop: 6,
	},
	legendItem: {
		flexDirection: "row",
		alignItems: "center",
		gap: 6,
	},
	dot: {
		width: 10,
		height: 10,
		borderRadius: 5,
	},
	legendText: {
		color: "#cfd8dc",
		fontSize: 12,
	},
});
