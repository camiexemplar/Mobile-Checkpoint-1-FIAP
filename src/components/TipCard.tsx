import { View, Text, StyleSheet } from "react-native";
import Octicons from '@expo/vector-icons/Octicons';

type TipCardProps = {
  tip: string;
};

export const TipCard = ({ tip }: TipCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.iconContainer}>
        <Octicons name="light-bulb" size={40} color="#dba510" />
      </View>

      <Text style={styles.text}>{tip}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#F1F3F6",
    borderRadius: 30,
    paddingVertical: 120,
    paddingHorizontal: 25,
    alignItems: "center",
    position: "relative",
  },

  text: {
    fontSize: 21,
    fontWeight: '600',
    textAlign: "center",
    color: "#26304b",
    lineHeight: 22,
    marginTop: 25,
  },

  iconContainer: {
    position: "absolute",
    top: -40,
    backgroundColor: "#fff1d6",
    opacity: 0.8,
    borderWidth: 5,
    borderColor: "#EEE",
    padding: 20,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },
});