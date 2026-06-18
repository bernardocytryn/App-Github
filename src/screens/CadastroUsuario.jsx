import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import LabelInput from "../components/LabelInput";
import BotaoLaranja from "../components/BotaoLaranja";

export default function CadastroUsuario({ navigation }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [msgErro, setMsgErro] = useState("");
  const { cadastrar } = useAuth();

  function handleCadastro() {
    if (usuario === "" || senha === "") {
      setMsgErro("Preencha todos os campos");
      return;
    }
    cadastrar(usuario, senha);
    navigation.navigate("Autenticacao");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Criar conta</Text>
      <View style={styles.inputs}>
        <LabelInput
          label={"Usuário"}
          value={usuario}
          onChangeText={setUsuario}
          autoCapitalize="none"
        />
        <LabelInput
          label={"Senha"}
          value={senha}
          onChangeText={setSenha}
          autoCapitalize="none"
          secureTextEntry
        />
      </View>
      <Pressable onPress={() => navigation.navigate("Autenticacao")}>
        <Text style={styles.link}>Já tenho uma conta</Text>
      </Pressable>
      <BotaoLaranja texto="Cadastrar" onPress={handleCadastro} />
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
    textAlign: "center"
  },
  link: {
    textDecorationLine: "underline",
    color: "#0969da",
    marginBottom: 16,
    textAlign: "center"
  },
  msgErro: {
    color: "#A32D2D",
    fontSize: 13,
    marginTop: 16,
    textAlign: "center",
  },
});
