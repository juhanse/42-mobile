import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { KEYPAD_ROWS, DisplayFontSizes, KeyLabel } from "./utils/calculator";
import { appendKeyToExpression, evaluateExpression } from "./utils/expressionEvaluator";

export default function App(): React.JSX.Element {
	const { width, height } = useWindowDimensions();
	const [expression, setExpression] = useState<string>("0");
	const [result, setResult] = useState<string>("0");

	const isLandscape = width > height;

	const handleKeyPress = (label: KeyLabel): void => {
		if (label === "") {
			return;
		}

		console.log(`button pressed :${label}`);

		if (label === "AC") {
			setExpression("0");
			setResult("0");
			return;
		}

		if (label === "C") {
			setExpression((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
			return;
		}

		if (label === "=") {
			setResult(evaluateExpression(expression));
			return;
		}

		setExpression((prev) => appendKeyToExpression(prev, label));
	};

	const shortestSide = Math.min(width, height);
	const fontSizes: DisplayFontSizes = { 
		expression: isLandscape ? Math.max(20, shortestSide * 0.06) : Math.max(24, width * 0.07),
		result: isLandscape ? Math.max(22, shortestSide * 0.07) : Math.max(28, width * 0.085)
	};

	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.container}>
				<View style={styles.appBar}>
					<Text style={styles.appBarTitle}>Calculator</Text>
				</View>

				<View style={[styles.displayContainer, isLandscape && styles.displayContainerLandscape]}>
					<Text
						style={[styles.expressionText, { fontSize: fontSizes.expression }]}
						numberOfLines={2}
						adjustsFontSizeToFit
					>
					{expression}
					</Text>
					<Text
						style={[styles.resultText, { fontSize: fontSizes.result }]}
						numberOfLines={1}
						adjustsFontSizeToFit
					>
					{result}
					</Text>
				</View>

				<View style={styles.keypad}>
					{KEYPAD_ROWS.map((row, rowIndex) => (
					<View key={rowIndex} style={styles.row}>
						{row.map((label, colIndex) => {
						const isEmpty = label === "";
						const isClear = label === "C";
						const isAllClear = label === "AC";
						const isOperatorKey = label === "+" || label === "-" || label === "*" || label === "/" || label === "=";

						return (
							<TouchableOpacity
								key={`${rowIndex}-${colIndex}`}
								style={[styles.key, isEmpty && styles.emptyKey]}
								activeOpacity={isEmpty ? 1 : 0.6}
								disabled={isEmpty}
								onPress={() => handleKeyPress(label)}
							>
								<Text
									style={[
										styles.keyText,
										isOperatorKey && styles.operatorKeyText,
										isClear && styles.clearKeyText,
										isAllClear && styles.allClearKeyText,
									]}
								>
									{label}
								</Text>
							</TouchableOpacity>
						);
						})}
					</View>
					))}
				</View>
			</SafeAreaView>
		</SafeAreaProvider>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#2f4148",
	},
	appBar: {
		height: 54,
		backgroundColor: "#546e7a",
		justifyContent: "center",
		alignItems: "center",
		elevation: 2,
	},
	appBarTitle: {
		color: "#ffffff",
		fontSize: 20,
		fontWeight: "600",
	},
	displayContainer: {
		flex: 2,
		backgroundColor: "#2c3e44",
		paddingHorizontal: 16,
		paddingVertical: 12,
		justifyContent: "space-between",
		alignItems: "flex-end",
	},
	displayContainerLandscape: {
		flex: 1.2,
		paddingVertical: 8,
	},
	expressionText: {
		color: "#cfd8dc",
		fontWeight: "400",
		textAlign: "right",
	},
	resultText: {
		color: "#90a4ae",
		fontWeight: "500",
		textAlign: "right",
	},
	keypad: {
		flex: 3,
		backgroundColor: "#546e7a",
		paddingVertical: 4,
	},
	row: {
		flex: 1,
		flexDirection: "row",
	},
	key: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		minHeight: 44,
	},
	emptyKey: {
		opacity: 0,
	},
	keyText: {
		color: "#263238",
		fontSize: 20,
		fontWeight: "500",
	},
	clearKeyText: {
		color: "#b71c1c",
		fontWeight: "600",
	},
	allClearKeyText: {
		color: "#b71c1c",
		fontWeight: "700",
	},
	operatorKeyText: {
		color: "#ffffff",
		fontWeight: "600",
	},
});
