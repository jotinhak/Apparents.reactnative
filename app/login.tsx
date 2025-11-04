import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");


  const handleSubmit = () => {
    console.log("Nome:", nome);
    console.log("Email:", email);
  };

  return (
    <ImageBackground
      source={require("../assets/images/fundo1.png")}
      style={styles.containerLogin}
      resizeMode="cover"
      imageStyle={{ opacity: 0.7 }}
    >
      <Text style={styles.title}>Login</Text>

      <View style={styles.formLogin}>
        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={nome}
          onChangeText={setNome}
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/inicio")}
        activeOpacity={0.8}
        >
            <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>


        <Text style={styles.cadastroLink}>
          Não possui uma conta?{" "}
          <Text
            style={styles.cadastroLinkHighlight}
            onPress={() => router.push("/Cadastro")}
          >
            Faça seu cadastro
          </Text>
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  // 🟦 Fundo principal com a imagem e centralização
  containerLogin: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },

  // 🟨 Título "Login"
  title: {
    color: "#0c1e4b",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 32,
    textAlign: "center",
  },

  // 🟩 Caixa do formulário
  formLogin: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "85%",
    maxWidth: 240,
    minHeight: 230,
    maxHeight: 470,
    padding: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 16,
    shadowColor: "#ffffff0e",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },

  // 🟧 Campos de input
  input: {
    width: "100%",
    height: 45,
    marginTop: 8,
    marginBottom: 2,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 15,
    backgroundColor: "#fff",
  },

  // 🟥 Botão
  button: {
    backgroundColor: "#5683F8",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginTop: 24,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },

  // 🟪 Texto “Não possui uma conta?”
  cadastroLink: {
    marginTop: 18,
    fontSize: 14,
    color: "#0c1e4b",
    textAlign: "center",
  },

  cadastroLinkHighlight: {
    color: "#5683F8",
    fontWeight: "bold",
  },
});