
import { View, Image, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";

type BackgroundProps = {
    url?: string | null;
};

export const Background = ({ url }: BackgroundProps) => {
    const source =
        typeof url === "string" && url.length > 0
            ? { uri: url }
            : require("../../assets/background.jpg");

    return (
        <View style={styles.container}>
            <Image
                source={source}
                style={styles.image}
                resizeMode="cover"
            />

            <BlurView
                intensity={80}
                tint="dark"
                style={StyleSheet.absoluteFill}
            >
                <View style={styles.overlay} />
            </BlurView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFill,
        zIndex: -1,
    },
    image: {
        ...StyleSheet.absoluteFill,
        width: "100%",
        height: "100%",
    },
    overlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "rgba(30, 30, 30, 0.5)",
    },
});
