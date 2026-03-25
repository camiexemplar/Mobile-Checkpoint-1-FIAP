import { SafeAreaView, StyleSheet } from "react-native";
import TipScreen from "./src/screens/TipScreen"; // ajusta o caminho se precisar

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <TipScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});