import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface CalendarViewProps {
	selectedDateKey: string;
	markedDateKeys: ReadonlySet<string>;
	onSelectDate: (dateKey: string) => void;
}

const WEEK_DAYS: readonly string[] = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat",
];

export function toLocalDateKey(date: Date): string {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

export function CalendarView({ selectedDateKey, markedDateKeys, onSelectDate }: CalendarViewProps) {
	const [visibleMonth, setVisibleMonth] = useState<Date>(() => {
		const now = new Date();
		return new Date(now.getFullYear(), now.getMonth(), 1);
	});

	const todayKey = useMemo(() => toLocalDateKey(new Date()), []);

	const calendarCells = useMemo(() => {
		const year = visibleMonth.getFullYear();
		const month = visibleMonth.getMonth();
		const firstDayWeekday = new Date(year, month, 1).getDay();
		const daysInMonth = new Date(year, month + 1, 0).getDate();

		const cells: Array<{ key: string; dayNumber: number | null; dateKey: string | null }> = [];

		for (let i = 0; i < firstDayWeekday; i += 1) {
			cells.push({
				key: `empty-start-${i}`,
				dayNumber: null,
				dateKey: null,
			});
		}

		for (let day = 1; day <= daysInMonth; day += 1) {
			const current = new Date(year, month, day);
			const dateKey = toLocalDateKey(current);
			cells.push({
				key: dateKey,
				dayNumber: day,
				dateKey,
			});
		}

		while (cells.length % 7 !== 0) {
			cells.push({
				key: `empty-end-${cells.length}`,
				dayNumber: null,
				dateKey: null,
			});
		}

		return cells;
	}, [visibleMonth]);

	const monthTitle = visibleMonth.toLocaleDateString("en-US", {
		month: "long",
		year: "numeric",
	});

	const handlePrevMonth = (): void => {
		setVisibleMonth(
			(prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
		);
	};

	const handleNextMonth = (): void => {
		setVisibleMonth(
			(prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
		);
	};

	return (
		<View style={styles.container}>
			<View style={styles.monthHeader}>
				<Pressable onPress={handlePrevMonth} hitSlop={8} style={styles.navBtn}>
					<Text style={styles.navText}>{"<"}</Text>
				</Pressable>

				<Text style={styles.monthTitle}>{monthTitle}</Text>

				<Pressable onPress={handleNextMonth} hitSlop={8} style={styles.navBtn}>
					<Text style={styles.navText}>{">"}</Text>
				</Pressable>
			</View>

			<View style={styles.weekRow}>
				{WEEK_DAYS.map((day) => (
					<Text key={day} style={styles.weekDayText}>
						{day}
					</Text>
				))}
			</View>

			<View style={styles.grid}>
				{calendarCells.map((cell) => {
					if (cell.dayNumber === null || cell.dateKey === null) {
						return <View key={cell.key} style={styles.dayCell} />;
					}

					const isSelected = cell.dateKey === selectedDateKey;
					const isToday = cell.dateKey === todayKey;
					const hasNotes = markedDateKeys.has(cell.dateKey);

					return (
						<Pressable
							key={cell.key}
							onPress={() => onSelectDate(cell.dateKey as string)}
							style={[
								styles.dayCell,
								isToday && !isSelected && styles.todayCell,
								isSelected && styles.selectedCell,
							]}
						>
							<Text
								style={[
									styles.dayText,
									isSelected && styles.selectedDayText,
								]}
							>
								{cell.dayNumber}
							</Text>
							{hasNotes && (
								<View
									style={[
										styles.markerDot,
										isSelected && styles.markerDotSelected,
									]}
								/>
							)}
						</Pressable>
					);
				})}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: "#ffffff",
		borderRadius: 12,
		borderWidth: 1,
		borderColor: "#cfd8dc",
		padding: 12,
		marginBottom: 12,
	},
	monthHeader: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		marginBottom: 10,
		paddingHorizontal: 4,
	},
	navBtn: {
		paddingHorizontal: 12,
		paddingVertical: 4,
		borderRadius: 6,
		backgroundColor: "#eceff1",
	},
	navText: {
		fontSize: 16,
		fontWeight: "700",
		color: "#263238",
	},
	monthTitle: {
		fontSize: 16,
		fontWeight: "700",
		color: "#263238",
	},
	weekRow: {
		flexDirection: "row",
		marginBottom: 6,
	},
	weekDayText: {
		width: "14.2857%",
		textAlign: "center",
		fontSize: 12,
		fontWeight: "600",
		color: "#607d8b",
	},
	grid: {
		flexDirection: "row",
		flexWrap: "wrap",
	},
	dayCell: {
		width: "14.2857%",
		height: 40,
		justifyContent: "center",
		alignItems: "center",
		borderRadius: 20,
	},
	todayCell: {
		borderWidth: 1,
		borderColor: "#43a047",
	},
	selectedCell: {
		backgroundColor: "#43a047",
	},
	dayText: {
		fontSize: 14,
		color: "#263238",
		fontWeight: "500",
	},
	selectedDayText: {
		color: "#ffffff",
		fontWeight: "700",
	},
	markerDot: {
		width: 5,
		height: 5,
		borderRadius: 2.5,
		backgroundColor: "#43a047",
		marginTop: 2,
	},
	markerDotSelected: {
		backgroundColor: "#ffffff",
	},
});
