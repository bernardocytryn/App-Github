import { Pressable, Text, StyleSheet } from "react-native";

export default function BotaoLaranja({ onPress, texto }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.botao,
        pressed && styles.botaoPressionado,
      ]}
    >
      <Text style={styles.textoBotao}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    alignItems: "center",
    backgroundColor: "orange",
    padding: 14,
    borderRadius: 8,
    width: "100%",
  },
  botaoPressionado: {
    backgroundColor: "#cc8400",
  },
  textoBotao: {
    fontWeight: "500",
    fontSize: 16,
  },
});
