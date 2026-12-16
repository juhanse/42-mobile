import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Svg, { Circle, Line, Polyline, Text as SvgText } from "react-native-svg";
import { HourlyWeatherItem } from "../types/weather";

interface DailyTemperatureChartProps {
	hourly: HourlyWeatherItem[];
}

export function DailyTemperatureChart({ hourly }: DailyTemperatureChartProps) {
	const { width } = useWindowDimensions();
	const chartWidth = Math.max(260, width - 56);
	const chartHeight = 165;
	const padLeft = 36;
	const padRight = 16;
	const padTop = 18;
	const padBottom = 26;

	if (hourly.length === 0) {
		return <View />;
	}

	const temps = hourly.map((item) => item.temperature);
	const rawMin = Math.min(...temps);
	const rawMax = Math.max(...temps);
	const minTemp = Math.floor(rawMin - 1);
	const maxTemp = Math.ceil(rawMax + 1);
	const range = Math.max(1, maxTemp - minTemp);

	const plotWidth = chartWidth - padLeft - padRight;
	const plotHeight = chartHeight - padTop - padBottom;

	const getX = (index: number): number => {
		if (hourly.length <= 1) {
			return padLeft + plotWidth / 2;
		}
		return padLeft + (index / (hourly.length - 1)) * plotWidth;
	};

	const getY = (temp: number): number => {
		return padTop + plotHeight - ((temp - minTemp) / range) * plotHeight;
	};

	const points = hourly
		.map((item, idx) => `${getX(idx)},${getY(item.temperature)}`)
		.join(" ");

	const midTemp = Math.round((minTemp + maxTemp) / 2);
	const yTicks = [maxTemp, midTemp, minTemp];

	return (
		<View style={styles.card}>
			<Text style={styles.title}>Today temperatures</Text>
			<Svg width={chartWidth} height={chartHeight}>
				{yTicks.map((tick, index) => {
					const y = getY(tick);
					return (
						<Line
							key={`grid-${index}`}
							x1={padLeft}
							y1={y}
							x2={chartWidth - padRight}
							y2={y}
							stroke="rgba(255,255,255,0.15)"
							strokeWidth={1}
						/>
					);
				})}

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
					stroke="#ffca28"
					strokeWidth={2.5}
					points={points}
				/>

				{hourly.map((item, idx) => {
					const showDot = idx % 3 === 0 || idx === hourly.length - 1;
					if (!showDot) {
						return null;
					}
					const x = getX(idx);
					const y = getY(item.temperature);
					return (
						<Circle
							key={`pt-${item.time}`}
							cx={x}
							cy={y}
							r={3.5}
							fill="#ffca28"
						/>
					);
				})}

				{hourly.map((item, idx) => {
					if (idx % 4 !== 0) {
						return null;
					}
					return (
						<SvgText
							key={`xlabel-${item.time}`}
							x={getX(idx)}
							y={chartHeight - 6}
							fill="#cfd8dc"
							fontSize={10}
							textAnchor="middle"
						>
							{item.time}
						</SvgText>
					);
				})}
			</Svg>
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
});
