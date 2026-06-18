import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import LabelInput from "../components/LabelInput";
import BotaoLaranja from "../components/BotaoLaranja";
import { useGithub } from "../context/GithubContext";

export default function Perfil() {
  const [token, setToken] = useState("");
  const [feedbackConexao, setFeedbackConexao] = useState("");
  const { fetchUser } = useGithub();

  async function handleConexao() {
    if (token === "") {
      setFeedbackConexao("Preencha todos os campos");
      return;
    }

    const formatoValido = /^(ghp_|github_pat_)[a-zA-Z0-9_]+$/.test(token);
    if (!formatoValido) {
      setFeedbackConexao("Token inválido.");
      return;
    }

    try {
      await fetchUser(token);
      setFeedbackConexao("Conta conectada!");
    } catch (error) {
      setFeedbackConexao(error.message);
    }
  }
  return (
    <View style={styles.tela}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Conectar GitHub</Text>
        <LabelInput
          label="Token do Github"
          value={token}
          onChangeText={setToken}
          secureTextEntry
        />
        <BotaoLaranja texto="Conectar" onPress={handleConexao} />
        {feedbackConexao !== "Conta conectada!" ? (
          <Text style={styles.msgErro}>{feedbackConexao}</Text>
        ) : (
          <Text style={styles.msgSucesso}>{feedbackConexao}</Text>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  tela: {
    flex: 1,
    justifyContent: "center",
    paddingBottom: 60,
    padding: 24,
    marginTop: 50
  },
  container: {
    width: "100%",
    padding: 24,
    borderRadius: 16,
    boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "500",
    marginBottom: 32,
  },
  msgErro: {
    marginTop: 8,
    color: "#A32D2D",
    fontSize: 13,
    textAlign: "center",
  },
  msgSucesso: {
    marginTop: 8,
    color: "#50b826",
    fontSize: 13,
    textAlign: "center",
  },
});
