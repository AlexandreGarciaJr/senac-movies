import { Image, StyleSheet, Text, View } from "react-native";

export default function SessionTitle({children: title}:{children: string}){
    return(
              <Text style={styles.sessionTitle}>{title}</Text>
    )
}

const styles = StyleSheet.create({
  sessionTitle:{
    fontSize: 20,
    fontWeight: "bold",
  }
});
