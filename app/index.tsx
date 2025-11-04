import { View, Text, TouchableOpacity, ImageBackground, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/images/fundo1.png")} // coloque a imagem nessa pasta
      style={styles.container}
      resizeMode="cover">
      <Text style={styles.title}>Apparents</Text>


      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/login")}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Início</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  title: {
    fontSize: 40,
    marginBottom: 30,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "transparent",

    // Simulação de gradiente no texto
    color: "#1544bb", // fallback
  },
  button: {
    backgroundColor: "#5683F8",
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 80,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "500",
    textAlign: "center",
  },
});