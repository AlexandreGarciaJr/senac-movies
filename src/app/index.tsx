import { StyleSheet, Text, View, Image } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SENAC Movies</Text>

      <View style={styles.card}>
        <Image
          source={{ uri: "https://media.themoviedb.org/t/p/w220_and_h330_face/x0nvYzQpyJc5pdT9lMnkMuYAg0O.jpg" }}
          style={styles.imageCard} />
        <Text numberOfLines={1} style={styles.cardTitle}>Homem Aranha: um novo dia</Text><br />
        <Text style={styles.rate}>⭐⭐⭐</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={{ uri: "https://media.themoviedb.org/t/p/w220_and_h330_face/muMwJAiMtReEHLKpKMWt2rMkYF7.jpg" }}
          style={styles.imageCard} />
        <Text numberOfLines={1} style={styles.cardTitle}>Odisséia</Text><br />
        <Text style={styles.rate}>⭐⭐⭐⭐</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: 120,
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
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: '#ff0066',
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
