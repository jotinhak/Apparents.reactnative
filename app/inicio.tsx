import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
} from "react-native";
import { MoreVertical, MessageCircle, Book, HeartPulse } from "lucide-react-native"; // ícone de três pontinhos

export default function Home() {
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* Botão de menu (três pontinhos) */}
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => setMenuVisible(true)}
      >
        <MoreVertical color="#fff" size={28} />
      </TouchableOpacity>

      {/* Título e subtítulo */}
      <Text style={styles.title}>Apparents</Text>
      <Text style={styles.subtitle}>Bem-vindo! Comece sua jornada conosco.</Text>

      {/* Botões principais */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Chat 💬</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Guia de Saúde 🩺</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Artigos 📚</Text>
        </TouchableOpacity>
      </View>

      {/* Artigo estático */}
      <ScrollView style={styles.articleContainer}>
        <Text style={styles.articleTitle}>
          📰 Importância da saúde mental
        </Text>
        <Text style={styles.articleText}>
          A saúde mental é essencial para o bem-estar geral. Reservar um tempo
          para cuidar de si mesmo e buscar apoio profissional quando necessário
          pode transformar a sua qualidade de vida.
        </Text>
      </ScrollView>

      {/* Modal do menu */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setMenuVisible(false)}
        >
          <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuText}> Configurações</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuText}> Mudar Perfil</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuText}> Sair</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // Fundo e estrutura principal
  container: {
    flex: 1,
    backgroundColor: "#1544bb",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    paddingHorizontal: 20,
  },

  // Botão de três pontinhos
  menuButton: {
    position: "absolute",
    top: 50,
    right: 20,
  },

  // Título
  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },

  // Subtítulo
  subtitle: {
    color: "#dbe3ff",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 40,
  },

  // Botões principais
  buttonsContainer: {
    width: "100%",
    alignItems: "center",
    gap: 12,
    marginBottom: 30,
  },

  button: {
    backgroundColor: "#5683F8",
    paddingVertical: 14,
    width: "80%",
    borderRadius: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  // Artigo
  articleContainer: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 16,
    padding: 20,
    width: "90%",
    maxHeight: 180,
  },
  articleTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  articleText: {
    color: "#f5f6ff",
    fontSize: 14,
    lineHeight: 20,
  },

  // Modal (menu de opções)
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
  },
  menuContainer: {
    backgroundColor: "#fff",
    marginTop: 70,
    marginRight: 20,
    borderRadius: 12,
    paddingVertical: 10,
    width: 180,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 8,
  },
  menuItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  menuText: {
    fontSize: 15,
    color: "#0c1e4b",
  },
});