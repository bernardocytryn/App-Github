import { View, Text, Pressable, StyleSheet } from "react-native";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import LabelInput from "../components/LabelInput";
import BotaoLaranja from "../components/BotaoLaranja";

export default function Autenticacao({ navigation }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [msgErro, setMsgErro] = useState("");
  const { login } = useAuth();

  async function handleLogin() {
    if (usuario === "" || senha === "") {
      setMsgErro("Preencha todos os campos");
      return;
    }

    try {
      await login(usuario, senha);
    } catch (error) {
      setMsgErro(error.message);
    }
  }
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Login</Text>
      <LabelInput label={"Usuário"} value={usuario} onChangeText={setUsuario} />
      <LabelInput
        label={"Senha"}
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />
      <Pressable onPress={() => navigation.navigate("CadastroUsuario")}>
        <Text style={styles.link}>Cadastrar-se</Text>
      </Pressable>
      <BotaoLaranja texto="Entrar" onPress={handleLogin} />
      {msgErro ? <Text style={styles.msgErro}>{msgErro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "90%",
    padding: 32,
    borderRadius: 16,
    boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
    margin: "auto",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "500",
    marginBottom: 32,
    textAlign: "center",
  },
  link: {
    textDecorationLine: "underline",
    color: "#0969da",
    marginBottom: 16,
    textAlign: "center",
  },
  msgErro: {
    color: "#A32D2D",
    fontSize: 13,
    marginTop: 8,
    textAlign: "center",
  },
});
