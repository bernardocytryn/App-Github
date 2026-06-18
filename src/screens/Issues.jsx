import {
  RefreshControl,
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { useGithub } from "../context/GithubContext";
import { Swipeable } from "react-native-gesture-handler";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function Issues() {
  const { state, fetchIssues, alterarEstadoIssue } = useGithub();
  const { issues, loading } = state;
  const [valorInput, setValorInput] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const issuesFiltrados = issues.filter((issue) =>
    issue.title.toLowerCase().includes(valorInput.toLowerCase()),
  );

  useEffect(() => {
    if (state.token) fetchIssues();
  }, [state.token]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchIssues();
    setRefreshing(false);
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.tela}>
        <TextInput
          style={styles.input}
          value={valorInput}
          onChangeText={setValorInput}
          placeholder="Pesquisar issue"
        />
        <FlatList
          data={issuesFiltrados}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => {
            let swipeableRef = null;
            return (
              <Swipeable
                ref={(ref) => {
                  swipeableRef = ref;
                }}
                renderLeftActions={() => (
                  <View
                    style={[styles.swipeAcao, { backgroundColor: "#50b826" }]}
                  >
                    <Text style={styles.swipeTexto}>Abrir</Text>
                  </View>
                )}
                renderRightActions={() => (
                  <View
                    style={[
                      styles.swipeAcao,
                      {
                        backgroundColor: "#A32D2D",
                        alignItems: "flex-end",
                        paddingRight: 16,
                      },
                    ]}
                  >
                    <Text style={styles.swipeTexto}>Fechar</Text>
                  </View>
                )}
                onSwipeableOpen={(direction) => {
                  swipeableRef?.close();
                  const novoEstado = direction === "left" ? "open" : "closed";
                  if (item.state === novoEstado) {
                    Alert.alert(
                      "Ação ignorada",
                      `Esta issue já está ${novoEstado === "open" ? "aberta" : "fechada"}!`,
                    );
                    return;
                  }
                  alterarEstadoIssue(
                    item.repository.full_name,
                    item.number,
                    novoEstado,
                  );
                }}
              >
                <View style={styles.card}>
                  <View style={styles.header}>
                    <Text
                      style={[
                        styles.estado,
                        item.state === "open" ? styles.aberta : styles.fechada,
                      ]}
                    >
                      {item.state === "open" ? "Aberta" : "Fechada"}
                    </Text>
                    <Text style={styles.repo}>
                      {item.repository?.full_name}
                    </Text>
                  </View>
                  <Text style={styles.titulo}>{item.title}</Text>
                  {item.body && (
                    <Text style={styles.corpo} numberOfLines={2}>
                      {item.body}
                    </Text>
                  )}
                  <View style={styles.footer}>
                    <Text style={styles.info}>#{item.number}</Text>
                    <Text style={styles.info}>
                      {new Date(item.created_at).toLocaleDateString("pt-BR")}
                    </Text>
                  </View>
                </View>
              </Swipeable>
            );
          }}
          ListEmptyComponent={
            !loading && (
              <Text style={styles.vazio}>Nenhuma issue encontrada</Text>
            )
          }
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
  card: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  estado: {
    fontSize: 12,
    fontWeight: "500",
    borderRadius: 12,
  },
  aberta: {
    color: "#50b826",
  },
  fechada: {
    color: "#A32D2D",
  },
  repo: {
    fontSize: 12,
    color: "#666",
  },
  titulo: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 6,
  },
  corpo: {
    fontSize: 13,
    color: "#666",
    marginBottom: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  info: {
    fontSize: 12,
    color: "#81817d",
  },
  vazio: {
    textAlign: "center",
    color: "#666",
    marginTop: 32,
  },
  carregando: {
    textAlign: "center",
    padding: 8,
    color: "#666",
  },
  swipeAcao: {
    justifyContent: "center",
    paddingLeft: 16,
    width: "100%",
    borderRadius: 8,
    marginBottom: 12,
  },
  swipeTexto: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
