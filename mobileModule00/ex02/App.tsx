import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

type ButtonType = 'number' | 'operator' | 'action' | 'equal';

type CalculatorButtonProps = {
    value: string;
    type?: ButtonType;
    flex?: number;
};

export default function App() {
    const CalculatorButton = ({ value, type = 'number', flex = 1 }: CalculatorButtonProps) => (
        <Pressable
            style={({ pressed }) => [
                styles.button,
                { flex },
                type === 'operator' && styles.operatorButton,
                type === 'action' && styles.actionButton,
                type === 'equal' && styles.equalButton,
                pressed && styles.buttonPressed
            ]}
            onPress={() => console.log('Button pressed:', value)}
        >
            <Text style={styles.buttonText}>{value}</Text>
        </Pressable>
    );

    return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.container}>
				<StatusBar style="light" />

				<View style={styles.header}>
					<Text style={styles.headerTitle}>Calculator</Text>
				</View>

				<View style={styles.display}>
					<Text style={styles.expression}>0</Text>
					<Text style={styles.result}>0</Text>
				</View>

				<View style={styles.keypad}>
					<View style={styles.row}>
						<CalculatorButton value="AC" type="action" />
						<CalculatorButton value="C" type="action" />
						<CalculatorButton value="/" type="operator" />
						<CalculatorButton value="*" type="operator" />
					</View>

					<View style={styles.row}>
						<CalculatorButton value="7" />
						<CalculatorButton value="8" />
						<CalculatorButton value="9" />
						<CalculatorButton value="-" type="operator" />
					</View>

					<View style={styles.row}>
						<CalculatorButton value="4" />
						<CalculatorButton value="5" />
						<CalculatorButton value="6" />
						<CalculatorButton value="+" type="operator" />
					</View>

					<View style={styles.row}>
						<CalculatorButton value="1" />
						<CalculatorButton value="2" />
						<CalculatorButton value="3" />
						<CalculatorButton value="=" type="equal" />
					</View>

					<View style={styles.row}>
						<CalculatorButton value="0" flex={2} />
						<CalculatorButton value="." />
					</View>
				</View>
			</SafeAreaView>
		</SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#171717'
    },
    header: {
		padding: 20,
		alignItems: 'center'
	},
    headerTitle: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: 'bold'
    },
    display: {
        flex: 1,
        minHeight: 140,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        padding: 25
    },
    expression: {
        color: '#AAAAAA',
        fontSize: 28,
        marginBottom: 10
    },
    result: {
        color: '#FFFFFF',
        fontSize: 45,
        fontWeight: 'bold'
    },
    keypad: {
        width: '100%',
        maxWidth: 550,
        alignSelf: 'center',
        padding: 10,
        gap: 10
    },
    row: {
        flexDirection: 'row',
        gap: 10
    },
    button: {
        flex: 1,
        minHeight: 60,
        aspectRatio: 1.5,
        backgroundColor: '#333333',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: '600'
    },
    operatorButton: {
        backgroundColor: '#E89B36'
    },
    actionButton: {
        backgroundColor: '#555555'
    },
    equalButton: {
        backgroundColor: '#7FB069'
    },
    buttonPressed: {
        opacity: 0.6
    }
});
