import {
  RefreshControl,
  View,
  TextInput,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { useGithub } from "../context/GithubContext";
import { Swipeable } from "react-native-gesture-handler";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";

export default function Repos() {
  const navigation = useNavigation();
  const { state, fetchRepos } = useGithub();
  const { repos, user, loading } = state;
  const [valorInput, setValorInput] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [ordem, setOrdem] = useState("alfabetica");
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const numColunas = isLandscape ? 2 : 1;

  const reposFiltrados = repos.filter((repo) =>
    repo.name.toLowerCase().includes(valorInput.toLowerCase()),
  );

  const reposOrdenados = [...reposFiltrados].sort((a, b) => {
    if (ordem === "alfabetica") {
      return a.name.localeCompare(b.name);
    }
    if (ordem === "estrelas") {
      return b.stargazers_count - a.stargazers_count;
    }
    if (ordem === "recentes") {
      return new Date(b.created_at) - new Date(a.created_at);
    }
    return 0;
  });

  const pagina = Math.ceil(repos.length / 30) + 1;
  const total = user?.public_repos || 0;
  const porcentagem =
    total > 0 ? Math.min((repos.length / total) * 100, 100) : 0;

  useEffect(() => {
    if (state.token) fetchRepos(1);
  }, [state.token]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchRepos(1);
    setRefreshing(false);
  };

  function carregarMais() {
    if (!loading && repos.length < total) {
      fetchRepos(pagina);
    }
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.tela}>
        <View style={styles.barraContainer}>
          <View style={[styles.barra, { width: `${porcentagem}%` }]} />
        </View>
        <Text style={styles.porcentagem}>
          {repos.length} de {total} ({Math.round(porcentagem)}%)
        </Text>
        <TextInput
          style={styles.input}
          value={valorInput}
          onChangeText={setValorInput}
          placeholder="Pesquisar repositório"
        />
        <View style={styles.filtros}>
          <Pressable
            onPress={() => setOrdem("alfabetica")}
            style={[
              styles.botaoFiltro,
              ordem === "alfabetica" && styles.botaoAtivo,
            ]}
          >
            <Text
              style={[
                styles.textoFiltro,
                ordem === "alfabetica" && styles.textoAtivo,
              ]}
            >
              A-Z
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setOrdem("estrelas")}
            style={[
              styles.botaoFiltro,
              ordem === "estrelas" && styles.botaoAtivo,
            ]}
          >
            <Text
              style={[
                styles.textoFiltro,
                ordem === "estrelas" && styles.textoAtivo,
              ]}
            >
              Estrelas
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setOrdem("recentes")}
            style={[
              styles.botaoFiltro,
              ordem === "recentes" && styles.botaoAtivo,
            ]}
          >
            <Text
              style={[
                styles.textoFiltro,
                ordem === "recentes" && styles.textoAtivo,
              ]}
            >
              Recentes
            </Text>
          </Pressable>
        </View>
        <FlatList
          data={reposOrdenados}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          keyExtractor={(item) => item.id.toString()}
          onEndReached={carregarMais}
          onEndReachedThreshold={0.1}
          renderItem={({ item }) => (
            <Swipeable
              renderLeftActions={() => (
                <View style={{ width: 1, backgroundColor: "transparent" }} />
              )}
              onSwipeableOpen={() =>
                navigation.navigate("DetalhesRepo", { repo: item })
              }
            >
              <View style={styles.card}>
                <Text style={styles.nome}>{item.name}</Text>
                {item.description && (
                  <Text style={styles.descricao}>{item.description}</Text>
                )}
                <View style={styles.info}>
                  <Text style={styles.linguagem}>{item.language || "—"}</Text>
                  <Text style={styles.estrelas}>
                    ⭐ {item.stargazers_count}
                  </Text>
                </View>
              </View>
            </Swipeable>
          )}
        />
        {loading && !refreshing && (
          <Text style={styles.carregando}>Carregando...</Text>
        )}
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 16,
  },
  barraContainer: {
    height: 8,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    marginBottom: 4,
    overflow: "hidden",
  },
  barra: {
    height: "100%",
    backgroundColor: "#2da44e",
    borderRadius: 4,
  },
  porcentagem: {
    fontSize: 12,
    color: "#666",
    marginBottom: 16,
    textAlign: "right",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#57bdf886",
    borderRadius: 8,
    backgroundColor: "#dfdddd",
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
  },
  filtros: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  botaoFiltro: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 8,
    backgroundColor: "#eee",
    alignItems: "center",
  },
  botaoAtivo: {
    backgroundColor: "#0969da",
  },
  textoFiltro: {
    fontSize: 13,
    color: "#666",
    fontWeight: "500",
  },
  textoAtivo: {
    color: "#fff",
  },
  card: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  descricao: {
    fontSize: 13,
    color: "#666",
    marginBottom: 8,
  },
  info: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  linguagem: {
    fontSize: 12,
    color: "#0969da",
  },
  estrelas: {
    fontSize: 12,
    color: "#666",
  },
  carregando: {
    textAlign: "center",
    padding: 8,
    color: "#666",
  },
});
