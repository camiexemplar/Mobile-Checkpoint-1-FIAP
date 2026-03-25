import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useState } from "react";
import { TipCard } from "../components/TipCard";
import { LinearGradient } from "expo-linear-gradient";


const tips = [
  "A história da sociedade até os nossos dias é a história da luta de classes.",
  "As revoluções são a locomotiva da história.",
  "Deve-se temer a velhice, porque ela nunca vem só. Bengalas são provas de idade e não de prudência.",
  "Tente mover o mundo, o primeiro passo será mover a si mesmo.",
  "Não espere por uma crise para descobrir o que é importante em sua vida.",
  "Você vive hoje uma vida que gostaria de viver por toda a eternidade?",
  "Nenhum vento sopra a favor de quem não sabe para onde ir.",
  "Faça, porque se você não fizer, em breve, o resto será silêncio.",
  "Acredite em milagres, mas não dependa deles.",
];

export default function TipScreen() {
  const [currentTip, setCurrentTip] = useState<string>(
    "Clique para receber uma dica inspiradora!"
  );

  const generateTip = () => {
    const index = Math.floor(Math.random() * tips.length);
    setCurrentTip(tips[index]);
  };

  return (
    <LinearGradient
      colors={["#f6f9fc", "#cbdffe","#deeeff"]}
      style={styles.container}
    >
      <Text style={styles.title}>Gerador de Dicas</Text>

      <View style={styles.center}>
        <TipCard tip={currentTip} />
      </View>

      <TouchableOpacity style={styles.button} onPress={generateTip}>
        <Text style={styles.buttonText}>Nova Dica</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#deeeff",
    paddingVertical: 60,
    paddingHorizontal: 20,
    justifyContent: "space-between",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },

  button: {
    width: "100%",
    backgroundColor: "#3B82F6",
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
    elevation: 3,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});