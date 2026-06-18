import { View, Text, ScrollView, StyleSheet, Pressable } from "react-native";

export default function DetalhesRepo({ route, navigation }) {
  const { repo } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.botaoVoltar}>{"<-"} Voltar</Text>
        </Pressable>
        <Text style={styles.nome}>{repo.name}</Text>
      </View>
      {repo.description && (
        <Text style={styles.descricao}>{repo.description}</Text>
      )}
      <View style={styles.secao}>
        <Text style={styles.label}>Linguagem</Text>
        <Text style={styles.valor}>{repo.language || "—"}</Text>
      </View>
      <View style={styles.secao}>
        <Text style={styles.label}>Estrelas</Text>
        <Text style={styles.valor}>{repo.stargazers_count}</Text>
      </View>
      <View style={styles.secao}>
        <Text style={styles.label}>Forks</Text>
        <Text style={styles.valor}>{repo.forks_count}</Text>
      </View>
      <View style={styles.secao}>
        <Text style={styles.label}>Visibilidade</Text>
        <Text style={styles.valor}>{repo.private ? "Privado" : "Público"}</Text>
      </View>
      <View style={styles.secao}>
        <Text style={styles.label}>Criado em</Text>
        <Text style={styles.valor}>
          {new Date(repo.created_at).toLocaleDateString("pt-BR")}
        </Text>
      </View>
      <View style={styles.secao}>
        <Text style={styles.label}>Atualizado em</Text>
        <Text style={styles.valor}>
          {new Date(repo.updated_at).toLocaleDateString("pt-BR")}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 48,
  },
  botaoVoltar:{
    marginBottom: 10
  },
  nome: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 8,
  },
  descricao: {
    fontSize: 14,
    color: "#666",
    marginBottom: 24,
  },
  secao: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  label: {
    fontSize: 14,
    color: "#666",
  },
  valor: {
    fontSize: 14,
    fontWeight: "500",
  },
});
