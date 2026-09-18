import { Image, StyleSheet, Text, View } from "react-native";


interface Movie {
    id: number;
    title: string;
    image: string;
    rate: string;
}

export default function CardMovie({movie}:{movie: Movie}) {
    return (
        <View style={styles.card}>
            <Image
                source={{ uri: movie.image}}
                style={styles.imageCard} />
            <Text numberOfLines={1} style={styles.cardTitle}>{movie.title}</Text><br />
            <Text style={styles.rate}>{movie.rate}</Text>
        </View >
    )
}

const styles = StyleSheet.create({
    card: {
        width: 120,
        marginHorizontal: 8,
        backgroundColor: "#fff",
        borderRadius: 8,
        alignItems: "center",
        marginTop: 16,
        textShadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 3,
        shadowOffset: {
            width: 0,
            height: 2,
        }
    },
    imageCard: {
        width: 100,
        height: 150,
        borderRadius: 8,
    },
    rate: {
        fontSize: 16,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "bold",
    }
});
