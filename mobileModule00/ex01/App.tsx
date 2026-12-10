import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
	const [text, setText] = useState('A simple text');

	function changeText() {
		setText((currentText) =>
		currentText === 'A simple text' ? 'Hello World!' : 'A simple text'
		);
	}

	return (
		<View style={styles.container}>
			<Text style={styles.title}>{text}</Text>
			<Pressable
				style={styles.button}
				onPress={changeText}
			>
				<Text style={styles.buttonText}>Click Me</Text>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fff',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 18
	},
	title: {
		color: 'white',
		fontSize: 32,
		fontWeight: 'bold',
		backgroundColor: '#02020B',
		padding: 14,
		borderRadius: 12
	},
	button: {
		backgroundColor: '#7FB069',
		padding: 20,
		borderRadius: 12,
		alignItems: 'center',
		justifyContent: 'center',
	},
	buttonText: {
		color: 'white',
		fontSize: 18,
		fontWeight: 'bold',
	},
});
