import { Image, StyleSheet, Text, View } from "react-native";
import CardMovie from "./components/card-movie";
import SessionTitle from "./components/session-title";

export default function Index() {

  const movies = [{
    id: 1,
    title: "Homem Aranha: um novo dia",
    image: "https://media.themoviedb.org/t/p/w220_and_h330_face/x0nvYzQpyJc5pdT9lMnkMuYAg0O.jpg",
    rate: "⭐⭐⭐",
  },
  {
    id: 1,
    title: "Odisseia",
    image: "https://media.themoviedb.org/t/p/w220_and_h330_face/muMwJAiMtReEHLKpKMWt2rMkYF7.jpg",
    rate: "⭐⭐⭐⭐",
  },
  ]

  return (
    <View style={styles.container}>

      <Text style={styles.title}>SENAC Movies</Text>

      <SessionTitle>Lançamento</SessionTitle>
      <View style={styles.cardContainer}>
        {movies.map(movie => <CardMovie movie={movie}/>)}
      </View>

      <SessionTitle>Drama</SessionTitle>
      <View style={styles.cardContainer}>
        {movies.map(movie => <CardMovie movie={movie}/>)}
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
  cardContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 8,
    flexWrap: "wrap",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: '#ff0066',
  },
  sessionTitle:{
    fontSize: 20,
    fontWeight: "bold",
  }
});
